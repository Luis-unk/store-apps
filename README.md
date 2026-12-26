# store-apps

Página com os meus apps: Flowe (Android), Flowe Hub (web) e Kraki (Windows).

HTML, CSS e JavaScript puros, sem build. Para ver, abra o `index.html` no navegador.

| Arquivo | O que tem |
| --- | --- |
| `apps.js` | Lista de apps, links e passos de instalação. É o único que muda no dia a dia |
| `index.html`, `store.css`, `store.js` | Página, visual e comportamento |
| `assets/img` | Ícones e imagens dos cards (960x600) |
| `downloads` | Instaladores servidos pela própria página |

## Lançar uma versão nova do Kraki

1. No projeto do Kraki, rode `npm run tauri build`.
2. Troque o instalador em `downloads/`.
3. Em `apps.js`, atualize `versao`, `data` e o `url` do botão Baixar.

## Publicar

Qualquer hospedagem estática serve, com a raiz do repositório como pasta publicada.
