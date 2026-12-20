/* Escola do Código: os endereços, o menu e o modo sem internet.
   Endereços:
     #inicio                      o início
     #trilha                      os cursos
     #curso-fund, #curso-ts, #curso-py, #curso-java, #curso-cpp   um curso (anos e bimestres)
     #ano-ts-2                    um ano (os 4 bimestres e a prova final)
     #bimestre-ts-2-1             um bimestre (aulas, prática, revisão e prova)
     #aula-f3, #aula-js14, #aula-py5, #aula-pn2, #aula-v3   uma aula (v = aula de campo no código do jogo)
     #pratica-fp1-1               um exercício de prática
     #revisao-ts-2-1, #revisao-ts-2-final   a revisão antes da prova (ou da recuperação)
     #prova-ts-2-1, #prova-ts-2-final       a prova do bimestre e a prova final do ano
     #prova-ts-2-1-c0             um exercício de código da prova
     #boletim, #diploma-0         o boletim e um diploma
     Links antigos que continuam valendo: #licao-12 e #py-5 (abrem a aula que substituiu a lição),
     #curso-js, #parte-2, #py-parte-2, #visita-3 e #progresso.
     #desafios, #desafio-id  o desafio livre
     #caderno                o caderno
     #jogo, #visita-3        o código do jogo
     #glossario              o glossário  */

const Rotas = (() => {
let vista = null, chaveAtual = "";
const TITULO = "Escola do Código";

function mostrar(v, menu, titulo){
  if (vista === "lab" && v !== "lab") pararTudo();
  vista = v;
  for (const s of document.querySelectorAll("main > section[data-view]")) s.hidden = s.dataset.view !== v;
  for (const a of document.querySelectorAll("[data-menu]")) { if (a.dataset.menu === menu) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  $("bMais").classList.toggle("ativo", ["caderno", "glossario", "boletim"].includes(menu));
  fecharMais();
  document.title = titulo ? titulo + " · " + TITULO : TITULO;
}

function rota(){
  const h = decodeURIComponent(location.hash || "");
  let m, chave = h;
  const esc0 = Escola.rota(h);
  if (esc0) {
    if (esc0.visita !== undefined) { mostrar("visita", "jogo", esc0.titulo); Visitas.abrir(esc0.visita); chave = "#visita-" + (esc0.visita + 1); }
    else mostrar(esc0.view, esc0.menu, esc0.titulo);
    chave = location.hash;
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
  else if (h === "#glossario") { Paginas.glossario(); mostrar("glossario", "glossario", "Glossário"); }
  else if (h === "#progresso" || h === "#boletim") { if (h === "#progresso") history.replaceState(null, "", "#boletim"); Paginas.progresso(); mostrar("progresso", "boletim", "Boletim"); chave = "#boletim"; }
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
