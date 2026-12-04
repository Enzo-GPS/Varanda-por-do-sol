import { getStore } from '@netlify/blobs';
import { CATALOGO, NOMES } from '../lib/catalogo.mjs';
import { json, tokenValido } from '../lib/auth.mjs';

async function esgotadosAgora(store) {
  const { blobs } = await store.list({ prefix: 'esgotado/' });
  return new Set(blobs.map((b) => b.key.slice('esgotado/'.length)));
}

export default async (req) => {
  // Toda operação administrativa exige token assinado pelo servidor.
  if (!tokenValido(req)) return json(401, { erro: 'Sessão inválida ou expirada. Entre novamente.' });

  try {
    const store = getStore({ name: 'estoque', consistency: 'strong' });

    if (req.method === 'GET') {
      const out = await esgotadosAgora(store);
      const catalogo = CATALOGO.map((c) => ({
        categoria: c.categoria,
        itens: c.itens.map((i) => ({ id: i.id, nome: i.nome, disponivel: !out.has(i.id) })),
      }));
      return json(200, { ok: true, catalogo });
    }

    if (req.method === 'POST') {
      let corpo;
      try { corpo = await req.json(); } catch { return json(400, { erro: 'Requisição inválida.' }); }
      const { id, disponivel } = corpo || {};
      if (typeof id !== 'string' || !NOMES.has(id) || typeof disponivel !== 'boolean') {
        return json(400, { erro: 'Produto ou estado inválido.' });
      }
      // Um registro por produto esgotado: sem risco de dois toques simultâneos se sobrescreverem.
      if (disponivel) await store.delete('esgotado/' + id);
      else await store.setJSON('esgotado/' + id, { desde: new Date().toISOString() });
      return json(200, { ok: true, id, disponivel });
    }

    return json(405, { erro: 'Método não permitido.' });
  } catch (e) {
    console.error('admin: erro', e);
    return json(503, { erro: 'Não foi possível salvar agora. Tente novamente.' });
  }
};

export const config = { path: '/api/admin-estoque' };
