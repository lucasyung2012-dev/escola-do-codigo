// Teste completo da Escola do Código (site). Uso: node teste.js http://localhost:5390/ pasta-dos-prints
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:5390/';
const PRINTS = process.argv[3];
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
const fecharRevisao = async p => { if (await p.isVisible('#revFundo')) await p.click('#revCaixa [data-rev="fechar"] >> nth=0'); };
const semRolagem = async (p, nome) => { const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(d <= 0, `sem rolagem lateral: ${nome} (${d})`); };

(async () => {
  const b = await chromium.launch();

  /* ============ 1. as 50 lições (VER RESPOSTA + RODAR) e os quizzes ============ */
  {
    const { ctx, p } = await novaPagina(b, 1280, 800);
    await p.goto(BASE + '#licao-1');
    const n = await p.evaluate(() => L.length);
    ok(n === 50, '50 lições');
    for (let i = 1; i <= n; i++) {
      await fecharRevisao(p);
      await ir(p, '#licao-' + i);
      await fecharRevisao(p);
      const tipo = await p.evaluate(k => L[k].tipo || 'js', i - 1);
      if (tipo === 'quiz') {
        const cs = await p.evaluate(k => L[k].q.map(q => q.c), i - 1);
        // cliques por JavaScript: a revisão de surpresa pode abrir no meio (ela cobre a página de propósito)
        await p.evaluate(cs => { cs.forEach((c, k) => { const r = document.querySelector(`#quiz input[name="q${k}"][value="${c}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }); document.querySelector('#quiz .conf').click(); }, cs);
      } else {
        await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
      }
      try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
      const t = (await p.textContent('#aviso')) || '';
      ok(/Desafio cumprido/.test(t), `lição ${i} (${tipo}): ${t.slice(0, 40) || (await p.textContent('#saida')).slice(0, 120)}`);
    }
    await p.waitForTimeout(2000); await fecharRevisao(p);
    const feitos = await p.evaluate(() => JSON.parse(localStorage.getItem('escola-codigo-v1')).feitos.length);
    ok(feitos === 50, 'progresso das 50 lições guardado em escola-codigo-v1');
    // um quiz errado mostra o aviso de tentar de novo
    await ir(p, '#licao-23');
    const errado = await p.evaluate(() => L[22].q.map(q => (q.c + 1) % q.o.length));
    for (let k = 0; k < errado.length; k++) await p.check(`#quiz input[name="q${k}"][value="${errado[k]}"]`);
    await p.click('#quiz .conf');
    ok(/acertou 0 de/.test(await p.textContent('#aviso')), 'quiz errado avisa quantas acertou');
    ok((await p.$$('#quiz .fb.errado')).length === errado.length, 'quiz errado marca as perguntas');
    // o cartão "veja no jogo" aparece na lição 34
    await ir(p, '#licao-34');
    ok(await p.isVisible('.no-jogo a[href="#visita-3"]'), 'lição 34 tem o cartão Veja isso no jogo (visita 3)');

    /* ============ 2. revisão de surpresa ============ */
    await p.click('nav.menu [data-brev]');
    await p.waitForSelector('#revFundo:not([hidden])');
    for (let k = 0; k < 3; k++) await p.click(`#revCaixa input[data-k="${k}"] >> nth=0`);
    ok(/Você acertou \d de 3/.test(await p.textContent('#revCaixa')), 'revisão: respondeu 3 perguntas e mostrou o resultado');
    await p.click('#revCaixa [data-rev="mais"]');
    ok((await p.$$('#revCaixa .rq')).length === 3, 'revisão: MAIS 3 PERGUNTAS');
    await p.keyboard.press('Escape');
    ok(await p.isHidden('#revFundo'), 'revisão fecha com Esc');

    /* ============ 3. progresso: exportar, apagar e importar de volta ============ */
    await ir(p, '#progresso');
    ok(/50\/50/.test(await p.textContent('#vProgresso .num-grande')), 'progresso mostra 50/50 lições');
    await p.click('[data-p="exportar"]');
    const exp = await p.inputValue('#expTexto');
    const obj = JSON.parse(exp);
    ok(obj.escola === 'escola-do-codigo' && obj.dados['escola-codigo-v1'].feitos.length === 50, 'exportar gera o texto com o progresso');
    await p.click('[data-p="apagar"]');
    ok(await p.isVisible('[data-p="apagarSim"]'), 'apagar pede confirmação dentro da página');
    await p.click('[data-p="apagarSim"]');
    await p.waitForLoadState('load'); await p.waitForTimeout(400);
    ok(/0\/50/.test(await p.textContent('#vProgresso .num-grande')), 'apagar zerou as lições');
    await p.fill('#impTexto', 'isso não é progresso');
    await p.click('[data-p="importar"]');
    ok(/não é um progresso/.test(await p.textContent('#pMsg')), 'importar texto errado avisa');
    await p.fill('#impTexto', exp);
    await p.click('[data-p="importar"]');
    await p.click('[data-p="impSim"]');
    await p.waitForLoadState('load'); await p.waitForTimeout(400);
    ok(/50\/50/.test(await p.textContent('#vProgresso .num-grande')), 'importar trouxe de volta as 50 lições');
    await ctx.close();
  }

  /* ============ 4. visitas, desafios, caderno, glossário, rotas (celular) ============ */
  {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE);
    ok(await p.isVisible('#vInicio .mapa'), 'início mostra o mapa do curso');
    ok((await p.$$('#vInicio .parada')).length === 5, 'mapa com Parte 1 a 4 e Código do jogo');
    for (let i = 1; i <= 16; i++) {
      await ir(p, '#visita-' + i);
      const t = await p.textContent('#vjIntro h2');
      const tv = await p.evaluate(k => V[k].t, i - 1);
      await p.click('#vjBlocos .ln.tem >> nth=0');
      const onde = await p.textContent('#expl0 .onde');
      const rec = await p.textContent('#vjIntro .recomenda');
      ok(t === tv && /^LINHA/.test(onde) && /lição|lições/.test(rec), `visita ${i}: abriu, toque na linha (${onde.trim()})`);
    }
    // quiz de uma visita e a explicação passo a passo
    await ir(p, '#visita-5');
    await p.click('#expl0 [data-passo] >> text=COMEÇAR');
    await p.click('#expl0 [data-passo] >> text=PRÓXIMA');
    ok(/2 DE/.test(await p.textContent('#expl0 .onde')), 'visita: botão PRÓXIMA da explicação');
    ok(await p.isVisible('#cvCoracao'), 'visita 5: o desenho do coração');
    const cs = await p.evaluate(() => V[4].q.map(q => q.c));
    for (let k = 0; k < cs.length; k++) await p.check(`#vjQuiz input[name="q${k}"][value="${cs[k]}"]`);
    await p.click('#vjQuiz button[type=submit]');
    ok(/Visita completa/.test(await p.textContent('#vjAviso')), 'visita 5: quiz certo marca como feita');
    await p.click('#vjTipos');
    ok(await p.evaluate(() => document.getElementById('vVisita').classList.contains('semtipos')), 'esconder os tipos');
    await p.click('#vjTipos');
    await ir(p, '#jogo');
    ok((await p.$$('#vJogo .grupo-jogo')).length === 8, 'código do jogo: 8 assuntos');
    ok(/Feita/.test(await p.textContent('#vJogo a[href="#visita-5"]')), 'código do jogo: visita 5 marcada como feita');

    // desafios livres
    const sol = {
      tabuada7: 'for (let i = 1; i <= 10; i++) console.log("7 x " + i + " = " + 7 * i);',
      parimpar: 'function parOuImpar(n) { return n % 2 === 0 ? "par" : "ímpar"; }',
      placar: 'function App() {\n const [a, setA] = useState(0);\n const [b, setB] = useState(0);\n return <div><p>Cassius {a} x {b} Lobo</p><button onClick={() => setA(a + 1)}>CASSIUS</button><button onClick={() => setB(b + 1)}>LOBO</button><button onClick={() => { setA(0); setB(0); }}>ZERAR</button></div>;\n}',
      torre: 'for (let i = 0; i < 10; i++) {\n const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: "#a8321f" }));\n b.position.y = i; cena.add(b);\n}\nlet ang = 0;\naCadaQuadro(dt => { ang += dt; camera.position.set(Math.cos(ang) * 12, 6, Math.sin(ang) * 12); camera.lookAt(0, 5, 0); });'
    };
    for (const [id, code] of Object.entries(sol)) {
      await ir(p, '#desafio-' + id);
      await p.fill('#codigo', code);
      await p.click('#rodar');
      try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
      ok(/Desafio livre cumprido/.test(await p.textContent('#aviso')), `desafio livre ${id}`);
    }
    await ir(p, '#desafios');
    await p.click('#texto .dlista button[data-d="maior"]');
    await p.waitForTimeout(150);
    ok(p.url().endsWith('#desafio-maior') && /O maior da lista/.test(await p.textContent('#texto h2')), 'lista de desafios abre outro desafio');
    ok(/sem resposta pronta|do zero/.test(await p.textContent('#texto')), 'desafio sem resposta pronta');

    // caderno: salvar, recarregar, abrir
    await ir(p, '#caderno');
    await p.click('#bnovoC');
    await p.fill('#codigo', 'console.log("guardado no caderno");');
    await p.click('#bsalvarC');
    ok(/Salvo no caderno/.test(await p.textContent('#estadoC')), 'caderno: salvar');
    await p.reload(); await p.waitForTimeout(300);
    ok(await p.isVisible('#texto .clista'), 'caderno: depois de recarregar, a lista está lá');
    await p.click('#texto .clista .abrirC >> nth=0');
    ok((await p.inputValue('#codigo')).includes('guardado no caderno'), 'caderno: abrir o código guardado');
    await p.click('#rodar'); await p.waitForTimeout(300);
    ok(/guardado no caderno/.test(await p.textContent('#saida')), 'caderno: rodar');
    // guardar uma lição no caderno e abrir
    await ir(p, '#licao-2');
    await p.click('#bguardar');
    await p.click('#extra [data-abrir-c]'); await p.waitForTimeout(200);
    ok(p.url().endsWith('#caderno') && /Lição 2/.test(await p.inputValue('#nomeC')), 'GUARDAR NO CADERNO e abrir');

    // glossário
    await ir(p, '#glossario');
    const total = await p.$$eval('#glosGrupos .termo', a => a.length);
    ok(total >= 80, `glossário com ${total} termos`);
    ok((await p.$$('#glosGrupos .glos-grupo')).length === 11, 'glossário com 11 assuntos');
    await p.fill('#glosBusca', 'commit');
    const vis = await p.$$eval('#glosGrupos .termo:not([hidden]) h3', a => a.map(x => x.textContent));
    ok(vis.length >= 1 && vis.some(t => /commit/.test(t)), 'busca "commit": ' + vis.join(', '));
    await p.fill('#glosBusca', 'nao existe xyz');
    ok(await p.isVisible('#glosNada'), 'busca sem resultado avisa');
    await p.fill('#glosBusca', 'funcao');
    ok((await p.$$eval('#glosGrupos .termo:not([hidden])', a => a.length)) >= 3, 'busca sem acento acha "função"');
    await p.click('#glosLimpar');
    await p.click('#glosGrupos a[href="#licao-30"] >> nth=0');
    await p.waitForTimeout(150);
    ok(p.url().endsWith('#licao-30') && await p.isVisible('#vLab'), 'glossário: link "aparece na lição" abre a lição');
    await p.goBack(); await p.waitForTimeout(200);
    ok(p.url().endsWith('#glossario') && await p.isVisible('#vGlossario'), 'voltar do navegador volta ao glossário');

    // rotas e voltar
    await ir(p, '#trilha'); await ir(p, '#licao-5');
    await p.click('#prox'); await p.waitForTimeout(150);
    ok(p.url().endsWith('#licao-6'), 'PRÓXIMA LIÇÃO muda o endereço');
    await p.goBack(); await p.waitForTimeout(200);
    ok(p.url().endsWith('#licao-5') && /LIÇÃO 5 DE/.test(await p.textContent('#texto .num')), 'voltar: lição 5');
    await p.goBack(); await p.waitForTimeout(200);
    ok(await p.isVisible('#vTrilha') && !(await p.isVisible('#vLab')), 'voltar: trilha');
    await ir(p, '#parte-3'); ok(await p.isVisible('#bloco-parte-3'), 'rota #parte-3');
    await p.goto(BASE + '#licao-44'); await p.waitForTimeout(300);
    ok(/LIÇÃO 44 DE 50/.test(await p.textContent('#texto .num')), 'link antigo #licao-44 abre direto');
    await ir(p, '#qualquer-coisa'); ok(await p.isVisible('#vInicio'), 'endereço desconhecido vai para o início');

    // menu do celular: MAIS
    await p.click('#bMais');
    ok(await p.isVisible('#folhaMais'), 'MAIS abre a folha');
    await p.click('#folhaMais a[href="#progresso"]'); await p.waitForTimeout(150);
    ok(await p.isVisible('#vProgresso') && await p.isHidden('#folhaMais'), 'MAIS > PROGRESSO');

    // nada fica escondido atrás da barra de baixo e a REVISÃO não cobre texto
    for (const h of ['#inicio', '#licao-12', '#glossario', '#visita-3', '#progresso']) {
      await ir(p, h);
      await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await p.waitForTimeout(100);
      const r = await p.evaluate(() => {
        const nav = document.querySelector('nav.menu').getBoundingClientRect();
        const sec = document.querySelector('main > section:not([hidden])');
        const ult = sec.getBoundingClientRect();
        const brev = document.querySelector('.topo-cel .brev').getBoundingClientRect();
        return { navTop: nav.top, fim: ult.bottom, brevFixo: getComputedStyle(document.querySelector('.topo-cel')).position };
      });
      ok(r.fim <= r.navTop + 1 && r.brevFixo !== 'fixed', `${h}: o fim da página fica acima da barra (${Math.round(r.fim)} <= ${Math.round(r.navTop)})`);
    }
    await ctx.close();
  }

  /* ============ 5. sem rolagem lateral em várias larguras ============ */
  for (const [w, h] of [[375, 812], [390, 844], [768, 1024], [1280, 800], [1440, 900]]) {
    const { ctx, p } = await novaPagina(b, w, h);
    await p.goto(BASE);
    for (const r of ['#inicio', '#trilha', '#licao-1', '#licao-11', '#licao-24', '#licao-36', '#licao-41', '#jogo', '#visita-1', '#visita-8', '#visita-16', '#desafios', '#caderno', '#glossario', '#progresso']) {
      await ir(p, r); await semRolagem(p, `${w} ${r}`);
    }
    // botões com pelo menos 44px
    const pequenos = await p.evaluate(() => {
      location.hash = '#inicio';
      return [...document.querySelectorAll('nav.menu a, nav.menu button, .bt, .botoes button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43.5).map(e => e.textContent.trim().slice(0, 20));
    });
    ok(pequenos.length === 0, `${w}: botões com 44px (${pequenos.join(', ')})`);
    await ctx.close();
  }

  /* ============ 6. prints ============ */
  if (PRINTS) {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE + '#licao-3'); await p.waitForTimeout(200);
    await p.evaluate(() => { localStorage.setItem('escola-codigo-v1', JSON.stringify({ atual: 16, feitos: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], cod: {}, quiz: {} })); localStorage.setItem('escola-revisao-v1', JSON.stringify({ base: 16, visita: Date.now(), pend: null, hist: {} })); });
    await p.goto(BASE + '#inicio'); await p.reload(); await p.waitForTimeout(500);
    await p.screenshot({ path: PRINTS + '/390-inicio.png' });
    await p.screenshot({ path: PRINTS + '/390-inicio-inteira.png', fullPage: true });
    await ir(p, '#licao-17'); await p.click('#rodar'); await p.waitForTimeout(400);
    await p.screenshot({ path: PRINTS + '/390-licao.png' });
    await p.screenshot({ path: PRINTS + '/390-licao-inteira.png', fullPage: true });
    await ir(p, '#glossario'); await p.waitForTimeout(200);
    await p.screenshot({ path: PRINTS + '/390-glossario.png' });
    await p.fill('#glosBusca', 'bug'); await p.waitForTimeout(100);
    await p.screenshot({ path: PRINTS + '/390-glossario-busca.png' });
    await ir(p, '#trilha'); await p.screenshot({ path: PRINTS + '/390-trilha.png' });
    await ir(p, '#jogo'); await p.click('#bMais'); await p.screenshot({ path: PRINTS + '/390-mais.png' });
    await ctx.close();
    const d = await novaPagina(b, 1280, 800);
    await d.p.goto(BASE + '#licao-3'); await d.p.evaluate(() => { localStorage.setItem('escola-codigo-v1', JSON.stringify({ atual: 16, feitos: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], cod: {}, quiz: {} })); localStorage.setItem('escola-revisao-v1', JSON.stringify({ base: 16, visita: Date.now(), pend: null, hist: {} })); });
    await d.p.goto(BASE + '#inicio'); await d.p.reload(); await d.p.waitForTimeout(500);
    await d.p.screenshot({ path: PRINTS + '/1280-inicio.png' });
    await d.p.screenshot({ path: PRINTS + '/1280-inicio-inteira.png', fullPage: true });
    await ir(d.p, '#visita-6'); await d.p.click('#vjBlocos .ln.tem >> nth=2'); await d.p.waitForTimeout(200);
    await d.p.screenshot({ path: PRINTS + '/1280-visita.png' });
    await ir(d.p, '#progresso'); await d.p.screenshot({ path: PRINTS + '/1280-progresso.png', fullPage: true });
    await ir(d.p, '#licao-36'); await d.p.click('#rodar'); await d.p.waitForTimeout(1500);
    await d.p.screenshot({ path: PRINTS + '/1280-licao-3d.png' });
    await d.ctx.close();
  }

  /* ============ 7. service worker e offline ============ */
  {
    const { ctx, p } = await novaPagina(b, 390, 844, 'allow');
    await p.goto(BASE + '#inicio');
    const reg = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
    ok(reg, 'service worker registrado e ativo');
    await p.reload(); await p.waitForTimeout(500);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'service worker controla a página');
    await ctx.setOffline(true);
    await p.reload(); await p.waitForTimeout(800);
    ok(await p.isVisible('#vInicio .mapa'), 'offline: a página abre depois de recarregar');
    await ir(p, '#licao-37'); await fecharRevisao(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'offline: lição 3D roda com o three.js guardado');
    await ir(p, '#licao-25'); await fecharRevisao(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'offline: lição React roda com React e Babel guardados');
    await ctx.close();
  }

  await b.close();
  ok(erros.length === 0, 'nenhum pageerror' + (erros.length ? ': ' + erros.join(' | ') : ''));
  console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTUDO CERTO');
  process.exit(falhas ? 1 : 0);
})();
