// Teste completo da Escola do Código (a escola com anos, bimestres, provas e boletim).
// Uso: node ferramentas/teste.js http://localhost:5392/ pasta-dos-prints
// Para rodar só algumas partes: SECOES=1,3 node ferramentas/teste.js ...
// Usa o modo de teste window.__escolaTeste (destrancar, respostas, acabar o tempo). O aluno nunca vê esse modo.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:5392/';
const PRINTS = process.argv[3];
const quer = n => !process.env.SECOES || process.env.SECOES.split(',').includes(String(n));
let falhas = 0, erros = [];
const ok = (c, msg) => { if (c) console.log('ok   ' + msg); else { falhas++; console.log('FALHA ' + msg); } };

async function novaPagina(b, w, h, sw = 'block'){
  const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: sw });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const p = await ctx.newPage();
  p.on('pageerror', e => { erros.push(`${w}: ${e.message}`); console.log('PAGEERROR', e.message); });
  return { ctx, p };
}
const ir = async (p, hash) => { await p.evaluate(h => { location.hash = h; }, hash); await p.waitForTimeout(150); };
const fecharRevisaoJs = p => p.evaluate(() => { if (!document.getElementById('revFundo').hidden) document.querySelector('#revCaixa [data-rev="fechar"]').click(); });
const texto = async (p, sel) => (await p.textContent(sel).catch(() => '')) || '';
/* espera o código terminar (JavaScript ou Python) */
const esperarRodar = async (p, espera = 25000) => {
  await p.waitForFunction(() => { const s = document.getElementById('saida').textContent; return s && !/Carregando o Python/.test(s) && document.getElementById('bparar').hidden; }, null, { timeout: espera }).catch(() => {});
  await p.waitForTimeout(120);
};
const rodarCodigo = async (p, code, espera) => {
  await p.evaluate(c => { const t = document.getElementById('codigo'); if (c !== undefined && c !== null) { t.value = c; t.dispatchEvent(new Event('input')); } document.getElementById('aviso').textContent = ''; document.getElementById('saida').textContent = ''; document.getElementById('rodar').click(); }, code);
  await esperarRodar(p, espera);
};
const esperarAviso = async (p, re, espera = 25000) => { await p.waitForFunction(re => new RegExp(re).test(document.getElementById('aviso').textContent), re.source, { timeout: espera }).catch(() => {}); return texto(p, '#aviso'); };
const corPixel = (p, x, y) => p.evaluate(([x, y]) => Array.from(document.getElementById('cv').getContext('2d').getImageData(x, y, 1, 1).data).slice(0, 3).join(','), [x, y]);
const semRolagem = async (p, nome) => { const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(d <= 0, `sem rolagem lateral: ${nome} (${d})`); };
const est = p => p.evaluate(() => JSON.parse(JSON.stringify(window.__escolaTeste.estado())));

/* fazer uma aula: VER RESPOSTA + USAR (ou responder as perguntas da aula) */
async function fazerAula(p, a, lang){
  await ir(p, '#aula-' + a.id); await fecharRevisaoJs(p);
  if (lang) await p.evaluate(l => { const b = document.querySelector(`[data-lang="${l}"]`); if (b) b.click(); }, lang);
  if (a.quiz) {
    await p.evaluate(() => { const li = Escola.licao(); li.q.forEach((q, k) => { const r = document.querySelector(`#quiz input[name="q${k}"][value="${q.c}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }); document.querySelector('#quiz .conf').click(); });
  } else await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
  return esperarAviso(p, /Exercício cumprido/, lang === 'py' || a.tipo === 'py' || a.tipo === 'pn' ? 40000 : 15000);
}
/* fazer uma prática: escreve a resposta (o aluno não tem VER RESPOSTA) e roda */
async function fazerPratica(p, id, lang){
  await ir(p, '#pratica-' + id); await fecharRevisaoJs(p);
  if (lang) await p.evaluate(l => { const b = document.querySelector(`[data-lang="${l}"]`); if (b) b.click(); }, lang);
  const r = await p.evaluate(() => window.__escolaTeste.runner().r);
  await rodarCodigo(p, r, 40000);
  return esperarAviso(p, /Prática cumprida/, 15000);
}
/* responder o teste rápido da aula aberta (certo = todas certas; senão, todas erradas) */
async function responderTeste(p, certo){
  await p.evaluate(certo => {
    const id = location.hash.slice(6), ids = window.__escolaTeste.teste(id);
    ids.forEach((qid, k) => { const q = window.__escolaTeste.questao(qid), n = (Array.isArray(q.o) ? q.o : q.o.js).length, v = certo ? q.c : (q.c + 1) % n; const r = document.querySelector(`#trForm input[name="tq${k}"][value="${v}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); });
    if (ids.length) document.querySelector('#trForm button[type=submit]').click();
  }, certo);
  await p.waitForTimeout(80);
}
/* fazer o bimestre inteiro: aulas, testes e práticas */
async function fazerBimestre(p, bid, lang){
  const aulas = await p.evaluate(b => window.__escolaTeste.aulas().filter(a => a.bim === b), bid);
  for (const a of aulas) {
    if (a.tipo === 'visita') { await p.evaluate(i => Escola.visitaFeita(i), +a.id.slice(1) - 1); continue; }
    const t = await fazerAula(p, a, lang);
    if (!/Exercício cumprido/.test(t)) console.log('   (aula não passou: ' + a.id + ' ' + (await texto(p, '#saida')).slice(0, 100) + ')');
    await responderTeste(p, true);
  }
  for (const id of await p.evaluate(b => window.__escolaTeste.praticasDoBim(b), bid)) await fazerPratica(p, id, lang);
}
/* responder a revisão inteira (as perguntas até acertar e os exercícios com ENTENDI) */
async function fazerRevisao(p, esc0){
  await ir(p, '#revisao-' + esc0); await fecharRevisaoJs(p);
  for (let volta = 0; volta < 15; volta++) {
    const feito = await p.evaluate(() => {
      const f = [...document.querySelectorAll('#vEscola fieldset.rq')].find(x => !x.classList.contains('ok'));
      if (f) { const inp = f.querySelector('input[data-rv]'), k = +inp.dataset.rv, s = window.__escolaTeste.estado(), esc = location.hash.slice(9); const st = /-final$/.test(esc) ? s.anos[esc.replace(/-final$/, '')] : s.bims[esc]; const q = window.__escolaTeste.questao(st.rev.mc[k].id); const r = f.querySelector(`input[value="${q.c}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); return false; }
      const b = document.querySelector('#vEscola [data-rvc]'); if (b) { b.click(); return false; }
      return true;
    });
    if (feito) break;
    await p.waitForTimeout(60);
  }
}
/* fazer a prova: as perguntas (certas ou erradas) e os exercícios de código (com a resposta certa ou sem fazer) */
async function fazerProva(p, esc0, certo, codigo){
  await ir(p, '#prova-' + esc0); await fecharRevisaoJs(p);
  if (await p.isVisible('[data-prova="comecar"]')) await p.click('[data-prova="comecar"]');
  const prova = await p.evaluate(() => window.__escolaTeste.provaAtiva());
  await p.evaluate(certo => {
    const pv = window.__escolaTeste.provaAtiva();
    pv.mc.forEach((it, k) => { const q = window.__escolaTeste.questao(it.id), n = it.ord.length, v = certo ? q.c : (q.c + 1) % n; const r = document.querySelector(`#provaForm input[data-pv="${k}"][value="${v}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); });
  }, certo);
  if (codigo) for (let k = 0; k < prova.cod.length; k++) {
    await ir(p, `#prova-${esc0}-c${k}`);
    await rodarCodigo(p, await p.evaluate(() => window.__escolaTeste.runner().r), 40000);
    await esperarAviso(p, /Conferido/, 15000);
    await ir(p, '#prova-' + esc0);
  }
  return prova;
}
async function entregarProva(p){
  await p.click('[data-prova="entregar"]');
  await p.click('[data-prova="entregarSim"]');
  await p.waitForTimeout(150);
}

(async () => {
  const b = await chromium.launch();

  /* ============ 1. todas as aulas e práticas em JavaScript ============ */
  if (quer(1)) {
    const { ctx, p } = await novaPagina(b, 1280, 800);
    await p.goto(BASE + '#inicio');
    await p.evaluate(() => window.__escolaTeste.destrancar());
    const aulas = await p.evaluate(() => window.__escolaTeste.aulas());
    const nf = aulas.filter(a => a.tipo === 'fund').length;
    ok(nf >= 24 && nf <= 32, `Fundamentos: ${nf} aulas em 4 bimestres`);
    ok(await p.evaluate(() => ['fund-1-1', 'fund-1-2', 'fund-1-3', 'fund-1-4'].every(b => { const n = window.__escolaTeste.aulasDoBim(b).length; return n >= 6 && n <= 8; })), 'Fundamentos: 6 a 8 aulas por bimestre');
    ok(await p.evaluate(() => window.__escolaTeste.bims().filter(b => /^(fund-1|ts-2|py-2)-/.test(b)).every(b => { const n = window.__escolaTeste.praticasDoBim(b).length; return n >= 3 && n <= 5; })), 'prática: 3 a 5 exercícios por bimestre (Fundamentos, TypeScript 2º ano e Python 2º ano)');
    for (const a of aulas.filter(a => a.tipo === 'fund' || a.tipo === 'js')) {
      const t = await fazerAula(p, a, a.tipo === 'fund' ? 'js' : undefined);
      ok(/Exercício cumprido/.test(t), `aula ${a.id} (${a.tipo}${a.quiz ? ', perguntas' : ''}, JavaScript): ${t.slice(0, 30) || (await texto(p, '#saida')).slice(0, 120)}`);
    }
    for (const pr of (await p.evaluate(() => window.__escolaTeste.praticas())).filter(x => x.langs.includes('js'))) {
      const t = await fazerPratica(p, pr.id, 'js');
      ok(/Prática cumprida/.test(t), `prática ${pr.id} (JavaScript): ${t.slice(0, 40) || (await texto(p, '#saida')).slice(0, 120)}`);
    }
    // o código inicial não passa sozinho e as abas das 4 linguagens
    await ir(p, '#aula-f8'); await fecharRevisaoJs(p);
    await p.evaluate(() => document.getElementById('bzerar').click());
    await rodarCodigo(p);
    ok(!/Exercício cumprido/.test(await texto(p, '#aviso')), 'o código inicial da aula não cumpre o exercício');
    ok((await p.$$('#texto .abas [data-aba]')).length >= 4, 'aula de Fundamentos: abas TypeScript, Python, Java e C++');
    await p.click('#texto .abas [data-aba="java"] >> nth=0');
    ok(/System\.out|if \(/.test(await texto(p, '#texto .abas pre[data-painel="java"]:not([hidden])')), 'aba Java mostra o código em Java');
    await p.click('#texto .abas [data-aba="cpp"] >> nth=0');
    ok(await p.isVisible('#texto .abas pre[data-painel="cpp"] >> nth=0'), 'aba C++');
    // prática: a dica só abre depois de 3 erros e não tem VER RESPOSTA
    await p.evaluate(() => { delete window.__escolaTeste.estado().praticas['fp2-1']; });
    await ir(p, '#pratica-fp2-1'); await fecharRevisaoJs(p);
    ok(!(await p.isVisible('#bresp')), 'prática sem VER RESPOSTA');
    await p.click('#bdica');
    ok(/abre depois de 3 erros/.test(await texto(p, '#extra')), 'prática: a dica abre só depois de 3 erros');
    await ctx.close();
  }

  /* ============ 2. todas as aulas e práticas em Python ============ */
  if (quer(2)) {
    const { ctx, p } = await novaPagina(b, 1280, 800);
    await p.goto(BASE + '#inicio');
    await p.evaluate(() => window.__escolaTeste.destrancar());
    const aulas = await p.evaluate(() => window.__escolaTeste.aulas());
    ok(aulas.filter(a => a.tipo === 'pn').length >= 8, 'Python: aulas novas (arquivos, JSON, classes, herança, recursão, busca, ordenação, testes, jogo)');
    for (const a of aulas.filter(a => a.tipo === 'fund' || a.tipo === 'py' || a.tipo === 'pn')) {
      const t = await fazerAula(p, a, a.tipo === 'fund' ? 'py' : undefined);
      ok(/Exercício cumprido/.test(t), `aula ${a.id} (${a.tipo}, Python): ${t.slice(0, 30) || (await texto(p, '#saida')).slice(0, 140)}`);
    }
    for (const pr of (await p.evaluate(() => window.__escolaTeste.praticas())).filter(x => x.langs.includes('py'))) {
      const t = await fazerPratica(p, pr.id, 'py');
      ok(/Prática cumprida/.test(t), `prática ${pr.id} (Python): ${t.slice(0, 40) || (await texto(p, '#saida')).slice(0, 140)}`);
    }
    await ir(p, '#aula-f3'); await fecharRevisaoJs(p);
    await p.evaluate(() => document.querySelector('[data-lang="py"]').click());
    await rodarCodigo(p, 'print(vidaa)');
    ok(/linha 1: não conheço "vidaa"/.test(await texto(p, '#saida .erro')), 'erro do Python em português, com a linha');
    await ir(p, '#aula-py5'); await fecharRevisaoJs(p);
    ok(await p.isVisible('#caixaEntradas'), 'aula com input: a caixa ENTRADAS aparece');
    await ir(p, '#aula-pn10'); await fecharRevisaoJs(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    await p.waitForSelector('#bparar:not([hidden])', { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(400);
    const antes = await corPixel(p, 7, 15);
    await p.click('#setas button[data-k="direita"]'); await p.waitForTimeout(350);
    ok(antes === '255,0,0' && await corPixel(p, 8, 15) === '255,0,0', 'projeto de jogo em Python: a seta move o herói');
    await p.click('#bparar');
    await ctx.close();
  }

  /* ============ 3. teste rápido, revisão, prova, recuperação e repetir o bimestre ============ */
  if (quer(3)) {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE + '#inicio');
    ok(/COMEÇAR O 1º ANO/.test(await texto(p, '#vInicio .continuar')), 'início: começar o 1º ano');
    await ir(p, '#curso-ts');
    ok(/TRANCADO/.test(await texto(p, '#vEscola')), 'TypeScript: trancado antes do 1º ano');
    await ir(p, '#aula-js14');
    ok(/trancada/.test(await texto(p, '#vEscola')), 'aula de outro curso fica trancada');
    await ir(p, '#bimestre-fund-1-2');
    ok(/trancado/.test(await texto(p, '#vEscola')), '2º bimestre trancado antes de passar no 1º');
    await ir(p, '#caderno'); await p.click('#bnovoC'); await p.fill('#codigo', 'console.log("meu caderno");'); await p.click('#bsalvarC');
    await fazerAula(p, { id: 'f1', tipo: 'fund' }, 'js');
    ok(await p.isVisible('#trForm'), 'teste rápido no fim da aula');
    const nq = (await p.$$('#trForm fieldset')).length;
    ok(nq >= 2 && nq <= 3, 'teste rápido com 2 ou 3 perguntas');
    ok(/aparece na saída/i.test(await texto(p, '#trForm')), 'teste rápido tem pergunta "o que aparece na saída"');
    await responderTeste(p, false);
    let e = await est(p);
    ok(e.testes.f1 && e.testes.f1.nota === 0, 'teste rápido errado: nota 0 (' + JSON.stringify(e.testes.f1) + ')');
    ok(Object.keys(e.erros).some(k => k.startsWith('f1-')), 'os erros do teste ficam guardados para a revisão');
    await responderTeste(p, true);
    e = await est(p);
    ok(e.testes.f1.nota === 0 && /Treino/.test(await texto(p, '#trMsg')), 'refazer o teste não muda a nota (é treino)');
    await fazerBimestre(p, 'fund-1-1', 'js');
    await ir(p, '#bimestre-fund-1-1');
    ok(/REVISÃO/.test(await texto(p, '#vEscola')), 'bimestre completo: a revisão aparece');
    await ir(p, '#prova-fund-1-1');
    ok(/revisão é obrigatória/i.test(await texto(p, '#vEscola')), 'prova trancada até fazer a revisão');
    await ir(p, '#revisao-fund-1-1');
    ok(/f1-/.test(JSON.stringify((await est(p)).bims['fund-1-1'].rev.mc.map(i => i.id))), 'revisão começa pelas perguntas que ele errou');
    await fazerRevisao(p, 'fund-1-1');
    ok(/Revisão completa/.test(await texto(p, '#vEscola')), 'revisão completa libera a prova');
    await ir(p, '#prova-fund-1-1');
    ok(/20 minutos/.test(await texto(p, '#vEscola')), 'prova: 20 minutos');
    await p.click('[data-prova="comecar"]');
    ok(await p.isVisible('#cronometro') && /(19|20):\d\d/.test(await texto(p, '#cronometro')), 'prova: cronômetro visível (' + (await texto(p, '#cronometro')) + ')');
    const prova1 = await p.evaluate(() => window.__escolaTeste.provaAtiva());
    ok(prova1.mc.length === 6 && prova1.cod.length === 2, 'prova: 6 perguntas e 2 exercícios de código');
    ok(await p.evaluate(() => window.__escolaTeste.provaAtiva().mc.some(it => window.__escolaTeste.questao(it.id).s || window.__escolaTeste.questao(it.id).cod)), 'prova tem "o que aparece na saída"');
    if (PRINTS) await p.screenshot({ path: PRINTS + '/390-prova.png' });
    await ir(p, '#prova-fund-1-1-c0');
    ok(await p.isVisible('#codigo') && !(await p.isVisible('#bdica')) && !(await p.isVisible('#bresp')) && !(await p.isVisible('#bguardar')), 'exercício da prova: sem DICA, sem VER RESPOSTA e sem caderno');
    ok(await p.isVisible('#cronometro'), 'o cronômetro continua no exercício');
    if (PRINTS) await p.screenshot({ path: PRINTS + '/390-prova-exercicio.png' });
    await ir(p, '#caderno');
    ok(/Prova em andamento/.test(await texto(p, '#vEscola')) && !(await p.isVisible('#vLab')), 'durante a prova, o caderno fica fechado');
    await p.evaluate(() => document.querySelector('.topo-cel [data-brev]').click());
    ok(/fica fechada/.test(await texto(p, '#revCaixa')), 'durante a prova, a revisão de surpresa fica fechada');
    await fecharRevisaoJs(p);
    await fazerProva(p, 'fund-1-1', false, false);
    await entregarProva(p);
    e = await est(p);
    ok(e.bims['fund-1-1'].sit === 'recuperacao' && e.bims['fund-1-1'].notaProva === 0, 'nota baixa leva à recuperação (nota ' + e.bims['fund-1-1'].notaProva + ')');
    ok(/abaixo de 7/.test(await texto(p, '#vEscola')) && /Prova 0,0 × 70%/.test(await texto(p, '#vEscola')), 'resultado mostra a conta da média');
    ok(await p.isHidden('#cronometro'), 'o cronômetro some depois de entregar');
    await p.click('#vEscola [data-visto] >> nth=0');
    await ir(p, '#prova-fund-1-1');
    ok(/revisão/i.test(await texto(p, '#vEscola')) && !(await p.isVisible('[data-prova="comecar"]')), 'recuperação: a revisão é obrigatória de novo');
    await fazerRevisao(p, 'fund-1-1');
    const prova2 = await fazerProva(p, 'fund-1-1', false, false);
    const repetidas = prova2.mc.filter(x => prova1.mc.some(y => y.id === x.id)).length + prova2.cod.filter(x => prova1.cod.some(y => y.ref === x.ref)).length;
    ok(repetidas === 0 && prova2.rec, `prova de recuperação com outras questões (${repetidas} repetidas)`);
    await entregarProva(p);
    e = await est(p);
    ok(e.bims['fund-1-1'].sit === 'repetindo' && /repetir o bimestre/.test(await texto(p, '#vEscola')), 'reprovou na recuperação: repete o bimestre, com mensagem gentil');
    ok(!e.aulas.f1 && !e.aulas.f7 && !e.testes.f1 && !e.praticas['fp1-1'], 'repetir: aulas voltam a não feitas, testes e prática zerados');
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('escola-caderno-v1')).itens.some(i => /meu caderno/.test(i.code))), 'repetir: o caderno continua intacto');
    ok(/Errou/.test(await texto(p, '#vEscola .resultado')), 'resultado mostra onde ele errou');
    await p.click('#vEscola [data-visto] >> nth=0');
    await ir(p, '#bimestre-fund-1-1');
    ok(/REPETINDO/.test(await texto(p, '#vEscola')) && /Repetindo o bimestre/.test(await texto(p, '#vEscola')), 'bimestre mostra "repetindo"');
    await fazerBimestre(p, 'fund-1-1', 'js');
    await fazerRevisao(p, 'fund-1-1');
    await fazerProva(p, 'fund-1-1', true, true);
    await entregarProva(p);
    e = await est(p);
    ok(e.bims['fund-1-1'].sit === 'aprovado' && e.bims['fund-1-1'].notaProva === 10, `passou no bimestre (prova ${e.bims['fund-1-1'].notaProva}, nota ${e.bims['fund-1-1'].nota})`);
    ok(/Aprovado/.test(await texto(p, '#vEscola')), 'resultado: aprovado');
    await p.click('#vEscola [data-visto] >> nth=0');
    await ir(p, '#bimestre-fund-1-2');
    ok(!/trancado/.test(await texto(p, '#vEscola .painel')), 'passar no 1º bimestre abre o 2º');
    await ctx.close();
  }

  /* ============ 4. o ano: prova final, recuperação final, repetir o ano, diploma, boletim, exportar ============ */
  if (quer(4)) {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE + '#inicio');
    const aprovarBims = () => p.evaluate(() => { const E = window.__escolaTeste.estado(); for (const b of ['fund-1-1', 'fund-1-2', 'fund-1-3', 'fund-1-4']) E.bims[b] = { sit: 'aprovado', tent: 0, hist: [{ tipo: 'prova', nota: 8, media: 8.5, quando: Date.now() }], usadas: [], notaProva: 8, nota: 8.5, media: 8.5, calc: 'Prova 8,0 × 70% + Testes 10,0 × 15% + Prática 9,0 × 15% = 8,5' }; Escola.salvar(); });
    await aprovarBims();
    await ir(p, '#ano-fund-1');
    ok(/PROVA FINAL/.test(await texto(p, '#vEscola')), 'depois dos 4 bimestres: a prova final abre');
    await ir(p, '#prova-fund-1-final');
    ok(/30 minutos/.test(await texto(p, '#vEscola')), 'prova final: 30 minutos');
    const pf = await fazerProva(p, 'fund-1-final', false, false);
    ok(pf.mc.length === 10 && pf.cod.length === 2, 'prova final: 10 perguntas e 2 exercícios');
    ok(await p.evaluate(ids => new Set(ids.map(id => window.__escolaTeste.questao(id).bim)).size >= 3, pf.mc.map(i => i.id)), 'prova final mistura os bimestres');
    await entregarProva(p);
    let e = await est(p);
    ok(e.anos['fund-1'].sit === 'recuperacao', 'reprovou na prova final: recuperação final');
    ok(/Média dos bimestres 8,5 × 60%/.test(await texto(p, '#vEscola')), 'a conta da média do ano aparece');
    await p.click('#vEscola [data-visto] >> nth=0');
    await fazerRevisao(p, 'fund-1-final');
    ok(/Revisão completa/.test(await texto(p, '#vEscola')), 'revisão da recuperação final');
    await fazerProva(p, 'fund-1-final', false, false);
    await entregarProva(p);
    e = await est(p);
    ok(e.anos['fund-1'].sit === 'repetindo' && ['fund-1-1', 'fund-1-2', 'fund-1-3', 'fund-1-4'].every(b => e.bims[b].sit === 'repetindo'), 'reprovou na recuperação final: repete o ano');
    ok(/repetir o ano/.test(await texto(p, '#vEscola')), 'mensagem gentil de repetir o ano');
    await p.click('#vEscola [data-visto] >> nth=0');
    await aprovarBims();
    await ir(p, '#prova-fund-1-final'); await p.click('[data-prova="comecar"]');
    await p.evaluate(() => { const pv = window.__escolaTeste.provaAtiva(); pv.mc.forEach((it, k) => { const q = window.__escolaTeste.questao(it.id); const r = document.querySelector(`#provaForm input[data-pv="${k}"][value="${q.c}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }); });
    for (let k = 0; k < 2; k++) { await ir(p, `#prova-fund-1-final-c${k}`); await rodarCodigo(p, await p.evaluate(() => window.__escolaTeste.runner().r), 40000); await esperarAviso(p, /Conferido/); }
    await p.evaluate(() => window.__escolaTeste.acabarTempo());
    await p.waitForTimeout(700);
    e = await est(p);
    ok(e.anos['fund-1'].sit === 'aprovado' && e.diplomas.length === 1, `tempo acabou: a prova foi entregue sozinha; passou no ano (nota ${e.anos['fund-1'].nota})`);
    ok(/Aprovado/.test(await texto(p, '#vEscola')), 'resultado da prova final: aprovado');
    await p.click('#vEscola a[href^="#diploma-"]'); await p.waitForTimeout(200);
    ok(await p.isVisible('#diploma svg') && /Lucas/.test(await texto(p, '#dipNome')) && /1º ano/.test(await texto(p, '#diploma')), 'diploma em pixel art com o nome Lucas');
    await p.fill('#campoNome', 'Lucas Gladiador'); await p.click('[data-nome="salvar"]');
    ok(/Lucas Gladiador/.test(await texto(p, '#dipNome')) && (await est(p)).nome === 'Lucas Gladiador', 'o nome do diploma é editável');
    if (PRINTS) { await p.screenshot({ path: PRINTS + '/390-diploma.png' }); await p.screenshot({ path: PRINTS + '/390-diploma-inteira.png', fullPage: true }); }
    await ir(p, '#boletim');
    const bol = await texto(p, '#vProgresso');
    ok(/Diplomas/.test(bol) && /APROVADO/.test(bol) && /Prova final/.test(bol) && /Recuperação/.test(bol) && /Histórico/.test(bol), 'boletim: notas, situação, histórico e diplomas');
    ok(/EM BREVE/.test(bol) && /Java/.test(bol) && /C\+\+/.test(bol), 'boletim: Java e C++ em breve');
    if (PRINTS) { await p.screenshot({ path: PRINTS + '/390-boletim.png' }); await p.screenshot({ path: PRINTS + '/390-boletim-inteira.png', fullPage: true }); }
    await ir(p, '#aula-js9');
    ok(await p.isVisible('#vLab'), 'passou no 1º ano: o TypeScript abre');
    await ir(p, '#aula-py5');
    ok(await p.isVisible('#vLab'), 'passou no 1º ano: o Python abre');
    await ir(p, '#boletim');
    await p.click('[data-p="exportar"]');
    const exp = JSON.parse(await p.inputValue('#expTexto'));
    ok(exp.versao === 2 && exp.dados['escola-anos-v1'] && exp.dados['escola-anos-v1'].diplomas.length === 1, 'exportar: versão 2 com a escola de anos');
    await p.click('[data-p="apagar"]'); await p.click('[data-p="apagarSim"]');
    await p.waitForLoadState('load'); await p.waitForTimeout(400);
    ok(/Nenhum diploma/.test(await texto(p, '#vProgresso')), 'apagar o progresso');
    await p.fill('#impTexto', JSON.stringify(exp)); await p.click('[data-p="importar"]'); await p.click('[data-p="impSim"]');
    await p.waitForLoadState('load'); await p.waitForTimeout(400);
    ok((await est(p)).diplomas.length === 1 && /Lucas Gladiador|1º ano/.test(await texto(p, '#vProgresso .dips')), 'importar trouxe de volta o diploma');
    await ctx.close();
  }

  /* ============ 5. migração de um progresso antigo ============ */
  if (quer(5)) {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE + '#trilha');
    const antigo = {
      'escola-codigo-v1': { atual: 14, feitos: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], cod: { 14: 'console.log("meu código antigo")' }, quiz: {} },
      'escola-python-v1': { atual: 5, feitos: [0, 1, 5], cod: {}, quiz: {}, ent: {} },
      'escola-jogo-v1': { atual: 2, feitos: [2], quiz: {}, semTipos: false },
      'escola-caderno-v1': { atual: null, itens: [{ id: 'c1', nome: 'Antigo', code: 'console.log(1)', tipo: 'js', quando: 1 }] },
      'escola-revisao-v1': { base: 10, visita: Date.now(), pend: { itens: [{ id: 'l0-0', ord: [0, 1, 2], r: null }] }, hist: {} },
      'escola-desafios-v1': { atual: 'tabuada7', feitos: { tabuada7: 1 }, cod: {}, tent: {} },
      'escola-cursos-v1': { ultimo: 'js' }
    };
    await p.evaluate(a => { localStorage.clear(); for (const [k, v] of Object.entries(a)) localStorage.setItem(k, JSON.stringify(v)); }, antigo);
    await p.reload(); await p.waitForTimeout(500);
    const e = await est(p);
    ok(e.migrado && e.aulas.f1 && e.aulas.f1.leg && e.aulas.f3 && e.aulas.f25 && e.aulas.js9 && e.aulas.js14 && e.aulas.py5 && e.aulas.v3, 'migração: as lições antigas viraram aulas feitas');
    ok(e.legFund === true && !e.aulas.js15, 'migração: Fundamentos conta como feito para destrancar (e só o que foi feito)');
    ok(Object.keys(e.bims).every(k => !e.bims[k].notaProva) && !Object.keys(e.testes).length, 'migração: nenhuma nota de prova ou teste inventada');
    ok(e.cod['a:js14:js'] === 'console.log("meu código antigo")', 'migração: o código antigo da lição foi junto');
    ok(await p.evaluate(() => ['escola-codigo-v1', 'escola-python-v1', 'escola-jogo-v1', 'escola-caderno-v1', 'escola-desafios-v1', 'escola-revisao-v1', 'escola-cursos-v1'].every(k => localStorage.getItem(k))), 'migração: as chaves antigas continuam lá');
    ok(!/Abre quando você passar/.test(await texto(p, '#vTrilha .curso >> nth=1')), 'migração: TypeScript aberto para quem já fez a Parte 1');
    await ir(p, '#licao-15'); await p.waitForTimeout(200);
    ok(p.url().endsWith('#aula-js14') && await p.isVisible('#vLab') && /FEITA/.test(await texto(p, '#texto .num')), 'link antigo #licao-15 abre a aula correspondente');
    ok((await p.inputValue('#codigo')).includes('meu código antigo'), 'a aula abre com o código antigo');
    await ir(p, '#licao-2');
    ok(p.url().endsWith('#aula-f3'), 'link antigo #licao-2 abre a aula de Fundamentos');
    await ir(p, '#py-6');
    ok(p.url().endsWith('#aula-py5'), 'link antigo #py-6 abre a aula de Python');
    await ir(p, '#visita-3');
    ok(await p.isVisible('#vVisita'), 'link antigo #visita-3 abre a visita');
    await ir(p, '#progresso');
    ok(p.url().endsWith('#boletim') && await p.isVisible('#vProgresso'), 'link antigo #progresso abre o boletim');
    await p.fill('#impTexto', JSON.stringify({ escola: 'escola-do-codigo', versao: 1, quando: new Date().toISOString(), dados: { 'escola-codigo-v1': { atual: 0, feitos: [0, 1], cod: {}, quiz: {} } } }));
    await p.click('[data-p="importar"]'); await p.click('[data-p="impSim"]');
    await p.waitForLoadState('load'); await p.waitForTimeout(400);
    const e2 = await est(p);
    ok(e2.aulas.f1 && e2.aulas.f3 && !e2.aulas.js14 && !e2.legFund, 'importar um progresso da versão 1 refaz a migração');
    await ctx.close();
  }

  /* ============ 6. visitas, desafios, caderno, glossário, revisão de surpresa e rotas (celular) ============ */
  if (quer(6)) {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE);
    ok((await p.$$('#vInicio .curso')).length === 6, 'início: Fundamentos, TypeScript, Python, Java, C++ e o Código do jogo');
    ok((await p.$$('#vInicio .curso.breve')).length === 2, 'Java e C++: em breve');
    ok(await p.evaluate(() => [...document.querySelectorAll('nav.menu > ul > li')].filter(li => getComputedStyle(li).display !== 'none').length) === 5, 'celular: a barra de baixo tem 5 itens');
    await ir(p, '#curso-java');
    ok((await p.$$('#vEscola .bim.breve')).length === 8, 'Java: 2º e 3º ano preparados, com 4 bimestres "em breve"');
    await ir(p, '#curso-cpp');
    ok((await p.$$('#vEscola .bim.breve')).length === 8, 'C++: 2º e 3º ano preparados');
    for (let i = 1; i <= 16; i++) {
      await ir(p, '#visita-' + i);
      const t = await texto(p, '#vjIntro h2'), tv = await p.evaluate(k => V[k].t, i - 1);
      await p.click('#vjBlocos .ln.tem >> nth=0');
      ok(t === tv && /^LINHA/.test(await texto(p, '#expl0 .onde')), `visita ${i}: abriu, toque na linha`);
    }
    await p.evaluate(() => window.__escolaTeste.destrancar());
    await ir(p, '#aula-v5');
    ok(await p.isVisible('#vVisita') && p.url().endsWith('#visita-5'), 'aula de campo abre a visita');
    const cs = await p.evaluate(() => V[4].q.map(q => q.c));
    for (let k = 0; k < cs.length; k++) await p.check(`#vjQuiz input[name="q${k}"][value="${cs[k]}"]`);
    await p.click('#vjQuiz button[type=submit]');
    ok(/Visita completa/.test(await texto(p, '#vjAviso')) && (await est(p)).aulas.v5, 'visita feita conta como aula de campo feita');
    await ir(p, '#jogo');
    ok((await p.$$('#vJogo .grupo-jogo')).length === 8, 'código do jogo: 8 assuntos');
    const sol = { tabuada7: 'for (let i = 1; i <= 10; i++) console.log("7 x " + i + " = " + 7 * i);', parimpar: 'function parOuImpar(n) { return n % 2 === 0 ? "par" : "ímpar"; }', 'py-tabuada': 'for i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")' };
    for (const [id, code] of Object.entries(sol)) {
      await ir(p, '#desafio-' + id);
      await rodarCodigo(p, code, 40000);
      ok(/Desafio livre cumprido/.test(await esperarAviso(p, /cumprido/)), `desafio livre ${id}`);
    }
    await ir(p, '#caderno'); await p.click('#bnovoC');
    await p.fill('#codigo', 'console.log("guardado no caderno");'); await p.click('#bsalvarC');
    ok(/Salvo no caderno/.test(await texto(p, '#estadoC')), 'caderno: salvar');
    await p.reload(); await p.waitForTimeout(300);
    await p.click('#texto .clista .abrirC >> nth=0');
    ok((await p.inputValue('#codigo')).includes('guardado no caderno'), 'caderno: abrir depois de recarregar');
    await ir(p, '#aula-f3'); await fecharRevisaoJs(p); await p.click('#bguardar');
    ok(/Aula: Variáveis/.test(await texto(p, '#extra')), 'GUARDAR NO CADERNO numa aula');
    await ir(p, '#glossario');
    ok((await p.$$('#glosGrupos .termo')).length >= 80, 'glossário');
    await p.fill('#glosBusca', 'funcao');
    ok((await p.$$eval('#glosGrupos .termo:not([hidden])', a => a.length)) >= 3, 'glossário: busca sem acento');
    await p.click('#glosLimpar');
    await p.click('#glosGrupos a[href="#licao-30"] >> nth=0'); await p.waitForTimeout(200);
    ok(p.url().endsWith('#aula-js29') && await p.isVisible('#vLab'), 'glossário: o link da lição abre a aula');
    await p.goBack(); await p.waitForTimeout(200);
    ok(p.url().endsWith('#glossario'), 'voltar do navegador volta ao glossário');
    await p.evaluate(() => { const E = window.__escolaTeste.estado(); E.aulas.f1 = { f: Date.now() }; E.aulas.f3 = { f: Date.now() }; E.aulas.js14 = { f: Date.now() }; Escola.salvar(); });
    await p.evaluate(() => document.querySelector('.topo-cel [data-brev]').click());
    await p.waitForSelector('#revFundo:not([hidden])');
    const legs = await p.$$eval('#revCaixa .rq legend small', a => a.map(x => x.textContent));
    ok(legs.length === 3 && legs.every(t => /aula:/.test(t)), 'revisão de surpresa: perguntas das aulas feitas (' + legs.join(' ') + ')');
    for (let k = 0; k < 3; k++) await p.click(`#revCaixa input[data-k="${k}"] >> nth=0`);
    ok(/Você acertou \d de 3/.test(await texto(p, '#revCaixa')), 'revisão de surpresa respondida');
    await p.keyboard.press('Escape');
    await ir(p, '#trilha'); await ir(p, '#aula-f2');
    await p.click('#prox'); await p.waitForTimeout(150);
    ok(p.url().endsWith('#aula-f3'), 'PRÓXIMA AULA muda o endereço');
    await p.goBack(); await p.waitForTimeout(200);
    ok(p.url().endsWith('#aula-f2') && /AULA 2 DE/.test(await texto(p, '#texto .num')), 'voltar: aula anterior');
    await ir(p, '#aula-f7'); await p.click('#prox'); await p.waitForTimeout(150);
    ok(p.url().endsWith('#bimestre-fund-1-1'), 'na última aula, PRÓXIMA volta ao bimestre');
    await ir(p, '#curso-js'); ok(p.url().endsWith('#curso-ts'), 'link antigo #curso-js abre o TypeScript');
    await ir(p, '#qualquer-coisa'); ok(await p.isVisible('#vInicio'), 'endereço desconhecido vai para o início');
    await p.click('#bMais'); await p.click('#folhaMais a[href="#boletim"]'); await p.waitForTimeout(150);
    ok(await p.isVisible('#vProgresso') && await p.isHidden('#folhaMais'), 'MAIS > BOLETIM');
    for (const h of ['#inicio', '#aula-f3', '#bimestre-fund-1-1', '#glossario', '#visita-3', '#boletim']) {
      await ir(p, h);
      await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(100);
      const r = await p.evaluate(() => ({ navTop: document.querySelector('nav.menu').getBoundingClientRect().top, fim: document.querySelector('main > section:not([hidden])').getBoundingClientRect().bottom }));
      ok(r.fim <= r.navTop + 1, `${h}: o fim da página fica acima da barra`);
    }
    await ctx.close();
  }

  /* ============ 7. sem rolagem lateral em várias larguras e botões de 44px ============ */
  if (quer(7)) for (const [w, h] of [[375, 812], [390, 844], [768, 1024], [1280, 800], [1440, 900]]) {
    const { ctx, p } = await novaPagina(b, w, h);
    await p.goto(BASE);
    await p.evaluate(() => window.__escolaTeste.destrancar());
    for (const r of ['#inicio', '#trilha', '#curso-fund', '#curso-ts', '#curso-py', '#curso-java', '#ano-fund-1', '#ano-ts-2', '#bimestre-fund-1-1', '#bimestre-py-2-3', '#aula-f1', '#aula-f16', '#aula-js11', '#aula-js24', '#aula-js36', '#aula-py5', '#aula-pn10', '#pratica-fp1-1', '#revisao-fund-1-1', '#prova-fund-1-1', '#jogo', '#visita-1', '#visita-8', '#desafios', '#caderno', '#glossario', '#boletim']) {
      await ir(p, r); await fecharRevisaoJs(p); await semRolagem(p, `${w} ${r}`);
    }
    const pequenos = await p.evaluate(async () => {
      const r = [];
      for (const h of ['#inicio', '#bimestre-fund-1-1', '#aula-f1']) { location.hash = h; await new Promise(z => setTimeout(z, 200)); r.push(...[...document.querySelectorAll('nav.menu a, nav.menu button, .bt, .botoes button, .abas-bt button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43.5).map(e => e.textContent.trim().slice(0, 20))); }
      return r;
    });
    ok(pequenos.length === 0, `${w}: botões com 44px (${pequenos.join(', ')})`);
    await ctx.close();
  }

  /* ============ 8. prints ============ */
  if (PRINTS && quer(8)) {
    const progressoExemplo = () => { localStorage.setItem('escola-codigo-v1', JSON.stringify({ atual: 16, feitos: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], cod: {}, quiz: {} })); localStorage.setItem('escola-revisao-v1', JSON.stringify({ base: 16, visita: Date.now(), pend: null, hist: {} })); localStorage.removeItem('escola-anos-v1'); };
    const notasExemplo = () => { const E = window.__escolaTeste.estado(); E.bims['fund-1-1'] = { sit: 'aprovado', tent: 0, hist: [{ tipo: 'prova', nota: 9, media: 9.2, quando: Date.now() }], usadas: [], notaProva: 9, nota: 9.2, media: 9.2, calc: 'Prova 9,0 × 70% + Testes 10,0 × 15% + Prática 9,0 × 15% = 9,2' }; E.bims['fund-1-2'] = { sit: 'recuperacao', tent: 0, hist: [{ tipo: 'prova', nota: 5, media: 5.7, quando: Date.now() }], usadas: [], notaProva: 5, media: 5.7, calc: 'Prova 5,0 × 70% + Testes 8,0 × 15% + Prática 8,0 × 15% = 5,7' }; E.testes.f1 = { nota: 10, acertos: 3, total: 3 }; E.testes.js9 = { nota: 5, acertos: 1, total: 2 }; Escola.salvar(); };
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE + '#inicio'); await p.evaluate(progressoExemplo); await p.reload(); await p.waitForTimeout(500);
    await p.evaluate(notasExemplo);
    await ir(p, '#inicio'); await p.screenshot({ path: PRINTS + '/390-inicio.png' });
    await ir(p, '#trilha'); await p.screenshot({ path: PRINTS + '/390-trilha.png' }); await p.screenshot({ path: PRINTS + '/390-trilha-inteira.png', fullPage: true });
    await ir(p, '#curso-ts'); await p.screenshot({ path: PRINTS + '/390-curso-ts-inteira.png', fullPage: true });
    await ir(p, '#bimestre-ts-2-1'); await p.screenshot({ path: PRINTS + '/390-bimestre.png' }); await p.screenshot({ path: PRINTS + '/390-bimestre-inteira.png', fullPage: true });
    await ir(p, '#aula-f8'); await fecharRevisaoJs(p); await p.screenshot({ path: PRINTS + '/390-aula-fundamentos-inteira.png', fullPage: true });
    await ir(p, '#boletim'); await p.screenshot({ path: PRINTS + '/390-boletim-exemplo-inteira.png', fullPage: true });
    await ctx.close();
    const d = await novaPagina(b, 1280, 800);
    await d.p.goto(BASE + '#inicio'); await d.p.evaluate(progressoExemplo); await d.p.reload(); await d.p.waitForTimeout(500);
    await d.p.evaluate(notasExemplo);
    await ir(d.p, '#inicio'); await d.p.screenshot({ path: PRINTS + '/1280-inicio.png' });
    await d.p.screenshot({ path: PRINTS + '/1280-inicio-inteira.png', fullPage: true });
    await ir(d.p, '#bimestre-fund-1-2'); await d.p.screenshot({ path: PRINTS + '/1280-bimestre.png', fullPage: true });
    await ir(d.p, '#aula-f14'); await fecharRevisaoJs(d.p); await d.p.click('#texto .abas [data-aba="py"] >> nth=0'); await d.p.screenshot({ path: PRINTS + '/1280-aula.png' });
    await ir(d.p, '#boletim'); await d.p.screenshot({ path: PRINTS + '/1280-boletim.png', fullPage: true });
    await d.ctx.close();
  }

  /* ============ 9. service worker e offline ============ */
  if (quer(9)) {
    const { ctx, p } = await novaPagina(b, 390, 844, 'allow');
    await p.goto(BASE + '#inicio');
    ok(await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; }), 'service worker registrado e ativo');
    await p.reload(); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'service worker controla a página');
    await p.evaluate(() => window.__escolaTeste.destrancar());
    await ir(p, '#aula-f1'); await fecharRevisaoJs(p);
    await p.evaluate(() => document.querySelector('[data-lang="py"]').click());
    await rodarCodigo(p, undefined, 40000);
    ok(/Olá, Roma!/.test(await texto(p, '#saida')), 'Python roda na primeira visita (baixou o Pyodide)');
    await ir(p, '#inicio');
    ok(await p.evaluate(async () => (await caches.keys()).some(k => k.startsWith('escola-pyodide'))), 'o service worker guardou o Python numa gaveta própria');
    await ctx.setOffline(true);
    await p.reload(); await p.waitForTimeout(800);
    ok(await p.isVisible('#vInicio .cursos'), 'offline: a página abre depois de recarregar');
    ok(/Exercício cumprido/.test(await fazerAula(p, { id: 'js36', tipo: 'js' })), 'offline: aula 3D roda com o three.js guardado');
    ok(/Exercício cumprido/.test(await fazerAula(p, { id: 'js25', tipo: 'js' })), 'offline: aula React roda com React e Babel guardados');
    await p.reload(); await p.waitForTimeout(800);
    ok(/Exercício cumprido/.test(await fazerAula(p, { id: 'f20', tipo: 'fund' }, 'py')), 'offline: aula em Python roda com o Pyodide guardado');
    await ctx.close();
  }

  await b.close();
  ok(erros.length === 0, 'nenhum pageerror' + (erros.length ? ': ' + erros.join(' | ') : ''));
  console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTUDO CERTO');
  process.exit(falhas ? 1 : 0);
})();
