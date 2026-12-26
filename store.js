const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const semAcento = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const slug = s => semAcento(s).replace(/[^a-z0-9]+/g, "-");
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const dataCurta = d => { const [a, m, dia] = d.split("-").map(Number); return `${dia} ${MESES[m - 1]} ${a}`; };
const preco = a => a.preco > 0 ? a.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "Grátis";
const icone = a => `<img class="ico" src="${esc(a.icone)}" alt="" width="44" height="44">`;
const botao = (x, classe) => `<a class="btn sm ${classe}" href="${esc(x.url)}" ${x.baixar ? "download" : 'target="_blank" rel="noopener"'}>${esc(x.rotulo)} <span aria-hidden="true">${x.baixar ? "↓" : "↗"}</span></a>`;

const plataformas = [...new Set(APPS.map(a => a.plataforma))];
let filtro = "todos";

$("marca").textContent = PERFIL.marca;
$("ghBtn").href = PERFIL.github;
$("igBtn").href = PERFIL.instagram;
$("foot").textContent = `© ${new Date().getFullYear()} ${PERFIL.nome}`;

$("total").textContent = `${APPS.length} ${APPS.length === 1 ? "app" : "apps"}`;
$("resumo").innerHTML = APPS.map(a => `<li>${icone(a)}<div><div class="nm">${esc(a.nome)}</div><span class="m">${esc([a.plataforma, a.versao ? "v" + a.versao : a.selo].filter(Boolean).join(" · "))}</span></div><a class="btn sec sm" href="#${slug(a.nome)}" aria-label="Ver ${esc(a.nome)}">Ver</a></li>`).join("");
$("upd").textContent = "atualizado em " + dataCurta(APPS.map(a => a.data).sort().at(-1));

$("tabs").innerHTML = ["todos", ...plataformas].map(p => `<button type="button" data-p="${esc(p)}">${p === "todos" ? "Todos" : esc(p)}<span>${p === "todos" ? APPS.length : APPS.filter(a => a.plataforma === p).length}</span></button>`).join("");

$("passos").innerHTML = APPS.map(a => `<div class="step"><span class="m">${esc(a.plataforma)}</span><h3>${esc(a.nome)}</h3><ol>${a.instalar.map(p => `<li>${esc(p)}</li>`).join("")}</ol></div>`).join("");

function render() {
  const q = semAcento($("q").value.trim());
  const itens = APPS.filter(a => (filtro === "todos" || a.plataforma === filtro) && semAcento(`${a.nome} ${a.descricao} ${a.plataforma}`).includes(q));
  $("list").innerHTML = itens.map(a => `<li class="card" id="${slug(a.nome)}">
    <img class="shot" src="${esc(a.imagem)}" alt="${esc(a.alt)}" width="960" height="600">
    <div class="ch">${icone(a)}<div><h3>${esc(a.nome)}</h3><span class="price${a.preco > 0 ? " pd" : ""}">${esc(preco(a))}</span>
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
// O card pode estar escondido pelo filtro: mostra tudo antes de o navegador rolar até ele.
$("resumo").addEventListener("click", e => { if (e.target.closest("a")) limpar(); });

render();
// Os cards nascem aqui, então um link direto (…/#kraki) precisa rolar depois do render.
if (location.hash.length > 1) $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
