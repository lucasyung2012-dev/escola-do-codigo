/* Escola do Código: o service worker. Guarda o site no aparelho para funcionar sem internet depois da primeira visita.
   Ao mudar qualquer arquivo do site, troque a VERSAO para todo mundo receber a versão nova. */
const VERSAO = "escola-2026-12-20-anos1";
const FONTES = "escola-fontes-v1";
/* o Python (Pyodide, uns 14 MB) fica numa gaveta separada: só é baixado na primeira lição de Python
   e não é apagado quando a VERSAO muda. Troque este nome só se trocar a versão do Pyodide. */
const PYODIDE = "escola-pyodide-0.26.4";
const ARQUIVOS = [
  "./", "index.html", "estilo.css", "manifest.webmanifest",
  "js/util.js", "js/dados-licoes.js", "js/dados-python.js", "js/dados-desafios.js", "js/dados-revisao.js", "js/dados-visitas.js", "js/dados-glossario.js", "js/dados-fundamentos.js", "js/dados-anos.js",
  "js/motor.js", "js/motor-python.js", "js/python-worker.js", "js/revisao.js", "js/visitas.js", "js/escola.js", "js/paginas.js", "js/rotas.js",
  "icones/icone-192.png", "icones/icone-512.png", "icones/icone-32.png", "icones/apple-touch-icon.png",
  "libs/react.production.min.js", "libs/react-dom.production.min.js", "libs/babel.min.js", "libs/three.min.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== FONTES && k !== PYODIDE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* primeiro a internet (com 4 segundos de paciência); sem internet, o que está guardado */
async function redePrimeiro(req){
  const cache = await caches.open(VERSAO);
  try {
    const resp = await Promise.race([fetch(req), new Promise((_, falha) => setTimeout(() => falha(new Error("demorou")), 4000))]);
    if (resp && resp.ok) cache.put(req, resp.clone());
    return resp;
  } catch(e) {
    const guardado = await cache.match(req, {ignoreSearch: true});
    if (guardado) return guardado;
    if (req.mode === "navigate") { const ini = await cache.match("index.html"); if (ini) return ini; }
    throw e;
  }
}
/* bibliotecas e ícones não mudam: o guardado primeiro */
async function guardadoPrimeiro(req, nome){
  const cache = await caches.open(nome);
  const guardado = await cache.match(req);
  if (guardado) return guardado;
  const resp = await fetch(req);
  if (resp && (resp.ok || resp.type === "opaque")) cache.put(req, resp.clone());
  return resp;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (/\/libs\/pyodide\//.test(url.pathname)) e.respondWith(guardadoPrimeiro(req, PYODIDE));
    else if (/\/(libs|icones)\//.test(url.pathname)) e.respondWith(guardadoPrimeiro(req, VERSAO));
    else e.respondWith(redePrimeiro(req));
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(guardadoPrimeiro(req, FONTES).catch(() => new Response("", {status: 503})));
  }
});
