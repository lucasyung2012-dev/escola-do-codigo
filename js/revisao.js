/* Escola do Código: a revisão de surpresa (três perguntas sobre lições já feitas). */
/* ---------- revisão de surpresa ---------- */
/* as perguntas vêm das lições feitas dos dois cursos: JavaScript (R) e Python (RP) */
const feitosValidos = () => S.feitos.filter(i => i >= 0 && i < L.length);
const feitosPy = () => SP.feitos.filter(i => i >= 0 && i < LP.length);
const totalFeitos = () => feitosValidos().length + feitosPy().length;
RP.forEach((q, k) => { q.py = true; q.id = "py" + q.l + "-" + RP.slice(0, k).filter(z => z.l === q.l).length; });
const TODAS_PERGUNTAS = R.concat(RP);
const perguntaPor = id => TODAS_PERGUNTAS.find(q => q.id === id);
const nomeLicaoRev = q => q.py ? "Python, lição " + (q.l + 1) : "lição " + (q.l + 1);
function embaralhar(a){ for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function sortearRevisao(){
  const f = new Set(feitosValidos()), fp = new Set(feitosPy()), cand = R.filter(q => f.has(q.l)).concat(RP.filter(q => fp.has(q.l)));
  if (!cand.length) return null;
  const peso = q => { const h = SR.hist[q.id]; return (h ? h.n * 2 - h.e * 3 : -1) + Math.random() * 2; };
  const ord = cand.map(q => [peso(q), q]).sort((a, b) => a[0] - b[0]).map(z => z[1]);
  const lista = [], lic = new Set();
  const chaveLic = q => (q.py ? "p" : "j") + q.l;
  for (const q of ord) { if (lista.length === 3) break; if (!lic.has(chaveLic(q))) { lista.push(q); lic.add(chaveLic(q)); } }
  for (const q of ord) { if (lista.length === 3) break; if (!lista.includes(q)) lista.push(q); }
  return {itens: lista.map(q => ({id: q.id, ord: embaralhar(q.o.map((_, j) => j)), r: null}))};
}
function pendValida(){ return SR.pend && Array.isArray(SR.pend.itens) && SR.pend.itens.length && SR.pend.itens.every(it => perguntaPor(it.id) && Array.isArray(it.ord)); }
const faltamResp = () => pendValida() ? SR.pend.itens.filter(it => it.r === null || it.r === undefined).length : 0;
/* o número de perguntas esperando aparece em todos os botões REVISÃO (menu do PC e topo do celular) */
function marcaRevisao(){
  const n = faltamResp();
  for (const b of document.querySelectorAll("[data-brev-n]")) { b.hidden = !n; b.textContent = n; }
  for (const b of document.querySelectorAll("[data-brev]")) b.setAttribute("aria-label", n ? `Revisão: ${n} perguntas esperando` : "Revisão de surpresa");
}
let motivoRev = "", focoAntes = null;
function abrirRevisao(motivo){
  if (!pendValida()) SR.pend = sortearRevisao();
  gravar(KR, SR); marcaRevisao();
  motivoRev = motivo || "Três perguntas rápidas sobre lições que você já fez.";
  if ($("revFundo").hidden) focoAntes = document.activeElement;
  desenharRevisao();
  $("revFundo").hidden = false;
  const t = $("revTit"); if (t) t.focus();
}
function desenharRevisao(){
  let h = `<div class="rev-topo"><h2 id="revTit" tabindex="-1">Revisão de surpresa</h2><button data-rev="fechar">FECHAR</button></div><div class="rev-corpo">`;
  if (!pendValida()) {
    h += `<p>A revisão só pergunta sobre lições que você já terminou. Termine pelo menos uma lição e volte aqui.</p><div class="rev-pe"><span></span><button class="bt" data-rev="fechar">ENTENDI</button></div>`;
  } else {
    h += `<p>${esc(motivoRev)}</p>`;
    let certas = 0;
    SR.pend.itens.forEach((it, k) => {
      const q = perguntaPor(it.id), resp = it.r !== null && it.r !== undefined;
      if (resp && it.r === q.c) certas++;
      h += `<fieldset class="rq"><legend>${k + 1}. ${q.p} <small>(${nomeLicaoRev(q)})</small></legend>${it.ord.map(j => `<label><input type="radio" name="rv${k}" value="${j}" data-k="${k}" ${resp ? "disabled" : ""} ${it.r === j ? "checked" : ""}><span>${q.o[j]}</span></label>`).join("")}`;
      if (resp) h += it.r === q.c ? `<p class="fb certo">Certo! ${q.e}</p>` : `<p class="fb errado">Não era essa. A certa é: ${q.o[q.c]}. ${q.e}</p><button class="bt peq" data-rev="licao" data-l="${q.l}" data-py="${q.py ? 1 : ""}">REABRIR A ${nomeLicaoRev(q).toUpperCase().replace("PYTHON, LIÇÃO", "LIÇÃO DE PYTHON")}</button>`;
      h += `</fieldset>`;
    });
    const falta = faltamResp();
    h += falta ? `<div class="rev-pe"><p>Pode fechar e responder depois: as perguntas ficam guardadas no botão REVISÃO.</p><button class="bt" data-rev="fechar">RESPONDER DEPOIS</button></div>`
      : `<div class="rev-pe"><p role="status"><b>Você acertou ${certas} de ${SR.pend.itens.length}.</b> ${certas === SR.pend.itens.length ? "Memória de gladiador!" : "Errar aqui é bom: mostra o que vale a pena ler de novo."}</p><button class="bt pri" data-rev="mais">MAIS 3 PERGUNTAS</button><button class="bt" data-rev="fechar">FECHAR</button></div>`;
  }
  $("revCaixa").innerHTML = h + `</div>`;
}
function fecharRevisao(){
  $("revFundo").hidden = true;
  if (pendValida() && !faltamResp()) SR.pend = null;
  gravar(KR, SR); marcaRevisao();
  if (focoAntes && document.contains(focoAntes)) try { focoAntes.focus(); } catch(e) {}
}
$("revCaixa").addEventListener("change", e => {
  const r = e.target.closest("input[data-k]"); if (!r || !pendValida()) return;
  const it = SR.pend.itens[+r.dataset.k]; if (!it || (it.r !== null && it.r !== undefined)) return;
  it.r = +r.value;
  const q = perguntaPor(it.id), hh = SR.hist[it.id] || {n: 0, e: 0};
  hh.n++; if (it.r !== q.c) hh.e++; SR.hist[it.id] = hh;
  gravar(KR, SR); marcaRevisao();
  const k = +r.dataset.k; desenharRevisao();
  const prox = $("revCaixa").querySelectorAll(".rq")[k]; const alvo = prox && (prox.querySelector("button") || prox.querySelector("input:checked")); if (alvo) alvo.focus();
});
$("revCaixa").addEventListener("click", e => {
  const b = e.target.closest("[data-rev]"); if (!b) return;
  const a = b.dataset.rev;
  if (a === "fechar") fecharRevisao();
  else if (a === "mais") { SR.pend = sortearRevisao(); gravar(KR, SR); marcaRevisao(); motivoRev = "Mais três perguntas sobre lições que você já fez."; desenharRevisao(); const t = $("revTit"); if (t) t.focus(); }
  else if (a === "licao") { const l = +b.dataset.l; fecharRevisao(); irPara((b.dataset.py ? "#py-" : "#licao-") + (l + 1)); }
});
$("revFundo").addEventListener("click", e => { if (e.target === $("revFundo")) fecharRevisao(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("revFundo").hidden) { e.preventDefault(); fecharRevisao(); } }, true);
for (const b of document.querySelectorAll("[data-brev]")) b.onclick = () => abrirRevisao(faltamResp() ? "As perguntas que ficaram para depois:" : "Três perguntas rápidas sobre lições que você já fez.");
function checarRevisao(){
  const n = totalFeitos();
  if (SR.base === null || SR.base > n) SR.base = n - 1;
  if (n - SR.base < 3) { gravar(KR, SR); return; }
  SR.base = n;
  if (!pendValida() || !faltamResp()) SR.pend = sortearRevisao();
  gravar(KR, SR); marcaRevisao();
  setTimeout(() => { if ($("revFundo").hidden) abrirRevisao("Você concluiu mais 3 lições. Três perguntas rápidas sobre o que você já fez:"); }, 1800);
}

/* contar a visita (para a revisão de quem volta depois de uns dias) */
function iniciarRevisao(){
  const n = totalFeitos(), agora = Date.now(), DIAS = 2 * 24 * 3600 * 1000;
  if (SR.base === null) SR.base = n;
  const voltou = SR.visita && agora - SR.visita > DIAS && n >= 3;
  SR.visita = agora;
  if (voltou && !faltamResp()) SR.pend = sortearRevisao();
  gravar(KR, SR); marcaRevisao();
  if (voltou) setTimeout(() => { if ($("revFundo").hidden) abrirRevisao("Que bom que você voltou! Antes de continuar, três perguntas sobre o que você já aprendeu:"); }, 1200);
}
