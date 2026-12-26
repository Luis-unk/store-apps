const app = APPS.find(a => slug(a.nome) === new URLSearchParams(location.search).get("id"));

if (app) mostrar(app);
else {
  document.title = "App não encontrado · luis/store";
  $("app").innerHTML = `<h1>App não encontrado</h1><p class="lead">O link pode estar errado ou o app saiu da loja.</p><a class="btn blue" href="index.html#catalogo">Ver todos os apps</a>`;
}

function mostrar(a) {
  document.title = `${a.nome} · luis/store`;
  document.querySelector('meta[name="description"]').content = a.descricao;
  const [w, h] = a.telas.tamanho;
  const outros = APPS.filter(o => o !== a);
  const info = [["Preço", preco(a)], ["Plataforma", a.plataforma], ["Versão", a.versao], ["Situação", a.selo], ["Atualizado em", dataCurta(a.data)], ...a.info].filter(([, v]) => v);

  $("app").innerHTML = `
    <div class="cab">
      <img class="ico" src="${esc(a.icone)}" alt="" width="112" height="112">
      <div>
        <h1>${esc(a.nome)}</h1>
        <p class="m">${esc([a.plataforma, a.versao ? "v" + a.versao : a.selo, preco(a)].filter(Boolean).join(" · "))}</p>
      </div>
      <div class="acts">${a.acoes.map((x, i) => botao(x, i ? "sec" : "blue")).join("")}</div>
    </div>
    <p class="lead">${esc(a.descricao)}</p>
    <div class="galeria" role="group" aria-label="Telas do ${esc(a.nome)}">
      ${a.telas.itens.map(([src, alt], i) => `<button type="button" data-i="${i}" aria-label="Ampliar: ${esc(alt)}"><img src="${esc(src)}" alt="" width="${w}" height="${h}"></button>`).join("")}
    </div>
    <div class="cols">
      <div>
        <h2>Sobre o app</h2>
        ${a.sobre.map(p => `<p>${esc(p)}</p>`).join("")}
        <h2>O que ele faz</h2>
        <dl class="rec">${a.recursos.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
        ${a.novidades ? `<h2>Novidades da ${esc(a.versao)}</h2><ul>${a.novidades.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        <h2>Como instalar</h2>
        ${passos(a)}
      </div>
      <aside>
        <div class="panel">
          <h2>Informações</h2>
          <dl class="info">${info.map(([t, v]) => `<div><dt>${esc(t)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          ${a.links.map(([t, u]) => `<a class="lin" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} <span aria-hidden="true">↗</span></a>`).join("")}
        </div>
        ${outros.length ? `<div class="panel"><h2>Outros apps</h2>${outros.map(o => `<a class="outro" href="${pagina(o)}">${icone(o)}<div><div class="nm">${esc(o.nome)}</div><span class="m">${esc(o.plataforma)}</span></div></a>`).join("")}</div>` : ""}
      </aside>
    </div>`;

  const zoom = $("zoom");
  let atual = 0;
  const abrir = i => {
    atual = (i + a.telas.itens.length) % a.telas.itens.length;
    [$("zoomImg").src, $("zoomImg").alt] = a.telas.itens[atual];
    if (!zoom.open) zoom.showModal();
  };
  document.querySelector(".galeria").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) abrir(Number(b.dataset.i));
  });
  $("ant").addEventListener("click", () => abrir(atual - 1));
  $("prox").addEventListener("click", () => abrir(atual + 1));
  $("fechar").addEventListener("click", () => zoom.close());
  zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
  zoom.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") abrir(atual - 1);
    if (e.key === "ArrowRight") abrir(atual + 1);
  });
}
