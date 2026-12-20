/* Escola do Código: o motor das lições, do desafio livre e do caderno.
   Roda o código do aluno (JavaScript, tela de pixels, React e 3D) e confere os desafios. */

const K = CHAVES.licoes;
let S = {atual:0, feitos:[], cod:{}, quiz:{}};
try { Object.assign(S, JSON.parse(localStorage.getItem(K) || "{}")); } catch(e) {}
if (!Array.isArray(S.feitos)) S.feitos = [];
if (!S.cod || typeof S.cod !== "object") S.cod = {};
if (!S.quiz || typeof S.quiz !== "object") S.quiz = {};
if (!(S.atual >= 0 && S.atual < L.length)) S.atual = 0;
const salvar = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch(e) {} };

const cv = $("cv"), cx = cv.getContext("2d");
let anim = null, tecla = null, timer = null, px = [], pxAll = [], runId = 0, raiz = null;
const AF = Object.getPrototypeOf(async function(){}).constructor;

function limparTela(){ cx.clearRect(0,0,16,16); }
function pararTudo(){ runId++; anim = null; tecla = null; if (timer) { clearInterval(timer); timer = null; } if (typeof PyMotor !== "undefined") { PyMotor.parar(); pyAnimando = false; $("bparar").hidden = true; } }

function mostrarSaida(out, erro){
  const el = $("saida"); el.textContent = "";
  const li = cur();
  if (!out.length && !erro) { const s = document.createElement("span"); s.className = "vazio"; s.textContent = li.tela ? "(nada na saída: olhe a tela de pixels)" : li.tipo === "react" ? "(nada na saída: olhe a tela do React embaixo)" : li.tipo === "3d" ? "(nada na saída: olhe a cena 3D embaixo)" : li.lang === "py" ? "(o código rodou, mas não mostrou nada: faltou print?)" : "(o código rodou, mas não mostrou nada: faltou console.log?)"; el.appendChild(s); }
  for (const l of out) el.appendChild(document.createTextNode(l + "\n"));
  if (erro) { const s = document.createElement("span"); s.className = "erro"; s.textContent = erro; el.appendChild(s); }
  el.scrollTop = el.scrollHeight;
}

function traduz(e){
  const m = String(e && e.message || e);
  if (m === "__LOOP") return "Parei o código: ele estava repetindo para sempre. Confira a pergunta do seu for ou while.";
  let r;
  if ((r = m.match(/^(\S+) is not defined/))) return `Erro: não conheço "${r[1]}". Você criou essa variável? Escreveu igualzinho (maiúsculas contam)?`;
  if ((r = m.match(/Cannot access '(\S+)' before initialization/))) return `Erro: "${r[1]}" foi usada antes da linha que cria ela. Crie a caixinha primeiro.`;
  if ((r = m.match(/Identifier '(\S+)' has already been declared/))) return `Erro: a caixinha "${r[1]}" já foi criada. Para mudar ela, escreva sem o let.`;
  if (/Assignment to constant/.test(m)) return "Erro: uma const não pode mudar. Use let se ela precisa mudar.";
  if ((r = m.match(/(\S+) is not a function/))) return `Erro: "${r[1]}" não é uma função. Confira o nome e os parênteses.`;
  if (/Cannot read properties of (undefined|null)/.test(m)) return "Erro: tentei pegar uma parte (com ponto ou colchete) de algo que não existe. Confira o nome e a posição na lista.";
  if (/await is only valid/.test(m)) return "Erro: await só funciona dentro de uma função async.";
  if (e instanceof SyntaxError) {
    if (/Unexpected end of input/.test(m)) return "Erro de escrita: faltou fechar alguma coisa. Conte as chaves { } e os parênteses ( ).";
    if (/Invalid or unexpected token|unterminated string/i.test(m)) return "Erro de escrita: provavelmente faltou fechar umas aspas.";
    if (/missing \) after argument list/.test(m)) return "Erro de escrita: faltou fechar um parêntese, ou falta um + entre texto e variável.";
    return "Erro de escrita: tem algo fora do lugar (aspas, parênteses, chaves ou vírgula). Detalhe em inglês: " + m;
  }
  return "Erro: " + m;
}

function protege(code){
  return code.replace(/\b(for|while)\s*\(((?:[^()]|\([^()]*\))*)\)\s*\{/g, all => all + "if(++__G.n>300000)throw new Error('__LOOP');");
}
const fmt = v => typeof v === "string" ? v : (typeof v === "object" && v !== null ? JSON.stringify(v) : String(v));

async function rodar(){
  pararTudo(); limparTela(); px = []; pxAll = [];
  const my = runId, li = cur();
  if (MODO === "desafio") contarTentativa(li.id);
  $("aviso").textContent = ""; $("aviso").className = "";
  if (li.lang === "py") return rodarPython(my);
  if (li.tipo === "react") return rodarReact(my);
  if (li.tipo === "3d") return rodar3d(my);
  const code = $("codigo").value, G0 = {n:0}, out = [], testes = {ok:0, falhou:0};
  const vivo = () => my === runId;
  const log = (...a) => { if (out.length < 500) out.push(a.map(fmt).join(" ")); if (vivo()) mostrarSaida(out); };
  const consoleF = {log};
  const pixel = (x, y, c = "white") => { if (!vivo()) return; x = Math.round(x); y = Math.round(y); const p = {x, y, c}; px.push(p); if (pxAll.length < 5000) pxAll.push(p); if (x < 0 || y < 0 || x > 15 || y > 15) return; cx.fillStyle = String(c); cx.fillRect(x, y, 1, 1); };
  const limpar = () => { if (!vivo()) return; limparTela(); px = []; };
  const aCadaQuadro = f => { if (vivo()) anim = f; };
  const quandoApertar = f => { if (vivo()) tecla = f; };
  const esperar = ms => new Promise(r => setTimeout(r, Math.max(0, Math.min(+ms || 0, 5000))));
  const igual = (a, b) => { if (!eq(a, b)) throw new Error(`esperava ${fmt(b)}, mas veio ${fmt(a)}`); };
  const testar = (nome, f) => { try { f(); testes.ok++; log("OK: " + nome); } catch(e) { testes.falhou++; log("FALHOU: " + nome + " (" + e.message + ")"); } };
  const sons = [];
  const tocar = (f, seg = 0.3, tipo = "square") => { seg = Math.max(0.02, Math.min(+seg || 0.3, 3)); if (vivo()) { sons.push({f:+f, seg, tipo}); somar(+f, seg, tipo); } return esperar(seg * 1000); };
  const t0 = performance.now();
  let ret, erro = null;
  mostrarSaida(out);
  try {
    const fn = new AF("console","pixel","limpar","aCadaQuadro","quandoApertar","esperar","testar","igual","tocar","localStorage","__G", protege(code) + "\n;{" + (li.fim || "") + "\n}");
    ret = await fn(consoleF, pixel, limpar, aCadaQuadro, quandoApertar, esperar, testar, igual, tocar, gaveta, G0);
  } catch(e) { erro = traduz(e); }
  if (!vivo()) return;
  mostrarSaida(out, erro);
  const quadrosVistos = [];
  const ctx = () => ({out, px, pxAll, code, ret, anim: !!anim, testes, sons, tempo: performance.now() - t0, quadros: quadrosVistos});
  if (erro) return;
  if (anim) {
    const f = anim; let quadros = 0;
    timer = setInterval(() => {
      if (!vivo()) return;
      G0.n = 0;
      try { f(0.1); } catch(e) { const m = traduz(e); pararTudo(); mostrarSaida(out, m); return; }
      if (quadrosVistos.length < 80) quadrosVistos.push(px.slice());
      quadros++;
      if (quadros === 40 && li.anim) conferir(ctx());
    }, 100);
    if (!li.anim) conferir(ctx());
  } else conferir(ctx());
}

/* ---------- gaveta (localStorage separado do jogo) e som ---------- */
const memoria = {};
const gaveta = {
  setItem(k, v){ v = String(v); memoria[k] = v; try { localStorage.setItem("escola-aluno:" + k, v); } catch(e) {} },
  getItem(k){ try { const v = localStorage.getItem("escola-aluno:" + k); if (v !== null) return v; } catch(e) {} return k in memoria ? memoria[k] : null; },
  removeItem(k){ delete memoria[k]; try { localStorage.removeItem("escola-aluno:" + k); } catch(e) {} }
};
let audio = null;
function somar(f, seg, tipo){
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = ["square","triangle","sine","sawtooth"].includes(tipo) ? tipo : "square";
    o.frequency.value = Math.max(30, Math.min(f || 440, 5000));
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + seg + 0.02);
  } catch(e) {}
}

/* ---------- 3D (three.js) ---------- */
const THREE_URL = "libs/three.min.js"; /* three.js r128, guardado no próprio site */
let threePronto = null, render3d = null, cena3d = null, cam3d = null;
function carregarThree(){
  if (threePronto) return threePronto;
  threePronto = new Promise((ok, falha) => { const s = document.createElement("script"); s.src = THREE_URL; s.onload = ok; s.onerror = () => { threePronto = null; falha(new Error("three")); }; document.head.appendChild(s); });
  return threePronto;
}
function limpar3d(){ const p = $("palco"); if (p && !render3d) p.textContent = ""; }
function novaCena(){
  const p = $("palco"), w = p.clientWidth || 480, h = Math.round(Math.min(360, Math.max(240, w * 0.62)));
  if (!render3d) {
    try { render3d = new THREE.WebGLRenderer({antialias:true}); } catch(e) { return false; }
    p.textContent = ""; p.appendChild(render3d.domElement);
  }
  render3d.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  render3d.setSize(w, h);
  cena3d = new THREE.Scene(); cena3d.background = new THREE.Color("#9fd0e6");
  cena3d.add(new THREE.HemisphereLight(0xfff4e0, 0x6b5a48, 0.9));
  const sol = new THREE.DirectionalLight(0xffffff, 0.7); sol.position.set(5, 10, 7); cena3d.add(sol);
  const chao = new THREE.GridHelper(20, 20, 0x8a7356, 0xb89f7a); chao.position.y = -0.5; cena3d.add(chao);
  cam3d = new THREE.PerspectiveCamera(50, w / h, 0.1, 200); cam3d.position.set(6, 5, 8); cam3d.lookAt(0, 0, 0);
  return true;
}
async function rodar3d(my){
  const vivo = () => my === runId, out = [], code = $("codigo").value, G0 = {n:0};
  const consoleF = {log:(...a) => { if (out.length < 500) out.push(a.map(fmt).join(" ")); if (vivo()) mostrarSaida(out); }};
  mostrarSaida(out);
  if (!window.THREE) {
    $("palco").textContent = "Carregando o 3D (só na primeira vez)...";
    try { await carregarThree(); } catch(e) { $("palco").textContent = ""; mostrarSaida(out, "Não consegui carregar o three.js. Se esta é a primeira visita, confira a internet e aperte RODAR de novo."); return; }
  }
  if (!vivo()) return;
  if (!novaCena()) { mostrarSaida(out, "Este aparelho não conseguiu abrir o 3D (WebGL)."); return; }
  let f3 = null;
  const aCadaQuadro = f => { if (vivo()) f3 = f; };
  const esperar = ms => new Promise(r => setTimeout(r, Math.max(0, Math.min(+ms || 0, 5000))));
  let erro = null;
  try { await new AF("THREE","cena","camera","aCadaQuadro","console","esperar","__G", protege(code))(THREE, cena3d, cam3d, aCadaQuadro, consoleF, esperar, G0); }
  catch(e) { erro = traduz(e); }
  if (!vivo()) return;
  mostrarSaida(out, erro);
  if (erro) return;
  const malhas = () => { const m = []; cena3d.traverse(o => { if (o.isMesh) m.push(o); }); return m; };
  render3d.render(cena3d, cam3d);
  const li = cur();
  const ctx = extra => Object.assign({out, code, cena: cena3d, camera: cam3d, malhas}, extra);
  if (f3) {
    let q = 0, camAntes = null;
    timer = setInterval(() => {
      if (!vivo()) return;
      G0.n = 0;
      try { f3(0.033); } catch(e) { const m = traduz(e); pararTudo(); mostrarSaida(out, m); return; }
      render3d.render(cena3d, cam3d);
      q++;
      if (q === 5) camAntes = cam3d.position.clone();
      if (q === 40 && li.anim) conferir(ctx({camAntes}));
    }, 33);
    if (!li.anim) conferir(ctx({}));
  } else conferir(ctx({}));
}

/* ---------- React ---------- */
/* React 18.3.1, ReactDOM 18.3.1 e Babel 7.24.7, guardados no próprio site (funcionam sem internet depois da primeira visita) */
const LIBS = ["libs/react.production.min.js", "libs/react-dom.production.min.js", "libs/babel.min.js"];
let libsProntas = null;
function carregarLibs(){
  if (libsProntas) return libsProntas;
  libsProntas = LIBS.reduce((p, src) => p.then(() => new Promise((ok, falha) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => falha(new Error("não consegui baixar " + src)); document.head.appendChild(s);
  })), Promise.resolve()).catch(e => { libsProntas = null; throw e; });
  return libsProntas;
}
let Guarda = null;

async function rodarReact(my){
  const prev = $("previa"), code = $("codigo").value, out = [];
  const vivo = () => my === runId;
  const consoleF = {log:(...a) => { if (out.length < 500) out.push(a.map(fmt).join(" ")); if (vivo()) mostrarSaida(out); }};
  mostrarSaida(out);
  if (!window.React || !window.Babel) {
    prev.textContent = "Carregando o React (só na primeira vez)...";
    try { await carregarLibs(); } catch(e) { prev.textContent = ""; mostrarSaida(out, "Não consegui carregar o React. Se esta é a primeira visita, confira a internet e aperte RODAR de novo."); return; }
  }
  if (!vivo()) return;
  if (!Guarda) {
    Guarda = class extends React.Component {
      constructor(p){ super(p); this.state = {e:null}; }
      static getDerivedStateFromError(e){ return {e}; }
      componentDidCatch(e){ this.props.erro(e); }
      render(){ return this.state.e ? null : this.props.children; }
    };
  }
  let js;
  try { js = Babel.transform(code, {presets:["react"]}).code; }
  catch(e) {
    const linha = (String(e.message).match(/\((\d+):\d+\)/) || [])[1];
    mostrarSaida(out, "Erro de escrita no JSX" + (linha ? " perto da linha " + linha : "") + ": confira se toda tag aberta foi fechada (<div> ... </div> ou <Cartao />), as chaves { } e os parênteses.");
    return;
  }
  let App;
  try { App = new Function("React","useState","useEffect","console", js + "\n;return typeof App==='function'?App:null;")(React, React.useState, React.useEffect, consoleF); }
  catch(e) { mostrarSaida(out, traduz(e)); return; }
  if (!App) { mostrarSaida(out, "Erro: não achei a função App. O componente principal precisa se chamar App."); return; }
  if (raiz) { try { raiz.unmount(); } catch(e) {} }
  prev.textContent = "";
  raiz = ReactDOM.createRoot(prev);
  let quebrou = false;
  raiz.render(React.createElement(Guarda, {erro: e => { quebrou = true; mostrarSaida(out, traduz(e)); }}, React.createElement(App)));
  const tique = () => new Promise(r => setTimeout(r, 30));
  await tique(); await tique();
  if (!vivo() || quebrou) return;
  const botao = re => { const ach = () => [...prev.querySelectorAll("button")].find(b => re.test(b.textContent)); return ach() ? ach : null; };
  conferir({out, code, previa: prev, texto: prev.textContent, botao, tique});
}

/* ---------- conferir ---------- */
async function conferir(x){
  if (MODO === "escola") return Escola.conferir(x);
  if (MODO === "py") return conferirPy(x);
  if (MODO !== "licao") return conferirOutro(x);
  const li = L[S.atual], i = S.atual, av = $("aviso");
  let ok = false; try { ok = li.tipo === "quiz" ? x.certas === li.q.length : !!(await li.ok(x)); } catch(e) {}
  if (S.atual !== i || MODO !== "licao") return;
  if (ok) {
    const novo = !S.feitos.includes(i);
    if (novo) S.feitos.push(i);
    salvar(); trilha();
    document.dispatchEvent(new Event("progresso"));
    if (novo) checarRevisao();
    av.className = "aviso ok"; av.textContent = i === L.length - 1 ? "Desafio cumprido! Você terminou a escola inteira, as quatro partes. Agora você sabe ler, conferir e consertar o que a IA escreve." : i === 39 ? "Desafio cumprido! Você terminou a Parte 3. A Parte 4, programar com IA, começa na próxima lição." : i === 29 ? "Desafio cumprido! Você terminou a Parte 2. A Parte 3 começa na próxima lição." : i === 13 ? "Desafio cumprido! Você terminou a Parte 1. A Parte 2 começa na próxima lição." : "Desafio cumprido! Pode ir para a próxima lição.";
  } else {
    av.className = "aviso nao"; av.textContent = "O código rodou, mas o desafio ainda não foi cumprido. Leia o desafio de novo ou peça uma DICA.";
  }
}

/* ---------- quiz ---------- */
/* o quiz serve para as lições de JavaScript (S) e de Python (SP) */
const quizLi = () => MODO === "escola" ? Escola.licao() : MODO === "py" ? LP[SP.atual] : L[S.atual];
const quizEst = () => MODO === "escola" ? Escola.quizEst() : MODO === "py" ? SP : S;
function montarQuiz(){
  const E = quizEst(), li = quizLi(), f = $("quiz"), salvo = E.quiz[E.atual] || {};
  f.innerHTML = li.q.map((q, k) => `<fieldset><legend>${k+1}. ${q.p}</legend>${q.o.map((o, j) => `<label><input type="radio" name="q${k}" value="${j}" ${salvo[k] === j ? "checked" : ""}><span>${o}</span></label>`).join("")}<p class="fb" id="fb${k}"></p></fieldset>`).join("") + `<button type="submit" class="conf">CONFERIR</button>`;
}
$("quiz").addEventListener("change", e => { if (e.target.name) { const E = quizEst(), k = +e.target.name.slice(1); (E.quiz[E.atual] = E.quiz[E.atual] || {})[k] = +e.target.value; if (E === SP) salvarPy(); else if (MODO === "escola") Escola.salvar(); else salvar(); } });
$("quiz").addEventListener("submit", e => {
  e.preventDefault();
  const E = quizEst(), li = quizLi(), r = E.quiz[E.atual] || {}; let certas = 0;
  li.q.forEach((q, k) => {
    const fb = $("fb" + k);
    if (r[k] === undefined) { fb.className = "fb errado"; fb.textContent = "Escolha uma resposta."; }
    else if (r[k] === q.c) { certas++; fb.className = "fb certo"; fb.textContent = "Certo! " + q.e; }
    else { fb.className = "fb errado"; fb.textContent = "Ainda não. Leia a explicação de novo e tente outra."; }
  });
  if (certas === li.q.length) conferir({certas});
  else { const av = $("aviso"); av.className = "aviso nao"; av.textContent = `Você acertou ${certas} de ${li.q.length}. Tente as outras de novo.`; }
});

/* ---------- teclas ---------- */
function enviaTecla(k){ if (!tecla) return; try { tecla(k); } catch(e) { const m = traduz(e); pararTudo(); mostrarSaida([], m); } }
document.addEventListener("keydown", e => {
  const a = document.activeElement;
  if (a === $("codigo") || (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA"))) return;
  const k = {ArrowUp:"cima",ArrowDown:"baixo",ArrowLeft:"esquerda",ArrowRight:"direita"}[e.key];
  if (k && tecla) { e.preventDefault(); enviaTecla(k); }
});
$("setas").addEventListener("click", e => { const b = e.target.closest("button[data-k]"); if (b) enviaTecla(b.dataset.k); });
cv.tabIndex = 0;

/* ---------- navegação ---------- */
const parteDe = i => Math.max(0, PARTES.findIndex(p => i >= p.de && i <= p.ate));
/* a faixa vermelha da lição: só as lições da parte em que você está */
function trilha(){
  if (MODO !== "licao") return;
  const k = parteDe(S.atual), p = PARTES[k], n = p.ate - p.de + 1;
  const feitas = S.feitos.filter(i => i >= p.de && i <= p.ate).length;
  $("labMigalha").innerHTML = `<a href="#trilha">TRILHA</a> <span aria-hidden="true">›</span> ${esc(p.n)} <span class="conta">${feitas} de ${n} feitas</span>`;
  $("trilha").innerHTML = L.slice(p.de, p.ate + 1).map((l, j) => { const i = p.de + j, f = S.feitos.includes(i); return `<button class="${f?"feito":""} ${i===S.atual?"atual":""}" data-i="${i}" title="${esc(l.t)}" aria-label="Lição ${i+1}: ${esc(l.t)}${f ? " (feita)" : ""}" ${i===S.atual ? 'aria-current="page"' : ""}>${i+1}</button>`; }).join("");
  $("barra").style.width = (100 * feitas / n) + "%";
}

function abrir(i){
  entrarModo("licao");
  pararTudo(); limparTela();
  if (raiz) { try { raiz.unmount(); } catch(e) {} raiz = null; }
  S.atual = Math.max(0, Math.min(L.length - 1, i)); salvar();
  marcarCurso("js");
  const li = L[S.atual], quiz = li.tipo === "quiz";
  const parte = "PARTE " + (parteDe(S.atual) + 1) + " · ";
  $("texto").innerHTML = `<div class="num">${parte}LIÇÃO ${S.atual+1} DE ${L.length}${S.feitos.includes(S.atual) ? ' · <span class="feita">FEITA</span>' : ""}</div><h2>${li.t}</h2>${li.h}` + (quiz ? "" : `<div class="desafio"><h3>Desafio</h3><p>${li.d}</p></div>`) + (typeof cartaoVisitas === "function" ? cartaoVisitas(S.atual + 1) : "");
  $("labCodigo").hidden = quiz; $("quiz").hidden = !quiz;
  if (quiz) montarQuiz();
  else {
    $("codigo").value = S.cod[S.atual] ?? li.c;
    $("rotulo").textContent = "lição " + (S.atual + 1) + (li.tipo === "react" ? " · React (JSX)" : "");
    $("tela").hidden = !li.tela; $("setas").hidden = !li.setas;
    $("caixaPrevia").hidden = li.tipo !== "react"; $("previa").textContent = "";
    $("caixa3d").hidden = li.tipo !== "3d"; if (li.tipo === "3d") limpar3d();
    $("saida").innerHTML = '<span class="vazio">Aperte RODAR para ver o que o código faz.</span>';
  }
  $("aviso").textContent = ""; $("aviso").className = ""; $("extra").innerHTML = "";
  $("ant").disabled = S.atual === 0; $("prox").disabled = S.atual === L.length - 1;
  trilha();
  if (location.hash !== "#licao-" + (S.atual + 1)) history.replaceState(null, "", "#licao-" + (S.atual + 1));
  if (li.tipo === "react") carregarLibs().catch(() => {});
  if (li.tipo === "3d") carregarThree().catch(() => {});
}

/* nas lições de Python os endereços são #py-N; nas de JavaScript, #licao-N */
const prefixo = () => MODO === "py" ? "#py-" : "#licao-";
const estLicao = () => MODO === "py" ? SP : S;
const liAtual = () => MODO === "py" ? LP[SP.atual] : L[S.atual];
const salvarLicao = () => MODO === "py" ? salvarPy() : salvar();
$("trilha").addEventListener("click", e => { const d = e.target.closest("button[data-ir]"); if (d) { irPara(d.dataset.ir); return; } const b = e.target.closest("button[data-i]"); if (b) irPara(prefixo() + (+b.dataset.i + 1)); });
$("rodar").onclick = rodar;
$("ant").onclick = () => { if (MODO === "escola") { if ($("ant").dataset.ir) irPara($("ant").dataset.ir); return; } irPara(prefixo() + estLicao().atual); };
$("prox").onclick = () => { if (MODO === "escola") { if ($("prox").dataset.ir) irPara($("prox").dataset.ir); return; } irPara(prefixo() + (estLicao().atual + 2)); };
$("bzerar").onclick = () => { if (MODO === "escola") return Escola.zerar(); const E = estLicao(); delete E.cod[E.atual]; if (E === SP) delete SP.ent[SP.atual]; salvarLicao(); if (E === SP) abrirPy(SP.atual); else abrir(S.atual); };
$("bdica").onclick = () => { if (MODO === "escola") return Escola.dica(); $("extra").innerHTML = `<div class="dica"><b>Dica:</b> ${esc(liAtual().dica)}</div>`; };
$("bresp").onclick = () => {
  if (MODO === "escola") return Escola.verResposta();
  const li = liAtual();
  $("extra").innerHTML = `<div class="resp"><pre>${esc(li.r)}</pre><button id="usar">USAR ESTA RESPOSTA</button></div>`;
  $("usar").onclick = () => { const E = estLicao(); $("codigo").value = li.r; E.cod[E.atual] = li.r; salvarLicao(); if (MODO === "py") conferirCaixaEntradas(); rodar(); };
};
$("codigo").addEventListener("input", e => {
  const v = e.target.value;
  if (typeof conferirCaixaEntradas === "function") conferirCaixaEntradas();
  if (MODO === "escola") Escola.guardarCodigo(v);
  else if (MODO === "py") { SP.cod[SP.atual] = v; salvarPy(); }
  else if (MODO === "licao") { S.cod[S.atual] = v; salvar(); }
  else if (MODO === "desafio") { SD.cod[SD.atual] = v; gravar(KD, SD); }
  else { rasc[SC.atual || "_novo"] = v; estadoCaderno(); }
});
$("codigo").addEventListener("keydown", e => {
  const t = e.target;
  const py = typeof ehPython === "function" && ehPython();
  if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); const s = t.selectionStart; t.setRangeText(py ? "    " : "  ", s, t.selectionEnd, "end"); t.dispatchEvent(new Event("input")); }
  /* no Python, o Enter já coloca o recuo certo (e 4 espaços a mais depois de uma linha que termina com :) */
  if (py && e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.isComposing && t.selectionStart === t.selectionEnd) {
    const s = t.selectionStart, ini = t.value.lastIndexOf("\n", s - 1) + 1, linha = t.value.slice(ini, s);
    let rec = (linha.match(/^[ \t]*/) || [""])[0];
    if (/:\s*(#.*)?$/.test(linha)) rec += "    ";
    e.preventDefault(); t.setRangeText("\n" + rec, s, s, "end"); t.dispatchEvent(new Event("input"));
  }
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); rodar(); }
  if (MODO === "caderno" && (e.key === "s" || e.key === "S") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvarCodigoCaderno(); }
  if (e.key === "Escape") t.blur();
});


/* ================= DESAFIO LIVRE, CADERNO E REVISÃO ================= */
const KD = CHAVES.desafios, KC = CHAVES.caderno, KR = CHAVES.revisao;
const SD = ler(KD, {atual: null, feitos: {}, cod: {}, tent: {}});
for (const c of ["feitos", "cod", "tent"]) if (!SD[c] || typeof SD[c] !== "object") SD[c] = {};
const SC = ler(KC, {atual: null, itens: []});
if (!Array.isArray(SC.itens)) SC.itens = [];
SC.itens = SC.itens.filter(it => it && typeof it.id === "string" && typeof it.code === "string");
const SR = ler(KR, {base: null, visita: 0, pend: null, hist: {}});
if (!SR.hist || typeof SR.hist !== "object") SR.hist = {};

/* o que sobrou pintado na tela: "x,y" -> cor */
function telaFinal(lista){
  const m = new Map();
  for (const p of lista || []) if (p.x >= 0 && p.y >= 0 && p.x <= 15 && p.y <= 15) m.set(p.x + "," + p.y, String(p.c).toLowerCase().replace(/\s/g, ""));
  return m;
}
const pontos = m => [...m.keys()].map(k => k.split(",").map(Number));

/* ---------- modos ---------- */
let MODO = "licao";
function cur(){
  if (MODO === "escola") return Escola.licao();
  if (MODO === "py") return LP[SP.atual];
  if (MODO === "desafio") return D[idxDesafio()];
  if (MODO === "caderno") { const it = itemCaderno(); const tipo = it ? it.tipo : "js"; return tipo === "react" || tipo === "3d" ? {tipo} : tipo === "py" ? {tela:1, setas:1, lang:"py"} : {tela:1, setas:1}; }
  return L[S.atual];
}
function entrarModo(m){
  if (MODO !== m) pararTudo();
  MODO = m; document.body.dataset.modo = m;
  if (m !== "escola") delete document.body.dataset.esc;
  $("texto").setAttribute("aria-live", m === "licao" ? "polite" : "off");
  const licao = m === "licao" || m === "py" || m === "escola";
  $("trilhaLab").hidden = !licao; $("navLicoes").hidden = !licao;
  $("caixaEntradas").hidden = true; $("bparar").hidden = true;
  if (m === "desafio") $("labMigalha").innerHTML = `DESAFIO LIVRE <span class="conta">${D.filter(x => SD.feitos[x.id]).length} de ${D.length} feitos</span>`;
  if (m === "caderno") $("labMigalha").innerHTML = `CADERNO <span class="conta">os seus códigos guardados</span>`;
  $("codigo").placeholder = m === "desafio" ? "Escreva o seu código aqui, do zero." : m === "caderno" ? "Escreva o seu código aqui." : "";
}
function prepararLab(cfg, rotulo){
  pararTudo(); limparTela();
  if (raiz) { try { raiz.unmount(); } catch(e) {} raiz = null; }
  $("labCodigo").hidden = false; $("quiz").hidden = true;
  $("rotulo").textContent = rotulo;
  $("tela").hidden = !cfg.tela; $("setas").hidden = !cfg.setas;
  $("caixaPrevia").hidden = cfg.tipo !== "react"; $("previa").textContent = "";
  $("caixa3d").hidden = cfg.tipo !== "3d";
  if (cfg.tipo === "3d") { limpar3d(); carregarThree().catch(() => {}); }
  if (cfg.tipo === "react") carregarLibs().catch(() => {});
  if (cfg.lang === "py") PyMotor.iniciar().catch(() => {});
  $("saida").innerHTML = '<span class="vazio">Aperte RODAR para ver o que o código faz.</span>';
  $("aviso").textContent = ""; $("aviso").className = ""; $("extra").innerHTML = "";
}
const rotuloTipo = t => t === "react" ? " · React (JSX)" : t === "3d" ? " · 3D" : t === "py" ? " · Python" : "";

/* ---------- desafio livre ---------- */
let marcados = {}, rodouOk = false;
function idxDesafio(){ const i = D.findIndex(d => d.id === SD.atual); return i < 0 ? 0 : i; }
function abrirDesafio(id){
  entrarModo("desafio");
  if (id && D.some(d => d.id === id)) SD.atual = id;
  const d = D[idxDesafio()]; SD.atual = d.id; gravar(KD, SD);
  rodouOk = false;
  prepararLab(d, "desafio livre · " + NIVEL[d.nivel] + rotuloTipo(d.lang === "py" ? "py" : d.tipo));
  $("codigo").value = SD.cod[d.id] || "";
  $("entradas").value = d.ent || "";
  conferirCaixaEntradas();
  $("bterminei").hidden = !d.manual;
  desenharDesafio();
  if (location.hash !== "#desafio-" + d.id) history.replaceState(null, "", "#desafio-" + d.id);
}
function htmlDica(d){
  const n = SD.tent[d.id] || 0;
  if (n >= 2) return `<details class="dica"><summary>VER A DICA</summary><p>${esc(d.dica)}</p></details>`;
  return `<p class="dica trancada">A dica abre depois de 2 tentativas (cada RODAR conta uma). Você fez ${n}.</p>`;
}
function desenharDesafio(){
  const d = D[idxDesafio()], feito = !!SD.feitos[d.id], total = D.filter(x => SD.feitos[x.id]).length;
  let h = `<div class="num">DESAFIO LIVRE · ${total} DE ${D.length} FEITOS</div><h2>${d.t}</h2>
<p class="selos"><span class="selo n-${d.nivel}">${NIVEL[d.nivel].toUpperCase()}</span><span class="selo">${d.lang === "py" ? "Python" : "JavaScript"}</span><span class="selo">depois da Parte ${d.parte}${d.lang === "py" ? " do Python" : ""}</span>${d.tipo ? `<span class="selo">${d.tipo === "react" ? "React" : "3D"}</span>` : ""}${feito ? '<span class="selo feito">FEITO</span>' : ""}</p>
<div class="desafio"><h3>O pedido</h3><p>${d.p}</p></div>
<p class="sem">Aqui não tem código pronto nem resposta: você começa do zero, roda muitas vezes e erra à vontade. ${d.manual ? "Este a escola não consegue conferir sozinha. Teste de verdade, marque a lista e aperte EU TERMINEI." : "A escola confere sozinha toda vez que você aperta RODAR."}</p>`;
  if (d.manual) h += `<fieldset class="lista"><legend>O que conferir antes do EU TERMINEI</legend>${d.manual.map((c, k) => `<label><input type="checkbox" data-marca="${d.id}:${k}" ${marcados[d.id + ":" + k] ? "checked" : ""}><span>${c}</span></label>`).join("")}</fieldset>`;
  const filtro = ["js", "py"].includes(SD.filtro) ? SD.filtro : "todas";
  const daLingua = x => filtro === "todas" || (filtro === "py") === (x.lang === "py");
  h += `<div id="dicaD">${htmlDica(d)}</div><h3 class="lt">Todos os desafios</h3>
<div class="filtro" role="group" aria-label="Filtrar por linguagem">${[["todas", "TODAS"], ["js", "JAVASCRIPT"], ["py", "PYTHON"]].map(([v, n]) => `<button class="bt peq" data-filtro="${v}" aria-pressed="${filtro === v}">${n}</button>`).join("")}</div>`;
  for (const n of [1, 2, 3]) { const lista = D.filter(x => x.nivel === n && daLingua(x)); if (lista.length) h += `<div class="nivel">${NIVEL[n].toUpperCase()}</div><div class="dlista">${lista.map(x => `<button data-d="${x.id}" class="${x.id === d.id ? "atual" : ""} ${SD.feitos[x.id] ? "feito" : ""}" ${x.id === d.id ? 'aria-current="true"' : ""}><span>${x.t}</span><small>${x.lang === "py" ? "Python · " : ""}${SD.feitos[x.id] ? "feito" : "depois da Parte " + x.parte}</small></button>`).join("")}</div>`; }
  $("texto").innerHTML = h;
}
function contarTentativa(id){
  if (!id) return;
  SD.tent[id] = (SD.tent[id] || 0) + 1; gravar(KD, SD);
  const el = $("dicaD"); if (el && SD.tent[id] <= 2 && !el.querySelector("details[open]")) el.innerHTML = htmlDica(D[idxDesafio()]);
}
function marcarDesafio(id){ const novo = !SD.feitos[id]; SD.feitos[id] = Date.now(); gravar(KD, SD); desenharDesafio(); entrarModo("desafio"); document.dispatchEvent(new Event("progresso")); return novo; }
async function conferirOutro(x){
  if (MODO !== "desafio") return;
  const d = D[idxDesafio()], id = d.id, av = $("aviso");
  if (d.manual) { rodouOk = true; av.className = "aviso nao"; av.textContent = "Rodou! Agora teste o seu jogo de verdade, marque a lista e aperte EU TERMINEI quando tudo estiver certo."; return; }
  let ok = false; try { ok = !!(await d.ok(x)); } catch(e) {}
  if (MODO !== "desafio" || SD.atual !== id) return;
  if (ok) {
    const novo = marcarDesafio(id);
    av.className = "aviso ok"; av.textContent = "Desafio livre cumprido! Você fez sem resposta pronta. " + (novo ? "Ele ficou marcado como feito." : "Ele já estava feito, e você fez de novo.");
  } else {
    av.className = "aviso nao"; av.textContent = "O código rodou, mas o pedido ainda não foi cumprido. Leia o pedido de novo, palavra por palavra." + ((SD.tent[id] || 0) >= 2 ? " A dica já está aberta, logo abaixo do pedido." : "");
  }
}
$("bterminei").onclick = () => {
  const d = D[idxDesafio()], av = $("aviso");
  if (MODO !== "desafio" || !d.manual) return;
  const faltam = d.manual.filter((c, k) => !marcados[d.id + ":" + k]).length;
  if (!rodouOk) { av.className = "aviso nao"; av.textContent = "Primeiro aperte RODAR e teste o seu código de verdade."; return; }
  if (faltam) { av.className = "aviso nao"; av.textContent = faltam === 1 ? "Falta 1 item da lista. Teste e marque." : `Faltam ${faltam} itens da lista. Teste cada um e marque.`; return; }
  marcarDesafio(d.id);
  av.className = "aviso ok"; av.textContent = "Muito bem! Desafio livre marcado como feito. Guarde ele no caderno para mostrar depois.";
};

/* ---------- caderno ---------- */
let rasc = {}, pedeApagar = null, renomeando = null, msgCaderno = "";
function itemCaderno(){ return SC.itens.find(it => it.id === SC.atual) || null; }
const novoId = () => "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function nomeLivre(base, exceto){ base = String(base).trim().slice(0, 60) || "Sem nome"; let n = base, k = 2; while (SC.itens.some(it => it.nome === n && it.id !== exceto)) n = base + " (" + (k++) + ")"; return n; }
const quando = t => { try { return new Date(t).toLocaleDateString("pt-BR", {day:"2-digit", month:"2-digit"}) + " às " + new Date(t).toLocaleTimeString("pt-BR", {hour:"2-digit", minute:"2-digit"}); } catch(e) { return ""; } };
function abrirCaderno(id){
  entrarModo("caderno");
  if (id && SC.itens.some(it => it.id === id)) SC.atual = id;
  if (!itemCaderno()) SC.atual = SC.itens.length ? SC.itens[0].id : null;
  gravar(KC, SC);
  pedeApagar = null; renomeando = null;
  const it = itemCaderno(), tipo = it ? it.tipo : "js";
  prepararLab(cur(), "caderno" + (it ? " · " + it.nome : "") + rotuloTipo(tipo));
  $("codigo").value = rasc[SC.atual || "_novo"] ?? (it ? it.code : "");
  $("entradas").value = "";
  conferirCaixaEntradas();
  desenharCaderno();
  if (location.hash !== "#caderno") history.replaceState(null, "", "#caderno");
}
function sujo(){ const it = itemCaderno(); return it ? $("codigo").value !== it.code : $("codigo").value.trim() !== ""; }
function estadoCaderno(){
  const el = $("estadoC"); if (!el) return;
  if (msgCaderno) { el.className = "estado " + (msgCaderno.startsWith("Não") ? "sujo" : "limpo"); el.textContent = msgCaderno; msgCaderno = ""; return; }
  const s = sujo(), it = itemCaderno();
  el.className = "estado " + (s ? "sujo" : "limpo");
  el.textContent = s ? (it ? "Tem mudanças que ainda não foram salvas. Aperte SALVAR." : "Este código ainda não está no caderno. Aperte SALVAR.") : (it ? "Tudo salvo." : "");
}
function desenharCaderno(){
  const it = itemCaderno(), n = SC.itens.length;
  let h = `<div class="num">CADERNO · ${n === 1 ? "1 CÓDIGO GUARDADO" : n + " CÓDIGOS GUARDADOS"}</div><h2>Caderno</h2>
<p>Aqui ficam os seus códigos, com o nome que você quiser. Eles continuam aqui quando você fecha a página, neste navegador. Use o editor ao lado: RODAR, a tela de pixels e as setas funcionam igual às lições. Para começar um código novo, aperte NOVO EM JAVASCRIPT ou NOVO EM PYTHON.</p>
<div class="cab-c">`;
  if (it) h += `<label for="nomeC">Nome deste código</label><div class="linhaC"><input class="campo" id="nomeC" maxlength="60" value="${esc(it.nome)}"><button class="bt peq" data-acao="renomearAtual">RENOMEAR</button></div><p class="sem" style="margin:8px 0 0">${it.tipo === "js" ? "JavaScript com tela de pixels" : it.tipo === "py" ? "Python com tela de pixels" : it.tipo === "react" ? "React (JSX)" : "3D com three.js"}${it.quando ? " · salvo em " + quando(it.quando) : ""}</p>`;
  else h += `<b>Código novo</b><p class="sem" style="margin:6px 0 0">Escreva no editor (em JavaScript) e aperte SALVAR para guardar. Ou aperte NOVO EM JAVASCRIPT ou NOVO EM PYTHON.</p>`;
  h += `<p class="estado" id="estadoC" role="status"></p></div><h3 class="lt">Seus códigos</h3>`;
  if (!n) h += `<p class="vazioC">O caderno está vazio. Aperte NOVO EM JAVASCRIPT ou NOVO EM PYTHON, ou use GUARDAR NO CADERNO dentro de uma lição ou de um desafio.</p>`;
  else h += `<ul class="clista">${SC.itens.map(x => {
    const cls = x.id === SC.atual ? "atual" : "";
    if (pedeApagar === x.id) return `<li class="${cls}"><p class="pergunta">Apagar "${esc(x.nome)}" para sempre? Não dá para desfazer.</p><button class="bt peq pri" data-acao="apagarSim" data-id="${x.id}">SIM, APAGAR</button><button class="bt peq" data-acao="apagarNao">NÃO</button></li>`;
    if (renomeando === x.id) return `<li class="${cls}"><input class="campo" id="renC" maxlength="60" value="${esc(x.nome)}" aria-label="Novo nome"><button class="bt peq pri" data-acao="renOk" data-id="${x.id}">OK</button><button class="bt peq" data-acao="renNao">CANCELAR</button></li>`;
    return `<li class="${cls}"><button class="abrirC" data-acao="abrirC" data-id="${x.id}" ${x.id === SC.atual ? 'aria-current="true"' : ""}>${esc(x.nome)}<small>${x.tipo === "react" ? "React · " : x.tipo === "3d" ? "3D · " : x.tipo === "py" ? "Python · " : "JavaScript · "}${x.quando ? quando(x.quando) : ""}${rasc[x.id] !== undefined && rasc[x.id] !== x.code ? " · não salvo" : ""}</small></button><button class="bt peq" data-acao="renomear" data-id="${x.id}">RENOMEAR</button><button class="bt peq" data-acao="apagar" data-id="${x.id}">APAGAR</button></li>`;
  }).join("")}</ul>`;
  $("texto").innerHTML = h;
  estadoCaderno();
}
function salvarCodigoCaderno(){
  if (MODO !== "caderno") return;
  const code = $("codigo").value;
  let it = itemCaderno();
  if (!it) { it = {id: novoId(), nome: nomeLivre("Meu código"), code, tipo: "js", quando: Date.now()}; SC.itens.unshift(it); SC.atual = it.id; delete rasc._novo; }
  it.code = code; it.quando = Date.now(); delete rasc[it.id];
  msgCaderno = gravar(KC, SC) ? "Salvo no caderno." : "Não consegui salvar: este navegador não deixa guardar. Copie o código para não perder.";
  $("rotulo").textContent = "caderno · " + it.nome + rotuloTipo(it.tipo);
  desenharCaderno();
}
function novoCaderno(tipo){
  const v = $("codigo").value, it = itemCaderno();
  if (it && v !== it.code) rasc[it.id] = v;
  const py = tipo === "py";
  const novo = {id: novoId(), nome: nomeLivre((py ? "Python " : "Código ") + (SC.itens.length + 1)), code: py ? "# escreva o seu código em Python aqui\nprint(\"Ave, Coliseu!\")\n" : "", tipo: py ? "py" : "js", quando: Date.now()};
  SC.itens.unshift(novo); SC.atual = novo.id;
  const ok = gravar(KC, SC);
  abrirCaderno(novo.id);
  msgCaderno = ok ? `Criei "${novo.nome}". Escreva e aperte SALVAR.` : "Não consegui guardar no navegador: o caderno só vai durar enquanto a página estiver aberta.";
  estadoCaderno();
  $("codigo").focus();
}
function renomear(id, nome){
  const it = SC.itens.find(x => x.id === id); if (!it) return;
  nome = String(nome || "").trim();
  if (nome) it.nome = nomeLivre(nome, id);
  gravar(KC, SC); renomeando = null;
  if (id === SC.atual) $("rotulo").textContent = "caderno · " + it.nome + rotuloTipo(it.tipo);
  desenharCaderno();
}
$("bsalvarC").onclick = salvarCodigoCaderno;
$("bnovoC").onclick = () => novoCaderno("js");
$("bnovoPy").onclick = () => novoCaderno("py");
$("bguardar").onclick = () => {
  let nome, tipo;
  if (MODO === "escola") { const n = Escola.nomeCaderno(); if (!n) return; nome = n.nome; tipo = n.tipo; }
  else if (MODO === "licao") { const li = L[S.atual]; nome = "Lição " + (S.atual + 1) + ": " + li.t; tipo = li.tipo === "react" || li.tipo === "3d" ? li.tipo : "js"; }
  else if (MODO === "py") { const li = LP[SP.atual]; nome = "Python, lição " + (SP.atual + 1) + ": " + li.t; tipo = "py"; }
  else if (MODO === "desafio") { const d = D[idxDesafio()]; nome = "Desafio: " + d.t; tipo = d.lang === "py" ? "py" : d.tipo || "js"; }
  else return;
  const it = {id: novoId(), nome: nomeLivre(nome), code: $("codigo").value, tipo, quando: Date.now()};
  SC.itens.unshift(it);
  const ok = gravar(KC, SC);
  $("extra").innerHTML = `<div class="dica" role="status"><b>${ok ? "Guardado no caderno" : "Guardei só por enquanto"}</b> como "${esc(it.nome)}".${ok ? "" : " Este navegador não deixa salvar de verdade."} <button class="bt peq" data-abrir-c="${it.id}">ABRIR NO CADERNO</button></div>`;
};
$("extra").addEventListener("click", e => { const b = e.target.closest("[data-abrir-c]"); if (b) { SC.atual = b.dataset.abrirC; gravar(KC, SC); irPara("#caderno"); } });

/* cliques dentro do texto (lista de desafios e caderno) */
$("texto").addEventListener("click", e => {
  const bd = e.target.closest("button[data-d]");
  if (bd) { irPara("#desafio-" + bd.dataset.d); return; }
  const bf = e.target.closest("button[data-filtro]");
  if (bf && MODO === "desafio") { SD.filtro = bf.dataset.filtro; gravar(KD, SD); desenharDesafio(); const n = $("texto").querySelector(`[data-filtro="${SD.filtro}"]`); if (n) n.focus(); return; }
  const b = e.target.closest("[data-acao]"); if (!b || MODO !== "caderno") return;
  const a = b.dataset.acao, id = b.dataset.id;
  if (a === "abrirC") { const it = itemCaderno(); if (it && $("codigo").value !== it.code) rasc[it.id] = $("codigo").value; else if (!it && $("codigo").value.trim()) rasc._novo = $("codigo").value; abrirCaderno(id); $("texto").scrollIntoView({block:"start"}); }
  else if (a === "renomearAtual") renomear(SC.atual, $("nomeC").value);
  else if (a === "renomear") { renomeando = id; pedeApagar = null; desenharCaderno(); const i = $("renC"); if (i) { i.focus(); i.select(); } }
  else if (a === "renOk") renomear(id, $("renC").value);
  else if (a === "renNao") { renomeando = null; desenharCaderno(); }
  else if (a === "apagar") { pedeApagar = id; renomeando = null; desenharCaderno(); const s = $("texto").querySelector('[data-acao="apagarNao"]'); if (s) s.focus(); }
  else if (a === "apagarNao") { pedeApagar = null; desenharCaderno(); }
  else if (a === "apagarSim") {
    const it = SC.itens.find(x => x.id === id);
    SC.itens = SC.itens.filter(x => x.id !== id); delete rasc[id]; pedeApagar = null;
    const ok = gravar(KC, SC);
    if (SC.atual === id) { SC.atual = SC.itens.length ? SC.itens[0].id : null; abrirCaderno(SC.atual); }
    else desenharCaderno();
    msgCaderno = ok ? `Apaguei "${it ? it.nome : ""}".` : "Não consegui apagar no navegador."; estadoCaderno();
  }
});
$("texto").addEventListener("change", e => {
  const c = e.target.closest("input[data-marca]"); if (c) marcados[c.dataset.marca] = c.checked;
});
$("texto").addEventListener("keydown", e => {
  if (MODO !== "caderno") return;
  if (e.key === "Escape" && e.target.id === "renC") { e.preventDefault(); renomeando = null; desenharCaderno(); return; }
  if (e.key !== "Enter") return;
  if (e.target.id === "nomeC") { e.preventDefault(); renomear(SC.atual, e.target.value); }
  if (e.target.id === "renC") { e.preventDefault(); renomear(renomeando, e.target.value); }
});
