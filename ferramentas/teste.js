// Teste completo da Escola do Código (site), com o curso de Python. Uso: node teste.js http://localhost:5390/ pasta-dos-prints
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
const fecharRevisaoJs = p => p.evaluate(() => { if (!document.getElementById('revFundo').hidden) document.querySelector('#revCaixa [data-rev="fechar"]').click(); });
/* roda o código que está no editor e espera o Python terminar (o RODAR fica livre e o PARAR some) */
const rodarPy = async (p, code, espera = 20000) => {
  if (code !== undefined) await p.evaluate(c => { const t = document.getElementById('codigo'); t.value = c; t.dispatchEvent(new Event('input')); }, code);
  await p.evaluate(() => { document.getElementById('saida').textContent = ''; document.getElementById('rodar').click(); });
  await p.waitForFunction(() => { const s = document.getElementById('saida').textContent; return s && !/Carregando o Python/.test(s) && document.getElementById('bparar').hidden; }, null, { timeout: espera }).catch(() => {});
  await p.waitForTimeout(100);
  return (await p.textContent('#saida')) || '';
};
/* a cor de um pixel da tela 16x16 */
const corPixel = (p, x, y) => p.evaluate(([x, y]) => Array.from(document.getElementById('cv').getContext('2d').getImageData(x, y, 1, 1).data).slice(0, 3).join(','), [x, y]);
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

  /* ============ P. o curso de Python ============ */
  {
    const { ctx, p } = await novaPagina(b, 1280, 800);
    await p.goto(BASE + '#py-1');
    const n = await p.evaluate(() => LP.length);
    ok(n >= 30, `${n} lições de Python`);
    ok(await p.evaluate(() => PARTES_PY.length === 3 && PARTES_PY[2].ate === LP.length - 1), '3 partes de Python');
    for (let i = 1; i <= n; i++) {
      await ir(p, '#py-' + i); await fecharRevisaoJs(p);
      const tipo = await p.evaluate(k => LP[k].tipo || 'py', i - 1);
      if (tipo === 'quiz') await p.evaluate(k => { LP[k].q.forEach((q, j) => { const r = document.querySelector(`#quiz input[name="q${j}"][value="${q.c}"]`); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }); document.querySelector('#quiz .conf').click(); }, i - 1);
      else await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
      try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 25000 }); } catch (e) {}
      const t = (await p.textContent('#aviso')) || '';
      ok(/Desafio cumprido/.test(t), `Python ${i} (${tipo}): ${t.slice(0, 40) || (await p.textContent('#saida')).slice(0, 160)}`);
    }
    await p.waitForTimeout(2000); await fecharRevisaoJs(p);
    ok(await p.evaluate(n => JSON.parse(localStorage.getItem('escola-python-v1')).feitos.length === n, n), 'progresso do Python guardado em escola-python-v1');
    // o código inicial de uma lição não passa sozinho
    await ir(p, '#py-1'); await p.evaluate(() => document.getElementById('bzerar').click());
    await rodarPy(p);
    ok(!/Desafio cumprido/.test(await p.textContent('#aviso')), 'Python: o código inicial não cumpre o desafio');

    // erros do Python em português, com a linha
    await ir(p, '#py-3');
    const erros = [
      ['NameError', 'print(vidaa)', /linha 1: não conheço "vidaa"/],
      ['SyntaxError', 'x = 1\nprint("oi"', /linha 2: faltou fechar/],
      ['IndentationError', 'if True:\nprint(1)', /linha 2: faltou o recuo/],
      ['TypeError', 'vida = 80\nprint("Vida: " + vida)', /linha 2: não dá para juntar texto/],
      ['ZeroDivisionError', 'x = 0\nprint(10 / x)', /linha 2: divisão por zero/],
      ['IndexError', 'l = [1, 2]\nprint(l[5])', /linha 2: essa posição não existe/],
      ['KeyError', 'g = {"vida": 1}\nprint(g["escudo"])', /linha 2: a chave 'escudo' não existe/],
      ['ValueError', 'm = int("abc")', /linha 1: int\(\) não conseguiu/],
      ['AttributeError', 'l = []\nl.push(1)', /linha 2: uma lista não tem "push"\. Em Python é append/],
      ['erro dentro de função', 'def f():\n    return 1 / 0\n\nf()', /linha 2: divisão por zero/],
      ['true minúsculo', 'x = true', /Em Python é com letra maiúscula/],
    ];
    for (const [nome, code, re] of erros) {
      const s = await rodarPy(p, code);
      const e = (await p.textContent('#saida .erro').catch(() => '')) || '';
      ok(re.test(e), `erro em português: ${nome} (${(e || s).slice(0, 90)})`);
    }
    // input com a caixa ENTRADAS
    await ir(p, '#py-6');
    ok(await p.isVisible('#caixaEntradas'), 'input: a caixa ENTRADAS aparece');
    await p.fill('#entradas', 'Ana\n7');
    await p.evaluate(() => { document.getElementById('bresp').click(); });
    const resp6 = await p.evaluate(() => LP[5].r);
    let s = await rodarPy(p, resp6);
    ok(/Ana tem 7 moedas/.test(s) && /Depois da luta: 17 moedas/.test(s), 'input: lê as ENTRADAS na ordem');
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'input: desafio com outras entradas');
    await p.fill('#entradas', '');
    s = await rodarPy(p, resp6);
    ok(/ENTRADAS não tem mais linhas/.test(s), 'input sem entradas avisa em português');
    await p.fill('#entradas', 'Ana\n7');
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('escola-python-v1')).ent[5] === 'Ana\n7'), 'as ENTRADAS ficam guardadas na lição');
    // laço infinito: PARAR termina o Worker e a página continua respondendo
    await ir(p, '#py-10');
    await p.evaluate(() => { const t = document.getElementById('codigo'); t.value = 'n = 0\nwhile True:\n    n = n + 1'; t.dispatchEvent(new Event('input')); document.getElementById('rodar').click(); });
    await p.waitForTimeout(1500);
    ok(await p.isVisible('#bparar'), 'laço infinito: o botão PARAR aparece');
    const t0 = Date.now(); await p.evaluate(() => 1 + 1); ok(Date.now() - t0 < 500, 'laço infinito: a página continua respondendo');
    await p.click('#bparar');
    ok(/Você parou o código/.test(await p.textContent('#saida')), 'PARAR para o código');
    s = await rodarPy(p, 'print("de novo")');
    ok(/de novo/.test(s), 'depois do PARAR, o Python roda de novo');
    // tempo limite (sem apertar PARAR)
    s = await rodarPy(p, 'x = 0\nwhile x < 1:\n    pass', 20000);
    ok(/mais de 10 segundos/.test(s), 'laço infinito: o tempo limite para sozinho');
    // tela de pixels
    await ir(p, '#py-28');
    await rodarPy(p, await p.evaluate(() => LP[27].r));
    ok(await corPixel(p, 0, 15) === '160,82,45' && await corPixel(p, 7, 13) === '255,0,0', 'tela de pixels em Python desenha (chão sienna e gladiador vermelho)');
    // mini jogo: as setas mexem o herói
    await ir(p, '#py-31');
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    await p.waitForSelector('#bparar:not([hidden])', { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(500);
    const antes = await corPixel(p, 7, 7);
    await p.click('#setas button[data-k="direita"]'); await p.waitForTimeout(400);
    ok(antes === '255,0,0' && await corPixel(p, 8, 7) === '255,0,0', 'mini jogo em Python: a seta move o herói');
    await p.click('#bparar');
    ok(await p.isHidden('#bparar'), 'PARAR para o jogo');
    // revisão com perguntas de Python
    await p.evaluate(() => { localStorage.setItem('escola-codigo-v1', JSON.stringify({ atual: 0, feitos: [], cod: {}, quiz: {} })); localStorage.setItem('escola-revisao-v1', JSON.stringify({ base: 0, visita: Date.now(), pend: null, hist: {} })); });
    await p.goto(BASE + '#inicio'); await p.reload(); await p.waitForTimeout(400);
    ok(await p.evaluate(() => RP.length >= 20), 'revisão: pelo menos 20 perguntas de Python');
    await p.click('nav.menu [data-brev]');
    await p.waitForSelector('#revFundo:not([hidden])');
    const legs = await p.$$eval('#revCaixa .rq legend small', a => a.map(x => x.textContent));
    ok(legs.length === 3 && legs.every(t => /Python, lição/.test(t)), 'revisão: perguntas de Python das lições feitas (' + legs.join(' ') + ')');
    for (let k = 0; k < 3; k++) await p.click(`#revCaixa input[data-k="${k}"] >> nth=0`);
    ok(/Você acertou \d de 3/.test(await p.textContent('#revCaixa')), 'revisão de Python respondida');
    await p.keyboard.press('Escape');
    // início e progresso mostram o Python
    await ir(p, '#inicio');
    ok(/Python · lição|SIGA NO|TUDO FEITO|CURSOS COMPLETOS|COMEÇAR/.test(await p.textContent('#vInicio .continuar')), 'início: continuar de onde parei');
    await ir(p, '#progresso');
    ok(new RegExp(`${n}/${n}`).test(await p.textContent('#vProgresso .num-grande')) && /Curso de Python, por parte/.test(await p.textContent('#vProgresso')), 'progresso por curso, com o Python');
    await ctx.close();
  }

  /* ============ 4. visitas, desafios, caderno, glossário, rotas (celular) ============ */
  {
    const { ctx, p } = await novaPagina(b, 390, 844);
    await p.goto(BASE);
    ok(await p.isVisible('#vInicio .cursos'), 'início mostra o mapa dos cursos');
    ok((await p.$$('#vInicio .curso')).length === 5, 'mapa com 4 cursos (2 em breve) e o Código do jogo');
    ok((await p.$$('#vInicio .curso.breve button[disabled]')).length === 2, 'Outras linguagens e Programar com IA: em breve, desabilitados');
    ok(/Python/.test(await p.textContent('#vInicio .cursos')), 'início: o curso de Python aparece');
    ok(await p.evaluate(() => [...document.querySelectorAll('nav.menu > ul > li')].filter(li => getComputedStyle(li).display !== 'none').length) === 5, 'celular: a barra de baixo tem 5 itens');
    await ir(p, '#trilha');
    ok((await p.$$('#vTrilha .curso')).length === 5, 'trilha mostra os cursos');
    await p.click('#vTrilha a[href="#curso-py"]'); await p.waitForTimeout(150);
    ok((await p.$$('#vCurso .licoes-lista li')).length === await p.evaluate(() => LP.length) && /Python/.test(await p.textContent('#vCurso h1')), 'curso de Python: as lições');
    await ir(p, '#py-parte-2'); ok(await p.isVisible('#bloco-py-parte-2'), 'rota #py-parte-2');
    await ir(p, '#curso-js'); ok((await p.$$('#vCurso .licoes-lista li')).length === 50, 'curso de JavaScript: as 50 lições');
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
    const solPy = {
      'py-tabuada': 'for i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")',
      'py-parimpar': 'def par_ou_impar(n):\n    return "par" if n % 2 == 0 else "ímpar"',
      'py-maior': 'def maior_da_lista(lista):\n    m = lista[0]\n    for n in lista:\n        if n > m:\n            m = n\n    return m',
      'py-xadrez': 'for y in range(16):\n    for x in range(16):\n        pixel(x, y, "white" if (x + y) % 2 == 0 else "black")',
      'py-ranking': 'def ranking(gs):\n    o = sorted(gs, key=lambda g: (-g["vitorias"], g["nome"]))\n    return [f"{i}. {g[\'nome\']} ({g[\'vitorias\']})" for i, g in enumerate(o, 1)]',
      'py-arena': 'class Arena:\n    def __init__(self):\n        self.vidas = {}\n    def entrar(self, nome, vida):\n        self.vidas[nome] = vida\n    def golpe(self, nome, dano):\n        self.vidas[nome] = max(0, self.vidas[nome] - dano)\n    def de_pe(self):\n        return [n for n, v in self.vidas.items() if v > 0]\n    def vencedor(self):\n        v = self.de_pe()\n        return v[0] if len(v) == 1 else None'
    };
    ok(await p.evaluate(() => { const py = D.filter(d => d.lang === 'py'); return [1, 2, 3].every(n => py.filter(d => d.nivel === n).length >= 2); }), 'desafios de Python: 2 fáceis, 2 médios e 2 difíceis');
    for (const [id, code] of Object.entries(solPy)) {
      await ir(p, '#desafio-' + id);
      await p.fill('#codigo', code);
      await p.click('#rodar');
      try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 25000 }); } catch (e) {}
      ok(/Desafio livre cumprido/.test(await p.textContent('#aviso')), `desafio livre de Python ${id}: ${(await p.textContent('#saida')).slice(0, 80)}`);
    }
    await ir(p, '#desafios');
    await p.click('#texto [data-filtro="py"]');
    const soPy = await p.$$eval('#texto .dlista button', a => a.map(b => b.dataset.d));
    ok(soPy.length === 6 && soPy.every(d => d.startsWith('py-')), 'desafios: filtro PYTHON mostra só os de Python');
    await p.click('#texto [data-filtro="js"]');
    ok((await p.$$eval('#texto .dlista button', a => a.map(b => b.dataset.d))).every(d => !d.startsWith('py-')), 'desafios: filtro JAVASCRIPT');
    await p.click('#texto [data-filtro="todas"]');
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
    // caderno: código novo em Python
    await p.click('#bnovoPy');
    ok(await p.isVisible('#caixaEntradas') === false && /Python/.test(await p.textContent('#rotulo')), 'caderno: NOVO EM PYTHON');
    await p.fill('#codigo', 'nome = input()\nprint(f"python no caderno, {nome}")\npixel(2, 2, "red")');
    ok(await p.isVisible('#caixaEntradas'), 'caderno Python: a caixa ENTRADAS aparece quando o código usa input');
    await p.fill('#entradas', 'Lucas');
    await p.click('#bsalvarC');
    ok(/Salvo no caderno/.test(await p.textContent('#estadoC')), 'caderno Python: salvar');
    await p.reload(); await p.waitForTimeout(300);
    await p.click('#texto .clista .abrirC >> nth=0');
    ok(/Python/.test(await p.textContent('#texto .clista .abrirC >> nth=0')) && (await p.inputValue('#codigo')).includes('python no caderno'), 'caderno Python: abrir o código guardado');
    await p.fill('#entradas', 'Lucas');
    const sc = await rodarPy(p);
    ok(/python no caderno, Lucas/.test(sc) && await corPixel(p, 2, 2) === '255,0,0', 'caderno Python: rodar (saída e tela)');
    // guardar uma lição de Python no caderno
    await ir(p, '#py-3'); await p.click('#bguardar');
    ok(/Python, lição 3/.test(await p.textContent('#extra')), 'GUARDAR NO CADERNO numa lição de Python');
    // guardar uma lição no caderno e abrir
    await ir(p, '#licao-2');
    await p.click('#bguardar');
    await p.click('#extra [data-abrir-c]'); await p.waitForTimeout(200);
    ok(p.url().endsWith('#caderno') && /Lição 2/.test(await p.inputValue('#nomeC')), 'GUARDAR NO CADERNO e abrir');

    // glossário
    await ir(p, '#glossario');
    const total = await p.$$eval('#glosGrupos .termo', a => a.length);
    ok(total >= 80, `glossário com ${total} termos`);
    ok((await p.$$('#glosGrupos .glos-grupo')).length === 12, 'glossário com 12 assuntos (um é Python)');
    ok((await p.$$('#gg-python .termo')).length >= 25, 'glossário: pelo menos 25 termos de Python');
    ok((await p.$$eval('#gg-python .termo', a => a.filter(t => t.querySelector('pre') && t.querySelector('a[href^="#py-"]')).length)) >= 25, 'glossário: termos de Python com exemplo e link para a lição');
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
    await p.goto(BASE + '#py-12'); await p.waitForTimeout(300);
    ok(/LIÇÃO 12 DE/.test(await p.textContent('#texto .num')) && /PYTHON/.test(await p.textContent('#texto .num')), 'link #py-12 abre a lição de Python');
    await p.click('#prox'); await p.waitForTimeout(150);
    ok(p.url().endsWith('#py-13'), 'PRÓXIMA LIÇÃO no Python vai para #py-13');
    await p.goto(BASE + '#licao-44'); await p.waitForTimeout(300);
    ok(/LIÇÃO 44 DE 50/.test(await p.textContent('#texto .num')), 'link antigo #licao-44 abre direto');
    await ir(p, '#qualquer-coisa'); ok(await p.isVisible('#vInicio'), 'endereço desconhecido vai para o início');

    // menu do celular: MAIS
    await p.click('#bMais');
    ok(await p.isVisible('#folhaMais'), 'MAIS abre a folha');
    await p.click('#folhaMais a[href="#progresso"]'); await p.waitForTimeout(150);
    ok(await p.isVisible('#vProgresso') && await p.isHidden('#folhaMais'), 'MAIS > PROGRESSO');

    // nada fica escondido atrás da barra de baixo e a REVISÃO não cobre texto
    for (const h of ['#inicio', '#licao-12', '#py-6', '#glossario', '#visita-3', '#progresso']) {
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
    for (const r of ['#inicio', '#trilha', '#curso-js', '#curso-py', '#licao-1', '#licao-11', '#licao-24', '#licao-36', '#licao-41', '#py-1', '#py-6', '#py-28', '#py-31', '#py-33', '#jogo', '#visita-1', '#visita-8', '#visita-16', '#desafios', '#caderno', '#glossario', '#progresso']) {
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
    await p.screenshot({ path: PRINTS + '/390-trilha-inteira.png', fullPage: true });
    await ir(p, '#py-14'); await fecharRevisaoJs(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 25000 }); } catch (e) {}
    await p.evaluate(() => document.getElementById('saida').scrollIntoView({ block: 'center' }));
    await p.screenshot({ path: PRINTS + '/390-python-licao.png' });
    await p.screenshot({ path: PRINTS + '/390-python-licao-inteira.png', fullPage: true });
    await ir(p, '#py-6'); await p.evaluate(() => document.getElementById('caixaEntradas').scrollIntoView({ block: 'center' }));
    await p.screenshot({ path: PRINTS + '/390-python-input.png' });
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
    await ir(d.p, '#trilha'); await d.p.screenshot({ path: PRINTS + '/1280-trilha.png', fullPage: true });
    await ir(d.p, '#curso-py'); await d.p.screenshot({ path: PRINTS + '/1280-curso-python.png' });
    await ir(d.p, '#py-29'); await fecharRevisaoJs(d.p);
    await d.p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await d.p.waitForSelector('#aviso.aviso.ok', { timeout: 25000 }); } catch (e) {}
    await d.p.evaluate(() => { document.getElementById('extra').innerHTML = ''; window.scrollTo(0, document.querySelector('.licao').offsetTop - 10); });
    await d.p.screenshot({ path: PRINTS + '/1280-python-tela.png' });
    await ir(d.p, '#py-33'); await d.p.screenshot({ path: PRINTS + '/1280-python-js-x-py.png' });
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
    // primeira lição de Python com internet: o Python fica guardado
    await ir(p, '#py-1'); await fecharRevisaoJs(p);
    const s1 = await rodarPy(p, undefined, 30000);
    ok(/Olá, Roma!/.test(s1), 'Python roda na primeira visita (baixou o Pyodide)');
    await ir(p, '#inicio');
    ok(await p.evaluate(async () => (await caches.keys()).some(k => k.startsWith('escola-pyodide'))), 'o service worker guardou o Python numa gaveta própria');
    await ctx.setOffline(true);
    await p.reload(); await p.waitForTimeout(800);
    ok(await p.isVisible('#vInicio .cursos'), 'offline: a página abre depois de recarregar');
    await ir(p, '#licao-37'); await fecharRevisao(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'offline: lição 3D roda com o three.js guardado');
    await ir(p, '#licao-25'); await fecharRevisao(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 15000 }); } catch (e) {}
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'offline: lição React roda com React e Babel guardados');
    await p.reload(); await p.waitForTimeout(800);
    await ir(p, '#py-12'); await fecharRevisaoJs(p);
    await p.evaluate(() => { document.getElementById('bresp').click(); document.getElementById('usar').click(); });
    try { await p.waitForSelector('#aviso.aviso.ok', { timeout: 30000 }); } catch (e) {}
    ok(/Desafio cumprido/.test(await p.textContent('#aviso')), 'offline: lição de Python roda com o Pyodide guardado (' + (await p.textContent('#saida')).slice(0, 60) + ')');
    await ctx.close();
  }

  await b.close();
  ok(erros.length === 0, 'nenhum pageerror' + (erros.length ? ': ' + erros.join(' | ') : ''));
  console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTUDO CERTO');
  process.exit(falhas ? 1 : 0);
})();
