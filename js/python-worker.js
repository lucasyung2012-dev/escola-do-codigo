/* Escola do Código: o Python de verdade (Pyodide), rodando num Web Worker.
   O Worker é uma "segunda cozinha": o Python roda aqui, longe da página.
   Se o código do aluno repetir para sempre, a página termina este Worker (botão PARAR) e cria outro.

   Mensagens que chegam:  {tipo:"rodar", id, codigo, entradas, fim} | {tipo:"quadro", id} | {tipo:"tecla", id, k}
   Mensagens que saem:    {tipo:"progresso", feito, total} | {tipo:"pronto"} | {tipo:"falhou", msg}
                          {tipo:"saida", id, linha} | {tipo:"tela", id, ops} | {tipo:"fim", id, ...} | {tipo:"quadroFeito", id, erro} */

const PASTA = new URL("../libs/pyodide/", self.location).href;
/* tamanhos aproximados, só para a barra de carregar quando o servidor não diz o tamanho */
const TAMANHOS = {"pyodide.asm.wasm": 10088051, "python_stdlib.zip": 2341872};

/* conta os bytes que chegam dos arquivos grandes, para a barra de "Carregando o Python..." */
const fetchOriginal = self.fetch.bind(self);
const recebido = {}, total = {};
function avisarProgresso(){
  const t = Object.keys(TAMANHOS).reduce((s, k) => s + (total[k] || TAMANHOS[k]), 0);
  const f = Object.keys(TAMANHOS).reduce((s, k) => s + (recebido[k] || 0), 0);
  postMessage({tipo: "progresso", feito: f, total: t});
}
self.fetch = async (url, op) => {
  const nome = Object.keys(TAMANHOS).find(k => String(url).endsWith(k));
  const resp = await fetchOriginal(url, op);
  if (!nome || !resp.body) return resp;
  total[nome] = +resp.headers.get("content-length") || TAMANHOS[nome];
  recebido[nome] = 0;
  const leitor = resp.body.getReader();
  const corpo = new ReadableStream({
    async pull(c){
      const {done, value} = await leitor.read();
      if (done) { c.close(); return; }
      recebido[nome] += value.byteLength; avisarProgresso();
      c.enqueue(value);
    }
  });
  return new Response(corpo, {status: resp.status, statusText: resp.statusText, headers: resp.headers});
};

/* as ferramentas da escola, escritas em Python */
const ESCOLA_PY = String.raw`
import sys, json, io, contextlib, traceback

_entradas = []
_tela = []
_estado = {"quadro": None, "teclas": []}

def _zerar(entradas):
    _entradas[:] = [str(e) for e in entradas]
    _tela.clear()
    _estado["quadro"] = None
    _estado["teclas"] = []

def _input(pergunta=""):
    if not _entradas:
        raise EOFError("__ENTRADAS")
    v = _entradas.pop(0)
    print(str(pergunta) + v)
    return v

def pixel(x, y, cor="white"):
    _tela.append([int(round(x)), int(round(y)), str(cor)])

def limpar():
    _tela.append(None)

def a_cada_quadro(funcao):
    _estado["quadro"] = funcao

def quando_apertar(tecla, funcao=None):
    if funcao is None:
        _estado["teclas"].append((None, tecla))
    else:
        _estado["teclas"].append((str(tecla), funcao))

def _pegar_tela():
    t = json.dumps(_tela)
    _tela.clear()
    return t

def _erro(e):
    linha = None
    if isinstance(e, SyntaxError) and e.filename == "<aluno>":
        linha = e.lineno
    else:
        for q in traceback.extract_tb(e.__traceback__):
            if q.filename == "<aluno>":
                linha = q.lineno
    msg = str(e)
    if isinstance(e, SyntaxError):
        msg = e.msg
    return {"tipo": type(e).__name__, "msg": msg, "linha": linha}

def _conv(o):
    if isinstance(o, (set, frozenset)):
        return sorted(o, key=str)
    return str(o)

_ns = {}

def _rodar(codigo, fim):
    global _ns
    _ns = {"__name__": "__main__", "input": _input, "pixel": pixel, "limpar": limpar,
           "a_cada_quadro": a_cada_quadro, "quando_apertar": quando_apertar}
    erro = None
    try:
        exec(compile(codigo, "<aluno>", "exec"), _ns)
    except SystemExit:
        pass
    except BaseException as e:
        erro = _erro(e)
    ret = None
    if fim and not erro:
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                ret = eval(compile(fim, "<conferir>", "eval"), _ns)
            ret = json.loads(json.dumps(ret, default=_conv))
        except BaseException as e:
            ret = {"__erro": type(e).__name__ + ": " + str(e)}
    return json.dumps({"erro": erro, "ret": ret,
                       "quadro": _estado["quadro"] is not None,
                       "teclas": len(_estado["teclas"]) > 0}, default=_conv)

def _quadro():
    f = _estado["quadro"]
    if f is None:
        return "null"
    try:
        f()
    except BaseException as e:
        return json.dumps(_erro(e))
    return "null"

def _tecla(k):
    try:
        for t, f in list(_estado["teclas"]):
            if t is None:
                f(k)
            elif t == k:
                f()
    except BaseException as e:
        return json.dumps(_erro(e))
    return "null"
`;

let py = null, F = null, idAtual = 0, linhas = 0;
const LIMITE_LINHAS = 1000;

function saida(linha){
  linhas++;
  if (linhas <= LIMITE_LINHAS) postMessage({tipo: "saida", id: idAtual, linha});
  else if (linhas === LIMITE_LINHAS + 1) postMessage({tipo: "saida", id: idAtual, linha: "(parei de mostrar: mais de " + LIMITE_LINHAS + " linhas)"});
}
function mandarTela(){
  const ops = JSON.parse(F.tela());
  if (ops.length) postMessage({tipo: "tela", id: idAtual, ops});
}

async function iniciar(){
  try {
    importScripts(PASTA + "pyodide.js");
    avisarProgresso();
    py = await loadPyodide({indexURL: PASTA, stdout: saida, stderr: saida});
    py.FS.writeFile("/home/pyodide/_escola.py", ESCOLA_PY);
    const esc = py.pyimport("_escola");
    F = {rodar: esc._rodar, zerar: esc._zerar, tela: esc._pegar_tela, quadro: esc._quadro, tecla: esc._tecla};
    /* esquenta o json e o random, que as lições usam */
    py.runPython("import json, random, math");
    postMessage({tipo: "pronto"});
  } catch(e) {
    postMessage({tipo: "falhou", msg: String(e && e.message || e)});
  }
}
const pronto = iniciar();

onmessage = async ev => {
  const m = ev.data;
  await pronto;
  if (!py) return;
  idAtual = m.id;
  if (m.tipo === "rodar") {
    linhas = 0;
    F.zerar(m.entradas || []);
    const r = JSON.parse(F.rodar(m.codigo, m.fim || ""));
    mandarTela();
    postMessage(Object.assign({tipo: "fim", id: m.id}, r));
  } else if (m.tipo === "quadro") {
    linhas = Math.min(linhas, LIMITE_LINHAS - 50);
    const erro = JSON.parse(F.quadro());
    mandarTela();
    postMessage({tipo: "quadroFeito", id: m.id, erro});
  } else if (m.tipo === "tecla") {
    const erro = JSON.parse(F.tecla(m.k));
    mandarTela();
    postMessage({tipo: "quadroFeito", id: m.id, erro, tecla: true});
  }
};
