# Varanda Pôr do Sol — site com controle de estoque

## O que tem na pasta
- `public/index.html` — o site (igual ao original + controle de estoque).
- `public/admin/index.html` — painel do dono (`/admin`).
- `netlify/functions/` e `netlify/lib/` — parte do servidor (login, estoque).
- `netlify.toml` e `package.json` — configuração da Netlify.

## Como publicar (importante)
Só arrastar o `index.html` para a Netlify **não funciona mais**: o controle de estoque precisa das funções do servidor. Use uma destas opções:

**Opção A — GitHub (recomendada):** suba esta pasta inteira num repositório. Na Netlify: *Add new site → Import an existing project* e escolha o repositório. Não precisa mexer nas configurações de build; o `netlify.toml` já diz tudo.

**Opção B — Netlify CLI:** na pasta, rode `npm install`, depois `npx netlify-cli login`, `npx netlify-cli link` (escolha o site) e `npx netlify-cli deploy --prod`.

## Senha do painel (passo obrigatório)
A senha **não está em nenhum arquivo**. Cadastre na Netlify:

*Site configuration → Environment variables → Add a variable*
- Nome: `ADMIN_PASSWORD`
- Valor: a senha do dono

Depois faça um novo deploy (*Deploys → Trigger deploy*). Para trocar a senha no futuro: altere o valor e faça um novo deploy (isso também desconecta todo mundo).

## Como o dono usa
1. Abrir `https://SEU-SITE.netlify.app/admin` no celular (dica: *Adicionar à tela inicial*).
2. Digitar a senha.
3. Tocar no botão verde **Disponível** para virar **Esgotado**; tocar de novo para reativar.
O site dos clientes atualiza sozinho em até 15 segundos, sem republicar nada.

## Teste rápido depois de publicar (2 minutos)
1. Abra `/admin`, entre com a senha e marque "Coca lata" como esgotada.
2. Abra o site em outra aba: a Coca lata deve aparecer com "ESGOTADO" e o botão + travado.
3. Reative no painel e confira que voltou.

## Google
- O site já tem descrição e dados básicos para o Google. A página `/admin` está marcada para **não** aparecer na busca.
- Para acelerar: crie o site no Google Search Console, valide o endereço e peça a indexação da página inicial. Aparecer na primeira página depende do Google e leva dias ou semanas.
