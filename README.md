# store-apps

Página com os meus apps: Flowe (Android), Flowe Hub (web) e Kraki (Windows).

**No ar:** https://luis-unk.github.io/store-apps/

HTML, CSS e JavaScript puros, sem build e sem dependências.

| Arquivo | O que tem |
| --- | --- |
| `apps.js` | Perfil, lista de apps, links e passos de instalação. É o único que muda no dia a dia |
| `index.html`, `store.css`, `store.js` | Página, visual e comportamento |
| `assets/img` | Ícones e imagens dos cards (960x600) |

## Ver no computador

Abra o `index.html` no navegador. Não precisa de servidor.

## Publicar

O GitHub Pages publica a raiz do branch `main`. Cada `git push` atualiza o site em um ou dois minutos.

## Adicionar ou mudar um app

1. Coloque o ícone e a imagem do card em `assets/img`.
2. Em `apps.js`, copie um bloco de `APPS` e troque os campos. O começo do arquivo explica cada um.
3. Abra o `index.html` para conferir e faça o push.

O filtro por plataforma, o painel do topo e a seção "Como instalar" são montados a partir dessa lista. Um link como `/#kraki` abre a página direto no card do app.

## De onde vem cada app

| App | Origem |
| --- | --- |
| Flowe | Beta na Play Store |
| Flowe Hub | https://hub.flowegestaofinanceira.com.br |
| Kraki | Releases do [kraki-releases](https://github.com/Luis-unk/kraki-releases) |

### Flowe

O Flowe só é distribuído por canais oficiais, como a Play Store. A loja não oferece APK.

Durante o beta, o card tem dois botões, nesta ordem:

1. **Entrar no grupo:** abre o Google Groups `flowe-app-beta`, que é a lista de testadores.
2. **Google Play:** abre a página para ativar o teste e instalar.

A pessoa precisa usar o mesmo Gmail no grupo e na Play Store. Se aparecer "App não disponível", quase sempre é porque ela pulou o grupo ou usou outra conta.

Para isso funcionar, o grupo precisa aceitar a entrada de qualquer pessoa e estar na lista de testadores do Play Console. Deixe a lista de membros visível só para os administradores.

**Quando sair do beta:** em `apps.js`, troque os dois botões por um só, com `https://play.google.com/store/apps/details?id=br.com.flowegestaofinanceira`. Atualize também `selo` e `instalar`.

### Kraki

O código do Kraki é privado, e os downloads de um repositório privado não abrem para visitantes. Por isso os instaladores ficam no `kraki-releases`, que é público e não tem código.

Para lançar uma versão:

1. No projeto do Kraki, rode `npm run tauri build`. O instalador sai em `src-tauri/target/release/bundle/nsis`.
2. Calcule o SHA-256 no PowerShell: `Get-FileHash <instalador>`.
3. Crie a release, com as novidades e o SHA-256 em `notas.md`:

   ```bash
   gh release create vX.Y.Z Kraki_X.Y.Z_x64-setup.exe -R Luis-unk/kraki-releases --title "Kraki X.Y.Z" --notes-file notas.md
   ```

4. Em `apps.js`, atualize `versao`, `data` e o `url` do botão Baixar. Se o tamanho mudou, ajuste também em `instalar`.

O instalador ainda não tem assinatura digital, então o Windows pode mostrar um aviso. Os passos de instalação explicam como continuar; quando ele for assinado, remova essa parte daqui, do `apps.js` e do README do `kraki-releases`.

## Commits

Use o e-mail anônimo do GitHub, que aparece em [Settings → Emails](https://github.com/settings/emails). A configuração vale por pasta, então repita em cada clone novo:

```bash
git config user.email "ID+usuario@users.noreply.github.com"
```
