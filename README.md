# Coleção Creme & Café ☕

Coleção de PWAs criados com IA, unificados sob um mesmo domínio (GitHub Pages),
com tema padrão **Creme & Café** — cafeteria bucólica à beira-mar carioca — e um
animal brasileiro de mascote para cada app.

| App | Mascote | Cor de assinatura | O que é |
|---|---|---|---|
| [`doku-clone/`](doku-clone/) | capivara | `#8D5A2B` | Uma capivara por cor, linha e coluna, sem se tocarem. Mapas infinitos com solução única. |
| [`flappy-clone/`](flappy-clone/) | arara-azul | `#1B7FD4` | Bata as asas e desvie dos canos. |
| [`pife-online/`](pife-online/) | onça-pintada | `#E8A33D` | Pife contra amigos (P2P via PeerJS) ou contra o computador. |
| [`orcamento/`](orcamento/) | bicho-preguiça | `#5B8C5A` | Orçamento mensal local, com exportação CSV. |

A página da raiz ([`index.html`](index.html)) é a vitrine da coleção e também é
instalável como PWA. Cada app instala **separado**, com manifesto, ícone e
service worker próprios (escopo limitado à sua subpasta).

## Estrutura

```
.
├── index.html            # vitrine da coleção
├── tema.css              # tokens do tema Creme & Café (compartilhado)
├── manifest.webmanifest  # manifesto da coleção
├── sw.js                 # SW da vitrine (não intercepta os apps)
├── icon-192.png / icon-512.png
├── doku-clone/           # index.html + manifest.webmanifest + sw.js + ícones
├── flappy-clone/         # idem
├── pife-online/          # idem
└── orcamento/            # index.html + styles.css + app.js + manifesto + sw.js + ícones
```

Todos os caminhos são **relativos**, então funciona em
`ecarvalho.github.io/<nome-do-repo>/` sem ajustes.

## Tema Creme & Café

Tokens em [`tema.css`](tema.css), referenciado por todos os apps via
`../tema.css` (e incluído no cache offline de cada um):

- Fundo creme `#FAF3EC`, superfície `#FFFDF8`, texto marrom café `#5B3A29`
- Destaque amarelo `#FFC53D`; apoio laranja `#F4841F`, verde `#2FBF71`, vermelho `#E63946`
- Cantos arredondados (20px cartões, 16px internos, botões em pílula)
- Espaçamento em escala de 4px; fonte arredondada do sistema
- Modo escuro marrom torrado `#221A15` via `prefers-color-scheme`
- Cada app define `--assinatura` com a cor do seu mascote

## Como publicar no GitHub Pages

1. Crie um repositório público (ex.: `colecao-pwas`) e suba **o conteúdo desta
   pasta** na raiz dele.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)`.
3. Abra `https://ecarvalho.github.io/<nome-do-repo>/` no Chrome do celular:
   a vitrine e cada app oferecem **Instalar app** separadamente.

> O progresso salvo (localStorage) é por origem: ao mudar de endereço, cada app
> começa do zero no novo domínio. As chaves internas foram preservadas
> (`jogo-dos-gatos-v1` no doku-clone etc.), então nada quebra se um dia os
> dados forem migrados.

## Adicionar um app novo seguindo o tema

1. Escolha um **animal brasileiro** ainda não usado e uma cor de assinatura.
2. Crie a subpasta do app com `index.html`, `manifest.webmanifest`
   (`start_url: "."`, `scope: "."`, tema/fundo `#FAF3EC`, ícones 192/512 do
   mascote sobre fundo creme) e `sw.js` com cache próprio versionado
   (`<app>-v1`) que **só apague caches com o próprio prefixo**.
3. No `index.html`, referencie `../tema.css`, defina `--assinatura` e use os
   tokens (`--bg`, `--surface`, `--ink`, `--yellow`...) em vez de cores soltas.
4. Inclua `../tema.css` na lista de assets do service worker do app.
5. Adicione um cartão do app na grade da vitrine (`index.html` da raiz).

## Notas

- **pife-online (PvP)**: usa PeerJS com o broker público padrão + WebRTC P2P,
  sem servidor próprio — continua funcionando hospedado no Pages (HTTPS até
  ajuda). Precisa de internet para conectar os jogadores; o modo contra o
  computador funciona offline depois da primeira visita. A biblioteca PeerJS
  vem da CDN unpkg e entra no cache do service worker.
- Nenhum app depende de build: é HTML/CSS/JS puro, como nos repositórios
  originais.
