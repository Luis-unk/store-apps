# store-apps

Página com os meus apps: Flowe (Android) e Kraki (Windows).

**No ar:** https://luis-unk.github.io/store-apps/

HTML, CSS e JavaScript puros, sem build e sem dependências.

| Arquivo | O que tem |
| --- | --- |
| `apps.js` | Perfil, lista de apps, links e passos de instalação. É o único que muda no dia a dia |
| `index.html`, `store.js` | Página inicial, com o catálogo |
| `app.html`, `app.js` | Página de detalhes. É um modelo só: `app.html?id=kraki` mostra o Kraki |
| `comum.js`, `store.css` | Funções e visual usados nas duas páginas |
| `assets/img` | Ícones, imagens dos cards (960x600) e, em `telas`, a galeria de cada app |

## Ver no computador

Abra o `index.html` no navegador. Não precisa de servidor.

## Publicar

O GitHub Pages publica a raiz do branch `main`. Cada `git push` atualiza o site em um ou dois minutos.

## Adicionar ou mudar um app

1. Coloque o ícone e a imagem do card em `assets/img` e as telas em `assets/img/telas`.
2. Em `apps.js`, copie um bloco de `APPS` e troque os campos. O começo do arquivo explica cada um.
3. Abra o `index.html` para conferir e faça o push.

O filtro por plataforma, o painel do topo e a seção "Como instalar" são montados a partir dessa lista. Cada app ganha sozinho a página de detalhes, em `app.html?id=nome-do-app`.

## Página de detalhes

Clicar no card, ou no app dentro do painel do topo, abre `app.html?id=nome-do-app`. O `id` é o nome em minúsculas, sem acento e com hífen no lugar dos espaços: "Flowe Hub" vira `flowe-hub`. Mudar o nome do app muda o endereço da página, e os links antigos passam a mostrar "App não encontrado".

Os botões do card (Baixar, Google Play) vão direto para o destino, sem passar por essa página.

| Campo em `apps.js` | Onde aparece |
| --- | --- |
| `telas` | Galeria. Clicar amplia; as setas do teclado passam as imagens e `Esc` fecha |
| `sobre` | "Sobre o app", um item por parágrafo |
| `recursos` | "O que ele faz", em pares de título e explicação |
| `novidades` | "Novidades da versão". Opcional: sem o campo, a seção não aparece. Precisa de `versao` |
| `instalar` | "Como instalar", aqui e na página inicial |
| `info` | Linhas extras do quadro "Informações". Preço, plataforma, versão, situação e data entram sozinhos |
| `links` | Links no fim do quadro "Informações" |

Todos são obrigatórios, menos `novidades`. Se não houver linhas extras ou links, use `[]`.

### Telas da galeria

- Todas as telas de um app têm o mesmo tamanho, informado em `telas.tamanho`. Hoje são 585x1266 no Flowe e 1440x960 no Kraki.
- Use só dados de demonstração, nunca de uma conta real.
- Escreva uma descrição curta para cada imagem. Ela é lida por leitores de tela.
- As do Flowe são cópias reduzidas dos prints de divulgação. As do Kraki vêm da interface com dados de exemplo: no projeto dele, rode `npm run dev` e abra `http://localhost:1420/?kraki=demo` (dock), `/launcher.html` (pesquisa) e `/settings.html` (ajustes).

## De onde vem cada app

| App | Origem |
| --- | --- |
| Flowe | Beta na Play Store |
| Kraki | Releases do [kraki-releases](https://github.com/Luis-unk/kraki-releases) |

### Flowe

O Flowe só é distribuído por canais oficiais, como a Play Store. A loja não oferece APK.

Durante o beta, o botão **Google Play** abre a página para ativar o teste. Ela só funciona para quem já está na lista de testadores do Play Console; para as outras pessoas, a Play Store mostra que o app não está disponível.

**Quando sair do beta:** em `apps.js`, troque o link do botão por `https://play.google.com/store/apps/details?id=br.com.flowegestaofinanceira`. Atualize também `selo` e `instalar`.

### Flowe Hub

Está fora da loja por enquanto. A imagem do card continua em `assets/img/tela-hub.png`, e o bloco dele está no histórico do `apps.js`.

### Kraki

O código do Kraki é privado, e os downloads de um repositório privado não abrem para visitantes. Por isso os instaladores ficam no `kraki-releases`, que é público e não tem código.

Para lançar uma versão:

1. No projeto do Kraki, rode `npm run tauri build`. O instalador sai em `src-tauri/target/release/bundle/nsis`.
2. Calcule o SHA-256 no PowerShell: `Get-FileHash <instalador>`.
3. Crie a release, com as novidades e o SHA-256 em `notas.md`:

   ```bash
   gh release create vX.Y.Z Kraki_X.Y.Z_x64-setup.exe -R Luis-unk/kraki-releases --title "Kraki X.Y.Z" --notes-file notas.md
   ```

4. Em `apps.js`, atualize `versao`, `data`, `novidades` e o `url` do botão Baixar. Se o tamanho mudou, ajuste em `instalar` e em `info`.

O instalador ainda não tem assinatura digital, então o Windows pode mostrar um aviso. Os passos de instalação explicam como continuar; quando ele for assinado, remova essa parte daqui, do `apps.js` e do README do `kraki-releases`.

## Commits

Use o e-mail anônimo do GitHub, que aparece em [Settings → Emails](https://github.com/settings/emails). A configuração vale por pasta, então repita em cada clone novo:

```bash
git config user.email "ID+usuario@users.noreply.github.com"
```
