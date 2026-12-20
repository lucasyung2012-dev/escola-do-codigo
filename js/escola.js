/* Escola do Código: a ESCOLA de verdade. Cursos, anos, bimestres, aulas, prática, teste rápido,
   revisão, prova, recuperação, repetir o bimestre ou o ano, prova final, diploma e boletim.
   Os dados ficam em dados-fundamentos.js (o 1º ano) e dados-anos.js (os outros anos).
   O progresso fica na chave escola-anos-v1. As chaves antigas só são lidas (para a migração), nunca apagadas. */

const Escola = (() => {
const KE = CHAVES.escola;
const MIN = 60 * 1000;
const ord = n => n + "º";
const nf = n => (n === null || n === undefined || isNaN(n)) ? "—" : (Math.round(n * 10) / 10).toFixed(1).replace(".", ",");
const r1 = n => Math.round(n * 10) / 10;
const agora = () => Date.now();
const media = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
function embaralha(a){ a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/* um campo pode ser igual para as duas linguagens ou {js, py} */
function pick(v, lang){
  if (v && typeof v === "object" && !Array.isArray(v) && !(v instanceof RegExp) && ("js" in v || "py" in v)) return v[lang];
  return v;
}

/* ================= o catálogo: cursos, anos, bimestres, aulas, perguntas ================= */
const CURSO = {}, ANO = {}, BIM = {}, AULA = {}, PRAT = {}, EXTRA = {}, Q = {};
const ANOS_LISTA = [], BIMS_LISTA = [];
RP.forEach((q, k) => { q.py = true; if (!q.id) q.id = "py" + q.l + "-" + RP.slice(0, k).filter(z => z.l === q.l).length; });
for (const p of FUND_PRATICAS.concat(ANOS_PRATICAS)) PRAT[p.id] = p;
for (const x of ANOS_EXTRAS) EXTRA[x.id] = x;
const novaQ = (id, q, extra) => { const o = Object.assign({}, q, extra, {id}); Q[id] = o; return id; };

function registrarAula(id){
  if (AULA[id]) return AULA[id];
  let a;
  if (/^f\d+$/.test(id)) { const o = FUND_AULAS.find(x => x.id === id); a = {tipo: "fund", obj: o, t: o.t}; a.qs = o.q.map((q, k) => novaQ(id + "-t" + k, q, {aula: id})); a.teste = a.qs.slice(0, 3); }
  else if (/^js\d+$/.test(id)) { const i = +id.slice(2), li = L[i]; a = {tipo: "js", i, obj: li, t: li.t};
    const rs = R.filter(q => q.l === i).map(q => novaQ(q.id, q, {aula: id})), ts = (TQ[id] || []).map((q, k) => novaQ(id + "-x" + k, q, {aula: id}));
    a.qs = rs.concat(ts); a.teste = a.qs.slice(0, 3); }
  else if (/^py\d+$/.test(id)) { const i = +id.slice(2), li = LP[i]; a = {tipo: "py", i, obj: li, t: li.t};
    const rs = RP.filter(q => q.l === i).map(q => novaQ(q.id, q, {aula: id})), ts = (TQ[id] || []).map((q, k) => novaQ(id + "-x" + k, q, {aula: id}));
    a.qs = rs.concat(ts); a.teste = a.qs.slice(0, 3); }
  else if (/^pn\d+$/.test(id)) { const o = PY_NOVAS.find(x => x.id === id); a = {tipo: "pn", obj: o, t: o.t}; a.qs = o.q.map((q, k) => novaQ(id + "-t" + k, q, {aula: id})); a.teste = a.qs.slice(0, 3); }
  else if (/^v\d+$/.test(id)) { const i = +id.slice(1) - 1, v = V[i]; a = {tipo: "visita", i, obj: v, t: v.t}; a.qs = v.q.map((q, k) => novaQ(id + "-" + k, q, {aula: id, escO: 1})); a.teste = []; }
  a.id = id; AULA[id] = a; return a;
}
for (const c of ESCOLA_CURSOS) {
  CURSO[c.id] = c; c.anoIds = [];
  for (const an of c.anos) {
    const aid = c.id + "-" + an.n;
    const A = {id: aid, curso: c.id, n: an.n, nome: an.nome, ensina: an.ensina || "", bims: [], breve: !!c.breve};
    ANO[aid] = A; ANOS_LISTA.push(A); c.anoIds.push(aid);
    an.bims.forEach((b, k) => {
      const bid = aid + "-" + (k + 1);
      const B = {id: bid, curso: c.id, ano: aid, n: an.n, b: k + 1, nome: b.nome, ensina: b.ensina || "", aulas: b.aulas || [], praticas: b.praticas || [], extras: b.extras || [], construcao: b.construcao || "", breve: !!c.breve};
      B.banco = (b.banco || []).map((q, j) => novaQ("b-" + bid + "-" + j, q, {bim: bid}));
      for (const a of B.aulas) { const o = registrarAula(a); o.bim = bid; }
      BIM[bid] = B; BIMS_LISTA.push(B); A.bims.push(bid);
    });
  }
}
for (const B of BIMS_LISTA) for (const qid of B.banco) Q[qid].bim = B.id;
for (const a of Object.values(AULA)) for (const qid of a.qs) Q[qid].bim = a.bim;
/* qual aula substitui cada lição antiga */
const aulaDaLicao = i => { const f = FUND_AULAS.find(a => a.leg && (a.leg.js || []).includes(i)); return f ? f.id : "js" + i; };
const aulaDaLicaoPy = i => { const f = FUND_AULAS.find(a => a.leg && (a.leg.py || []).includes(i)); return f ? f.id : "py" + i; };

/* ================= o estado ================= */
function novoEstado(){ return {versao: 1, nome: "Lucas", lang: "js", aba: "ts", cursoAtual: "fund", aulas: {}, testes: {}, praticas: {}, erros: {}, cod: {}, ent: {}, quiz: {}, bims: {}, anos: {}, diplomas: [], legFund: false, destrancado: false, migrado: null}; }
let E = null;
try { const v = JSON.parse(localStorage.getItem(KE) || "null"); if (v && typeof v === "object" && !Array.isArray(v)) E = v; } catch(e) {}
const primeiraVez = !E;
E = Object.assign(novoEstado(), E || {});
for (const k of ["aulas", "testes", "praticas", "erros", "cod", "ent", "quiz", "bims", "anos"]) if (!E[k] || typeof E[k] !== "object" || Array.isArray(E[k])) E[k] = {};
if (!Array.isArray(E.diplomas)) E.diplomas = [];
if (!["js", "py"].includes(E.lang)) E.lang = "js";
const salvar = () => gravar(KE, E);

/* migração: lê o progresso das escolas antigas e marca as aulas correspondentes (sem nota de prova) */
function migrar(){
  const fj = new Set((S.feitos || []).filter(i => i >= 0 && i < L.length)), fp = new Set((SP.feitos || []).filter(i => i >= 0 && i < LP.length)), fv = new Set(VS.feitos || []);
  const leg = () => ({f: agora(), leg: 1});
  for (const a of Object.values(AULA)) {
    let feita = false;
    if (a.tipo === "fund") feita = (a.obj.leg.js || []).some(i => fj.has(i)) || (a.obj.leg.py || []).some(i => fp.has(i));
    else if (a.tipo === "js") feita = fj.has(a.i);
    else if (a.tipo === "py") feita = fp.has(a.i);
    else if (a.tipo === "visita") feita = fv.has(a.i);
    if (feita) E.aulas[a.id] = leg();
    if (a.tipo === "js" && S.cod && typeof S.cod[a.i] === "string") E.cod["a:" + a.id + ":js"] = S.cod[a.i];
    if (a.tipo === "py" && SP.cod && typeof SP.cod[a.i] === "string") E.cod["a:" + a.id + ":py"] = SP.cod[a.i];
  }
  E.legFund = [0, 1, 2, 3, 4, 5, 6, 7, 8].every(i => fj.has(i)) || [0, 2, 3, 4, 6, 7, 9, 10, 11, 12].every(i => fp.has(i));
  E.lang = cursoUltimo() === "py" && fp.size > fj.size ? "py" : "js";
  E.cursoAtual = "fund";
  E.migrado = agora();
}
if (primeiraVez) { migrar(); salvar(); }

/* ================= situação das aulas, bimestres e anos ================= */
const aulaFeita = id => !!E.aulas[id];
const aulaLeg = id => !!(E.aulas[id] && E.aulas[id].leg);
const testeDe = id => (AULA[id] ? AULA[id].teste : []);
const testeFeito = id => !testeDe(id).length || !!E.testes[id];
const pratFeita = id => !!(E.praticas[id] && E.praticas[id].ok);
const notaPratica = id => pratFeita(id) ? Math.max(5, 10 - (E.praticas[id].err || 0)) : null;
function estBim(id){ return E.bims[id] || (E.bims[id] = {sit: "cursando", tent: 0, hist: [], usadas: [], rev: null, prova: null}); }
function estAno(id){ return E.anos[id] || (E.anos[id] = {sit: "cursando", tent: 0, hist: [], usadas: [], rev: null, prova: null}); }
const lerBim = id => E.bims[id] || {sit: "cursando", tent: 0, hist: [], usadas: []};
const lerAno = id => E.anos[id] || {sit: "cursando", tent: 0, hist: [], usadas: []};
const bimAprovado = id => lerBim(id).sit === "aprovado";
const anoAprovado = id => lerAno(id).sit === "aprovado";
const todasLeg = ids => ids.length > 0 && ids.every(aulaLeg);

function anoAberto(aid){
  const A = ANO[aid]; if (!A || A.breve) return false;
  if (E.destrancado || A.curso === "fund") return true;
  const c = CURSO[A.curso], k = c.anoIds.indexOf(aid);
  if (k === 0) return anoAprovado("fund-1") || E.legFund;
  const ant = ANO[c.anoIds[k - 1]];
  return anoAprovado(ant.id) || todasLeg(ant.bims.flatMap(b => BIM[b].aulas));
}
function bimAberto(bid){
  const B = BIM[bid]; if (!B || B.breve || !anoAberto(B.ano)) return false;
  if (E.destrancado || B.b === 1) return true;
  const ant = ANO[B.ano].bims[B.b - 2];
  return bimAprovado(ant) || todasLeg(BIM[ant].aulas) || (B.curso === "fund" && E.legFund);
}
function infoBim(bid){
  const B = BIM[bid], aulas = B.aulas, comTeste = aulas.filter(a => testeDe(a).length);
  const i = {aulasF: aulas.filter(aulaFeita).length, aulasT: aulas.length, testesF: comTeste.filter(testeFeito).length, testesT: comTeste.length, pratF: B.praticas.filter(pratFeita).length, pratT: B.praticas.length};
  i.pronto = i.aulasF === i.aulasT && i.testesF === i.testesT && i.pratF === i.pratT && aulas.length > 0;
  i.notaTestes = comTeste.length ? r1(media(comTeste.map(a => E.testes[a] ? E.testes[a].nota : 0))) : null;
  i.notaPratica = B.praticas.length ? r1(media(B.praticas.map(p => notaPratica(p) || 0))) : null;
  return i;
}
/* média do bimestre: prova 70% + testes 15% + prática 15% (se faltar uma parte, a prova fica com o peso dela) */
function calcMedia(bid, prova){
  const i = infoBim(bid), partes = [["Prova", prova, 0.7]];
  if (i.notaTestes !== null) partes.push(["Testes", i.notaTestes, 0.15]);
  if (i.notaPratica !== null) partes.push(["Prática", i.notaPratica, 0.15]);
  const soma = partes.reduce((s, p) => s + p[2], 0);
  partes.forEach(p => { p[2] = p[2] / soma; });
  const m = r1(partes.reduce((s, p) => s + p[1] * p[2], 0));
  const texto = partes.map(p => `${p[0]} ${nf(p[1])} × ${Math.round(p[2] * 100)}%`).join(" + ") + ` = ${nf(m)}`;
  return {media: m, texto};
}
function calcMediaAno(aid, final){
  const ns = ANO[aid].bims.map(b => lerBim(b).nota || 0), mb = r1(media(ns));
  const m = r1(mb * 0.6 + final * 0.4);
  return {media: m, mb, texto: `Média dos bimestres ${nf(mb)} × 60% + Prova final ${nf(final)} × 40% = ${nf(m)}`};
}
const sitTexto = s => ({cursando: "cursando", recuperacao: "recuperação", aprovado: "aprovado", repetindo: "repetindo", reprovado: "reprovado", trancado: "trancado", breve: "em breve"})[s] || s;
function sitBim(bid){ if (BIM[bid].breve) return "breve"; if (!bimAberto(bid)) return "trancado"; return lerBim(bid).sit; }
function sitAno(aid){ if (ANO[aid].breve) return "breve"; if (!anoAberto(aid)) return "trancado"; return lerAno(aid).sit; }
const chipSit = s => `<span class="sit sit-${s}">${sitTexto(s).toUpperCase()}</span>`;
const aulasDoCurso = cid => CURSO[cid].anoIds.flatMap(a => ANO[a].bims.flatMap(b => BIM[b].aulas));
const nomeAula = id => { const a = AULA[id]; return a ? a.t : id; };
function rotuloBim(bid){ const B = BIM[bid]; return `${CURSO[B.curso].nome} · ${ord(B.n)} ano · ${ord(B.b)} bimestre`; }

/* ================= exercícios: aulas, práticas e exercícios de prova ================= */
/* ref: "a:js14" (aula), "p:fp1-1" (prática), "x:xts1" (exercício só da prova) */
function exercicio(ref){
  const t = ref[0], id = ref.slice(2);
  if (t === "a") {
    const A = AULA[id]; if (!A) return null;
    if (A.tipo === "js") return {langs: ["js"], fixo: L[A.i], t: A.t};
    if (A.tipo === "py") return {langs: ["py"], fixo: LP[A.i], t: A.t};
    if (A.tipo === "fund") return {langs: ["js", "py"], ex: A.obj.ex, t: A.t};
    if (A.tipo === "pn") return {langs: ["py"], ex: Object.assign({tela: A.obj.tela, setas: A.obj.setas, anim: A.obj.anim}, A.obj.ex), t: A.t};
    return null;
  }
  const x = t === "p" ? PRAT[id] : EXTRA[id]; if (!x) return null;
  return {langs: ["js", "py"].filter(l => x[l]), ex: x, t: x.t};
}
const roda = ref => { const X = exercicio(ref); return !!X && !(X.fixo && X.fixo.tipo === "quiz"); };
function fimDe(ex, lang){
  const fns = ex.fn || [], fim = pick(ex.fim, lang);
  if (!fns.length && !fim) return "";
  if (lang === "py") {
    const partes = fns.map(f => { const n = f.py; return `([${n}(*__c[0]) for __c in __import__("json").loads(${JSON.stringify(JSON.stringify(f.casos))})] if callable(globals().get("${n}")) else None)`; });
    return `{"fn": [${partes.join(", ")}], "fim": (${fim || "None"})}`;
  }
  const partes = fns.map(f => { const n = f.js; return `(typeof ${n} === "function" ? ${JSON.stringify(f.casos)}.map(__c => { try { return ${n}(...__c[0]); } catch(__e) { return "__erro"; } }) : null)`; });
  return `return {fn: [${partes.join(", ")}], fim: (() => { ${fim || "return null;"} })()};`;
}
function checar(ex, lang, x){
  const pk = v => pick(v, lang);
  if (x.ret && typeof x.ret === "object" && x.ret.__erro) return false;
  const out = (x.out || []).map(s => String(s).replace(/\s+$/, ""));
  while (out.length && out[out.length - 1] === "") out.pop();
  const code = x.code || "";
  const linhas = pk(ex.linhas); if (linhas && !eq(out, linhas.map(String))) return false;
  const tem = pk(ex.tem); if (tem && !tem.every(t => out.some(l => l.includes(String(t))))) return false;
  const temRe = pk(ex.temRe); if (temRe && !temRe.every(re => out.some(l => re.test(l)))) return false;
  const mn = pk(ex.min); if (mn && out.length < mn) return false;
  let cod = pk(ex.cod); if (cod) { if (!Array.isArray(cod)) cod = [cod]; if (!cod.every(re => re.test(code))) return false; }
  const sem = pk(ex.semCod); if (sem && sem.test(code)) return false;
  const fns = ex.fn || [];
  if (fns.length || pk(ex.fim)) {
    const r = x.ret; if (!r || typeof r !== "object") return false;
    for (let k = 0; k < fns.length; k++) { const res = r.fn && r.fn[k]; if (!Array.isArray(res)) return false; if (!fns[k].casos.every((c, j) => eq(res[j], c[1]))) return false; }
    if (pk(ex.fim) && !eq(r.fim, pk(ex.espera))) return false;
  }
  if (ex.extra) { try { if (!ex.extra(x)) return false; } catch(e) { return false; } }
  return true;
}
function montarRunner(ref, lang){
  const X = exercicio(ref);
  if (!X) return {};
  if (X.fixo) return X.fixo;
  if (!X.langs.includes(lang)) lang = X.langs[0];
  const ex = X.ex, base = ex[lang] || {};
  return {lang: lang === "py" ? "py" : undefined, idioma: lang, tela: ex.tela, setas: ex.setas, anim: ex.anim, ent: ex.ent, fim: fimDe(ex, lang), c: base.c || "", r: base.r || "", dica: base.dica || ex.dica || "", d: ex.d, t: X.t, ok: x => checar(ex, lang, x)};
}
function respostaDe(ref, lang){ const r = montarRunner(ref, lang); return r.r || ""; }

/* ================= perguntas ================= */
function htmlPergunta(q, n, nome, extraLegend){
  const lang = E.lang, txt = q.p || "O que aparece na saída?";
  const cod = pick(q.cod, lang);
  return `<legend>${n}. ${q.s && q.p ? q.p + " O que aparece na saída?" : txt}${extraLegend || ""}</legend>${cod ? `<pre class="q-cod"><code>${esc(cod)}</code></pre>` : ""}`;
}
const opcoes = q => pick(q.o, E.lang) || [];
const textoOpcao = (q, j) => q.escO ? esc(opcoes(q)[j]) : opcoes(q)[j];

/* ================= o laboratório no modo escola ================= */
let AT = null, RUN = null;
function licao(){ return RUN || {}; }
function chaveCod(){ return AT ? AT.chave + ":" + (RUN && RUN.idioma ? RUN.idioma : (RUN && RUN.lang === "py" ? "py" : "js")) : ""; }
function idiomaPara(ref){ const X = exercicio(ref); if (!X) return "js"; return X.langs.includes(E.lang) ? E.lang : X.langs[0]; }

function abrirLab(at){
  entrarModo("escola");
  AT = at;
  document.body.dataset.esc = at.kind;
  RUN = montarRunner(at.ref, idiomaPara(at.ref));
  const X = exercicio(at.ref), quiz = RUN.tipo === "quiz";
  pararTudo(); limparTela();
  if (raiz) { try { raiz.unmount(); } catch(e) {} raiz = null; }
  if (quiz) { $("labCodigo").hidden = true; $("quiz").hidden = false; montarQuiz(); }
  else {
    prepararLab(RUN, "");
    carregarEditor();
  }
  $("aviso").textContent = ""; $("aviso").className = ""; $("extra").innerHTML = ""; $("testeRapido").innerHTML = "";
  const prova = at.kind === "provaex";
  $("trilhaLab").hidden = prova; $("navLicoes").hidden = prova;
  return X;
}
function carregarEditor(){
  const salvo = E.cod[chaveCod()];
  $("codigo").value = salvo ?? RUN.c ?? "";
  const lingua = RUN.lang === "py" ? "Python" : RUN.tipo === "react" ? "React (JSX)" : RUN.tipo === "3d" ? "3D" : "TypeScript/JavaScript";
  $("rotulo").textContent = (AT.kind === "provaex" ? "prova" : AT.kind === "pratica" ? "prática" : "aula") + " · " + lingua;
  $("tela").hidden = !RUN.tela; $("setas").hidden = !RUN.setas;
  $("entradas").value = E.ent[chaveCod()] ?? (RUN.ent || "");
  conferirCaixaEntradas();
  $("saida").innerHTML = `<span class="vazio">${RUN.lang === "py" && !PyMotor.carregado ? "Aperte RODAR. Na primeira vez o Python demora uns segundos para carregar." : "Aperte RODAR para ver o que o código faz."}</span>`;
}
function trocarIdioma(lang){
  if (!AT || !["js", "py"].includes(lang)) return;
  E.lang = lang; salvar();
  const X = exercicio(AT.ref); if (!X || !X.langs.includes(lang)) return;
  pararTudo(); limparTela();
  RUN = montarRunner(AT.ref, lang);
  prepararLab(RUN, "");
  carregarEditor();
  for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  if (AT.kind === "aula") desenharTeste();
}
const escolhaIdioma = ref => { const X = exercicio(ref); if (!X || X.langs.length < 2) return ""; const l = idiomaPara(ref);
  return `<div class="escolha-ling" role="group" aria-label="Em qual linguagem escrever"><span>Escrever em:</span><button class="bt peq" data-lang="js" aria-pressed="${l === "js"}">TYPESCRIPT / JAVASCRIPT</button><button class="bt peq" data-lang="py" aria-pressed="${l === "py"}">PYTHON</button></div>`; };

/* a explicação das aulas de Fundamentos: texto e código com abas (TypeScript, Python, Java, C++) */
const ABAS = [["ts", "TypeScript"], ["py", "Python"], ["java", "Java"], ["cpp", "C++"]];
function htmlAbas(o){
  const sel = ABAS.some(a => a[0] === E.aba) ? E.aba : "ts";
  return `<div class="abas"><div class="abas-bt" role="tablist" aria-label="Linguagem do exemplo">${ABAS.filter(a => o[a[0]]).map(([k, n]) => `<button role="tab" data-aba="${k}" aria-selected="${k === sel}">${n}</button>`).join("")}</div>${ABAS.filter(a => o[a[0]]).map(([k]) => `<pre data-painel="${k}" ${k === sel ? "" : "hidden"}><code>${esc(o[k])}</code></pre>`).join("")}</div>`;
}
function htmlExplicacao(h){ return (Array.isArray(h) ? h : [h]).map(p => typeof p === "string" ? p : htmlAbas(p)).join(""); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-aba]"); if (!b) return;
  E.aba = b.dataset.aba; salvar();
  for (const g of document.querySelectorAll(".abas")) {
    const tem = g.querySelector(`[data-painel="${E.aba}"]`); if (!tem) continue;
    for (const t of g.querySelectorAll("[data-aba]")) t.setAttribute("aria-selected", String(t.dataset.aba === E.aba));
    for (const p of g.querySelectorAll("[data-painel]")) p.hidden = p.dataset.painel !== E.aba;
  }
});

function faixaBim(bid, atualId, lista, prefixo){
  const B = BIM[bid], feitos = lista.filter(id => prefixo === "#aula-" ? aulaFeita(id) : pratFeita(id)).length;
  $("labMigalha").innerHTML = `<a href="#trilha">TRILHA</a> <span aria-hidden="true">›</span> <a href="#curso-${B.curso}">${esc(CURSO[B.curso].nome.toUpperCase())}</a> <span aria-hidden="true">›</span> <a href="#ano-${B.ano}">${ord(B.n)} ANO</a> <span aria-hidden="true">›</span> <a href="#bimestre-${bid}">${ord(B.b)} BIMESTRE</a> <span class="conta">${prefixo === "#aula-" ? "aulas" : "prática"}: ${feitos} de ${lista.length}</span>`;
  $("trilha").innerHTML = lista.map((id, k) => { const f = prefixo === "#aula-" ? aulaFeita(id) : pratFeita(id), t = prefixo === "#aula-" ? nomeAula(id) : PRAT[id].t;
    return `<button class="${f ? "feito" : ""} ${id === atualId ? "atual" : ""}" data-ir="${prefixo}${id}" title="${esc(t)}" aria-label="${prefixo === "#aula-" ? "Aula" : "Prática"} ${k + 1}: ${esc(t)}${f ? " (feita)" : ""}" ${id === atualId ? 'aria-current="page"' : ""}>${k + 1}</button>`; }).join("");
  $("barra").style.width = (100 * feitos / Math.max(1, lista.length)) + "%";
}
function navBotoes(lista, id, prefixo, bid){
  const k = lista.indexOf(id), nome = prefixo === "#aula-" ? "AULA" : "PRÁTICA";
  $("ant").disabled = k <= 0; $("ant").textContent = nome + " ANTERIOR"; $("ant").dataset.ir = k > 0 ? prefixo + lista[k - 1] : "";
  $("prox").disabled = false;
  if (k < lista.length - 1) { $("prox").textContent = "PRÓXIMA " + nome; $("prox").dataset.ir = prefixo + lista[k + 1]; }
  else { $("prox").textContent = "VOLTAR AO BIMESTRE"; $("prox").dataset.ir = "#bimestre-" + bid; }
}

/* ---------- abrir uma AULA ---------- */
function abrirAula(id){
  const A = AULA[id];
  if (!A || !A.bim) return false;
  E.cursoAtual = BIM[A.bim].curso; salvar();
  const B = BIM[A.bim], k = B.aulas.indexOf(id);
  abrirLab({kind: "aula", id, ref: "a:" + id, chave: "a:" + id, bim: A.bim});
  const quiz = RUN.tipo === "quiz";
  let corpo;
  if (A.tipo === "fund") corpo = htmlExplicacao(A.obj.h) + `<div class="desafio"><h3>Exercício</h3><p>${A.obj.ex.d}</p>${escolhaIdioma("a:" + id)}</div>`;
  else if (A.tipo === "pn") corpo = A.obj.h + `<div class="desafio"><h3>Exercício</h3><p>${A.obj.ex.d}</p></div>`;
  else corpo = A.obj.h + (quiz ? "" : `<div class="desafio"><h3>Exercício</h3><p>${A.obj.d}</p></div>`) + (A.tipo === "js" ? cartaoVisitas(A.i + 1) : "");
  $("texto").innerHTML = `<div class="num">${esc(rotuloBim(A.bim).toUpperCase())} · AULA ${k + 1} DE ${B.aulas.length}${aulaFeita(id) ? ' · <span class="feita">FEITA</span>' : ""}</div><h2>${esc(A.t)}</h2>${corpo}`;
  faixaBim(A.bim, id, B.aulas, "#aula-");
  navBotoes(B.aulas, id, "#aula-", A.bim);
  desenharTeste();
  if (location.hash !== "#aula-" + id) history.replaceState(null, "", "#aula-" + id);
  if (RUN.tipo === "react") carregarLibs().catch(() => {});
  if (RUN.tipo === "3d") carregarThree().catch(() => {});
  return true;
}
/* ---------- abrir uma PRÁTICA ---------- */
function abrirPratica(id){
  const p = PRAT[id], bid = BIMS_LISTA.find(B => B.praticas.includes(id));
  if (!p || !bid) return false;
  const B = bid, k = B.praticas.indexOf(id);
  abrirLab({kind: "pratica", id, ref: "p:" + id, chave: "p:" + id, bim: B.id});
  const st = E.praticas[id] || {};
  $("texto").innerHTML = `<div class="num">${esc(rotuloBim(B.id).toUpperCase())} · PRÁTICA ${k + 1} DE ${B.praticas.length}${pratFeita(id) ? ' · <span class="feita">FEITA</span>' : ""}</div><h2>${esc(p.t)}</h2>
  <p class="sem">Prática é sem explicação e sem resposta pronta: só você e o código. Cada RODAR que não cumpre o pedido conta como um erro. Nota: 10 menos os erros (no mínimo 5). A dica abre depois de 3 erros.</p>
  <div class="desafio"><h3>O pedido</h3><p>${p.d}</p>${escolhaIdioma("p:" + id)}</div>
  <p class="nota-pratica">${pratFeita(id) ? `Feita com ${st.err || 0} erro(s). Nota da prática: <b>${nf(notaPratica(id))}</b>.` : `Erros até agora: <b>${st.err || 0}</b>.`}</p>`;
  faixaBim(B.id, id, B.praticas, "#pratica-");
  navBotoes(B.praticas, id, "#pratica-", B.id);
  if (location.hash !== "#pratica-" + id) history.replaceState(null, "", "#pratica-" + id);
  return true;
}

/* ---------- conferir (chamado pelo motor quando o modo é escola) ---------- */
async function conferir(x){
  if (!AT) return;
  const at = AT, run = RUN, av = $("aviso");
  let ok = false;
  try { ok = run.tipo === "quiz" ? x.certas === run.q.length : !!(await run.ok(x)); } catch(e) {}
  if (AT !== at || MODO !== "escola") return;
  if (at.kind === "aula") {
    if (ok) {
      const novo = !aulaFeita(at.id);
      if (novo) E.aulas[at.id] = {f: agora()}; else if (E.aulas[at.id].leg) E.aulas[at.id] = {f: agora()};
      salvar(); faixaBim(at.bim, at.id, BIM[at.bim].aulas, "#aula-");
      document.dispatchEvent(new Event("progresso"));
      if (novo && typeof checarRevisao === "function") checarRevisao();
      av.className = "aviso ok"; av.textContent = testeFeito(at.id) ? "Exercício cumprido! Aula feita. Pode ir para a próxima aula." : "Exercício cumprido! Agora faça o TESTE RÁPIDO logo abaixo.";
    } else { av.className = "aviso nao"; av.textContent = "O código rodou, mas o exercício ainda não foi cumprido. Leia o pedido de novo ou peça uma DICA."; }
  } else if (at.kind === "pratica") {
    const st = E.praticas[at.id] || (E.praticas[at.id] = {err: 0});
    if (ok) {
      if (!st.ok) st.ok = agora();
      salvar(); faixaBim(at.bim, at.id, BIM[at.bim].praticas, "#pratica-");
      document.dispatchEvent(new Event("progresso"));
      av.className = "aviso ok"; av.textContent = `Prática cumprida! Nota: ${nf(notaPratica(at.id))} (${st.err} erro(s)).`;
    } else {
      if (!st.ok) st.err = (st.err || 0) + 1;
      salvar();
      av.className = "aviso nao"; av.textContent = st.ok ? "Desta vez não cumpriu o pedido, mas a prática já está feita (a nota não muda)." : `Ainda não cumpriu o pedido. Erros: ${st.err}.${st.err >= 3 ? " A DICA já está liberada." : ""}`;
    }
    const n = document.querySelector(".nota-pratica"); if (n) n.innerHTML = pratFeita(at.id) ? `Feita com ${st.err || 0} erro(s). Nota da prática: <b>${nf(notaPratica(at.id))}</b>.` : `Erros até agora: <b>${st.err || 0}</b>.`;
  } else if (at.kind === "provaex") {
    const s = estDe(at.escopo), p = s.prova;
    if (!p || p.id !== at.provaId) return;
    p.cod[at.k].ok = ok; p.cod[at.k].lang = run.idioma || (run.lang === "py" ? "py" : "js");
    salvar();
    av.className = ok ? "aviso ok" : "aviso nao";
    av.textContent = ok ? "Conferido: o exercício está certo. Volte para a prova quando quiser." : "Conferido: ainda não está certo. Você pode arrumar e rodar de novo até entregar a prova.";
  }
}
function dica(){
  if (!AT) return;
  if (AT.kind === "provaex") return;
  if (AT.kind === "pratica") { const st = E.praticas[AT.id] || {}; if (!st.ok && (st.err || 0) < 3) { $("extra").innerHTML = `<div class="dica trancada">A dica abre depois de 3 erros. Você tem ${st.err || 0}.</div>`; return; } }
  $("extra").innerHTML = `<div class="dica"><b>Dica:</b> ${esc(RUN.dica || "Leia o pedido de novo, devagar.")}</div>`;
}
function verResposta(){
  if (!AT || AT.kind !== "aula") return;
  const r = RUN.r || "";
  $("extra").innerHTML = `<div class="resp"><pre>${esc(r)}</pre><button id="usar">USAR ESTA RESPOSTA</button></div>`;
  $("usar").onclick = () => { $("codigo").value = r; E.cod[chaveCod()] = r; salvar(); conferirCaixaEntradas(); rodar(); };
}
function zerar(){ if (!AT) return; delete E.cod[chaveCod()]; delete E.ent[chaveCod()]; salvar(); carregarEditor(); }
function guardarCodigo(v){ if (!AT) return; E.cod[chaveCod()] = v; salvar(); }
function guardarEntradas(v){ if (!AT) return; E.ent[chaveCod()] = v; salvar(); }
function nomeCaderno(){
  if (!AT || AT.kind === "provaex") return null;
  const tipo = RUN.lang === "py" ? "py" : RUN.tipo === "react" || RUN.tipo === "3d" ? RUN.tipo : "js";
  return {nome: (AT.kind === "aula" ? "Aula: " + nomeAula(AT.id) : "Prática: " + PRAT[AT.id].t), tipo};
}
const quizEst = () => ({quiz: E.quiz, atual: AT ? AT.id : "_"});

/* ---------- o TESTE RÁPIDO no fim da aula ---------- */
let trResp = {};
function desenharTeste(fb){
  const el = $("testeRapido"); if (!AT || AT.kind !== "aula") { el.innerHTML = ""; return; }
  const ids = testeDe(AT.id);
  if (!ids.length) { el.innerHTML = ""; return; }
  const t = E.testes[AT.id];
  el.innerHTML = `<section class="teste-rapido" aria-labelledby="trTit"><h3 id="trTit">Teste rápido</h3>
  <p class="sem">${ids.length} pergunta${ids.length > 1 ? "s" : ""}. Entra na média do bimestre (testes = 15%). Vale a nota da primeira vez que você confere.${t ? ` <b>A sua nota: ${nf(t.nota)}</b> (${t.acertos} de ${t.total} na primeira vez).` : ""}</p>
  <form id="trForm">${ids.map((qid, k) => { const q = Q[qid], f = fb && fb[k];
    return `<fieldset class="rq">${htmlPergunta(q, k + 1)}${opcoes(q).map((o, j) => `<label><input type="radio" name="tq${k}" value="${j}" ${trResp[qid] === j ? "checked" : ""}><span>${textoOpcao(q, j)}</span></label>`).join("")}${f ? `<p class="fb ${f.ok ? "certo" : "errado"}">${f.ok ? "Certo! " + q.e : "Não era essa. A certa é: " + textoOpcao(q, q.c) + ". " + q.e}</p>` : ""}</fieldset>`; }).join("")}
  <button type="submit" class="bt pri">CONFERIR O TESTE</button><p class="msg" id="trMsg" role="status"></p></form></section>`;
}
document.addEventListener("change", e => {
  const r = e.target.closest("#trForm input[type=radio]"); if (!r || !AT) return;
  trResp[testeDe(AT.id)[+r.name.slice(2)]] = +r.value;
});
document.addEventListener("submit", e => {
  if (e.target.id !== "trForm" || !AT) return;
  e.preventDefault();
  const ids = testeDe(AT.id), falta = ids.filter(q => trResp[q] === undefined).length;
  if (falta) { $("trMsg").className = "msg erro"; $("trMsg").textContent = falta === 1 ? "Falta responder 1 pergunta." : `Faltam ${falta} perguntas.`; return; }
  const fb = ids.map(qid => ({ok: trResp[qid] === Q[qid].c}));
  const acertos = fb.filter(f => f.ok).length, primeira = !E.testes[AT.id];
  if (primeira) {
    E.testes[AT.id] = {nota: r1(10 * acertos / ids.length), acertos, total: ids.length, quando: agora()};
    ids.forEach((qid, k) => { if (!fb[k].ok) E.erros[qid] = (E.erros[qid] || 0) + 1; });
    salvar(); document.dispatchEvent(new Event("progresso"));
  }
  desenharTeste(fb);
  const m = $("trMsg"); m.className = "msg " + (acertos === ids.length ? "ok" : "erro");
  m.textContent = primeira ? `Você acertou ${acertos} de ${ids.length}. Nota do teste: ${nf(E.testes[AT.id].nota)}.${aulaFeita(AT.id) ? "" : " Falta cumprir o exercício da aula."}` : `Você acertou ${acertos} de ${ids.length}. (Treino: a nota continua a da primeira vez.)`;
});

/* ================= REVISÃO, PROVA e RECUPERAÇÃO ================= */
const ehFinal = esc0 => !!ANO[esc0];
const estDe = esc0 => ehFinal(esc0) ? estAno(esc0) : estBim(esc0);
const bimsDe = esc0 => ehFinal(esc0) ? ANO[esc0].bims : [esc0];
const perguntasDasAulas = bids => bids.flatMap(b => BIM[b].aulas.flatMap(a => AULA[a].qs));
const bancoDe = bids => bids.flatMap(b => BIM[b].banco);
const codigosDe = bids => bids.flatMap(b => BIM[b].aulas.map(a => "a:" + a).filter(roda).concat(BIM[b].extras.map(x => "x:" + x)));
const prontoParaRevisao = bid => infoBim(bid).pronto;

function gerarRevisao(esc0, rec){
  const s = estDe(esc0), bids = bimsDe(esc0);
  const vistas = new Set(s.usadas || []);
  const ultimas = new Set(rec && s.ultima ? s.ultima.erradas || [] : []);
  const cand = perguntasDasAulas(bids).concat(bancoDe(bids).filter(q => vistas.has(q)));
  const peso = q => (E.erros[q] || 0) * 2 + (ultimas.has(q) ? 6 : 0) + Math.random();
  const mc = cand.map(q => [peso(q), q]).sort((a, b) => b[0] - a[0]).slice(0, 5).map(z => z[1]);
  const prats = bids.flatMap(b => BIM[b].praticas).filter(p => E.praticas[p] && E.praticas[p].err > 0).sort((a, b) => E.praticas[b].err - E.praticas[a].err).slice(0, 3).map(p => "p:" + p);
  const cods = [...ultimas].filter(x => /^[apx]:/.test(x));
  return {rec: !!rec, mc: mc.map(id => ({id, ord: embaralha(opcoes(Q[id]).map((_, j) => j)), ok: false, tent: 0, r: null})), cod: [...new Set(prats.concat(cods))].slice(0, 4).map(ref => ({ref, visto: false})), ok: false};
}
function revisaoOk(rv){ return !!rv && rv.mc.every(i => i.ok) && rv.cod.every(c => c.visto); }

function gerarProva(esc0){
  const s = estDe(esc0), final = ehFinal(esc0), bids = bimsDe(esc0);
  const nMC = final ? 10 : 6, nCod = 2;
  const usadas = new Set(s.usadas || []);
  const escolher = (lista, n) => { const novos = embaralha(lista.filter(x => !usadas.has(x))), velhos = embaralha(lista.filter(x => usadas.has(x))); return novos.concat(velhos).slice(0, n); };
  let mc;
  if (final) {
    mc = [];
    const porBim = bids.map(b => escolher(BIM[b].banco.concat(perguntasDasAulas([b])), nMC));
    for (let k = 0; mc.length < nMC && k < nMC; k++) for (const l of porBim) if (l[k] && mc.length < nMC && !mc.includes(l[k])) mc.push(l[k]);
  } else {
    const banco = escolher(bancoDe(bids), nMC);
    mc = banco.filter(q => !usadas.has(q));
    if (mc.length < nMC) { const resto = escolher(perguntasDasAulas(bids), nMC).filter(q => !mc.includes(q) && !usadas.has(q)); mc = mc.concat(resto).slice(0, nMC); }
    if (mc.length < nMC) mc = mc.concat(banco.concat(escolher(perguntasDasAulas(bids), nMC)).filter(q => !mc.includes(q))).slice(0, nMC);
  }
  let cods;
  if (final) { cods = []; const porBim = embaralha(bids).map(b => escolher(codigosDe([b]), 2)); for (let k = 0; k < 2 && cods.length < nCod; k++) for (const l of porBim) if (l[k] && cods.length < nCod && !cods.includes(l[k])) cods.push(l[k]); }
  else cods = escolher(codigosDe(bids), nCod);
  const p = {id: "p" + agora().toString(36) + Math.random().toString(36).slice(2, 5), escopo: esc0, rec: s.sit === "recuperacao", inicio: agora(), dur: (final ? 30 : 20) * MIN,
    mc: embaralha(mc).map(id => ({id, ord: embaralha(opcoes(Q[id]).map((_, j) => j)), r: null})), cod: cods.map(ref => ({ref, ok: null, lang: idiomaPara(ref)}))};
  s.usadas = [...new Set((s.usadas || []).concat(mc, cods))];
  return p;
}
function corrigir(p){
  let pts = 0, max = 0; const erradas = [], detalhe = [];
  for (const it of p.mc) { max += 1; const q = Q[it.id], ok = it.r === q.c; if (ok) pts += 1; else { erradas.push(it.id); E.erros[it.id] = (E.erros[it.id] || 0) + 1; } detalhe.push({id: it.id, r: it.r, ok}); }
  for (const c of p.cod) { max += 2; if (c.ok) pts += 2; else erradas.push(c.ref); detalhe.push({ref: c.ref, ok: !!c.ok}); }
  return {nota: max ? r1(10 * pts / max) : 0, pts, max, erradas, detalhe};
}

function provaAtiva(){
  for (const [id, s] of Object.entries(E.bims)) if (s && s.prova) return {escopo: id, s};
  for (const [id, s] of Object.entries(E.anos)) if (s && s.prova) return {escopo: id, s};
  return null;
}
/* entregar: corrige, calcula a média e decide o que acontece */
function entregar(esc0){
  const s = estDe(esc0), p = s.prova; if (!p) return;
  const c = corrigir(p), final = ehFinal(esc0), quando = agora();
  let res;
  if (!final) {
    const m = calcMedia(esc0, c.nota);
    if (!p.rec) {
      s.notaProva = c.nota;
      s.hist.push({tipo: "prova", nota: c.nota, media: m.media, quando});
      if (m.media >= 7) { s.sit = "aprovado"; s.nota = m.media; s.media = m.media; s.calc = m.texto; res = "aprovado"; }
      else { s.sit = "recuperacao"; s.media = m.media; s.calc = m.texto; res = "recuperacao"; }
    } else {
      s.notaRec = c.nota;
      s.hist.push({tipo: "rec", nota: c.nota, media: m.media, quando});
      if (m.media >= 7) { s.sit = "aprovado"; s.nota = Math.min(7, m.media); s.media = m.media; s.calc = m.texto + ` (na recuperação, a nota do bimestre fica no máximo 7: ${nf(s.nota)})`; res = "aprovado"; }
      else res = "repete";
    }
  } else {
    const m = calcMediaAno(esc0, c.nota);
    if (!p.rec) {
      s.notaFinal = c.nota; s.hist.push({tipo: "final", nota: c.nota, media: m.media, quando});
      if (m.media >= 7) { s.sit = "aprovado"; s.nota = m.media; s.calc = m.texto; res = "aprovado"; }
      else { s.sit = "recuperacao"; s.media = m.media; s.calc = m.texto; res = "recuperacao"; }
    } else {
      s.notaRec = c.nota; s.hist.push({tipo: "recfinal", nota: c.nota, media: m.media, quando});
      if (m.media >= 7) { s.sit = "aprovado"; s.nota = Math.min(7, m.media); s.calc = m.texto + ` (na recuperação final, a nota do ano fica no máximo 7: ${nf(s.nota)})`; res = "aprovado"; }
      else res = "repete";
    }
  }
  s.ultima = {nota: c.nota, rec: p.rec, final, erradas: c.erradas, detalhe: c.detalhe, quando, res, calc: s.calc, mediaTentativa: null, visto: false};
  s.prova = null;
  if (res === "recuperacao") s.rev = gerarRevisao(esc0, true);
  if (res === "repete") { if (final) repetirAno(esc0); else repetirBimestre(esc0); s.ultima.res = "repete"; }
  if (res === "aprovado" && final) {
    const A = ANO[esc0];
    E.diplomas.push({curso: A.curso, ano: A.n, anoNome: A.nome, cursoNome: CURSO[A.curso].nome, nota: s.nota, data: new Date().toLocaleDateString("pt-BR"), quando});
    s.diploma = E.diplomas.length - 1;
  }
  salvar(); pararCronometro();
  document.dispatchEvent(new Event("progresso"));
}
function limparAulas(aulas, praticas){
  for (const a of aulas) { delete E.aulas[a]; delete E.testes[a]; delete E.quiz[a]; for (const k of Object.keys(E.cod)) if (k.startsWith("a:" + a + ":")) delete E.cod[k]; }
  for (const p of praticas) { delete E.praticas[p]; for (const k of Object.keys(E.cod)) if (k.startsWith("p:" + p + ":")) delete E.cod[k]; }
}
function repetirBimestre(bid){
  const B = BIM[bid], s = estBim(bid);
  limparAulas(B.aulas, B.praticas);
  s.hist.push({tipo: "repetiu", quando: agora()});
  s.tent = (s.tent || 0) + 1; s.sit = "repetindo"; s.rev = null; s.prova = null;
  delete s.notaProva; delete s.notaRec; delete s.media; delete s.nota; delete s.calc;
}
function repetirAno(aid){
  const s = estAno(aid);
  for (const b of ANO[aid].bims) { repetirBimestre(b); const sb = estBim(b); sb.ultima = null; sb.hist[sb.hist.length - 1].tipo = "repetiuAno"; }
  s.hist.push({tipo: "repetiu", quando: agora()});
  s.tent = (s.tent || 0) + 1; s.sit = "repetindo"; s.rev = null;
  delete s.notaFinal; delete s.notaRec; delete s.media; delete s.nota; delete s.calc;
}
/* pode começar a prova? */
function podeProva(esc0){
  if (ehFinal(esc0)) {
    const A = ANO[esc0], s = lerAno(esc0);
    if (!anoAberto(esc0) || s.sit === "aprovado") return false;
    if (!A.bims.every(bimAprovado)) return false;
    if (s.sit === "recuperacao") return revisaoOk(s.rev);
    return true;
  }
  const s = lerBim(esc0);
  if (!bimAberto(esc0) || s.sit === "aprovado" || !prontoParaRevisao(esc0)) return false;
  return revisaoOk(s.rev);
}

/* ---------- o cronômetro ---------- */
let tique = null;
const T = {semTempo: false};
function restante(p){ return p.inicio + p.dur - agora(); }
function mmss(ms){ ms = Math.max(0, ms); const m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000); return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0"); }
function atualizarCronometro(){
  const at = provaAtiva(), el = $("cronometro");
  if (!at) { el.hidden = true; return; }
  const ms = restante(at.s.prova);
  el.hidden = false;
  el.innerHTML = `<span>PROVA</span> <b>${mmss(ms)}</b>`;
  el.classList.toggle("pouco", ms < 3 * MIN);
  el.setAttribute("aria-label", "Tempo da prova: " + mmss(ms));
  if (ms <= 0 && !T.semTempo) {
    const esc0 = at.escopo;
    entregar(esc0);
    if (MODO === "escola") pararTudo();
    irPara("#prova-" + (ehFinal(esc0) ? esc0 + "-final" : esc0));
  }
}
function iniciarCronometro(){ if (!tique) tique = setInterval(atualizarCronometro, 1000); atualizarCronometro(); }
function pararCronometro(){ if (tique) { clearInterval(tique); tique = null; } $("cronometro").hidden = true; }
if (provaAtiva()) iniciarCronometro();

/* ================= as PÁGINAS da escola (montadas em #vEscola) ================= */
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const barra = (a, b) => `<div class="mini-barra" role="img" aria-label="${a} de ${b}"><i style="width:${pct(a, b)}%"></i></div>`;
const migalha = partes => `<div class="migalha">${partes.map(p => p[1] ? `<a href="${p[1]}">${esc(p[0])}</a>` : esc(p[0])).join(' <span aria-hidden="true">›</span> ')}</div>`;
const tela = html => { $("vEscola").innerHTML = html; };

/* o próximo passo de um curso (ou do curso atual) */
function proximoPasso(cid){
  cid = cid || E.cursoAtual || "fund";
  const c = CURSO[cid]; if (!c || c.breve) return null;
  for (const aid of c.anoIds) {
    if (!anoAberto(aid)) return {href: "#curso-" + cid, titulo: "ABRE DEPOIS DO 1º ANO", sub: "Termine Fundamentos primeiro"};
    if (anoAprovado(aid)) continue;
    const A = ANO[aid], sa = lerAno(aid);
    if (A.bims.every(bimAprovado)) return {href: sa.sit === "recuperacao" && !revisaoOk(sa.rev) ? "#revisao-" + aid + "-final" : "#prova-" + aid + "-final", titulo: sa.sit === "recuperacao" ? "RECUPERAÇÃO FINAL" : "PROVA FINAL DO ANO", sub: `${c.nome} · ${ord(A.n)} ano`};
    for (const bid of A.bims) {
      if (bimAprovado(bid)) continue;
      if (!bimAberto(bid)) break;
      const B = BIM[bid], s = lerBim(bid), lbl = `${c.nome} · ${ord(B.n)} ano · ${ord(B.b)} bimestre`;
      const aula = B.aulas.find(a => !aulaFeita(a) || !testeFeito(a));
      if (aula) return {href: "#aula-" + aula, titulo: "CONTINUAR", sub: lbl + " · " + nomeAula(aula)};
      const pr = B.praticas.find(p => !pratFeita(p));
      if (pr) return {href: "#pratica-" + pr, titulo: "PRÁTICA", sub: lbl + " · " + PRAT[pr].t};
      if (!revisaoOk(s.rev)) return {href: "#revisao-" + bid, titulo: s.sit === "recuperacao" ? "REVISÃO DA RECUPERAÇÃO" : "REVISÃO ANTES DA PROVA", sub: lbl};
      return {href: "#prova-" + bid, titulo: s.sit === "recuperacao" ? "PROVA DE RECUPERAÇÃO" : "PROVA DO BIMESTRE", sub: lbl};
    }
  }
  return {href: "#curso-" + cid, titulo: "CURSO COMPLETO", sub: c.nome};
}
function contaCurso(cid){ const a = aulasDoCurso(cid); return {f: a.filter(aulaFeita).length, t: a.length}; }
function linhaAno(aid){
  const A = ANO[aid], s = sitAno(aid), la = lerAno(aid);
  const fazer = A.bims.filter(bimAprovado).length;
  const txt = s === "breve" ? "em breve" : s === "trancado" ? "trancado" : s === "aprovado" ? `aprovado · nota ${nf(la.nota)}` : `${sitTexto(s)} · ${fazer} de 4 bimestres`;
  return `<li><a href="#ano-${aid}"><span>${ord(A.n)} ano: ${esc(A.nome)}</span><small>${txt}</small></a></li>`;
}
function cartaoCurso(c){
  const anos = c.anoIds.map(linhaAno).join("");
  if (c.breve) return `<article class="curso breve" aria-label="${esc(c.nome)}: em breve"><span class="etapa">EM BREVE · ${c.anoIds.length} ANOS PREPARADOS</span><h3>${esc(c.nome)}</h3><p class="sub">${esc(c.sub)}</p><p>${esc(c.ensina)}</p>
    <ul class="curso-partes">${anos}</ul><div class="linha-bt"><a class="bt" href="#curso-${c.id}">VER OS ANOS</a></div></article>`;
  const n = contaCurso(c.id), aberto = anoAberto(c.anoIds[0]), p = proximoPasso(c.id), aqui = E.cursoAtual === c.id;
  return `<article class="curso ${aqui ? "agora" : ""}" aria-labelledby="tc-${c.id}">
    <span class="etapa">${c.id === "fund" ? "1º ANO DE TODOS OS CURSOS" : "CURSO · " + c.anoIds.map(a => ord(ANO[a].n)).join(", ") + " ANO"}${aqui ? " · VOCÊ ESTÁ AQUI" : ""}</span>
    <h3 id="tc-${c.id}">${esc(c.nome)}</h3><p class="sub">${esc(c.sub)}</p><p>${esc(c.ensina)}</p>
    <span class="quanto">${n.f} de ${n.t} aulas feitas</span>${barra(n.f, n.t)}
    <ul class="curso-partes">${anos}</ul>
    <div class="linha-bt">${aberto && p ? `<a class="bt pri" href="${p.href}">${p.titulo === "CURSO COMPLETO" ? "VER O CURSO" : n.f ? "CONTINUAR" : "COMEÇAR"}<span class="so-leitor"> ${esc(c.nome)}</span></a>` : `<span class="trancado-txt">Abre quando você passar no 1º ano (Fundamentos).</span>`}<a class="bt" href="#curso-${c.id}">VER O CURSO</a></div>
  </article>`;
}

/* ---------- um CURSO ---------- */
function paginaCurso(cid){
  const c = CURSO[cid]; if (!c) return false;
  const n = contaCurso(cid);
  const blocos = c.anoIds.map(aid => {
    const A = ANO[aid], s = sitAno(aid);
    return `<section class="bloco-parte" aria-labelledby="ta-${aid}"><div class="cab-parte"><span class="etapa">${ord(A.n)} ANO ${chipSit(s)}</span><h2 id="ta-${aid}"><a href="#ano-${aid}">${esc(A.nome)}</a></h2><p>${esc(A.ensina)}</p></div>
      <div class="bims">${A.bims.map(cartaoBim).join("")}</div></section>`;
  }).join("");
  tela(`<div class="faixa"><div class="wrap">${migalha([["TRILHA", "#trilha"], [c.nome.toUpperCase()]])}
    <h1 tabindex="-1" data-titulo>${esc(c.nome)}</h1><p>${esc(c.ensina)}</p>
    ${c.breve ? `<p><b>Este curso ainda não abriu.</b> Os anos e os bimestres já estão preparados. Enquanto isso, as abas Java e C++ das aulas de Fundamentos mostram como as ideias ficam nessas linguagens.</p>` : `<div class="barra" aria-hidden="true"><i style="width:${pct(n.f, n.t)}%"></i></div><p><b>${n.f} de ${n.t} aulas feitas.</b> ${cid === "fund" ? "Fundamentos é o 1º ano de todos os cursos: os outros abrem quando você passar nele." : "Este curso abre quando você passa no 1º ano (Fundamentos)."}</p>`}
  </div></div><div class="wrap corpo">${blocos}${regrasHtml()}</div>`);
  return true;
}
function cartaoBim(bid){
  const B = BIM[bid], s = sitBim(bid), i = infoBim(bid), sb = lerBim(bid);
  if (B.breve) return `<div class="bim breve"><span class="etapa">${ord(B.b)} BIMESTRE</span><b>${esc(B.nome)}</b><small>em breve</small></div>`;
  return `<a class="bim ${s}" href="#bimestre-${bid}"><span class="etapa">${ord(B.b)} BIMESTRE ${chipSit(s)}</span><b>${esc(B.nome)}</b><small>${i.aulasF} de ${i.aulasT} aulas${i.pratT ? ` · prática ${i.pratF} de ${i.pratT}` : ""}${sb.nota !== undefined && s === "aprovado" ? ` · nota ${nf(sb.nota)}` : ""}${B.construcao ? " · em construção" : ""}</small>${barra(i.aulasF + i.pratF, i.aulasT + i.pratT)}</a>`;
}
function regrasHtml(){
  return `<section class="painel regras" aria-labelledby="tRegras"><h2 id="tRegras">Como funciona a escola</h2>
  <ul><li><b>Cada ano tem 4 bimestres.</b> Cada bimestre tem aulas (com teste rápido no fim), prática, revisão e prova.</li>
  <li><b>Média do bimestre</b> = prova × 70% + testes × 15% + prática × 15%. Passa com <b>7</b>.</li>
  <li><b>Tirou menos de 7?</b> Recuperação: uma revisão do que você errou e uma prova nova, com outras perguntas. Passando, a nota do bimestre fica no máximo 7.</li>
  <li><b>Não passou na recuperação?</b> Você repete o bimestre: as aulas voltam a "não feitas" e a prática e os testes zeram. O caderno nunca é apagado.</li>
  <li><b>Prova final do ano</b> depois dos 4 bimestres. Média do ano = média dos bimestres × 60% + prova final × 40%. Passou: diploma! Não passou: uma recuperação final. Não passou de novo: repete o ano.</li></ul></section>`;
}

/* ---------- um ANO ---------- */
function paginaAno(aid){
  const A = ANO[aid]; if (!A) return false;
  const c = CURSO[A.curso], s = sitAno(aid), sa = lerAno(aid), todos = A.bims.every(bimAprovado);
  let fin;
  if (A.breve) fin = `<p>Em breve.</p>`;
  else if (sa.sit === "aprovado") fin = `<p>${chipSit("aprovado")} Prova final: <b>${nf(sa.notaFinal)}</b>${sa.notaRec !== undefined ? ` · recuperação final: <b>${nf(sa.notaRec)}</b>` : ""}.</p><p class="calc">${esc(sa.calc || "")}</p><div class="linha-bt">${sa.diploma !== undefined ? `<a class="bt pri" href="#diploma-${sa.diploma}">VER O DIPLOMA</a>` : ""}</div>`;
  else if (!todos) fin = `<p>A prova final abre quando você passar nos 4 bimestres. Faltam ${A.bims.filter(b => !bimAprovado(b)).length}.</p>`;
  else if (sa.sit === "recuperacao") fin = `<p>${chipSit("recuperacao")} Média do ano: <b>${nf(sa.media)}</b>. Faça a revisão e a recuperação final.</p><p class="calc">${esc(sa.calc || "")}</p><div class="linha-bt"><a class="bt ${revisaoOk(sa.rev) ? "" : "pri"}" href="#revisao-${aid}-final">REVISÃO</a><a class="bt ${revisaoOk(sa.rev) ? "pri" : ""}" href="#prova-${aid}-final">RECUPERAÇÃO FINAL</a></div>`;
  else fin = `<p>Você passou nos 4 bimestres. Agora é a prova final: 10 perguntas e 2 exercícios de código, de todo o ano, em 30 minutos.</p><div class="linha-bt"><a class="bt pri" href="#prova-${aid}-final">PROVA FINAL</a></div>`;
  tela(`<div class="faixa"><div class="wrap">${migalha([["TRILHA", "#trilha"], [c.nome.toUpperCase(), "#curso-" + c.id], [ord(A.n) + " ANO"]])}
    <h1 tabindex="-1" data-titulo>${ord(A.n)} ano: ${esc(A.nome)}</h1><p>${esc(A.ensina)}</p><p>${chipSit(s)}${sa.tent ? ` <span class="sem-faixa">repetindo pela ${sa.tent + 1}ª vez</span>` : ""}</p>
  </div></div><div class="wrap corpo">
    ${s === "trancado" ? `<div class="painel"><p><b>Este ano ainda está trancado.</b> ${A.curso === "fund" ? "" : c.anoIds.indexOf(aid) === 0 ? "Ele abre quando você passar no 1º ano, Fundamentos." : "Ele abre quando você passar no ano anterior."}</p><a class="bt" href="${c.anoIds.indexOf(aid) === 0 ? "#curso-fund" : "#ano-" + c.anoIds[c.anoIds.indexOf(aid) - 1]}">IR PARA O ANO QUE FALTA</a></div>` : ""}
    <h2 class="titulo-sec" style="margin-top:4px">Os 4 bimestres</h2><div class="bims">${A.bims.map(cartaoBim).join("")}</div>
    <section class="painel" aria-labelledby="tFin" style="margin-top:22px"><h2 id="tFin">Prova final do ano</h2>${fin}</section>
    ${historicoHtml(sa.hist, true)}
  </div>`);
  return true;
}
function historicoHtml(hist, ano){
  if (!hist || !hist.length) return "";
  const nome = h => ({prova: "Prova do bimestre", rec: "Prova de recuperação", final: "Prova final", recfinal: "Recuperação final", repetiu: ano ? "Repetiu o ano" : "Repetiu o bimestre", repetiuAno: "Repetiu junto com o ano"})[h.tipo] || h.tipo;
  return `<section class="painel" aria-labelledby="tHist${ano ? "A" : ""}"><h2 id="tHist${ano ? "A" : ""}">Histórico de tentativas</h2><ol class="hist">${hist.map(h => `<li><b>${nome(h)}</b>${h.nota !== undefined ? ` · nota ${nf(h.nota)} · média ${nf(h.media)}` : ""} <small>${new Date(h.quando).toLocaleDateString("pt-BR")}</small></li>`).join("")}</ol></section>`;
}

/* ---------- um BIMESTRE ---------- */
function paginaBimestre(bid){
  const B = BIM[bid]; if (!B) return false;
  const c = CURSO[B.curso], A = ANO[B.ano], s = sitBim(bid), sb = lerBim(bid), i = infoBim(bid);
  const aulas = B.aulas.map((a, k) => { const o = AULA[a], f = aulaFeita(a), t = E.testes[a];
    const extra = o.tipo === "visita" ? "aula de campo no código do jogo" : !testeDe(a).length ? "" : t ? `teste ${nf(t.nota)}` : "teste rápido por fazer";
    return `<li class="${f ? "feito" : ""}"><a href="#aula-${a}"><span class="n">${k + 1}</span><span>${esc(o.t)}</span><small>${f ? "<b>feita</b>" + (aulaLeg(a) ? " (da escola antiga)" : "") : "por fazer"}${extra ? " · " + extra : ""}</small></a></li>`; }).join("");
  const prats = B.praticas.map((p, k) => { const f = pratFeita(p), st = E.praticas[p] || {};
    return `<li class="${f ? "feito" : ""}"><a href="#pratica-${p}"><span class="n">${k + 1}</span><span>${esc(PRAT[p].t)}</span><small>${f ? `<b>feita</b> · nota ${nf(notaPratica(p))}` : st.err ? `${st.err} erro(s) até agora` : "por fazer"}</small></a></li>`; }).join("");
  const falta = [];
  if (i.aulasF < i.aulasT) falta.push(`${i.aulasT - i.aulasF} aula(s)`);
  if (i.testesF < i.testesT) falta.push(`${i.testesT - i.testesF} teste(s) rápido(s)`);
  if (i.pratF < i.pratT) falta.push(`${i.pratT - i.pratF} prática(s)`);
  let passos;
  if (s === "trancado") passos = `<p><b>Este bimestre ainda está trancado.</b> Ele abre quando você passar no bimestre anterior.</p>${B.b > 1 ? `<a class="bt" href="#bimestre-${A.bims[B.b - 2]}">IR PARA O ${ord(B.b - 1)} BIMESTRE</a>` : `<a class="bt" href="#ano-${B.ano}">VER O ANO</a>`}`;
  else if (sb.sit === "aprovado") passos = `<p>${chipSit("aprovado")} Nota do bimestre: <b>${nf(sb.nota)}</b>.</p><p class="calc">${esc(sb.calc || "")}</p>${B.b < 4 ? `<a class="bt pri" href="#bimestre-${A.bims[B.b]}">IR PARA O ${ord(B.b + 1)} BIMESTRE</a>` : `<a class="bt pri" href="#ano-${B.ano}">IR PARA A PROVA FINAL</a>`}`;
  else if (sb.sit === "recuperacao") passos = `<p>${chipSit("recuperacao")} A média ficou em <b>${nf(sb.media)}</b>, abaixo de 7. Calma: tem recuperação. Primeiro a revisão do que você errou, depois uma prova nova, com outras perguntas.</p><p class="calc">${esc(sb.calc || "")}</p>
    <div class="linha-bt"><a class="bt ${revisaoOk(sb.rev) ? "" : "pri"}" href="#revisao-${bid}">${revisaoOk(sb.rev) ? "REVISÃO FEITA" : "1. REVISÃO DA RECUPERAÇÃO"}</a><a class="bt ${revisaoOk(sb.rev) ? "pri" : ""}" href="#prova-${bid}">2. PROVA DE RECUPERAÇÃO</a></div>`;
  else if (!i.pronto) passos = `<p>Para liberar a revisão e a prova, termine tudo: as aulas, os testes rápidos e a prática.</p><p><b>Falta:</b> ${falta.join(", ") || "nada"}.</p>`;
  else passos = `<p>Tudo feito! Agora a revisão (obrigatória) e depois a prova: ${A.n ? "6 perguntas e 2 exercícios de código, em 20 minutos, sem dica e sem caderno" : ""}.</p>
    <div class="linha-bt"><a class="bt ${revisaoOk(sb.rev) ? "" : "pri"}" href="#revisao-${bid}">${revisaoOk(sb.rev) ? "REVISÃO FEITA" : "1. REVISÃO"}</a><a class="bt ${revisaoOk(sb.rev) ? "pri" : ""}" href="#prova-${bid}">2. PROVA DO BIMESTRE</a></div>`;
  const repet = sb.sit === "repetindo" ? `<div class="painel gentil"><h2>Repetindo o bimestre</h2><p>Repetir faz parte de aprender. Todo programador refaz coisas: na segunda vez a ideia entra de verdade. As aulas voltaram a "não feitas" e a prática e os testes zeraram. O seu caderno continua igualzinho.</p>${sb.ultima && sb.ultima.erradas && sb.ultima.erradas.length ? `<p><b>Onde vale prestar mais atenção:</b></p><ul>${sb.ultima.erradas.slice(0, 6).map(x => `<li>${Q[x] ? (Q[x].p || "O que aparece na saída?") + (Q[x].aula ? ` <small>(aula: ${esc(nomeAula(Q[x].aula))})</small>` : "") : esc(exercicio(x) ? "Exercício: " + exercicio(x).t : x)}</li>`).join("")}</ul>` : ""}</div>` : "";
  tela(`<div class="faixa"><div class="wrap">${migalha([["TRILHA", "#trilha"], [c.nome.toUpperCase(), "#curso-" + c.id], [ord(A.n) + " ANO", "#ano-" + A.id], [ord(B.b) + " BIMESTRE"]])}
    <h1 tabindex="-1" data-titulo>${ord(B.b)} bimestre: ${esc(B.nome)}</h1><p>${esc(B.ensina)}</p><p>${chipSit(s)}</p>
    <div class="barra" aria-hidden="true"><i style="width:${pct(i.aulasF + i.pratF + i.testesF, i.aulasT + i.pratT + i.testesT)}%"></i></div>
  </div></div><div class="wrap corpo">
    ${repet}
    ${B.construcao ? `<p class="aviso-construcao"><b>Em construção:</b> ${esc(B.construcao)}</p>` : ""}
    <section class="bloco-parte" aria-labelledby="tb1"><div class="cab-parte"><span class="etapa">PASSO 1</span><h2 id="tb1">Aulas</h2><span class="quanto">${i.aulasF} de ${i.aulasT}</span><p>Cada aula tem explicação, um exercício que confere sozinho e um teste rápido no fim.${i.notaTestes !== null ? ` Média dos testes: <b>${nf(i.notaTestes)}</b>.` : ""}</p></div><ol class="licoes-lista">${aulas}</ol></section>
    <section class="bloco-parte" aria-labelledby="tb2"><div class="cab-parte"><span class="etapa">PASSO 2</span><h2 id="tb2">Prática</h2><span class="quanto">${i.pratF} de ${i.pratT}</span><p>${i.pratT ? `Exercícios sem explicação, do mais fácil para o mais difícil.${i.notaPratica !== null ? ` Média da prática: <b>${nf(i.notaPratica)}</b>.` : ""}` : "A prática deste bimestre ainda está em construção."}</p></div>${i.pratT ? `<ol class="licoes-lista">${prats}</ol>` : ""}</section>
    <section class="painel" aria-labelledby="tb3"><h2 id="tb3">Passo 3: revisão e prova</h2>${passos}</section>
    ${sb.ultima && sb.sit !== "repetindo" && sb.sit !== "aprovado" ? `<p class="sem">Última prova: nota ${nf(sb.ultima.nota)}. <a href="#prova-${bid}">Ver o resultado</a>.</p>` : ""}
    ${historicoHtml(sb.hist)}
  </div>`);
  return true;
}

/* ---------- a REVISÃO antes da prova ---------- */
function paginaRevisao(esc0){
  const final = ehFinal(esc0), B = final ? null : BIM[esc0], A = final ? ANO[esc0] : ANO[B.ano];
  if (!final && (!bimAberto(esc0) || !prontoParaRevisao(esc0))) { paginaBimestre(esc0); return true; }
  if (final && lerAno(esc0).sit !== "recuperacao") { irPara("#ano-" + esc0); return true; }
  const s = estDe(esc0);
  if (!s.rev || (s.sit === "recuperacao") !== !!s.rev.rec) { s.rev = gerarRevisao(esc0, s.sit === "recuperacao"); salvar(); }
  const rv = s.rev, voltar = final ? "#ano-" + esc0 : "#bimestre-" + esc0;
  const titulo = (rv.rec ? (final ? "Revisão da recuperação final" : "Revisão da recuperação") : "Revisão antes da prova");
  const itens = rv.mc.map((it, k) => { const q = Q[it.id];
    return `<fieldset class="rq ${it.ok ? "ok" : ""}">${htmlPergunta(q, k + 1, null, q.aula ? ` <small>(aula: ${esc(nomeAula(q.aula))})</small>` : "")}${it.ord.map(j => `<label><input type="radio" name="rv${k}" value="${j}" data-rv="${k}" ${it.ok ? "disabled" : ""} ${it.r === j ? "checked" : ""}><span>${textoOpcao(q, j)}</span></label>`).join("")}
    ${it.ok ? `<p class="fb certo">Certo! ${q.e}</p>` : it.r !== null && it.r !== undefined ? `<p class="fb errado">Ainda não. Pista: ${q.e} Tente outra.</p>` : ""}</fieldset>`; }).join("");
  const cods = rv.cod.map((c, k) => { const X = exercicio(c.ref), lang = idiomaPara(c.ref), run = montarRunner(c.ref, lang);
    return `<article class="rev-cod ${c.visto ? "ok" : ""}"><h3>${esc(X.t)}</h3><p>${run.d || ""}</p><p class="sem">Uma resposta certa (em ${lang === "py" ? "Python" : "TypeScript/JavaScript"}):</p><pre><code>${esc(run.r)}</code></pre>${c.visto ? `<p class="fb certo">Entendido.</p>` : `<button class="bt" data-rvc="${k}">ENTENDI</button>`}</article>`; }).join("");
  const ok = revisaoOk(rv);
  if (ok && !rv.ok) { rv.ok = true; salvar(); }
  tela(`<div class="faixa"><div class="wrap">${migalha([["TRILHA", "#trilha"], [CURSO[A.curso].nome.toUpperCase(), "#curso-" + A.curso], [ord(A.n) + " ANO", "#ano-" + A.id]].concat(final ? [["REVISÃO"]] : [[ord(B.b) + " BIMESTRE", voltar], ["REVISÃO"]]))}
    <h1 tabindex="-1" data-titulo>${titulo}</h1><p>${rv.rec ? "As perguntas que você mais errou, primeiro as da prova." : "As perguntas que você mais errou nos testes, e as práticas em que você teve mais erros."} Responda cada pergunta até acertar. A prova abre quando tudo estiver certo.</p>
  </div></div><div class="wrap corpo">
    ${rv.mc.length ? `<h2 class="titulo-sec" style="margin-top:4px">Perguntas</h2>${itens}` : ""}
    ${rv.cod.length ? `<h2 class="titulo-sec">Exercícios para olhar de novo</h2><p class="sem">Leia a resposta com calma. Entenda cada linha antes de apertar ENTENDI.</p><div class="rev-cods">${cods}</div>` : ""}
    <div class="painel" style="margin-top:18px">${ok ? `<p><b>Revisão completa!</b> Agora a prova está liberada.</p><div class="linha-bt"><a class="bt pri" href="#prova-${final ? esc0 + "-final" : esc0}">${rv.rec ? (final ? "RECUPERAÇÃO FINAL" : "PROVA DE RECUPERAÇÃO") : "IR PARA A PROVA"}</a></div>` : `<p>Faltam ${rv.mc.filter(i => !i.ok).length} pergunta(s) e ${rv.cod.filter(c => !c.visto).length} exercício(s).</p>`}<div class="linha-bt"><a class="bt" href="${voltar}">VOLTAR</a></div></div>
  </div>`);
  return true;
}
document.addEventListener("change", e => {
  const r = e.target.closest("#vEscola input[data-rv]"); if (!r) return;
  const pg = rotaAtual(); if (!pg || pg.tipo !== "revisao") return;
  const s = estDe(pg.esc), it = s.rev && s.rev.mc[+r.dataset.rv]; if (!it || it.ok) return;
  it.r = +r.value; it.tent++; if (it.r === Q[it.id].c) it.ok = true;
  salvar(); const y = window.scrollY; paginaRevisao(pg.esc); window.scrollTo(0, y);
  const f = $("vEscola").querySelectorAll(".rq")[+r.dataset.rv]; if (f) { const a = f.querySelector("input:checked") || f.querySelector("input"); if (a && !a.disabled) a.focus(); }
});
document.addEventListener("click", e => {
  const b = e.target.closest("#vEscola [data-rvc]"); if (!b) return;
  const pg = rotaAtual(); if (!pg || pg.tipo !== "revisao") return;
  const s = estDe(pg.esc); s.rev.cod[+b.dataset.rvc].visto = true; salvar();
  const y = window.scrollY; paginaRevisao(pg.esc); window.scrollTo(0, y);
});

/* ---------- a PROVA ---------- */
let pedeEntregar = false;
function paginaProva(esc0){
  const final = ehFinal(esc0), B = final ? null : BIM[esc0], A = final ? ANO[esc0] : ANO[B.ano];
  const s = estDe(esc0), voltar = final ? "#ano-" + esc0 : "#bimestre-" + esc0;
  const nome = final ? (s.sit === "recuperacao" ? "Recuperação final" : "Prova final do ano") : (s.sit === "recuperacao" ? "Prova de recuperação" : "Prova do bimestre");
  const mig = migalha([["TRILHA", "#trilha"], [CURSO[A.curso].nome.toUpperCase(), "#curso-" + A.curso], [ord(A.n) + " ANO", "#ano-" + A.id]].concat(final ? [["PROVA FINAL"]] : [[ord(B.b) + " BIMESTRE", voltar], ["PROVA"]]));
  const cab = (t, p) => `<div class="faixa"><div class="wrap">${mig}<h1 tabindex="-1" data-titulo>${t}</h1>${p ? `<p>${p}</p>` : ""}</div></div>`;
  /* 1. resultado da última prova */
  if (!s.prova && s.ultima && !s.ultima.visto) { tela(cab(s.ultima.rec ? "Resultado da recuperação" : "Resultado da prova") + `<div class="wrap corpo">${htmlResultado(esc0)}</div>`); return true; }
  /* 2. prova em andamento */
  if (s.prova) { desenharProva(esc0, cab(nome)); iniciarCronometro(); return true; }
  /* 3. ainda não pode */
  if (!podeProva(esc0)) {
    let motivo;
    if (final) motivo = s.sit === "aprovado" ? "Você já passou neste ano." : !A.bims.every(bimAprovado) ? "A prova final abre quando você passar nos 4 bimestres." : "Primeiro faça a revisão da recuperação final.";
    else motivo = lerBim(esc0).sit === "aprovado" ? "Você já passou neste bimestre." : !bimAberto(esc0) ? "Este bimestre ainda está trancado." : !prontoParaRevisao(esc0) ? "Termine as aulas, os testes rápidos e a prática primeiro." : "A revisão é obrigatória antes da prova. Faça a revisão primeiro.";
    tela(cab(nome) + `<div class="wrap corpo"><div class="painel"><p><b>${motivo}</b></p><div class="linha-bt">${!final && prontoParaRevisao(esc0) && lerBim(esc0).sit !== "aprovado" ? `<a class="bt pri" href="#revisao-${esc0}">IR PARA A REVISÃO</a>` : ""}${final && s.sit === "recuperacao" ? `<a class="bt pri" href="#revisao-${esc0}-final">IR PARA A REVISÃO</a>` : ""}<a class="bt" href="${voltar}">VOLTAR</a></div></div>${s.ultima ? htmlResultado(esc0, true) : ""}</div>`);
    return true;
  }
  /* 4. começar */
  const min = final ? 30 : 20, nmc = final ? 10 : 6;
  tela(cab(nome, final ? `${CURSO[A.curso].nome} · ${ord(A.n)} ano: ${esc(A.nome)}` : esc(rotuloBim(esc0))) + `<div class="wrap corpo"><section class="painel"><h2>Antes de começar</h2>
    <ul><li><b>${min} minutos.</b> O cronômetro fica no canto da tela. Quando o tempo acaba, a prova é entregue sozinha.</li>
    <li><b>Até ${nmc} perguntas</b> (múltipla escolha e "o que aparece na saída?") e <b>até 2 exercícios de código</b>, que a escola confere sozinha quando você aperta RODAR.</li>
    <li><b>Sem DICA, sem VER RESPOSTA e sem caderno.</b> Só você e o que você aprendeu.</li>
    <li>Cada pergunta vale 1 ponto e cada exercício vale 2. A nota vai de 0 a 10.</li>
    ${final ? `<li>Média do ano = média dos bimestres × 60% + prova final × 40%. Passa com 7.</li>` : `<li>Média do bimestre = prova × 70% + testes × 15% + prática × 15%. Passa com 7.</li>`}</ul>
    <div class="linha-bt"><button class="bt pri" data-prova="comecar" data-esc="${esc0}">COMEÇAR A PROVA</button><a class="bt" href="${voltar}">AINDA NÃO</a></div></section></div>`);
  return true;
}
function desenharProva(esc0, cabecalho){
  const s = estDe(esc0), p = s.prova, final = ehFinal(esc0);
  const falta = p.mc.filter(i => i.r === null || i.r === undefined).length + p.cod.filter(c => c.ok === null).length;
  tela((cabecalho || "") + `<div class="wrap corpo prova">
    <p class="sem">Responda com calma. Pode mudar as respostas até entregar. ${T.semTempo ? "" : ""}</p>
    <form id="provaForm">${p.mc.map((it, k) => { const q = Q[it.id];
      return `<fieldset class="rq">${htmlPergunta(q, k + 1)}${it.ord.map(j => `<label><input type="radio" name="pv${k}" value="${j}" data-pv="${k}" ${it.r === j ? "checked" : ""}><span>${textoOpcao(q, j)}</span></label>`).join("")}</fieldset>`; }).join("")}</form>
    ${p.cod.length ? `<h2 class="titulo-sec">Exercícios de código</h2><div class="prova-cods">${p.cod.map((c, k) => { const X = exercicio(c.ref);
      return `<article class="prova-cod"><span class="etapa">EXERCÍCIO ${k + 1} · 2 PONTOS</span><h3>${esc(X.t)}</h3><p class="est ${c.ok ? "ok" : c.ok === false ? "nao" : ""}">${c.ok ? "Conferido: certo." : c.ok === false ? "Conferido: ainda não está certo." : "Ainda não conferido."}</p><a class="bt pri" href="#prova-${final ? esc0 + "-final" : esc0}-c${k}">${c.ok === null ? "ESCREVER O CÓDIGO" : "ABRIR DE NOVO"}</a></article>`; }).join("")}</div>` : ""}
    <section class="painel" style="margin-top:18px">${pedeEntregar ? `<div class="confirma" role="alert"><p>${falta ? `Ainda falta${falta > 1 ? "m" : ""} ${falta} item(ns) sem resposta. ` : ""}Entregar a prova agora? Depois não dá para mudar.</p><div class="linha-bt"><button class="bt pri" data-prova="entregarSim" data-esc="${esc0}">SIM, ENTREGAR</button><button class="bt" data-prova="entregarNao" data-esc="${esc0}">NÃO, CONTINUAR</button></div></div>` : `<p>${falta ? `Faltam ${falta} item(ns).` : "Tudo respondido."}</p><button class="bt pri" data-prova="entregar" data-esc="${esc0}">ENTREGAR A PROVA</button>`}</section>
  </div>`);
}
function htmlResultado(esc0, curto){
  const s = estDe(esc0), u = s.ultima, final = ehFinal(esc0); if (!u) return "";
  const voltar = final ? "#ano-" + esc0 : "#bimestre-" + esc0;
  const lista = (u.detalhe || []).map((d, k) => {
    if (d.id) { const q = Q[d.id]; return `<li class="${d.ok ? "certo" : "errado"}"><b>${d.ok ? "Certo" : "Errou"}:</b> ${q.p || "O que aparece na saída?"}${pick(q.cod, E.lang) ? `<pre class="q-cod"><code>${esc(pick(q.cod, E.lang))}</code></pre>` : ""}${d.ok ? "" : `<br><small>Você marcou: ${d.r === null || d.r === undefined ? "nada" : textoOpcao(q, d.r)}. A certa: ${textoOpcao(q, q.c)}. ${q.e}</small>`}</li>`; }
    const X = exercicio(d.ref); return `<li class="${d.ok ? "certo" : "errado"}"><b>${d.ok ? "Certo" : "Errou"}:</b> exercício de código "${esc(X ? X.t : d.ref)}"</li>`;
  }).join("");
  let msg;
  if (u.res === "aprovado") msg = `<div class="aviso ok">Aprovado! ${final ? "Você passou no ano. Seu diploma está pronto." : "Você passou no bimestre."}</div>`;
  else if (u.res === "recuperacao") msg = `<div class="aviso nao"><b>A média ficou abaixo de 7.</b> Tudo bem: agora vem a recuperação. Primeiro uma revisão do que você errou, depois uma prova nova, com outras perguntas.</div>`;
  else msg = `<div class="painel gentil"><h2>${final ? "Vamos repetir o ano" : "Vamos repetir o bimestre"}</h2><p>Não foi dessa vez, e está tudo bem. Repetir faz parte de aprender: até os melhores programadores refazem as coisas até entender de verdade. ${final ? "Os 4 bimestres do ano voltaram a \"não feitos\"." : "As aulas do bimestre voltaram a \"não feitas\" e a prática e os testes zeraram."} O seu caderno continua igualzinho. Olhe abaixo onde você errou: é por aí que vale começar.</p></div>`;
  return `${curto ? `<h2 class="titulo-sec">Última prova</h2>` : msg}
  <section class="painel"><div class="num-grande"><div><b>${nf(u.nota)}</b>nota da ${u.final ? (u.rec ? "recuperação final" : "prova final") : u.rec ? "recuperação" : "prova"}</div>${s.media !== undefined && u.res !== "repete" ? `<div><b>${nf(s.nota !== undefined ? s.nota : s.media)}</b>${final ? "nota do ano" : "nota do bimestre"}</div>` : ""}</div>
    ${u.calc && u.res !== "repete" ? `<p class="calc"><b>A conta:</b> ${esc(u.calc)}</p>` : ""}
    <h3>O que você acertou e errou</h3><ol class="resultado">${lista}</ol>
    ${curto ? "" : `<div class="linha-bt">${u.res === "aprovado" && final && s.diploma !== undefined ? `<a class="bt pri" href="#diploma-${s.diploma}" data-visto="${esc0}">VER O DIPLOMA</a>` : ""}${u.res === "recuperacao" ? `<a class="bt pri" href="#revisao-${final ? esc0 + "-final" : esc0}" data-visto="${esc0}">IR PARA A REVISÃO</a>` : ""}<a class="bt" href="${voltar}" data-visto="${esc0}">${u.res === "repete" ? "RECOMEÇAR" : "VOLTAR"}</a></div>`}
  </section>`;
}
document.addEventListener("click", e => {
  const v = e.target.closest("[data-visto]"); if (v) { const s = estDe(v.dataset.visto); if (s.ultima) { s.ultima.visto = true; salvar(); } }
  const b = e.target.closest("[data-prova]"); if (!b) return;
  const esc0 = b.dataset.esc, a = b.dataset.prova, s = estDe(esc0);
  if (a === "comecar") { if (!podeProva(esc0) || provaAtiva()) return; s.prova = gerarProva(esc0); if (s.ultima) s.ultima.visto = true; pedeEntregar = false; salvar(); paginaProva(esc0); window.scrollTo(0, 0); }
  else if (a === "entregar") { pedeEntregar = true; desenharProvaAtual(esc0); const n = $("vEscola").querySelector('[data-prova="entregarNao"]'); if (n) n.focus(); }
  else if (a === "entregarNao") { pedeEntregar = false; desenharProvaAtual(esc0); }
  else if (a === "entregarSim") { pedeEntregar = false; entregar(esc0); paginaProva(esc0); window.scrollTo(0, 0); }
});
function desenharProvaAtual(esc0){ const y = window.scrollY; paginaProva(esc0); window.scrollTo(0, y); }
document.addEventListener("change", e => {
  const r = e.target.closest("#provaForm input[data-pv]"); if (!r) return;
  const at = provaAtiva(); if (!at) return;
  at.s.prova.mc[+r.dataset.pv].r = +r.value; salvar();
});
/* um exercício de código da prova, no laboratório */
function abrirExercicioProva(esc0, k){
  const s = estDe(esc0), p = s.prova;
  if (!p || !p.cod[k]) return false;
  const c = p.cod[k], X = exercicio(c.ref);
  abrirLab({kind: "provaex", ref: c.ref, chave: "prova:" + p.id + ":" + k, escopo: esc0, provaId: p.id, k});
  if (c.lang && X.langs.includes(c.lang)) { RUN = montarRunner(c.ref, c.lang); prepararLab(RUN, ""); carregarEditor(); }
  const voltar = "#prova-" + (ehFinal(esc0) ? esc0 + "-final" : esc0);
  $("labMigalha").innerHTML = `PROVA <span class="conta">exercício ${k + 1} de ${p.cod.length}</span>`;
  $("texto").innerHTML = `<div class="num">PROVA · EXERCÍCIO ${k + 1} DE ${p.cod.length} · 2 PONTOS</div><h2>${esc(X.t)}</h2>
    <div class="desafio"><h3>O pedido</h3><p>${RUN.d || ""}</p>${escolhaIdioma(c.ref)}</div>
    <p class="sem" style="margin-top:14px">Escreva, aperte RODAR e veja se a escola diz "certo". Vale o resultado do último RODAR. Sem dica e sem resposta: é prova.</p>
    <div class="linha-bt"><a class="bt pri" href="${voltar}">VOLTAR PARA A PROVA</a></div>`;
  iniciarCronometro();
  return true;
}

/* ---------- DIPLOMA ---------- */
const PIX_DIPLOMA = [
  "......GGGG......",
  ".....GRRRRG.....",
  "....GRRRRRRG....",
  "...GGGGGGGGGG...",
  "...GHHHHHHHHG...",
  "...GH.HHHH.HG...",
  "...GHHHHHHHHG...",
  "...GHH.HH.HHG...",
  "...GHH.HH.HHG...",
  "....GHHHHHHG....",
  ".....GGGGGG.....",
  "......GGGG......",
  "....RRRRRRRR....",
  "...RRRRRRRRRR...",
  "...RR.RRRR.RR...",
  "...RR.RRRR.RR..."];
const PIX_LOURO = ["..L.", ".LL.", "L.L.", ".LLL", "L.L.", ".LL.", "L.LL", ".LL.", "L.L.", ".LLL", "..L.", ".L..", "L...", "...."];
function svgPix(grade, cores, tam, espelho){
  const w = grade[0].length, h = grade.length; let r = "";
  grade.forEach((linha, y) => [...linha].forEach((ch, x) => { if (cores[ch]) r += `<rect x="${espelho ? w - 1 - x : x}" y="${y}" width="1" height="1" fill="${cores[ch]}"/>`; }));
  return `<svg viewBox="0 0 ${w} ${h}" width="${tam * w}" height="${tam * h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
function paginaDiploma(k){
  const d = E.diplomas[k]; if (!d) return false;
  const cores = {G: "#c98a12", R: "#a8321f", H: "#6e5646"}, louro = {L: "#1f7a3a"};
  tela(`<div class="faixa"><div class="wrap">${migalha([["BOLETIM", "#boletim"], ["DIPLOMA"]])}<h1 tabindex="-1" data-titulo>Diploma</h1><p>Você passou de ano! Este diploma fica guardado no boletim. Pode mudar o nome no campo abaixo.</p></div></div>
  <div class="wrap corpo">
    <div class="diploma" id="diploma">
      <div class="dip-topo">${svgPix(PIX_LOURO, louro, 6)}${svgPix(PIX_DIPLOMA, cores, 8)}${svgPix(PIX_LOURO, louro, 6, true)}</div>
      <p class="dip-escola">ESCOLA DO CÓDIGO</p>
      <h2>Diploma</h2>
      <p>Certificamos que</p>
      <p class="dip-nome" id="dipNome">${esc(E.nome || "Lucas")}</p>
      <p>concluiu o <b>${ord(d.ano)} ano${d.curso === "fund" ? "" : " de " + esc(d.cursoNome)}: ${esc(d.anoNome)}</b>${d.curso === "fund" ? " (Fundamentos da programação)" : ""}, com média final</p>
      <p class="dip-nota">${nf(d.nota)}</p>
      <p class="dip-data">${esc(d.data)}</p>
      <p class="dip-ass">Ave, programador! O Coliseu é seu.</p>
    </div>
    <div class="painel" style="margin-top:18px"><label for="campoNome"><b>Nome no diploma</b></label><div class="linhaC" style="margin-top:6px"><input class="campo" id="campoNome" maxlength="40" value="${esc(E.nome || "Lucas")}"><button class="bt" data-nome="salvar">SALVAR NOME</button></div>
    <div class="linha-bt"><button class="bt" data-nome="imprimir">IMPRIMIR</button><a class="bt" href="#boletim">VER O BOLETIM</a></div></div>
  </div>`);
  return true;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-nome]"); if (!b) return;
  if (b.dataset.nome === "salvar") { const v = $("campoNome").value.trim().slice(0, 40); E.nome = v || "Lucas"; salvar(); $("dipNome").textContent = E.nome; }
  else if (b.dataset.nome === "imprimir") { try { window.print(); } catch(x) {} }
});
document.addEventListener("input", e => { if (e.target.id === "campoNome") { const n = $("dipNome"); if (n) n.textContent = e.target.value || "Lucas"; } });

/* ---------- BOLETIM (dentro da página do boletim, em paginas.js) ---------- */
function htmlBoletim(){
  const linhas = c => c.anoIds.map(aid => {
    const A = ANO[aid], sa = lerAno(aid), s = sitAno(aid);
    const bims = A.bims.map(bid => {
      const B = BIM[bid], sb = lerBim(bid), i = infoBim(bid), st = sitBim(bid);
      if (B.breve) return `<li class="bol-bim"><b>${ord(B.b)} bim.: ${esc(B.nome)}</b> ${chipSit("breve")}</li>`;
      const cel = (n, v) => `<span><small>${n}</small>${v}</span>`;
      return `<li class="bol-bim"><a href="#bimestre-${bid}"><b>${ord(B.b)} bim.: ${esc(B.nome)}</b></a> ${chipSit(st)}${sb.tent ? ` <small>(${sb.tent + 1}ª vez)</small>` : ""}
        <div class="bol-notas">${cel("Aulas", `${i.aulasF}/${i.aulasT}`)}${cel("Testes", nf(i.notaTestes))}${cel("Prática", i.pratT ? nf(i.notaPratica) : "—")}${cel("Prova", nf(sb.notaProva))}${cel("Recuperação", nf(sb.notaRec))}${cel("Nota", nf(st === "aprovado" ? sb.nota : sb.media))}</div>
        ${sb.hist && sb.hist.length ? `<details><summary>Histórico (${sb.hist.length})</summary><ol class="hist">${sb.hist.map(h => `<li>${({prova: "Prova", rec: "Recuperação", repetiu: "Repetiu o bimestre", repetiuAno: "Repetiu com o ano"})[h.tipo] || h.tipo}${h.nota !== undefined ? ` · nota ${nf(h.nota)} · média ${nf(h.media)}` : ""} · ${new Date(h.quando).toLocaleDateString("pt-BR")}</li>`).join("")}</ol></details>` : ""}</li>`;
    }).join("");
    return `<div class="bol-ano"><h3><a href="#ano-${aid}">${ord(A.n)} ano: ${esc(A.nome)}</a> ${chipSit(s)}</h3><ul class="bol-bims">${bims}</ul>
      ${A.breve ? "" : `<p class="bol-final">Prova final: <b>${nf(sa.notaFinal)}</b> · Recuperação final: <b>${nf(sa.notaRec)}</b> · Nota do ano: <b>${nf(sa.sit === "aprovado" ? sa.nota : sa.media)}</b>${sa.tent ? ` · repetiu ${sa.tent}x` : ""}</p>`}</div>`;
  }).join("");
  const dips = E.diplomas.length ? `<ul class="dips">${E.diplomas.map((d, k) => `<li><a href="#diploma-${k}"><b>${ord(d.ano)} ano${d.curso === "fund" ? " · Fundamentos" : " · " + esc(d.cursoNome)}</b><small>nota ${nf(d.nota)} · ${esc(d.data)}</small></a></li>`).join("")}</ul>` : `<p class="sem">Nenhum diploma ainda. Passe de ano para ganhar o primeiro!</p>`;
  return `<section class="painel" aria-labelledby="tDip"><h2 id="tDip">Diplomas</h2>${dips}</section>
    ${ESCOLA_CURSOS.map(c => `<section class="painel boletim" aria-labelledby="tb-${c.id}"><h2 id="tb-${c.id}">${esc(c.nome)}${c.breve ? " <small>(em breve)</small>" : ""}</h2>${linhas(c)}</section>`).join("")}
    <p class="sem">Nota do bimestre = prova × 70% + testes × 15% + prática × 15%. Passa com 7. Nota do ano = média dos bimestres × 60% + prova final × 40%.</p>`;
}

/* ---------- TRILHA ---------- */
function paginaTrilha(){
  const nv = VS.feitos.length;
  return `<div class="cursos">${ESCOLA_CURSOS.map(cartaoCurso).join("")}
    <article class="curso jogo"><span class="etapa">AULAS DE CAMPO DO 4º ANO DE TYPESCRIPT</span><h3>Código do jogo</h3><p>16 visitas aos arquivos de verdade do Coliseu das IAs. Elas são aulas do 4º ano de TypeScript, mas dá para espiar a qualquer hora.</p><span class="quanto">${nv} de ${V.length} visitas feitas</span>${barra(nv, V.length)}<div class="linha-bt"><a class="bt" href="#jogo">VER AS VISITAS</a></div></article></div>`;
}

/* ---------- uma aula trancada ---------- */
function paginaTrancada(id){
  const A = AULA[id], B = BIM[A.bim];
  tela(`<div class="faixa"><div class="wrap">${migalha([["TRILHA", "#trilha"], [CURSO[B.curso].nome.toUpperCase(), "#curso-" + B.curso]])}<h1 tabindex="-1" data-titulo>${esc(A.t)}</h1><p>Esta aula é do ${esc(rotuloBim(B.id))}.</p></div></div>
  <div class="wrap corpo"><div class="painel"><p><b>Esta aula ainda está trancada.</b> ${B.curso !== "fund" && !anoAberto(B.ano) ? "Os cursos de TypeScript e Python abrem quando você passar no 1º ano, Fundamentos." : "Ela abre quando você passar no bimestre anterior."} Na escola, um passo de cada vez: assim nada fica para trás.</p>
  <div class="linha-bt"><a class="bt pri" href="${(proximoPasso() || {href: "#trilha"}).href}">IR PARA O QUE FALTA</a><a class="bt" href="#bimestre-${B.id}">VER O BIMESTRE</a></div></div></div>`);
}

/* ---------- bloqueio durante a prova ---------- */
function paginaBloqueio(){
  const at = provaAtiva(), alvo = "#prova-" + (ehFinal(at.escopo) ? at.escopo + "-final" : at.escopo);
  tela(`<div class="faixa"><div class="wrap"><h1 tabindex="-1" data-titulo>Prova em andamento</h1><p>Durante a prova, o caderno, os desafios e o glossário ficam fechados.</p></div></div><div class="wrap corpo"><div class="painel"><p>Termine e entregue a prova. Depois tudo abre de novo.</p><div class="linha-bt"><a class="bt pri" href="${alvo}">VOLTAR PARA A PROVA</a></div></div></div>`);
}

/* ---------- as rotas da escola ---------- */
let pagina = null;
const rotaAtual = () => pagina;
/* devolve {view, menu, titulo} ou null se o endereço não é da escola */
function rota(h){
  let m; pagina = null;
  const at = provaAtiva();
  if (at && /^#(caderno|desafios?(-[\w-]+)?|glossario)$/.test(h)) { paginaBloqueio(); return {view: "escola", menu: "trilha", titulo: "Prova em andamento"}; }
  if ((m = h.match(/^#licao-(\d+)$/))) { const i = Math.max(0, Math.min(L.length - 1, +m[1] - 1)); h = "#aula-" + aulaDaLicao(i); history.replaceState(null, "", h); }
  else if ((m = h.match(/^#py-(\d+)$/))) { const i = Math.max(0, Math.min(LP.length - 1, +m[1] - 1)); h = "#aula-" + aulaDaLicaoPy(i); history.replaceState(null, "", h); }
  if (h === "#curso-js" || /^#parte-\d$/.test(h)) { h = "#curso-ts"; history.replaceState(null, "", h); }
  if (/^#py-parte-\d$/.test(h)) { h = "#curso-py"; history.replaceState(null, "", h); }
  if ((m = h.match(/^#aula-(v\d+)$/))) { const A = AULA[m[1]]; if (!A) return null; return {visita: A.i, menu: "trilha", titulo: "Aula de campo: " + A.t}; }
  if ((m = h.match(/^#aula-([a-z]+\d+)$/))) {
    const A = AULA[m[1]]; if (!A) return null;
    if (!bimAberto(A.bim)) { paginaTrancada(A.id); return {view: "escola", menu: "trilha", titulo: A.t}; }
    abrirAula(A.id); pagina = {tipo: "aula", id: A.id}; return {view: "lab", menu: "trilha", titulo: "Aula: " + A.t};
  }
  if ((m = h.match(/^#pratica-([\w-]+)$/))) {
    const B = BIMS_LISTA.find(b => b.praticas.includes(m[1])); if (!B) return null;
    if (!bimAberto(B.id)) { paginaBimestre(B.id); return {view: "escola", menu: "trilha", titulo: "Bimestre"}; }
    abrirPratica(m[1]); pagina = {tipo: "pratica", id: m[1]}; return {view: "lab", menu: "trilha", titulo: "Prática: " + PRAT[m[1]].t};
  }
  if ((m = h.match(/^#curso-(\w+)$/)) && CURSO[m[1]]) { paginaCurso(m[1]); return {view: "escola", menu: "trilha", titulo: CURSO[m[1]].nome}; }
  if ((m = h.match(/^#ano-(\w+-\d)$/)) && ANO[m[1]]) { paginaAno(m[1]); return {view: "escola", menu: "trilha", titulo: ord(ANO[m[1]].n) + " ano"}; }
  if ((m = h.match(/^#bimestre-(\w+-\d-\d)$/)) && BIM[m[1]]) { paginaBimestre(m[1]); return {view: "escola", menu: "trilha", titulo: ord(BIM[m[1]].b) + " bimestre"}; }
  if ((m = h.match(/^#revisao-(\w+-\d)-final$/)) && ANO[m[1]]) { pagina = {tipo: "revisao", esc: m[1]}; paginaRevisao(m[1]); return {view: "escola", menu: "trilha", titulo: "Revisão"}; }
  if ((m = h.match(/^#revisao-(\w+-\d-\d)$/)) && BIM[m[1]]) { pagina = {tipo: "revisao", esc: m[1]}; paginaRevisao(m[1]); return {view: "escola", menu: "trilha", titulo: "Revisão"}; }
  if ((m = h.match(/^#prova-(\w+-\d)-final-c(\d)$/)) && ANO[m[1]]) { if (abrirExercicioProva(m[1], +m[2])) { pagina = {tipo: "provaex"}; return {view: "lab", menu: "trilha", titulo: "Prova"}; } h = "#prova-" + m[1] + "-final"; history.replaceState(null, "", h); }
  if ((m = h.match(/^#prova-(\w+-\d-\d)-c(\d)$/)) && BIM[m[1]]) { if (abrirExercicioProva(m[1], +m[2])) { pagina = {tipo: "provaex"}; return {view: "lab", menu: "trilha", titulo: "Prova"}; } h = "#prova-" + m[1]; history.replaceState(null, "", h); }
  if ((m = h.match(/^#prova-(\w+-\d)-final$/)) && ANO[m[1]]) { pagina = {tipo: "prova", esc: m[1]}; paginaProva(m[1]); return {view: "escola", menu: "trilha", titulo: "Prova final"}; }
  if ((m = h.match(/^#prova-(\w+-\d-\d)$/)) && BIM[m[1]]) { pagina = {tipo: "prova", esc: m[1]}; paginaProva(m[1]); return {view: "escola", menu: "trilha", titulo: "Prova"}; }
  if ((m = h.match(/^#diploma-(\d+)$/)) && E.diplomas[+m[1]]) { paginaDiploma(+m[1]); return {view: "escola", menu: "boletim", titulo: "Diploma"}; }
  return null;
}

/* ---------- para a revisão de surpresa ---------- */
function perguntasFeitas(){
  const ids = [];
  for (const a of Object.values(AULA)) if (a.bim && aulaFeita(a.id)) ids.push(...a.qs);
  for (const B of BIMS_LISTA) if (bimAprovado(B.id)) ids.push(...B.banco);
  return ids;
}
const totalAulasFeitas = () => Object.keys(E.aulas).filter(id => AULA[id] && AULA[id].bim).length;
function visitaFeita(i){ const id = "v" + (i + 1); if (AULA[id] && !aulaFeita(id)) { E.aulas[id] = {f: agora()}; salvar(); } }
function resumo(){
  const r = {};
  for (const c of ESCOLA_CURSOS) if (!c.breve) r[c.id] = contaCurso(c.id);
  return r;
}

document.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b && MODO === "escola") trocarIdioma(b.dataset.lang); });

/* ---------- modo de teste (só para o teste automático; não aparece para o aluno) ---------- */
window.__escolaTeste = {
  get semTempo(){ return T.semTempo; }, set semTempo(v){ T.semTempo = !!v; },
  acabarTempo(){ const at = provaAtiva(); if (at) { at.s.prova.inicio = agora() - at.s.prova.dur - 1000; salvar(); atualizarCronometro(); } },
  destrancar(){ E.destrancado = true; salvar(); },
  estado: () => E,
  resposta: respostaDe,
  questao: id => Q[id],
  provaAtiva: () => { const a = provaAtiva(); return a ? a.s.prova : null; },
  aulasDoBim: bid => BIM[bid] ? BIM[bid].aulas.slice() : [],
  praticasDoBim: bid => BIM[bid] ? BIM[bid].praticas.slice() : [],
  bims: () => BIMS_LISTA.map(b => b.id),
  teste: id => testeDe(id).slice(),
  aulas: () => Object.values(AULA).filter(a => a.bim).map(a => ({id: a.id, tipo: a.tipo, bim: a.bim, quiz: !!(a.obj && a.obj.tipo === "quiz"), roda: a.tipo !== "visita" && roda("a:" + a.id)})),
  praticas: () => Object.keys(PRAT).map(id => ({id, langs: ["js", "py"].filter(l => PRAT[id][l])})),
  runner: () => RUN
};

return {licao, conferir, dica, verResposta, zerar, guardarCodigo, guardarEntradas, nomeCaderno, quizEst, salvar, trocarIdioma,
  rota, rotaAtual, cartaoCurso, paginaTrilha, htmlBoletim, proximoPasso, resumo, provaAtiva, perguntasFeitas, totalAulasFeitas, visitaFeita,
  questao: id => Q[id], aulaDaLicao, htmlPergunta, opcoes, textoOpcao, nomeAula, aulaFeita, get estado(){ return E; }, AULA, BIM, ANO, CURSO, CHAVE: KE};
})();
