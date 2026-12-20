/* Escola do Código: o motor do curso de Python.
   O Python de verdade (Pyodide) roda num Web Worker (js/python-worker.js), carregado só quando
   o aluno abre uma lição de Python. A página nunca trava: se o código repetir para sempre,
   o botão PARAR (ou o tempo limite) termina o Worker e cria outro.
   Usa as peças do motor.js: o mesmo editor, a mesma saída, a mesma tela de pixels e o mesmo caderno. */

const KP = CHAVES.python;
const SP = ler(KP, {atual: 0, feitos: [], cod: {}, quiz: {}, ent: {}});
if (!Array.isArray(SP.feitos)) SP.feitos = [];
for (const c of ["cod", "quiz", "ent"]) if (!SP[c] || typeof SP[c] !== "object") SP[c] = {};
if (!(SP.atual >= 0 && SP.atual < LP.length)) SP.atual = 0;
const salvarPy = () => gravar(KP, SP);

/* o curso em que o aluno parou (para o "continuar de onde parei") */
function marcarCurso(id){ const c = ler(CHAVES.cursos, {ultimo: "js"}); if (c.ultimo !== id) { c.ultimo = id; gravar(CHAVES.cursos, c); } }
const cursoUltimo = () => ler(CHAVES.cursos, {ultimo: "js"}).ultimo === "py" ? "py" : "js";

/* ================= o Worker do Python ================= */
const PyMotor = (() => {
  let w = null, prontoP = null, carregado = false, pronto = false;
  let pend = null;      /* a execução que está rodando agora: {id, ok, vigia, aoMsg} */
  let quadroPend = null; /* um quadro esperando resposta */
  let seq = 0;
  const TEMPO_RODAR = 10000, TEMPO_QUADRO = 3000;

  function carga(frac){
    const c = $("pyCarga"); if (!c) return;
    if (frac === null || !ehPython()) { c.hidden = true; return; }
    c.hidden = false;
    const p = Math.max(0, Math.min(100, Math.round(frac * 100)));
    $("pyCargaN").textContent = p + "%";
    $("pyCargaBarra").style.width = p + "%";
  }
  function iniciar(){
    if (prontoP) return prontoP;
    if (!carregado) carga(0);
    prontoP = new Promise((ok, falha) => {
      try { w = new Worker("js/python-worker.js"); } catch(e) { prontoP = null; carga(null); falha(e); return; }
      w.onmessage = ev => {
        const m = ev.data;
        if (m.tipo === "progresso") { if (!carregado) carga(m.total ? m.feito / m.total * 0.95 : 0); }
        else if (m.tipo === "pronto") { carregado = true; pronto = true; carga(null); ok(); }
        else if (m.tipo === "falhou") { matar(); carga(null); falha(new Error(m.msg)); }
        else receber(m);
      };
      w.onerror = e => { e.preventDefault && e.preventDefault(); const p = prontoP; matar(); carga(null); if (p) falha(new Error("worker")); };
    });
    return prontoP;
  }
  function matar(){
    if (w) { try { w.terminate(); } catch(e) {} }
    w = null; prontoP = null; pronto = false;
    if (pend) { clearTimeout(pend.vigia); const p = pend; pend = null; p.ok({parado: true}); }
    if (quadroPend) { clearTimeout(quadroPend.vigia); const q = quadroPend; quadroPend = null; q.ok({parado: true}); }
  }
  function receber(m){
    if (pend && m.id === pend.id) {
      if (m.tipo === "fim") { clearTimeout(pend.vigia); const p = pend; pend = null; p.ok(m); return; }
      pend.aoMsg(m); return;
    }
    if (quadroPend && m.id === quadroPend.id) {
      if (m.tipo === "quadroFeito" && !m.tecla) { clearTimeout(quadroPend.vigia); const q = quadroPend; quadroPend = null; q.ok(m); return; }
      quadroPend.aoMsg(m); return;
    }
    if (ouvinteSolto && m.id === ouvinteSolto.id) ouvinteSolto.f(m);
  }
  let ouvinteSolto = null;
  /* roda um código. aoMsg recebe as linhas de saída e os desenhos enquanto ele roda */
  function rodar(cfg, aoMsg){
    return new Promise(ok => {
      const id = ++seq;
      ouvinteSolto = {id, f: aoMsg};
      const vigia = setTimeout(() => { if (pend && pend.id === id) { const p = pend; pend = null; reiniciar(); p.ok({tempo: true}); } }, TEMPO_RODAR);
      pend = {id, ok, vigia, aoMsg};
      w.postMessage({tipo: "rodar", id, codigo: cfg.codigo, entradas: cfg.entradas, fim: cfg.fim || ""});
    });
  }
  function quadro(aoMsg){
    return new Promise(ok => {
      if (!w || pend || quadroPend) { ok({parado: true}); return; }
      const id = seq;
      const vigia = setTimeout(() => { if (quadroPend && quadroPend.id === id) { const q = quadroPend; quadroPend = null; reiniciar(); q.ok({tempo: true}); } }, TEMPO_QUADRO);
      quadroPend = {id, ok, vigia, aoMsg};
      w.postMessage({tipo: "quadro", id});
    });
  }
  function tecla(k){ if (w && !pend) w.postMessage({tipo: "tecla", id: seq, k}); }
  /* termina o Worker e já começa a carregar outro (que vem do cache, rapidinho) */
  function reiniciar(){ matar(); if (carregado) iniciar().catch(() => {}); }
  /* PARAR: se o Python está ocupado, só terminando o Worker */
  function parar(){ ouvinteSolto = null; if (pend || quadroPend) { reiniciar(); return true; } return false; }
  return {iniciar, rodar, quadro, tecla, parar, reiniciar, get carregado(){ return carregado; }, get pronto(){ return pronto; }, get ocupado(){ return !!pend; }};
})();

/* ================= erros do Python em português ================= */
function traduzPy(e){
  const m = String(e.msg || ""), onde = e.linha ? `na linha ${e.linha}` : "";
  const Erro = (txt) => (onde ? `Erro ${onde}: ` : "Erro: ") + txt;
  let r;
  switch (e.tipo) {
    case "NameError":
      if ((r = m.match(/name '(\w+)' is not defined/))) {
        const n = r[1];
        if (/^(true|false|none)$/i.test(n) && n !== n[0].toUpperCase() + n.slice(1).toLowerCase()) return Erro(`não conheço "${n}". Em Python é com letra maiúscula: True, False e None.`);
        if (n === "console" || n === "let" || n === "const") return Erro(`"${n}" é do JavaScript. Em Python use print(...) e crie variáveis sem let.`);
        return Erro(`não conheço "${n}". Você criou essa variável ou função? Escreveu igualzinho (maiúsculas contam)? Se for um texto, faltaram as aspas.`);
      }
      return Erro("usei um nome que não existe. " + m);
    case "IndentationError":
    case "TabError":
      if (/expected an indented block/.test(m)) return Erro("faltou o recuo (os espaços no começo da linha). Depois de uma linha que termina com dois pontos (:), as linhas de dentro precisam de 4 espaços a mais.");
      if (/unexpected indent/.test(m)) return Erro("esta linha tem espaços demais no começo. Em Python, o recuo só aumenta depois de uma linha que termina com dois pontos (:).");
      if (/unindent does not match/.test(m)) return Erro("o recuo desta linha não bate com nenhuma linha de cima. Conte os espaços: as linhas do mesmo bloco precisam começar na mesma coluna.");
      return Erro("problema com o recuo (os espaços no começo da linha). Confira os espaços. Detalhe em inglês: " + m);
    case "SyntaxError":
      if (/was never closed/.test(m)) return Erro("faltou fechar um parêntese, colchete ou chave: " + (m.match(/'(.)'/) || ["", "("])[1] + " abriu e não fechou.");
      if (/unterminated string|EOL while scanning|unterminated triple/.test(m)) return Erro("faltou fechar as aspas do texto.");
      if (/expected ':'/.test(m)) return Erro("faltaram os dois pontos (:) no fim da linha. if, elif, else, while, for, def e class terminam com :");
      if (/unmatched '(.)'/.test(m)) return Erro("tem um " + m.match(/unmatched '(.)'/)[1] + " fechando sem ter aberto.");
      if (/invalid syntax\. Maybe you meant '==' or ':=' instead of '='/.test(m) || /cannot assign to/.test(m)) return Erro("para perguntar se é igual, use dois iguais: ==. Um = só guarda.");
      if (/Perhaps you forgot a comma/.test(m)) return Erro("parece que faltou uma vírgula entre duas coisas.");
      if (/f-string/.test(m)) return Erro("algo errado dentro do f-string. Confira as chaves { } e as aspas.");
      if (/'return' outside function/.test(m)) return Erro("o return só pode ficar dentro de uma função (def).");
      if (/invalid character/.test(m)) return Erro("tem um caractere estranho no código, como aspas curvas (“ ”). Use as aspas retas do teclado: \" ou '.");
      return Erro("tem algo fora do lugar (aspas, parênteses, dois pontos ou vírgula). Detalhe em inglês: " + m);
    case "TypeError":
      if ((r = m.match(/can only concatenate str \(not "(\w+)"\) to str/))) return Erro(`não dá para juntar texto com ${tipoPt(r[1])} usando +. Use um f-string (f"... {variavel}") ou str(numero).`);
      if ((r = m.match(/unsupported operand type\(s\) for (.+): '(\w+)' and '(\w+)'/))) return Erro(`não dá para fazer ${r[1]} entre ${tipoPt(r[2])} e ${tipoPt(r[3])}. Se veio do input(), transforme em número com int(...).`);
      if ((r = m.match(/(\w+)\(\) missing (\d+) required positional argument/))) return Erro(`a função ${r[1]}() precisa de mais ${r[2]} valor(es) entre os parênteses.`);
      if ((r = m.match(/(\w+)\(\) takes (\d+) positional arguments? but (\d+) (were|was) given/))) return Erro(`a função ${r[1]}() recebe ${r[2]} valor(es), mas você mandou ${r[3]}.` + (+r[3] === +r[2] + 1 ? " Num método de classe, lembre do self." : ""));
      if ((r = m.match(/'(\w+)' object is not callable/))) return Erro(`${tipoPt(r[1])} não é uma função: não dá para usar parênteses depois dele. Você usou o mesmo nome para uma variável e uma função?`);
      if ((r = m.match(/'(\w+)' object is not subscriptable/))) return Erro(`${tipoPt(r[1])} não tem posições: não dá para usar [ ] nele.`);
      if ((r = m.match(/'(\w+)' object is not iterable/))) return Erro(`não dá para passar por ${tipoPt(r[1])} com for. Para contar, use range(...).`);
      if (/'<' not supported|'>' not supported|'<=' not supported|'>=' not supported/.test(m)) return Erro("não dá para comparar coisas de tipos diferentes, como texto e número. Use int(...) no texto.");
      if (/list indices must be integers/.test(m)) return Erro("a posição de uma lista precisa ser um número inteiro, como lista[0].");
      return Erro("um valor do tipo errado foi usado. Detalhe em inglês: " + m);
    case "ZeroDivisionError": return Erro("divisão por zero. Nenhum número pode ser dividido por 0: confira o que está depois do / ou do %.");
    case "IndexError": return Erro("essa posição não existe na lista. Lembre: a contagem começa no 0, então a última posição é len(lista) - 1.");
    case "KeyError": return Erro(`a chave ${m} não existe no dicionário. Confira o nome (maiúsculas e acentos contam). Para não dar erro, use .get(${m}).`);
    case "ValueError":
      if ((r = m.match(/invalid literal for int\(\) with base 10: (.*)/))) return Erro(`int() não conseguiu transformar ${r[1]} em número. Só funciona com algarismos, como "42".`);
      if (/could not convert string to float/.test(m)) return Erro("float() não conseguiu transformar esse texto em número.");
      if (/x not in list|not in list/.test(m)) return Erro("esse item não está na lista, então não dá para tirar ou achar. Confira com in antes.");
      if (/too many values to unpack|not enough values to unpack/.test(m)) return Erro("a quantidade de nomes antes do = não bate com a quantidade de valores.");
      return Erro("o valor não serve para essa conta. Detalhe em inglês: " + m);
    case "AttributeError":
      if ((r = m.match(/'(\w+)' object has no attribute '(\w+)'/))) {
        const dicas = {push: " Em Python é append.", length: " Em Python é len(lista).", toUpperCase: " Em Python é .upper().", log: " Em Python é print(...)."};
        return Erro(`${tipoPt(r[1])} não tem "${r[2]}".${dicas[r[2]] || " Confira o nome depois do ponto."}`);
      }
      if ((r = m.match(/module '(\w+)' has no attribute '(\w+)'/))) return Erro(`o módulo ${r[1]} não tem "${r[2]}". Confira o nome.`);
      return Erro("esse nome depois do ponto não existe. Detalhe em inglês: " + m);
    case "AssertionError": return Erro("um teste falhou: o assert esperava que fosse verdade, mas não foi." + (m ? " Mensagem: " + m : ""));
    case "EOFError": return Erro("o input() pediu mais uma entrada, mas a caixa ENTRADAS não tem mais linhas. Escreva mais uma linha nela.");
    case "RecursionError": return Erro("a função chamou ela mesma vezes demais, sem parar.");
    case "ModuleNotFoundError": return Erro("esse módulo não existe aqui. Nesta escola funcionam os módulos que vêm com o Python, como random, math e json.");
    case "UnboundLocalError": return Erro("dentro da função, você usou uma variável antes de dar valor a ela. Passe o valor como parâmetro e devolva com return.");
    default: return Erro(`${e.tipo}: ${m}`);
  }
}
function tipoPt(t){ return ({str: "um texto (str)", int: "um número inteiro (int)", float: "um número com vírgula (float)", list: "uma lista", dict: "um dicionário", tuple: "uma tupla", NoneType: "None (nada)", bool: "True/False", function: "uma função"})[t] || `"${t}"`; }

/* ================= rodar um código Python ================= */
let pyAnimando = false, pySaida = null;
function desenharOps(ops, st){
  for (const o of ops) {
    if (o === null) { limparTela(); st.px = []; continue; }
    const p = {x: o[0], y: o[1], c: o[2]};
    st.px.push(p); if (st.pxAll.length < 5000) st.pxAll.push(p);
    if (p.x < 0 || p.y < 0 || p.x > 15 || p.y > 15) continue;
    cx.fillStyle = String(p.c); cx.fillRect(p.x, p.y, 1, 1);
  }
}
function entradasDaCaixa(){ const t = $("entradas").value.replace(/\r/g, ""); const l = t.split("\n"); if (l.length && l[l.length - 1] === "") l.pop(); return t === "" ? [] : l; }
function mostrarParar(sim){ $("bparar").hidden = !sim; }

async function rodarPython(my){
  const li = cur(), code = $("codigo").value, out = [], st = {px: [], pxAll: []};
  const vivo = () => my === runId;
  pySaida = {out, vivo};
  mostrarSaida(out);
  if (!PyMotor.pronto) $("saida").innerHTML = PyMotor.carregado ? '<span class="vazio">Carregando o Python de novo...</span>' : '<span class="vazio">Carregando o Python (só na primeira vez, depois fica guardado)...</span>';
  try { await PyMotor.iniciar(); }
  catch(e) { if (vivo()) mostrarSaida(out, "Não consegui carregar o Python. Se esta é a primeira vez, confira a internet e aperte RODAR de novo."); return; }
  if (!vivo()) return;
  const entradas = $("caixaEntradas").hidden ? [] : entradasDaCaixa();
  mostrarSaida(out); mostrarParar(true);
  const aoMsg = m => {
    if (!vivo()) return;
    if (m.tipo === "saida") { if (out.length < 1001) out.push(m.linha); mostrarSaida(out); }
    else if (m.tipo === "tela") desenharOps(m.ops, st);
  };
  const r = await PyMotor.rodar({codigo: code, entradas, fim: li.fim}, aoMsg);
  if (!vivo()) return;
  if (r.parado) { mostrarParar(false); return; }
  if (r.tempo) { mostrarParar(false); mostrarSaida(out, "Parei o código: ele ficou rodando mais de 10 segundos. Talvez ele esteja repetindo para sempre: confira a pergunta do seu while (ela precisa virar False algum dia)."); return; }
  const erro = r.erro ? traduzPy(r.erro) : null;
  mostrarSaida(out, erro);
  const quadros = [];
  const ctx = () => ({out, code, ret: r.ret, px: st.px, pxAll: st.pxAll, quadros, anim: r.quadro, teclas: r.teclas, ent: entradas});
  if (erro) { mostrarParar(false); return; }
  if (r.teclas) tecla = k => PyMotor.tecla(k);
  if (r.quadro) {
    pyAnimando = true;
    let n = 0;
    const proximo = async () => {
      if (!vivo()) return;
      const q = await PyMotor.quadro(aoMsg);
      if (!vivo()) return;
      if (q.parado) { pyAnimando = false; mostrarParar(false); return; }
      if (q.tempo) { pyAnimando = false; mostrarParar(false); mostrarSaida(out, "Parei o jogo: um quadro demorou demais. Tem um while que nunca termina dentro da função do quadro?"); return; }
      if (q.erro) { pyAnimando = false; mostrarParar(false); tecla = null; mostrarSaida(out, traduzPy(q.erro)); return; }
      if (quadros.length < 80) quadros.push(st.px.slice());
      n++;
      if (n === 30 && li.anim) conferirPython(ctx());
      timer = setTimeout(proximo, 100);
    };
    timer = setTimeout(proximo, 100);
    if (!li.anim) conferirPython(ctx());
  } else {
    mostrarParar(false);
    conferirPython(ctx());
  }
}
function conferirPython(x){ if (MODO === "escola") return Escola.conferir(x); if (MODO === "py") conferirPy(x); else conferirOutro(x); }

/* o botão PARAR */
$("bparar").onclick = () => {
  const ocupado = PyMotor.ocupado;
  const s = pySaida;
  pararTudo();
  mostrarParar(false);
  if (s) mostrarSaida(s.out, ocupado ? "Você parou o código. A página continua funcionando: arrume e aperte RODAR de novo." : "Você parou o jogo.");
};

/* ================= as lições de Python ================= */
const partePyDe = i => Math.max(0, PARTES_PY.findIndex(p => i >= p.de && i <= p.ate));
function trilhaPy(){
  if (MODO !== "py") return;
  const k = partePyDe(SP.atual), p = PARTES_PY[k], n = p.ate - p.de + 1;
  const feitas = SP.feitos.filter(i => i >= p.de && i <= p.ate).length;
  $("labMigalha").innerHTML = `<a href="#trilha">TRILHA</a> <span aria-hidden="true">›</span> <a href="#curso-py">PYTHON</a> <span aria-hidden="true">›</span> ${esc(p.n)} <span class="conta">${feitas} de ${n} feitas</span>`;
  $("trilha").innerHTML = LP.slice(p.de, p.ate + 1).map((l, j) => { const i = p.de + j, f = SP.feitos.includes(i); return `<button class="${f ? "feito" : ""} ${i === SP.atual ? "atual" : ""}" data-i="${i}" title="${esc(l.t)}" aria-label="Lição de Python ${i + 1}: ${esc(l.t)}${f ? " (feita)" : ""}" ${i === SP.atual ? 'aria-current="page"' : ""}>${i + 1}</button>`; }).join("");
  $("barra").style.width = (100 * feitas / n) + "%";
}
function mostrarEntradas(valor){
  $("caixaEntradas").hidden = false;
  if (valor !== undefined) $("entradas").value = valor;
}
/* a caixa ENTRADAS aparece quando a lição usa input() */
function conferirCaixaEntradas(){
  if (!ehPython()) { $("caixaEntradas").hidden = true; return; }
  const li = cur();
  const precisa = (li && li.ent !== undefined) || /\binput\s*\(/.test($("codigo").value);
  $("caixaEntradas").hidden = !precisa;
}
function abrirPy(i){
  entrarModo("py");
  pararTudo(); limparTela();
  if (raiz) { try { raiz.unmount(); } catch(e) {} raiz = null; }
  SP.atual = Math.max(0, Math.min(LP.length - 1, i)); salvarPy();
  marcarCurso("py");
  const li = LP[SP.atual], quiz = li.tipo === "quiz";
  $("texto").innerHTML = `<div class="num">PYTHON · PARTE ${partePyDe(SP.atual) + 1} · LIÇÃO ${SP.atual + 1} DE ${LP.length}${SP.feitos.includes(SP.atual) ? ' · <span class="feita">FEITA</span>' : ""}</div><h2>${li.t}</h2>${li.h}` + (quiz ? "" : `<div class="desafio"><h3>Desafio</h3><p>${li.d}</p></div>`);
  $("labCodigo").hidden = quiz; $("quiz").hidden = !quiz;
  if (quiz) montarQuiz();
  else {
    $("codigo").value = SP.cod[SP.atual] ?? li.c;
    $("rotulo").textContent = "Python · lição " + (SP.atual + 1);
    $("tela").hidden = !li.tela; $("setas").hidden = !li.setas;
    $("caixaPrevia").hidden = true; $("caixa3d").hidden = true;
    $("entradas").value = SP.ent[SP.atual] ?? (li.ent || "");
    conferirCaixaEntradas();
    $("saida").innerHTML = `<span class="vazio">${PyMotor.carregado ? "Aperte RODAR para ver o que o código faz." : "Aperte RODAR. Na primeira vez o Python demora uns segundos para carregar."}</span>`;
    PyMotor.iniciar().catch(() => {});
  }
  $("aviso").textContent = ""; $("aviso").className = ""; $("extra").innerHTML = "";
  $("ant").disabled = SP.atual === 0; $("prox").disabled = SP.atual === LP.length - 1;
  $("ant").textContent = "LIÇÃO ANTERIOR"; $("prox").textContent = "PRÓXIMA LIÇÃO";
  trilhaPy();
  if (location.hash !== "#py-" + (SP.atual + 1)) history.replaceState(null, "", "#py-" + (SP.atual + 1));
}
async function conferirPy(x){
  if (MODO !== "py") return;
  const li = LP[SP.atual], i = SP.atual, av = $("aviso");
  let ok = false; try { ok = li.tipo === "quiz" ? x.certas === li.q.length : !!(await li.ok(x)); } catch(e) {}
  if (SP.atual !== i || MODO !== "py") return;
  if (ok) {
    const novo = !SP.feitos.includes(i);
    if (novo) SP.feitos.push(i);
    salvarPy(); trilhaPy();
    document.dispatchEvent(new Event("progresso"));
    if (novo) checarRevisao();
    const fimParte = PARTES_PY.findIndex(p => p.ate === i);
    av.className = "aviso ok";
    av.textContent = i === LP.length - 1 ? "Desafio cumprido! Você terminou o curso de Python inteiro. Agora você programa em duas linguagens." : fimParte >= 0 ? `Desafio cumprido! Você terminou a Parte ${fimParte + 1} do Python. A Parte ${fimParte + 2} começa na próxima lição.` : "Desafio cumprido! Pode ir para a próxima lição.";
  } else {
    av.className = "aviso nao"; av.textContent = "O código rodou, mas o desafio ainda não foi cumprido. Leia o desafio de novo ou peça uma DICA.";
  }
}
const ehPython = () => { const li = cur(); return !!(li && li.lang === "py"); };

$("entradas").addEventListener("input", e => { if (MODO === "escola") Escola.guardarEntradas(e.target.value); else if (MODO === "py") { SP.ent[SP.atual] = e.target.value; salvarPy(); } });
