// Gera js/dados-visitas.js: copia as linhas REAIS dos arquivos do jogo e confere as linhas com tipos marcados à mão.
// Uso: node ferramentas/visitas/gerar.js /caminho/para/Coliseu-das-IAs
// Se algum trecho do jogo mudou de lugar, o script avisa e não grava nada.
const fs = require('fs');
const path = require('path');
const RAIZ = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', '..', 'Coliseu-das-IAs'));
if (!fs.existsSync(path.join(RAIZ, 'src'))) { console.error('Não achei o jogo em ' + RAIZ + '. Passe o caminho: node gerar.js /caminho/Coliseu-das-IAs'); process.exit(1); }
const AQUI = __dirname;
delete require.cache[require.resolve('./conteudo.js')];
const V = require('./conteudo.js');

let erros = 0;
const avisos = [];
const trivial = (s) => /^\s*[\]})]*[;,]?\s*[\]})]*[;,]?\s*$/.test(s);

const dados = V.map((v, vi) => {
  const blocos = v.blocos.map((b, bi) => {
    const linhas = fs.readFileSync(path.join(RAIZ, b.arq), 'utf8').split('\n');
    const tipos = b.tipos || {};
    const out = [];
    for (let n = b.de; n <= b.ate; n++) {
      const src = linhas[n - 1];
      if (src === undefined) { console.error(`ERRO visita ${vi + 1} bloco ${bi + 1}: linha ${n} não existe em ${b.arq}`); erros++; continue; }
      let m = tipos[n];
      if (m === '*') m = src.trim() ? '⟦' + src + '⟧' : src;
      else if (typeof m === 'string') {
        if (m.replace(/[⟦⟧]/g, '') !== src) {
          console.error(`ERRO visita ${vi + 1} ${b.arq}:${n}\n  arquivo: ${src}\n  escrito: ${m.replace(/[⟦⟧]/g, '')}`);
          erros++;
        }
      } else m = src;
      out.push(m);
    }
    for (const k of Object.keys(tipos)) if (+k < b.de || +k > b.ate) { console.error(`ERRO tipo fora do bloco: visita ${vi + 1} linha ${k}`); erros++; }
    // as explicações: dentro do bloco, sem se sobrepor
    const coberta = new Set();
    for (const [de, ate] of b.ex) {
      if (de < b.de || ate > b.ate || ate < de) { console.error(`ERRO explicação fora do bloco: visita ${vi + 1} ${de}-${ate}`); erros++; }
      for (let n = de; n <= ate; n++) { if (coberta.has(n)) { console.error(`ERRO explicação sobreposta: visita ${vi + 1} linha ${n}`); erros++; } coberta.add(n); }
    }
    for (let n = b.de; n <= b.ate; n++) if (!coberta.has(n) && !trivial(linhas[n - 1] || '')) avisos.push(`visita ${vi + 1} ${b.arq}:${n} sem explicação: ${(linhas[n - 1] || '').trim().slice(0, 60)}`);
    return { arq: b.arq, de: b.de, lang: b.lang, l: out, ex: b.ex };
  });
  return { t: v.t, arq: v.arq, para: v.para, tela: v.tela, licoes: v.licoes, extra: v.extra || '', q: v.q, des: v.des, blocos };
});

avisos.forEach((a) => console.log('aviso:', a));
if (erros) { console.error(`${erros} erro(s): nada foi gravado.`); process.exit(1); }

const json = JSON.stringify(dados).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const final = '// GERADO por ferramentas/visitas/gerar.js a partir de conteudo.js e dos arquivos do jogo. Não edite à mão.\nconst V = ' + json + ';\n';
fs.writeFileSync(path.join(AQUI, '..', '..', 'js', 'dados-visitas.js'), final);
console.log(`ok: ${dados.length} visitas, ${dados.reduce((a, v) => a + v.blocos.reduce((b, x) => b + x.l.length, 0), 0)} linhas de código, ${final.length} bytes`);
