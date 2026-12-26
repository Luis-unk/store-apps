/* Funções usadas pela página inicial (store.js) e pela de detalhes (app.js). */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const semAcento = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const slug = s => semAcento(s).replace(/[^a-z0-9]+/g, "-");
const pagina = a => `app.html?id=${slug(a.nome)}`;
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const dataCurta = d => { const [a, m, dia] = d.split("-").map(Number); return `${dia} ${MESES[m - 1]} ${a}`; };
const preco = a => a.preco > 0 ? a.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "Grátis";
const icone = a => `<img class="ico" src="${esc(a.icone)}" alt="" width="44" height="44">`;
const botao = (x, classe) => `<a class="btn sm ${classe}" href="${esc(x.url)}" ${x.baixar ? "download" : 'target="_blank" rel="noopener"'}>${esc(x.rotulo)} <span aria-hidden="true">${x.baixar ? "↓" : "↗"}</span></a>`;
const passos = a => `<ol>${a.instalar.map(p => `<li>${esc(p)}</li>`).join("")}</ol>`;

$("marca").textContent = PERFIL.marca;
$("foot").textContent = `© ${new Date().getFullYear()} ${PERFIL.nome}`;
