// Catálogo de produtos controláveis no estoque.
// Os IDs precisam ser idênticos aos usados em public/index.html (STOCK_MAP).
export const CATALOGO = [
  { categoria: 'Marmitas', itens: [
    { id: 'marmita', nome: 'Marmita' },
  ]},
  { categoria: 'Carnes da marmita e carne adicional', itens: [
    { id: 'prot-guisado-de-boi', nome: 'Guisado de boi' },
    { id: 'prot-guisado-de-galinha', nome: 'Guisado de galinha' },
    { id: 'prot-toscana-de-frango', nome: 'Toscana de frango' },
    { id: 'prot-maminha', nome: 'Maminha' },
    { id: 'prot-capa-de-file', nome: 'Capa de filé' },
    { id: 'prot-contra-file', nome: 'Contra filé' },
    { id: 'prot-alcatra', nome: 'Alcatra' },
    { id: 'prot-galeto', nome: 'Galeto (carne da marmita)' },
    { id: 'prot-cupim-ao-bafo', nome: 'Cupim ao bafo' },
  ]},
  { categoria: 'Acompanhamentos do dia', itens: [
    { id: 'acomp-feijao-tropeiro', nome: 'Feijão tropeiro' },
    { id: 'acomp-feijao-mulatinho', nome: 'Feijão mulatinho' },
    { id: 'acomp-feijao-preto', nome: 'Feijão preto' },
    { id: 'acomp-feijao-macassar-limpo', nome: 'Feijão macassar limpo' },
    { id: 'acomp-pirao', nome: 'Pirão' },
    { id: 'acomp-arroz-branco', nome: 'Arroz branco' },
    { id: 'acomp-arroz-agregado', nome: 'Arroz agregado' },
    { id: 'acomp-macarrao-espaguete', nome: 'Macarrão espaguete' },
  ]},
  { categoria: 'Almoços completos', itens: [
    { id: 'completo-carne-de-sol', nome: 'Carne de sol completa' },
    { id: 'completo-maminha', nome: 'Maminha completa' },
    { id: 'completo-cupim', nome: 'Cupim completo' },
    { id: 'completo-picanha', nome: 'Picanha completa' },
    { id: 'completo-sol-picanha', nome: 'Carne de sol de picanha completa' },
  ]},
  { categoria: 'Galetos', itens: [
    { id: 'galeto-simples', nome: 'Galeto simples' },
    { id: 'galeto-simples-m', nome: 'Galeto simples M' },
    { id: 'galeto-completo', nome: 'Galeto completo' },
  ]},
  { categoria: 'Bebidas', itens: [
    { id: 'bebida-coca-lata', nome: 'Coca lata' },
    { id: 'bebida-guarana-lata', nome: 'Guaraná lata' },
    { id: 'bebida-sukita', nome: 'Sukita' },
    { id: 'bebida-h2o-limao', nome: 'H2O limão' },
    { id: 'bebida-h2o-limoneto', nome: 'H2O limoneto' },
    { id: 'bebida-coca-2l', nome: 'Coca 2L' },
    { id: 'bebida-guarana-1l', nome: 'Guaraná 1L' },
    { id: 'bebida-coca-1l', nome: 'Coca 1L' },
  ]},
];

export const NOMES = new Map(CATALOGO.flatMap(c => c.itens.map(i => [i.id, i.nome])));
