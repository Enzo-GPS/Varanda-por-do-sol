import crypto from 'node:crypto';

// Sessão do administrador: 7 dias. O token é assinado com HMAC no servidor.
export const SESSAO_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_FALHAS = 5;             // tentativas erradas permitidas
const JANELA_MS = 15 * 60 * 1000; // janela de contagem e tempo de bloqueio

export function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extra,
    },
  });
}

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();

function chave() {
  const senha = process.env.ADMIN_PASSWORD;
  if (!senha) return null;
  return crypto.createHmac('sha256', (process.env.SESSION_SECRET || '') + senha)
    .update('varanda-estoque-sessao-v1').digest();
}

export const configurado = () => !!process.env.ADMIN_PASSWORD;

export function senhaCorreta(tentativa) {
  const senha = process.env.ADMIN_PASSWORD;
  if (!senha || typeof tentativa !== 'string' || tentativa.length > 200) return false;
  return crypto.timingSafeEqual(sha(tentativa), sha(senha));
}

const b64 = (b) => Buffer.from(b).toString('base64url');

export function criarToken(agora = Date.now()) {
  const k = chave();
  const corpo = b64(JSON.stringify({ exp: agora + SESSAO_MS, n: crypto.randomBytes(8).toString('hex') }));
  const assinatura = b64(crypto.createHmac('sha256', k).update(corpo).digest());
  return { token: corpo + '.' + assinatura, expiraEm: agora + SESSAO_MS };
}

export function tokenValido(req, agora = Date.now()) {
  const k = chave();
  if (!k) return false;
  const h = req.headers.get('authorization') || '';
  const m = /^Bearer ([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(h);
  if (!m) return false;
  const esperado = crypto.createHmac('sha256', k).update(m[1]).digest();
  const recebido = Buffer.from(m[2], 'base64url');
  if (recebido.length !== esperado.length || !crypto.timingSafeEqual(recebido, esperado)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(m[1], 'base64url').toString('utf8'));
    return typeof exp === 'number' && exp > agora;
  } catch { return false; }
}

// Limite de tentativas de login por IP (guardado em armazenamento persistente).
const chaveIp = (ip) => 'ip/' + crypto.createHash('sha256').update(String(ip || 'desconhecido')).digest('hex').slice(0, 32);

export async function bloqueadoAte(store, ip, agora = Date.now()) {
  const r = await store.get(chaveIp(ip), { type: 'json' });
  return r && r.ate && r.ate > agora ? r.ate : 0;
}

export async function registrarFalha(store, ip, agora = Date.now()) {
  const k = chaveIp(ip);
  let r = await store.get(k, { type: 'json' });
  if (!r || !r.inicio || agora - r.inicio > JANELA_MS) r = { n: 0, inicio: agora };
  r.n += 1;
  if (r.n >= MAX_FALHAS) r.ate = agora + JANELA_MS;
  await store.setJSON(k, r);
  return r;
}

export async function limparFalhas(store, ip) {
  await store.delete(chaveIp(ip));
}
