/* Escola do Código: os endereços (#trilha, #licao-12, #visita-3...), o menu e o modo sem internet.
   Endereços:
     #inicio                 o mapa do curso
     #trilha                 os cursos
     #curso-js, #parte-2     o curso de JavaScript e TypeScript (e pular para uma parte)
     #curso-py, #py-parte-2  o curso de Python (e pular para uma parte)
     #licao-12               uma lição de JavaScript (os links antigos continuam valendo)
     #py-5                   uma lição de Python
     #desafios, #desafio-id  o desafio livre
     #caderno                o caderno
     #jogo, #visita-3        o código do jogo
     #glossario, #progresso  */

const Rotas = (() => {
let vista = null, chaveAtual = "";
const TITULO = "Escola do Código";

function mostrar(v, menu, titulo){
  if (vista === "lab" && v !== "lab") pararTudo();
  vista = v;
  for (const s of document.querySelectorAll("main > section[data-view]")) s.hidden = s.dataset.view !== v;
  for (const a of document.querySelectorAll("[data-menu]")) { if (a.dataset.menu === menu) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  $("bMais").classList.toggle("ativo", ["caderno", "glossario", "progresso"].includes(menu));
  fecharMais();
  document.title = titulo ? titulo + " · " + TITULO : TITULO;
}

function rota(){
  const h = decodeURIComponent(location.hash || "");
  let m, chave = h;
  if ((m = h.match(/^#licao-(\d+)$/))) {
    const i = Math.max(0, Math.min(L.length - 1, +m[1] - 1));
    mostrar("lab", "trilha", "Lição " + (i + 1) + ": " + L[i].t);
    abrir(i);
    chave = "#licao-" + (i + 1);
  }
  else if ((m = h.match(/^#py-(\d+)$/))) {
    const i = Math.max(0, Math.min(LP.length - 1, +m[1] - 1));
    mostrar("lab", "trilha", "Python, lição " + (i + 1) + ": " + LP[i].t);
    abrirPy(i);
    chave = "#py-" + (i + 1);
  }
  else if ((m = h.match(/^#desafio-([\w-]+)$/)) || h === "#desafios") {
    mostrar("lab", "desafios", "Desafio livre");
    abrirDesafio(m ? m[1] : SD.atual);
    document.title = "Desafio: " + D[idxDesafio()].t + " · " + TITULO;
    chave = location.hash;
  }
  else if (h === "#caderno") { mostrar("lab", "caderno", "Caderno"); abrirCaderno(SC.atual); }
  else if ((m = h.match(/^#visita-(\d+)$/))) {
    const i = Math.max(0, Math.min(V.length - 1, +m[1] - 1));
    mostrar("visita", "jogo", "Visita " + (i + 1) + ": " + V[i].t);
    Visitas.abrir(i);
    chave = "#visita-" + (i + 1);
  }
  else if (h === "#jogo") { Paginas.jogo(); mostrar("jogo", "jogo", "Código do jogo"); }
  else if (h === "#trilha") { Paginas.trilha(); mostrar("trilha", "trilha", "Trilha"); }
  else if (h === "#curso-js" || (m = h.match(/^#parte-(\d)$/))) {
    Paginas.cursoJs(); mostrar("curso", "trilha", "Curso de JavaScript e TypeScript");
    if (m) { const alvo = $("bloco-parte-" + m[1]); if (alvo) { chaveAtual = h; requestAnimationFrame(() => alvo.scrollIntoView({block: "start"})); return; } }
  }
  else if (h === "#curso-py" || (m = h.match(/^#py-parte-(\d)$/))) {
    Paginas.cursoPy(); mostrar("curso", "trilha", "Curso de Python");
    if (m) { const alvo = $("bloco-py-parte-" + m[1]); if (alvo) { chaveAtual = h; requestAnimationFrame(() => alvo.scrollIntoView({block: "start"})); return; } }
  }
  else if (h === "#glossario") { Paginas.glossario(); mostrar("glossario", "glossario", "Glossário"); }
  else if (h === "#progresso") { Paginas.progresso(); mostrar("progresso", "progresso", "Progresso"); }
  else { Paginas.inicio(); mostrar("inicio", "inicio", ""); chave = "#inicio"; }
  /* página nova: volta para o topo e leva o foco para o título (bom para leitor de tela) */
  if (chave !== chaveAtual) {
    window.scrollTo(0, 0);
    const t = document.querySelector(`main > section[data-view="${vista}"] [data-titulo]`) || $("conteudo");
    try { t.focus({preventScroll: true}); } catch(e) {}
  }
  chaveAtual = chave;
}

/* ---------- o MAIS do celular ---------- */
function fecharMais(){ $("folhaMais").hidden = true; $("bMais").setAttribute("aria-expanded", "false"); }
$("bMais").onclick = () => {
  const abrir = $("folhaMais").hidden;
  $("folhaMais").hidden = !abrir; $("bMais").setAttribute("aria-expanded", String(abrir));
  if (abrir) { const a = $("folhaMais").querySelector("a"); if (a) a.focus(); }
};
document.addEventListener("click", e => { if (!$("folhaMais").hidden && !e.target.closest("#folhaMais") && !e.target.closest("#bMais")) fecharMais(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("folhaMais").hidden) { fecharMais(); $("bMais").focus(); } });
/* um link para a página em que você já está também fecha o MAIS e volta ao topo */
$("folhaMais").addEventListener("click", e => { const a = e.target.closest("a"); if (a && a.getAttribute("href") === location.hash) { fecharMais(); window.scrollTo(0, 0); } });
$("pular").addEventListener("click", e => { e.preventDefault(); const t = document.querySelector(`main > section[data-view="${vista}"] [data-titulo]`) || $("texto") || $("conteudo"); try { t.focus(); } catch(x) {} });

window.addEventListener("hashchange", rota);
rota();
iniciarRevisao();

/* ---------- funcionar sem internet (service worker) ---------- */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
}

return {rota, get vista(){ return vista; }};
})();
