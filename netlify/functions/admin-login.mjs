import { getStore } from '@netlify/blobs';
import { json, configurado, senhaCorreta, criarToken, bloqueadoAte, registrarFalha, limparFalhas } from '../lib/auth.mjs';

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req, context) => {
  if (req.method !== 'POST') return json(405, { erro: 'Método não permitido.' });
  if (!configurado()) return json(503, { erro: 'Área administrativa ainda não configurada no servidor.' });

  let corpo;
  try { corpo = await req.json(); } catch { return json(400, { erro: 'Requisição inválida.' }); }

  const ip = context?.ip || req.headers.get('x-nf-client-connection-ip') || 'desconhecido';

  try {
    const store = getStore({ name: 'seguranca', consistency: 'strong' });
    const ate = await bloqueadoAte(store, ip);
    if (ate) {
      const min = Math.max(1, Math.ceil((ate - Date.now()) / 60000));
      return json(429, { erro: `Muitas tentativas erradas. Tente novamente em ${min} minuto(s).` });
    }
    if (!senhaCorreta(corpo && corpo.senha)) {
      await registrarFalha(store, ip);
      await espera(500);
      return json(401, { erro: 'Senha incorreta.' });
    }
    await limparFalhas(store, ip);
    return json(200, { ok: true, ...criarToken() });
  } catch (e) {
    console.error('login: erro', e);
    return json(503, { erro: 'Serviço indisponível. Tente novamente.' });
  }
};

export const config = { path: '/api/admin-login' };
