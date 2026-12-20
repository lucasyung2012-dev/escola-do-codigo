/* Escola do Código: peças pequenas que todos os arquivos usam. */

/* As chaves do progresso no navegador. São as mesmas das escolas antigas: nunca troque os nomes. */
const CHAVES = {
  licoes: "escola-codigo-v1",
  desafios: "escola-desafios-v1",
  caderno: "escola-caderno-v1",
  revisao: "escola-revisao-v1",
  jogo: "escola-jogo-v1",
  python: "escola-python-v1",
  cursos: "escola-cursos-v1",
  escola: "escola-anos-v1"
};

function eq(a, b){ try { return JSON.stringify(a) === JSON.stringify(b); } catch(e) { return false; } }
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const semAcento = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function ler(k, padrao){
  try { const v = JSON.parse(localStorage.getItem(k) || "null"); if (v && typeof v === "object" && !Array.isArray(v)) return Object.assign(padrao, v); } catch(e) {}
  return padrao;
}
function gravar(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e) { return false; } }

/* Ir para um endereço da escola (#licao-3, #visita-2...). Cria um passo no "voltar" do navegador. */
function irPara(hash){
  if (location.hash === hash) { window.dispatchEvent(new HashChangeEvent("hashchange")); return; }
  location.hash = hash;
}
