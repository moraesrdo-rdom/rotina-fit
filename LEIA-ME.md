# Rotina Fit (PWA)

## Publicar no GitHub Pages
1. Crie um repositório público chamado `rotina-fit` em github.com/moraes-rdom.
2. Envie TODOS estes arquivos para a raiz do repositório: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png.
3. Em Settings > Pages, escolha "Deploy from a branch", branch main, pasta / (root).
4. O app ficará em https://moraes-rdom.github.io/rotina-fit/

## Google Cloud (cliente OAuth "Rotina Fit")
- Origens JavaScript autorizadas: https://moraes-rdom.github.io
- URI de redirecionamento: não é necessário.
- Tela de consentimento: público Externo, seu e-mail em Usuários de teste, escopos .readonly de atividade e fitness, métricas de saúde, sono e nutrição.
- NÃO coloque a chave secreta em lugar nenhum. O app só usa o ID do cliente.

## No app
Corpo > Conectar ao Google Health > cole o ID do cliente > Conectar e sincronizar.
