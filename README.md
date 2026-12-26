# store-apps

Página com os meus apps: Flowe (Android), Flowe Hub (web) e Kraki (Windows).

HTML, CSS e JavaScript puros, sem build. Para ver, abra o `index.html` no navegador.

| Arquivo | O que tem |
| --- | --- |
| `apps.js` | Lista de apps, links e passos de instalação. É o único que muda no dia a dia |
| `index.html`, `store.css`, `store.js` | Página, visual e comportamento |
| `assets/img` | Ícones e imagens dos cards (960x600) |

## Lançar uma versão nova do Kraki

1. No projeto do Kraki, rode `npm run tauri build`.
2. Crie uma release em [kraki-releases](https://github.com/Luis-unk/kraki-releases/releases) com o novo instalador.
3. Em `apps.js`, atualize `versao`, `data` e o `url` do botão Baixar.

## Publicar

GitHub Pages, a partir da raiz do branch `main`. Cada push atualiza o site.
