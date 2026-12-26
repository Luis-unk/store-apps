const plataformas = [...new Set(APPS.map(a => a.plataforma))];
let filtro = "todos";

$("ghBtn").href = PERFIL.github;
$("igBtn").href = PERFIL.instagram;

$("total").textContent = `${APPS.length} ${APPS.length === 1 ? "app" : "apps"}`;
$("resumo").innerHTML = APPS.map(a => `<li>${icone(a)}<div><div class="nm"><a href="${pagina(a)}">${esc(a.nome)}</a></div><span class="m">${esc([a.plataforma, a.versao ? "v" + a.versao : a.selo].filter(Boolean).join(" · "))}</span></div><span class="btn sec sm" aria-hidden="true">Ver</span></li>`).join("");
$("upd").textContent = "atualizado em " + dataCurta(APPS.map(a => a.data).sort().at(-1));

$("tabs").innerHTML = ["todos", ...plataformas].map(p => `<button type="button" data-p="${esc(p)}">${p === "todos" ? "Todos" : esc(p)}<span>${p === "todos" ? APPS.length : APPS.filter(a => a.plataforma === p).length}</span></button>`).join("");

$("passos").innerHTML = APPS.map(a => `<div class="step"><span class="m">${esc(a.plataforma)}</span><h3>${esc(a.nome)}</h3>${passos(a)}</div>`).join("");

function render() {
  const q = semAcento($("q").value.trim());
  const itens = APPS.filter(a => (filtro === "todos" || a.plataforma === filtro) && semAcento(`${a.nome} ${a.descricao} ${a.plataforma}`).includes(q));
  $("list").innerHTML = itens.map(a => `<li class="card" id="${slug(a.nome)}">
    <img class="shot" src="${esc(a.imagem)}" alt="${esc(a.alt)}" width="960" height="600">
    <div class="ch">${icone(a)}<div><h3><a href="${pagina(a)}">${esc(a.nome)}</a></h3><span class="price${a.preco > 0 ? " pd" : ""}">${esc(preco(a))}</span>
    <span class="m">${esc([a.plataforma, a.versao && "v" + a.versao].filter(Boolean).join(" · "))}${a.selo ? ` · <span class="new">${esc(a.selo)}</span>` : ""}</span></div></div>
    <p>${esc(a.descricao)}</p>
    <div class="acts">${a.acoes.map((x, i) => botao(x, i ? "sec" : "")).join("")}</div></li>`).join("");
  $("empty").hidden = itens.length > 0;
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === filtro));
}

function limpar() { filtro = "todos"; $("q").value = ""; render(); }

$("tabs").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) { filtro = b.dataset.p; render(); }
});
$("q").addEventListener("input", render);
$("clr").addEventListener("click", limpar);

render();
// Os cards nascem aqui, então um link direto (…/#kraki) precisa rolar depois do render.
if (location.hash.length > 1) $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
