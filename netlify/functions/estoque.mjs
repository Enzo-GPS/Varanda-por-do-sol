import { getStore } from '@netlify/blobs';
import { NOMES } from '../lib/catalogo.mjs';
import { json } from '../lib/auth.mjs';

// Público: devolve só a lista de produtos esgotados. Sem senha, sem dados sensíveis.
export default async (req) => {
  if (req.method !== 'GET') return json(405, { erro: 'Método não permitido.' });
  try {
    const store = getStore({ name: 'estoque', consistency: 'strong' });
    const { blobs } = await store.list({ prefix: 'esgotado/' });
    const esgotados = blobs
      .map((b) => b.key.slice('esgotado/'.length))
      .filter((id) => NOMES.has(id))
      .map((id) => ({ id, nome: NOMES.get(id) }));
    return json(200, { ok: true, esgotados });
  } catch (e) {
    console.error('estoque: falha ao ler', e);
    return json(503, { ok: false, erro: 'Estoque indisponível no momento.' });
  }
};

export const config = { path: '/api/estoque' };
