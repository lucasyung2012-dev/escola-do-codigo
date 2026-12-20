/* Escola do Código: CÓDIGO DO JOGO. As 16 visitas aos arquivos de verdade do Coliseu das IAs.
   Os trechos de código ficam em dados-visitas.js (gerado por ferramentas/visitas/gerar.js). */

/* Os assuntos das visitas (números das visitas, começando do 1). */
const GRUPOS_VISITAS = [
  {t: "Luta", d: "Como o jogo faz a conta do dano, do fôlego e dos golpes.", v: [2, 3, 4]},
  {t: "Desenho e telas", d: "Como a página começa, a pixel art feita de código e a barra de vida em React.", v: [1, 5, 6]},
  {t: "Save", d: "Como o jogo guarda o seu progresso e conserta saves velhos.", v: [7]},
  {t: "Cidade 3D", d: "A luz, as paredes, as portas e a câmera da cidade de Roma.", v: [8, 9, 10, 14]},
  {t: "Som", d: "Os sons do jogo, feitos só com números.", v: [11]},
  {t: "Testes", d: "O código que confere se a luta continua certa.", v: [12]},
  {t: "História e minijogos", d: "O roteiro do modo História e as regras do xadrez.", v: [13, 15]},
  {t: "Publicar", d: "Como o jogo vai para a internet sozinho.", v: [16]}
];

/* Depois de qual lição vale a pena fazer cada visita: a maior lição que ela cita. */
const recomendadaDepois = vi => Math.max(...V[vi].licoes);
const grupoDaVisita = vi => GRUPOS_VISITAS.find(g => g.v.includes(vi + 1));

/* estado das visitas: lido aqui fora porque outras páginas (início, lições, progresso) também usam */
const VS = (() => {
  const s = ler(CHAVES.jogo, {atual: 0, feitos: [], quiz: {}, semTipos: false});
  if (!Array.isArray(s.feitos)) s.feitos = [];
  if (!s.quiz || typeof s.quiz !== "object") s.quiz = {};
  if (!(s.atual >= 0 && s.atual < V.length)) s.atual = 0;
  return s;
})();

/* O cartão "Veja isso no jogo de verdade", que aparece nas lições que as visitas citam (n = número da lição). */
function cartaoVisitas(n){
  const lista = V.map((v, i) => ({v, i})).filter(x => x.v.licoes.includes(n));
  if (!lista.length) return "";
  return `<aside class="no-jogo"><h3>Veja isso no jogo de verdade</h3><p>Esta lição aparece no código do Coliseu das IAs:</p><ul>${lista.map(({v, i}) => {
    const r = recomendadaDepois(i), feita = VS.feitos.includes(i);
    const quando = r > n ? `melhor depois da lição ${r}` : r === n ? "boa para fazer agora" : `recomendada depois da lição ${r}`;
    return `<li><a href="#visita-${i + 1}"><b>Visita ${i + 1}: ${esc(v.t)}</b><small>${esc(v.arq)} · ${quando}${feita ? " · feita" : ""}</small></a></li>`;
  }).join("")}</ul></aside>`;
}

const Visitas = (() => {
const salvar = () => gravar(CHAVES.jogo, VS);
const KW = new Set("const let var function return if else for of in while do export import from type interface new true false null undefined typeof as default extends continue break try catch finally this async await class switch case throw void keyof readonly".split(" "));
function pintar(txt, st, lang){
  let o = "", i = 0;
  const n = txt.length;
  if (lang === "yaml") {
    const t = txt.trimStart();
    if (t.startsWith("#")) return `<span class="c">${esc(txt)}</span>`;
    const m = txt.match(/^(\s*-?\s*)([\w.-]+)(:)(.*)$/);
    if (m) return esc(m[1]) + `<span class="y">${esc(m[2])}</span>` + esc(m[3]) + pintarYamlValor(m[4]);
    return pintarYamlValor(txt);
  }
  while (i < n) {
    if (st.com) {
      const f = txt.indexOf("*/", i);
      if (f < 0) { o += `<span class="c">${esc(txt.slice(i))}</span>`; return o; }
      o += `<span class="c">${esc(txt.slice(i, f + 2))}</span>`; i = f + 2; st.com = false; continue;
    }
    const c = txt[i], d = txt[i + 1];
    if (c === "/" && d === "/") { o += `<span class="c">${esc(txt.slice(i))}</span>`; return o; }
    if (c === "/" && d === "*") { st.com = true; continue; }
    if (c === "'" || c === '"' || c === "`") {
      let j = i + 1;
      while (j < n && txt[j] !== c) j += txt[j] === "\\" ? 2 : 1;
      o += `<span class="s">${esc(txt.slice(i, j + 1))}</span>`; i = j + 1; continue;
    }
    if (/[0-9]/.test(c) && !/[\w$]/.test(txt[i - 1] || "")) {
      const m = txt.slice(i).match(/^\d+(\.\d+)?(e-?\d+)?/);
      o += `<span class="n">${m[0]}</span>`; i += m[0].length; continue;
    }
    if (/[A-Za-z_$]/.test(c)) {
      const m = txt.slice(i).match(/^[\w$]+/)[0];
      o += KW.has(m) && txt[i - 1] !== "." ? `<span class="k">${m}</span>` : esc(m); i += m.length; continue;
    }
    o += esc(c); i++;
  }
  return o;
}
function pintarYamlValor(v){
  const h = v.indexOf(" #");
  const a = h >= 0 ? v.slice(0, h) : v, b = h >= 0 ? v.slice(h) : "";
  return esc(a).replace(/(&quot;[^&]*&quot;|'[^']*')/g, '<span class="s">$1</span>') + (b ? `<span class="c">${esc(b)}</span>` : "");
}
// uma linha marcada à mão: o que está entre ⟦ ⟧ é só tipo
function linhaHtml(marcada, st, lang){
  const partes = marcada.split(/(⟦[^⟧]*⟧)/);
  let o = "";
  for (const p of partes) {
    if (!p) continue;
    if (p.startsWith("⟦")) {
      const t = p.slice(1, -1);
      if (t.includes("/*") && !t.includes("*/")) st.com = true;
      else if (st.com && t.includes("*/")) st.com = false;
      o += `<span class="ty">${esc(t)}</span>`;
    } else o += pintar(p, st, lang);
  }
  return o;
}
const soTipo = (m) => m.replace(/⟦[^⟧]*⟧/g, "").trim() === "" && m.trim() !== "";

/* ---------- montar uma visita ---------- */
let selecao = {};   // bloco -> índice da explicação aberta
function montarBlocos(v){
  $("vjBlocos").innerHTML = v.blocos.map((b, bi) => {
    const st = {com:false};
    const ate = b.de + b.l.length - 1;
    const cobre = new Set(); b.ex.forEach(([a, z]) => { for (let k = a; k <= z; k++) cobre.add(k); });
    const todoTipo = b.l.every((m) => soTipo(m) || !m.trim());
    const linhas = b.l.map((m, k) => {
      const n = b.de + k, t = soTipo(m) || (todoTipo && !m.trim());
      return `<div class="ln${cobre.has(n) ? " tem" : ""}${t ? " todo-tipo" : ""}" data-b="${bi}" data-n="${n}" role="button" tabindex="0" aria-label="Linha ${n}"><span class="nn">${n}</span><span class="tx">${linhaHtml(m, st, b.lang) || " "}</span></div>`;
    }).join("");
    return `<div class="editor"><div class="topo"><b>${esc(b.arq)}</b><span>${b.de === ate ? "linha " + b.de : "linhas " + b.de + " a " + ate}</span></div>
      <div class="cod" id="cod${bi}">${linhas}${todoTipo ? `<div class="vazio-tipo so-sem">Este pedaço inteiro é só tipo: escondendo os tipos, ele some. O jogo funciona igual sem ele.</div>` : ""}</div></div>
      <div class="expl" id="expl${bi}" aria-live="polite"><p class="vazio">Toque numa linha para ver a explicação, ou comece pela primeira.</p><div class="passos"><button class="bt" data-passo="${bi}" data-d="0">COMEÇAR</button></div></div>`;
  }).join("");
  document.querySelectorAll(".so-sem").forEach((e) => { e.hidden = !VS.semTipos; });
}

function abrirExplicacao(bi, k){
  const v = V[VS.atual], b = v.blocos[bi];
  if (k < 0 || k >= b.ex.length) return;
  selecao[bi] = k;
  const [a, z, texto] = b.ex[k];
  document.querySelectorAll(`#cod${bi} .ln`).forEach((el) => { const n = +el.dataset.n; el.classList.toggle("sel", n >= a && n <= z); });
  $("expl" + bi).innerHTML = `<p class="onde">${a === z ? "LINHA " + a : "LINHAS " + a + " A " + z} · ${k + 1} DE ${b.ex.length}</p><p>${texto}</p>
    <div class="passos"><button class="bt" data-passo="${bi}" data-d="${k - 1}" ${k === 0 ? "disabled" : ""}>ANTERIOR</button><button class="bt" data-passo="${bi}" data-d="${k + 1}" ${k === b.ex.length - 1 ? "disabled" : ""}>PRÓXIMA</button></div>`;
}
function tocarLinha(el){
  const bi = +el.dataset.b, n = +el.dataset.n, b = V[VS.atual].blocos[bi];
  const k = b.ex.findIndex(([a, z]) => n >= a && n <= z);
  if (k >= 0) { abrirExplicacao(bi, k); return; }
  document.querySelectorAll(`#cod${bi} .ln`).forEach((x) => x.classList.toggle("sel", x === el));
  $("expl" + bi).innerHTML = `<p class="onde">LINHA ${n}</p><p>Esta linha só fecha (ou separa) o que veio antes: um <code>}</code>, um <code>)</code> ou uma linha em branco. Nada novo acontece aqui.</p>`;
}

/* ---------- as brincadeiras de algumas visitas ---------- */
const CORACAO = [['R', 1, 2, 5, 5], ['R', 8, 2, 5, 5], ['R', 1, 5, 12, 3], ['R', 3, 8, 8, 2], ['R', 5, 10, 4, 2], ['R', 6, 12, 2, 1], ['r', 2, 3, 2, 2]];
const PALETA = {K:'#140c08', R:'#d0383c', r:'#8a1c24', W:'#f4f0e8', Y:'#f2c14e'};
// a mesma conta de src/ui/pixel/desenho.ts, em JavaScript
function desenhar(largura, altura, passos, contorno){
  const tela = Array.from({length: altura}, () => Array(largura).fill('.'));
  for (const [cor, x, y, w = 1, h = 1] of passos)
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const px = x + i + 1, py = y + j + 1;
      if (py >= 0 && py < altura && px >= 0 && px < largura) tela[py][px] = cor;
    }
  if (contorno) {
    const cheio = (x, y) => tela[y]?.[x] !== undefined && tela[y][x] !== '.';
    const lista = [];
    tela.forEach((l, y) => l.forEach((c, x) => { if (c === '.' && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) lista.push([x, y]); }));
    for (const [x, y] of lista) tela[y][x] = 'K';
  }
  return tela.map((l) => l.join(''));
}
let pixel = {contorno:true, brilho:'r'};
function pintarCoracao(){
  const cv = $("cvCoracao"); if (!cv) return;
  const g = cv.getContext("2d"); if (!g) return;
  const passos = CORACAO.map((p, i) => i === CORACAO.length - 1 ? [pixel.brilho, ...p.slice(1)] : p);
  const grade = desenhar(16, 16, passos, pixel.contorno);
  g.clearRect(0, 0, 16, 16);
  grade.forEach((l, y) => [...l].forEach((c, x) => { if (PALETA[c]) { g.fillStyle = PALETA[c]; g.fillRect(x, y, 1, 1); } }));
  $("gradeTxt").textContent = grade.join("\n");
  document.querySelectorAll("[data-px]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.px === "c" ? pixel.contorno : b.dataset.px === pixel.brilho)));
}
let audio = null;
function tocarMoeda(){
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const tom = (freq, dur, vol, atraso) => {
      const t = audio.currentTime + atraso, osc = audio.createOscillator(), g = audio.createGain();
      osc.type = "square"; osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g).connect(audio.destination); osc.start(t); osc.stop(t + dur + 0.02);
    };
    // N.B5 e N.E6, com metade do volume do jogo
    tom(988, 0.08, 0.11, 0); tom(1319, 0.45, 0.11, 0.08);
    $("somAviso").textContent = "Tocou: Si (988 Hz) por 0,08 s, depois Mi (1319 Hz) por 0,45 s.";
  } catch(e) { $("somAviso").textContent = "Este navegador não deixou tocar som aqui."; }
}
function montarDemo(v){
  const d = $("vjDemo");
  if (v.extra === "pixel") {
    d.innerHTML = `<div class="demo"><canvas id="cvCoracao" width="16" height="16" role="img" aria-label="O coração da barra de vida, desenhado pela conta de desenho.ts"></canvas>
      <div class="controles"><p>O coração de Icones.tsx, desenhado aqui com a mesma conta de <code>desenhar</code>, numa grade de 16 por 16.</p>
      <div class="linha"><button class="bt" data-px="c" aria-pressed="true">CONTORNO</button></div>
      <p>A cor do último passo (o brilho):</p>
      <div class="linha"><button class="bt" data-px="r">r</button><button class="bt" data-px="W">W</button><button class="bt" data-px="Y">Y</button></div>
      <details><summary>Ver a grade em texto</summary><pre id="gradeTxt" style="font:13px/1.1 'JetBrains Mono',monospace;margin:8px 0 0;overflow-x:auto"></pre></details></div></div>`;
    pintarCoracao();
  } else if (v.extra === "som") {
    d.innerHTML = `<div class="demo"><div class="controles"><p>A moeda, com as duas notas do código (o chiadinho do fim ficou de fora). Abaixe o volume antes.</p>
      <div class="linha"><button class="bt forte" id="bMoeda">TOCAR A MOEDA</button></div><p id="somAviso" aria-live="polite"></p></div></div>`;
    $("bMoeda").onclick = tocarMoeda;
  } else d.innerHTML = "";
}


/* ---------- perguntas ---------- */
function montarQuiz(v){
  const salvo = VS.quiz[VS.atual] || {};
  $("vjQuiz").innerHTML = v.q.map((q, k) => `<fieldset><legend>${k + 1}. ${q.p}</legend>${q.o.map((o, j) => `<label><input type="radio" name="q${k}" value="${j}" ${salvo[k] === j ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}<p class="fb" id="vjfb${k}"></p></fieldset>`).join("") + `<button type="submit" class="bt forte">CONFERIR</button>`;
  const av = $("vjAviso");
  if (VS.feitos.includes(VS.atual)) { av.className = "aviso ok"; av.textContent = "Visita completa. Pode refazer as perguntas quando quiser."; }
  else { av.className = ""; av.textContent = ""; }
}
$("vjQuiz").addEventListener("change", (e) => { if (e.target.name) { const k = +e.target.name.slice(1); (VS.quiz[VS.atual] = VS.quiz[VS.atual] || {})[k] = +e.target.value; salvar(); } });
$("vjQuiz").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = V[VS.atual], r = VS.quiz[VS.atual] || {}; let certas = 0;
  v.q.forEach((q, k) => {
    const fb = $("vjfb" + k);
    if (r[k] === undefined) { fb.className = "fb errado"; fb.textContent = "Escolha uma resposta."; }
    else if (r[k] === q.c) { certas++; fb.className = "fb certo"; fb.textContent = "Certo! " + q.e; }
    else { fb.className = "fb errado"; fb.textContent = "Ainda não. Volte ao código, toque nas linhas e tente outra."; }
  });
  const av = $("vjAviso");
  if (certas === v.q.length) {
    if (!VS.feitos.includes(VS.atual)) VS.feitos.push(VS.atual);
    if (typeof Escola !== "undefined") Escola.visitaFeita(VS.atual);
    salvar(); faixa();
    document.dispatchEvent(new Event("progresso"));
    av.className = "aviso ok";
    av.textContent = VS.feitos.length >= V.length ? "Todas as visitas completas! Você já leu pedaços de 16 arquivos de verdade do jogo." : "Visita completa! Agora tente o desafio, ou siga para a próxima.";
  } else { av.className = "aviso nao"; av.textContent = `Você acertou ${certas} de ${v.q.length}. Tente as outras de novo.`; }
});

/* ---------- a faixa vermelha: o assunto e as visitas dele ---------- */
function faixa(){
  const g = grupoDaVisita(VS.atual), feitasG = g.v.filter(n => VS.feitos.includes(n - 1)).length;
  $("vjMigalha").innerHTML = `<a href="#jogo">CÓDIGO DO JOGO</a> <span aria-hidden="true">›</span> ${esc(g.t.toUpperCase())} <span class="conta">${VS.feitos.length} de ${V.length} visitas feitas</span>`;
  $("vjTrilha").innerHTML = V.map((v, i) => { const f = VS.feitos.includes(i), mesmo = g.v.includes(i + 1); return `<button class="${f ? "feito" : ""} ${i === VS.atual ? "atual" : ""} ${mesmo ? "" : "outro"}" data-i="${i}" title="${esc(v.t)}" aria-label="Visita ${i + 1}: ${esc(v.t)}${f ? " (feita)" : ""}" ${i === VS.atual ? 'aria-current="page"' : ""}>${i + 1}</button>`; }).join("");
  $("vjBarra").style.width = (100 * VS.feitos.length / V.length) + "%";
}

/* ---------- abrir uma visita ---------- */
function abrir(i){
  VS.atual = Math.max(0, Math.min(V.length - 1, i)); salvar();
  selecao = {};
  const v = V[VS.atual], r = recomendadaDepois(VS.atual), feitasL = v.licoes.filter(n => S.feitos.includes(n - 1));
  const pronto = feitasL.length === v.licoes.length;
  $("vjIntro").innerHTML = `<div class="num">VISITA ${VS.atual + 1} DE ${V.length}${VS.feitos.includes(VS.atual) ? ' · <span class="feita">FEITA</span>' : ""}</div><h2>${esc(v.t)}</h2>
    <div class="caminho">${esc(v.arq)}</div>
    <div class="recomenda ${pronto ? "pronto" : ""}"><b>${pronto ? "Você já fez as lições desta visita." : "Recomendado depois da lição " + r + "."}</b> ${pronto ? "Pode ir fundo." : "Não é trancado: dá para ler agora, mas fica mais fácil depois dela."}</div>
    <p><span class="rot">Para que serve</span>${v.para}</p>
    <div class="ideia"><span class="rot">O que você vê no jogo</span>${v.tela}</div>
    <span class="rot">Lições que ajudam</span>
    <ul class="vj-licoes">${v.licoes.map((n) => { const f = S.feitos.includes(n - 1); return `<li class="${f ? "feito" : ""}"><a href="#licao-${n}"><b>Lição ${n}</b> · ${esc(L[n - 1] ? L[n - 1].t : "")}<small>${f ? "feita" : "ainda não feita"}</small></a></li>`; }).join("")}</ul>`;
  montarBlocos(v); montarDemo(v); montarQuiz(v);
  $("vjDesafio").innerHTML = `<h3>Desafio de mexer</h3><p>${v.des}</p>
    <p class="regra"><b>Regras de segurança:</b> faça pedindo à IA ou num branch seu (<code>git switch -c teste-${VS.atual + 1}</code>), nunca direto no main. Nunca mexa em saves de verdade. Para desfazer: <code>git restore</code> com o nome do arquivo, e volte com <code>git switch main</code>.</p>`;
  $("vjAnt").disabled = VS.atual === 0; $("vjProx").disabled = VS.atual === V.length - 1;
  faixa();
  if (location.hash !== "#visita-" + (VS.atual + 1)) history.replaceState(null, "", "#visita-" + (VS.atual + 1));
}
function aplicarTipos(){
  $("vVisita").classList.toggle("semtipos", !!VS.semTipos);
  $("vjTipos").setAttribute("aria-pressed", String(!!VS.semTipos));
  $("vjTipos").textContent = VS.semTipos ? "MOSTRAR OS TIPOS" : "ESCONDER OS TIPOS";
  document.querySelectorAll(".so-sem").forEach((e) => { e.hidden = !VS.semTipos; });
}
$("vjTipos").onclick = () => { VS.semTipos = !VS.semTipos; salvar(); aplicarTipos(); };
$("vjTrilha").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) irPara("#visita-" + (+b.dataset.i + 1)); });
$("vjAnt").onclick = () => irPara("#visita-" + VS.atual);
$("vjProx").onclick = () => irPara("#visita-" + (VS.atual + 2));
$("vjBlocos").addEventListener("click", (e) => {
  const p = e.target.closest("button[data-passo]");
  if (p) { abrirExplicacao(+p.dataset.passo, +p.dataset.d); return; }
  const l = e.target.closest(".ln"); if (l) tocarLinha(l);
});
$("vjBlocos").addEventListener("keydown", (e) => {
  const l = e.target.closest(".ln");
  if (l && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tocarLinha(l); }
});
$("vjDemo").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-px]"); if (!b) return;
  if (b.dataset.px === "c") pixel.contorno = !pixel.contorno; else pixel.brilho = b.dataset.px;
  pintarCoracao();
});
aplicarTipos();

return {abrir, get atual(){ return VS.atual; }};
})();
