/* Escola do Código: os ANOS de cada curso. Cada curso tem anos; cada ano tem 4 bimestres.
   O 1º ano (Fundamentos) é igual para todos e está em dados-fundamentos.js.
   Nomes das aulas nos bimestres:
     "f3"   aula de Fundamentos           "js14"  lição de JavaScript/TypeScript (L[14], começando do 0)
     "py14" lição de Python (LP[14])      "pn3"   aula nova de Python (PY_NOVAS)
     "v3"   visita ao código do jogo (V[2]): uma aula de campo
   Cada bimestre: nome, ensina, aulas, praticas (ids), banco (perguntas só da prova), extras (exercícios de código só da prova),
   construcao (texto: o que ainda falta neste bimestre). */

/* ---------- perguntas a mais para o TESTE RÁPIDO das lições que já existiam ---------- */
const TQ = {
js9:[{p:"Na tela de 16 por 16, qual é o x do pixel mais à direita?", o:["16","15","0"], c:1, e:"Começa no 0: vai de 0 até 15."}],
js10:[{p:"No desenho feito com uma lista de textos, o que o ponto <code>.</code> costuma ser?", o:["Um pixel vazio (não pinta nada)","Um pixel preto","Um erro"], c:0, e:"Cada letra vira uma cor; o ponto fica vazio."}],
js11:[{p:"O que <code>aCadaQuadro</code> faz?", o:["Chama a sua função de novo várias vezes por segundo","Desenha um quadro só","Para o jogo"], c:0, e:"Cada chamada é um quadro da animação."}],
js12:[{p:"Para o herói nunca sair da tela pela direita, qual linha serve?", o:["if (x < 15) x = x + 1;","if (x > 0) x = x + 1;","x = x + 1;"], c:0, e:"Só anda para a direita se ainda não chegou no 15."}],
js14:[{s:1, cod:`const metade = (n) => n / 2;\nconsole.log(metade(10));`, o:["5","10","20"], c:0, e:"A função seta devolve n / 2."}],
js15:[{p:"O que <code>filter</code> devolve?", o:["Uma lista nova só com os itens que passaram na pergunta","O primeiro item que passou","Um número"], c:0, e:"filter filtra; find acha um só."}],
js16:[{p:"<code>const ferido = { ...heroi, vida: 50 }</code> muda o heroi original?", o:["Não: cria uma cópia com a vida trocada","Sim","Apaga o heroi"], c:0, e:"Os três pontinhos copiam tudo para um objeto novo."}],
js17:[{s:1, cod:`const limitar = (v, min, max) => Math.min(max, Math.max(min, v));\nconsole.log(limitar(15, 0, 10));`, o:["15","10","0"], c:1, e:"15 passa do máximo: fica 10."}],
js18:[{p:"Por que a ordem das regras do dano importa?", o:["Porque cada regra usa o resultado da anterior","Não importa","Porque o computador lê de baixo para cima"], c:0, e:"Dobrar e depois tirar é diferente de tirar e depois dobrar."}],
js19:[{p:"No laço do jogo, o que o <code>dt</code> costuma ser?", o:["O tempo que passou desde o último quadro","A distância do pulo","O número de vidas"], c:0, e:"dt quer dizer diferença de tempo."}],
js20:[{p:"Dois retângulos que só raspam a borda contam como encostando nesta escola?", o:["Não","Sim","Só se forem do mesmo tamanho"], c:0, e:"Raspar a borda não conta."}],
js21:[{p:"Para outro arquivo usar uma função, o que ela precisa ter no arquivo dela?", o:["export","import","return"], c:0, e:"Sem export, ela fica só dentro do arquivo dela."}],
js22:[{p:"O que acontece com os tipos do TypeScript antes de o código ir para o navegador?", o:["São apagados: vira JavaScript","Viram comentários que rodam","Ficam iguais"], c:0, e:"O navegador só entende JavaScript."}],
js26:[{p:"O que <code>await esperar(1000)</code> faz?", o:["Espera 1 segundo sem travar a página","Trava a página por 1000 segundos","Repete 1000 vezes"], c:0, e:"1000 milissegundos são 1 segundo."}],
js27:[{p:"Para que serve um teste?", o:["Conferir sozinho se o código faz o que devia","Deixar o código mais bonito","Apagar bugs automaticamente"], c:0, e:"O teste confere por você, sempre que rodar."}],
js28:[{s:1, cod:`for (let i = 1; i < 3; i++) {\n  console.log(i);\n}`, o:["1 e 2","1, 2 e 3","0, 1 e 2"], c:0, e:"< 3 para antes do 3: um bug clássico quando se queria 3 rodadas."}],
py16:[{p:"Dá para mudar um item de uma tupla depois de criada?", o:["Não: tupla não muda","Sim, com append","Só o primeiro"], c:0, e:"Para mudar, crie uma tupla nova."}],
py17:[{p:"O que <code>for item, preco in loja.items():</code> faz?", o:["Passa por cada par de chave e valor do dicionário","Passa só pelos valores","Apaga a loja"], c:0, e:"items() entrega a chave e o valor juntos."}],
py18:[{s:1, cod:`print([n * 2 for n in [1, 2, 3]])`, o:["[2, 4, 6]","[1, 2, 3]","6"], c:0, e:"Uma lista nova com cada item vezes 2."}],
py19:[{s:1, cod:`def golpe(vida, dano=10):\n    return vida - dano\n\nprint(golpe(50))`, o:["40","50","Dá erro"], c:0, e:"Sem o dano, ele usa o valor padrão, 10."}],
py21:[{p:"Quando o bloco do <code>except</code> roda?", o:["Quando dá erro dentro do try","Sempre","Nunca"], c:0, e:"Sem erro, o except é pulado."}],
py22:[{p:"O que <code>json.dumps(save)</code> devolve?", o:["Um texto com o save","Um dicionário novo","Um arquivo"], c:0, e:"dumps: dicionário para texto. loads: texto para dicionário."}],
py23:[{p:"Por que a função comprar devolve um save novo em vez de mudar o que entrou?", o:["Para nunca estragar o save original se algo der errado","Porque dicionário não muda","Para gastar memória"], c:0, e:"Mesma ideia dos três pontinhos do TypeScript."}],
py25:[{p:"Em <code>class Octavius(Gladiador):</code>, o que Octavius ganha?", o:["Tudo o que Gladiador tem, e pode mudar o que quiser","Nada","Só o nome"], c:0, e:"Isso é herança."}],
py26:[{s:1, cod:`estado = "pronto"\nfolego = 0\nif folego == 0:\n    estado = "cansado"\nprint(estado)`, o:["pronto","cansado","0"], c:1, e:"Fôlego 0 muda o estado."}],
py31:[{p:"O que <code>assert dobro(2) == 4</code> faz se dobro(2) der 5?", o:["Para o programa com AssertionError","Mostra 5","Nada"], c:0, e:"O assert reclama quando a pergunta dá falso."}]
};

/* ---------- PRÁTICA do 2º ano de TypeScript (só JavaScript) e do 2º ano de Python (só Python) ---------- */
const ANOS_PRATICAS = [
{id:"tp1-1", t:"Linha em pé", tela:1, d:`Desenhe uma linha em pé (vertical) de 16 pixels no <code>x = 3</code>, da primeira à última linha da tela, usando <code>for</code>.`,
 js:{c:``, r:`for (let y = 0; y < 16; y++) {\n  pixel(3, y, "gold");\n}`}, dica:`O for conta o y de 0 até 15; o x fica sempre 3.`, cod:[/for/],
 extra:x => { const m = telaFinal(x.px); for (let y = 0; y < 16; y++) if (!m.has("3," + y)) return false; return true; }},
{id:"tp1-2", t:"Moldura", tela:1, d:`Pinte só a <b>borda</b> da tela inteira (os 60 pixels da beirada) e deixe o meio vazio.`,
 js:{c:``, r:`for (let i = 0; i < 16; i++) {\n  pixel(i, 0, "gold");\n  pixel(i, 15, "gold");\n  pixel(0, i, "gold");\n  pixel(15, i, "gold");\n}`}, dica:`Um for de 0 a 15 pinta os quatro lados de uma vez.`, cod:[/for/],
 extra:x => { const m = telaFinal(x.px); if (m.size !== 60) return false; return pontos(m).every(([a, b]) => a === 0 || b === 0 || a === 15 || b === 15); }},
{id:"tp1-3", t:"Escada", tela:1, d:`Desenhe uma diagonal do canto de cima à esquerda até o canto de baixo à direita: os pixels (0, 0), (1, 1), (2, 2)... até (15, 15). Só esses 16.`,
 js:{c:``, r:`for (let i = 0; i < 16; i++) {\n  pixel(i, i, "skyblue");\n}`}, dica:`Na diagonal, o x e o y são iguais.`, cod:[/for/],
 extra:x => { const m = telaFinal(x.px); if (m.size !== 16) return false; for (let i = 0; i < 16; i++) if (!m.has(i + "," + i)) return false; return true; }},
{id:"tp2-1", t:"Triplo com seta", d:`Crie <code>const triplo = (n) =&gt; ...</code> que devolve o triplo de um número, usando função seta.`,
 js:{c:``, r:`const triplo = (n) => n * 3;`}, dica:`Igual ao dobro da lição, mas vezes 3.`, cod:[/=>/], fn:[{js:"triplo", casos:[[[2],6],[[0],0],[[-1],-3]]}]},
{id:"tp2-2", t:"Só os caros", d:`Crie a função <code>caros(itens)</code>. Ela recebe uma lista de itens (cada um com <code>nome</code> e <code>preco</code>) e devolve uma lista só com os <b>nomes</b> dos que custam mais que 20. Use <code>filter</code> e <code>map</code>.`,
 js:{c:``, r:`const caros = (itens) => itens.filter((i) => i.preco > 20).map((i) => i.nome);`}, dica:`Primeiro filter (preco > 20), depois map (só o nome).`, cod:[/filter/, /map/],
 fn:[{js:"caros", casos:[[[[{nome:"elmo",preco:30},{nome:"poção",preco:5},{nome:"lança",preco:21}]],["elmo","lança"]],[[[]],[]]]}]},
{id:"tp2-3", t:"Cópia com moedas", d:`Crie a função <code>comMoedas(h, qtd)</code> que devolve um herói <b>novo</b> com as moedas somadas, sem mudar o herói que entrou.`,
 js:{c:``, r:`const comMoedas = (h, qtd) => ({ ...h, moedas: h.moedas + qtd });`}, dica:`{ ...h, moedas: h.moedas + qtd }`, cod:[/\.\.\./],
 fim:{js:`if(typeof comMoedas!=="function")return null;const h={nome:"A",moedas:5};const n=comMoedas(h,10);return [n.moedas,h.moedas,n.nome,n!==h];`}, espera:[15,5,"A",true]},
{id:"tp3-1", t:"Dano com crítico", d:`Crie <code>danoFinal(forca, defesa, critico)</code>: o dano é a força menos a defesa (nunca menor que 0) e, se for crítico, dobra.`,
 js:{c:``, r:`function danoFinal(forca, defesa, critico) {\n  let dano = Math.max(0, forca - defesa);\n  if (critico) dano = dano * 2;\n  return dano;\n}`}, dica:`Math.max(0, forca - defesa) e depois o if do crítico.`,
 fn:[{js:"danoFinal", casos:[[[10,3,false],7],[[10,3,true],14],[[3,10,true],0],[[5,5,false],0]]}]},
{id:"tp3-2", t:"Dentro da tela", d:`Crie <code>dentro(x, y)</code> que devolve <code>true</code> se o ponto está dentro da tela de 16 por 16 (x e y de 0 até 15) e <code>false</code> se não.`,
 js:{c:``, r:`const dentro = (x, y) => x >= 0 && x <= 15 && y >= 0 && y <= 15;`}, dica:`Quatro perguntas juntas com &&.`,
 fn:[{js:"dentro", casos:[[[0,0],true],[[15,15],true],[[16,3],false],[[3,-1],false],[[8,8],true]]}]},
{id:"tp3-3", t:"Perto o bastante", d:`Crie <code>perto(a, b)</code>. <code>a</code> e <code>b</code> são objetos com <code>x</code> e <code>y</code>. Devolva <code>true</code> se a distância em x for no máximo 1 <b>e</b> a distância em y for no máximo 1. Use <code>Math.abs</code> (o tamanho do número sem o sinal).`,
 js:{c:``, r:`const perto = (a, b) => Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1;`}, dica:`Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1`,
 fn:[{js:"perto", casos:[[[{x:1,y:1},{x:2,y:2}],true],[[{x:1,y:1},{x:3,y:1}],false],[[{x:5,y:5},{x:5,y:5}],true],[[{x:0,y:0},{x:1,y:2}],false]]}]},
{id:"tp4-1", t:"Dois testes", d:`Crie a função <code>dobro(n)</code> e escreva pelo menos <b>2 testes</b> para ela com <code>testar</code> e <code>igual</code>. Todos precisam passar.`,
 js:{c:``, r:`const dobro = (n) => n * 2;\n\ntestar("dobro de 2 é 4", () => {\n  igual(dobro(2), 4);\n});\n\ntestar("dobro de 0 é 0", () => {\n  igual(dobro(0), 0);\n});`}, dica:`testar("nome", () => { igual(dobro(2), 4); });`, cod:[/testar/, /igual/],
 extra:x => x.testes && x.testes.ok >= 2 && x.testes.falhou === 0},
{id:"tp4-2", t:"Conserte as rodadas", d:`Este código devia mostrar <code>Rodada 1</code>, <code>Rodada 2</code> e <code>Rodada 3</code>, mas tem um bug. Conserte.`,
 js:{c:`let rodadas = 3;\nfor (let i = 1; i < rodadas; i++) {\n  console.log("Rodada " + i);\n}`, r:`let rodadas = 3;\nfor (let i = 1; i <= rodadas; i++) {\n  console.log("Rodada " + i);\n}`}, dica:`Olhe a pergunta do for.`, linhas:["Rodada 1","Rodada 2","Rodada 3"], cod:[/rodadas/]},
{id:"tp4-3", t:"Contagem com espera", d:`Mostre <code>1</code>, <code>2</code> e <code>3</code>, um por linha, com <b>meio segundo</b> de espera antes de cada número (use <code>await esperar(500)</code>).`,
 js:{c:``, r:`for (let i = 1; i <= 3; i++) {\n  await esperar(500);\n  console.log(i);\n}`}, dica:`Um for com await esperar(500) dentro.`, linhas:["1","2","3"], cod:[/await\s+esperar/], extra:x => x.tempo >= 1300},
/* Python, 2º ano */
{id:"pp1-1", t:"Fatias da mochila", d:`Com <code>mochila = ["espada", "escudo", "poção", "corda", "elmo"]</code>, mostre só os três primeiros itens usando <b>fatiamento</b> (<code>[ : ]</code>).`,
 py:{c:`mochila = ["espada", "escudo", "poção", "corda", "elmo"]\n`, r:`mochila = ["espada", "escudo", "poção", "corda", "elmo"]\nprint(mochila[0:3])`}, dica:`mochila[0:3] pega as posições 0, 1 e 2.`, linhas:["['espada', 'escudo', 'poção']"], cod:[/\[\s*0?\s*:\s*3\s*\]/]},
{id:"pp1-2", t:"Soma das entradas", ent:"4\n9", d:`Leia <b>dois números</b> com <code>input()</code> (eles vêm da caixa ENTRADAS) e mostre a soma deles. Não escreva os números no código.`,
 py:{c:``, r:`a = int(input())\nb = int(input())\nprint(a + b)`}, dica:`int(input()) transforma o texto em número.`, cod:[/input\s*\(/, /int\s*\(/],
 extra:x => { const n = (x.ent || []).map(Number); return n.length >= 2 && x.out.some(s => String(s).trim().endsWith(String(n[0] + n[1]))); }},
{id:"pp1-3", t:"Sem repetidos", d:`Com <code>lista = [3, 1, 3, 2, 1]</code>, monte uma lista nova <b>sem repetidos</b>, na ordem em que eles aparecem, e mostre. Use <code>for</code> e <code>not in</code>.`,
 py:{c:`lista = [3, 1, 3, 2, 1]\n`, r:`lista = [3, 1, 3, 2, 1]\nnova = []\nfor n in lista:\n    if n not in nova:\n        nova.append(n)\nprint(nova)`}, dica:`Comece com nova = [] e só coloque quem ainda não está nela.`, linhas:["[3, 1, 2]"], cod:[/not\s+in/, /for/]},
{id:"pp2-1", t:"Placar em dicionário", d:`Com <code>pontos = {"Cassius": 7, "Helios": 4}</code>, coloque <code>"Octavius"</code> com 5, some 1 nos pontos de Helios e mostre o dicionário.`,
 py:{c:`pontos = {"Cassius": 7, "Helios": 4}\n`, r:`pontos = {"Cassius": 7, "Helios": 4}\npontos["Octavius"] = 5\npontos["Helios"] += 1\nprint(pontos)`}, dica:`pontos["Octavius"] = 5 e pontos["Helios"] += 1`, linhas:["{'Cassius': 7, 'Helios': 5, 'Octavius': 5}"], cod:[/\+=\s*1|=\s*pontos\[\s*["']Helios["']\s*\]\s*\+\s*1/]},
{id:"pp2-2", t:"Quadrados", d:`Com uma <b>list comprehension</b>, crie a lista com os quadrados de 1 até 5 e mostre: <code>[1, 4, 9, 16, 25]</code>.`,
 py:{c:``, r:`quadrados = [n * n for n in range(1, 6)]\nprint(quadrados)`}, dica:`[n * n for n in range(1, 6)]`, linhas:["[1, 4, 9, 16, 25]"], cod:[/\[[^\]]*\bfor\b[^\]]*\bin\b/]},
{id:"pp2-3", t:"Ataque com padrão", d:`Crie <code>atacar(vida, dano=5, critico=False)</code>: devolve a vida menos o dano (o dano dobra se for crítico), mas nunca menos que 0.`,
 py:{c:``, r:`def atacar(vida, dano=5, critico=False):\n    if critico:\n        dano = dano * 2\n    return max(0, vida - dano)`}, dica:`Os valores padrão vão na linha do def.`,
 fim:{py:`[atacar(20), atacar(20, 8), atacar(20, critico=True), atacar(3, 10)] if callable(globals().get("atacar")) else None`}, espera:[15,12,10,0]},
{id:"pp3-1", t:"Dado de 20 lados", d:`Crie <code>rolar()</code>, que devolve um número sorteado de 1 até 20 (use <code>import random</code>).`,
 py:{c:``, r:`import random\n\ndef rolar():\n    return random.randint(1, 20)`}, dica:`random.randint(1, 20)`, cod:[/import\s+random/],
 fim:{py:`[all(1 <= rolar() <= 20 for _ in range(300)), len(set(rolar() for _ in range(300))) > 8] if callable(globals().get("rolar")) else None`}, espera:[true,true]},
{id:"pp3-2", t:"Número seguro", d:`Crie <code>para_numero(texto)</code>, que devolve o número inteiro que está no texto, ou <code>None</code> se o texto não for um número. Use try e except.`,
 py:{c:``, r:`def para_numero(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return None`}, dica:`try: return int(texto) e, no except ValueError:, return None`, cod:[/try/, /except/],
 fn:[{py:"para_numero", casos:[[["12"],12],[["x"],null],[["-3"],-3],[[""],null]]}]},
{id:"pp3-3", t:"Save de ida e volta", d:`Com <code>save = {"nivel": 3}</code>, transforme o save em texto com <code>json.dumps</code> e mostre o texto. Depois leia de volta com <code>json.loads</code>, some 1 no nível e mostre o nível novo.`,
 py:{c:`import json\n\nsave = {"nivel": 3}\n`, r:`import json\n\nsave = {"nivel": 3}\ntexto = json.dumps(save)\nprint(texto)\nlido = json.loads(texto)\nlido["nivel"] += 1\nprint(lido["nivel"])`}, dica:`texto = json.dumps(save) e lido = json.loads(texto)`, linhas:['{"nivel": 3}', "4"], cod:[/dumps/, /loads/]},
{id:"pp4-1", t:"Classe Placar", d:`Crie a classe <code>Placar</code>: os pontos começam em 0, o método <code>marcar(n=1)</code> soma n pontos e o método <code>zerar()</code> volta para 0.`,
 py:{c:``, r:`class Placar:\n    def __init__(self):\n        self.pontos = 0\n\n    def marcar(self, n=1):\n        self.pontos += n\n\n    def zerar(self):\n        self.pontos = 0`}, dica:`Não esqueça o self em todos os métodos.`,
 fim:{py:`(lambda p: (p.marcar(), p.marcar(3), [p.pontos, (p.zerar(), p.pontos)[1]])[2])(Placar()) if callable(globals().get("Placar")) else None`}, espera:[4,0]},
{id:"pp4-2", t:"Arqueiro", d:`A classe <code>Gladiador</code> já vem pronta. Crie <code>Arqueiro</code>, herdando de Gladiador, cujo <code>golpe()</code> devolve a força mais 3.`,
 py:{c:`class Gladiador:\n    def __init__(self, nome, vida, forca):\n        self.nome = nome\n        self.vida = vida\n        self.forca = forca\n\n    def golpe(self):\n        return self.forca\n`, r:`class Gladiador:\n    def __init__(self, nome, vida, forca):\n        self.nome = nome\n        self.vida = vida\n        self.forca = forca\n\n    def golpe(self):\n        return self.forca\n\nclass Arqueiro(Gladiador):\n    def golpe(self):\n        return self.forca + 3\n`}, dica:`class Arqueiro(Gladiador): e, dentro, um def golpe(self):`,
 fim:{py:`[Arqueiro("A", 50, 4).golpe(), isinstance(Arqueiro("A", 50, 4), Gladiador), Arqueiro("A", 50, 4).vida, Gladiador("G", 1, 4).golpe()] if callable(globals().get("Arqueiro")) else None`}, espera:[7,true,50,4]},
{id:"pp4-3", t:"Três asserts", d:`Crie <code>maior(lista)</code>, que devolve o maior número da lista sem usar <code>max</code>, e escreva pelo menos <b>3 asserts</b> para ela. Todos precisam passar.`,
 py:{c:``, r:`def maior(lista):\n    m = lista[0]\n    for n in lista:\n        if n > m:\n            m = n\n    return m\n\nassert maior([1, 5, 2]) == 5\nassert maior([-3, -1]) == -1\nassert maior([7]) == 7`}, dica:`assert maior([1, 5, 2]) == 5`, cod:[/(assert[\s\S]*){3}/], semCod:/\bmax\s*\(/,
 fn:[{py:"maior", casos:[[[[1,5,2]],5],[[[-3,-1]],-1],[[[9]],9]]}]}
];

/* ---------- exercícios de código só da prova (para os bimestres que têm poucas lições com código) ---------- */
const ANOS_EXTRAS = [
{id:"xts1", t:"Mover sem sair da tela", d:`Crie <code>mover(x, vx)</code>, que devolve <code>x + vx</code>, mas sempre entre 0 e 15.`,
 js:{c:``, r:`function mover(x, vx) {\n  return Math.min(15, Math.max(0, x + vx));\n}`, dica:`Math.min(15, Math.max(0, x + vx))`},
 fn:[{js:"mover", casos:[[[5,3],8],[[14,4],15],[[1,-5],0],[[0,0],0]]}]},
{id:"xts2", t:"Média sem quebrar", d:`Crie <code>media(lista)</code>, que devolve a média dos números da lista, ou <code>0</code> se a lista estiver vazia.`,
 js:{c:``, r:`function media(lista) {\n  if (lista.length === 0) return 0;\n  let soma = 0;\n  for (const n of lista) soma = soma + n;\n  return soma / lista.length;\n}`, dica:`Primeiro trate a lista vazia, depois some e divida.`},
 fn:[{js:"media", casos:[[[[2,4]],3],[[[]],0],[[[5]],5],[[[1,2,3,4]],2.5]]}]}
];

/* ---------- BANCO DA PROVA do 2º ano de TypeScript e do 2º ano de Python ---------- */
const TS_BANCO = [
[ /* tela de pixels */
{p:"Quantos pixels este código pinta?", cod:`for (let x = 0; x < 3; x++) {\n  pixel(x, 0, "red");\n}`, o:["2","3","4"], c:1, e:"x vale 0, 1 e 2."},
{p:"Na tela da escola, onde fica o pixel (0, 0)?", o:["No canto de cima, à esquerda","No meio","No canto de baixo, à direita"], c:0, e:"x cresce para a direita e y para baixo."},
{p:"Na tela, quando o y aumenta, o pixel vai para...", o:["Baixo","Cima","A direita"], c:0, e:"Nas telas de computador, o y cresce para baixo."},
{p:"O que <code>limpar()</code> faz numa animação?", o:["Apaga a tela antes de desenhar o próximo quadro","Apaga o código","Para a animação"], c:0, e:"Sem limpar, fica um rastro."},
{s:1, cod:`let x = 14;\nx = x + 1;\nif (x > 15) x = 0;\nx = x + 1;\nif (x > 15) x = 0;\nconsole.log(x);`, o:["16","0","15"], c:1, e:"14 vira 15, depois 16, que passou: volta para 0."},
{p:"Por que o desenho de pixel art usa dois for, um dentro do outro?", o:["Um passa pelas linhas (y) e o outro pelas letras de cada linha (x)","Para desenhar duas vezes","Porque um for só não funciona com cores"], c:0, e:"Linha por linha, letra por letra."},
{p:"Em <code>quandoApertar(function (seta) { ... })</code>, o que é <code>seta</code>?", o:["O nome da tecla apertada, como \"direita\"","A posição do herói","A cor do pixel"], c:0, e:"O jogo chama a função com a tecla."},
{s:1, cod:`let cores = { P: "black", G: "gold" };\nconsole.log(cores["G"]);`, o:["G","gold","black"], c:1, e:"A letra G é a chave; gold é o valor."},
{p:"Sem <code>limpar()</code>, o que acontece com uma bolinha andando?", o:["Ela deixa um rastro, porque os pixels antigos continuam pintados","Ela some","Nada muda"], c:0, e:"Cada quadro pinta por cima do anterior."},
{p:"<code>pixel(16, 3, \"red\")</code> numa tela de 16 por 16...", o:["Fica fora da tela e não aparece","Aparece na beirada","Para o programa com erro"], c:0, e:"As posições vão de 0 até 15."}
],
[ /* atalhos do jogo */
{s:1, cod:`const dobro = (n) => n * 2;\nconsole.log(dobro(7));`, o:["14","7","72"], c:0, e:"A seta devolve n * 2."},
{s:1, cod:`const vida = 0;\nconsole.log(vida > 0 ? "de pé" : "caiu");`, o:["de pé","caiu","0"], c:1, e:"A pergunta deu não: vale o que vem depois do :."},
{s:1, cod:`console.log([1, 2, 3].map((n) => n * 10).join(", "));`, o:["10, 20, 30","1, 2, 3","60"], c:0, e:"map transforma cada item."},
{s:1, cod:`console.log([5, 0, 8].filter((v) => v > 0).length);`, o:["3","2","1"], c:1, e:"Ficam o 5 e o 8."},
{s:1, cod:`console.log([4, 12, 20].find((n) => n > 10));`, o:["12","20","[12, 20]"], c:0, e:"find devolve só o primeiro que passa."},
{s:1, cod:`const h = { nome: "Lobo", vida: 9 };\nconst c = { ...h, vida: 50 };\nconsole.log(h.vida);`, o:["9","50","59"], c:0, e:"O original não mudou."},
{s:1, cod:`const limitar = (v, min, max) => Math.min(max, Math.max(min, v));\nconsole.log(limitar(-4, 0, 10));`, o:["-4","0","10"], c:1, e:"-4 é menor que o mínimo."},
{p:"Qual a diferença entre <code>filter</code> e <code>find</code>?", o:["filter devolve todos os que passam; find devolve só o primeiro","Nenhuma","find devolve uma lista"], c:0, e:"filter: lista. find: um item."},
{s:1, cod:`const { nome } = { nome: "Ana", vida: 3 };\nconsole.log(nome);`, o:["Ana","3","nome"], c:0, e:"Isso tira a parte nome do objeto."},
{p:"Por que o jogo usa <code>{ ...heroi }</code> em vez de mudar o heroi direto?", o:["Para não estragar o original: o save e o resto do jogo continuam certos","Porque é mais curto","Porque objeto não muda"], c:0, e:"Copiar e mudar é mais seguro."}
],
[ /* o jogo se mexe */
{p:"No laço do jogo, por que se multiplica a velocidade por <code>dt</code>?", o:["Para o movimento ser igual em computadores rápidos e lentos","Para o jogo ficar mais lento","Por enfeite"], c:0, e:"Quadros mais longos andam mais."},
{s:1, cod:`let y = 10;\nlet vy = 4;\ny = y + vy;\nif (y > 15) {\n  y = 15;\n  vy = -vy;\n}\nconsole.log(y, vy);`, o:["14 4","15 -4","15 4"], c:0, e:"14 não passou de 15."},
{p:"Num quique, o que acontece com a velocidade quando a bolinha bate no chão?", o:["Vira para cima (troca o sinal) e perde um pouco de força","Fica igual","Dobra"], c:0, e:"Por isso cada pulo é menor."},
{s:1, cod:`function encosta(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x;\n}\nconsole.log(encosta({ x: 0, w: 2 }, { x: 2, w: 2 }));`, o:["true","false"], c:1, e:"Só raspam a borda: não conta."},
{s:1, cod:`const dano = Math.max(0, 5 - 8);\nconsole.log(dano);`, o:["-3","0","3"], c:1, e:"O max nunca deixa ficar abaixo de 0."},
{p:"Por que o dano usa <code>Math.max(0, ...)</code>?", o:["Para o dano nunca ficar negativo (e curar o inimigo)","Para dobrar o dano","Para sortear o dano"], c:0, e:"Dano negativo seria cura."},
{s:1, cod:`let dano = 10 - 3;\nconst critico = true;\nif (critico) dano = dano * 2;\nconsole.log(dano);`, o:["14","7","20"], c:0, e:"7 vezes 2."},
{p:"Para saber se dois retângulos encostam, quantas comparações a escola usa?", o:["4","1","2"], c:0, e:"Duas no x e duas no y."},
{s:1, cod:`let vy = 0;\nconst g = 40;\nvy = vy + g * 0.1;\nconsole.log(vy);`, o:["4","40","0.1"], c:0, e:"40 vezes 0.1."},
{p:"O que é o laço do jogo?", o:["Uma função que roda várias vezes por segundo: lê as teclas, mexe as coisas e desenha","Um for que conta até 10","Um tipo de erro"], c:0, e:"É o coração de todo jogo."}
],
[ /* organizar e conferir */
{p:"No TypeScript, <code>let vida: number = \"cem\";</code>...", o:["Dá erro de tipo antes de rodar","Funciona normal","Vira 100"], c:0, e:"Texto não é número."},
{p:"O que <code>export</code> faz?", o:["Deixa outro arquivo usar essa função","Apaga a função","Roda a função"], c:0, e:"E o outro arquivo usa import."},
{p:"Em <code>import { tocar } from \"./sons\";</code>, o que <code>./</code> quer dizer?", o:["A mesma pasta deste arquivo","A pasta de cima","A internet"], c:0, e:"../ seria a pasta de cima."},
{p:"Em que ordem aparecem as mensagens?", cod:`console.log("A");\nawait esperar(500);\nconsole.log("B");`, o:["A, e meio segundo depois B","B e depois A","Os dois juntos"], c:0, e:"O await espera sem travar."},
{p:"Um teste falhou. O que isso quer dizer?", o:["O código não fez o que o teste esperava: hora de procurar o bug","O teste é sempre o errado","Nada"], c:0, e:"Leia o nome do teste e o que ele esperava."},
{s:1, cod:`let vida = 100;\nfor (let i = 1; i <= 3; i++) {\n  vida = vida - 20;\n}\nconsole.log(vida);`, o:["40","60","80"], c:0, e:"Três voltas de 20."},
{p:"Qual é o jeito mais seguro de achar um bug?", o:["Mudar uma coisa de cada vez e rodar de novo","Mudar tudo de uma vez","Apagar o arquivo"], c:0, e:"Assim você sabe o que consertou."},
{p:"Com <code>type Heroi = { nome: string; vida: number }</code>, qual objeto está certo?", o:["{ nome: \"Ana\", vida: 10 }","{ nome: 10, vida: \"Ana\" }","{ vida: 10 }"], c:0, e:"nome é texto e vida é número, e os dois precisam estar lá."},
{p:"Por que testes ajudam quando a IA muda o código?", o:["Eles mostram na hora se a mudança quebrou algo que funcionava","Eles escrevem o código","Eles deixam o jogo mais rápido"], c:0, e:"Conferir sem confiar."},
{s:1, cod:`const igual = (a, b) => a === b;\nconsole.log(igual(2 + 2, 4));`, o:["true","false","4"], c:0, e:"2 + 2 é 4."}
]
];

const PY_BANCO = [
[ /* o jeito do Python */
{p:"O que <code>input()</code> sempre devolve?", o:["Um texto","Um número","True"], c:0, e:"Para fazer contas, use int(...)."},
{s:1, cod:`idade = int("12")\nprint(idade + 1)`, o:["13","121","Dá erro"], c:0, e:"int transforma o texto em número."},
{s:1, cod:`l = ["a", "b", "c", "d"]\nprint(l[1:3])`, o:["['b', 'c']","['a', 'b', 'c']","['b', 'c', 'd']"], c:0, e:"Da posição 1 até antes da 3."},
{s:1, cod:`l = [3, 1, 2]\nl.sort()\nprint(l)`, o:["[1, 2, 3]","[3, 1, 2]","[3, 2, 1]"], c:0, e:"sort organiza a própria lista."},
{s:1, cod:`l = ["espada", "corda"]\nl.remove("corda")\nprint(len(l))`, o:["1","2","0"], c:0, e:"Sobrou só a espada."},
{s:1, cod:`print("escudo" in ["espada", "escudo"])`, o:["True","False","escudo"], c:0, e:"in pergunta se está na lista."},
{s:1, cod:`for i, n in enumerate(["A", "B"], 1):\n    print(i, n)`, o:["1 A e 2 B","0 A e 1 B","A 1 e B 2"], c:0, e:"enumerate conta a partir do 1 aqui."},
{s:1, cod:`loja = {"espada": 20, "poção": 5}\ntotal = 0\nfor item, preco in loja.items():\n    total += preco\nprint(total)`, o:["25","2","espada"], c:0, e:"20 + 5."},
{p:"Qual erro aparece quando os espaços do começo da linha estão errados?", o:["IndentationError","NameError","ZeroDivisionError"], c:0, e:"Indentation quer dizer recuo."},
{s:1, cod:`l = [10, 20, 30]\nprint(l[-1])`, o:["30","10","Dá erro"], c:0, e:"-1 é o último."}
],
[ /* dicionários e tuplas */
{s:1, cod:`g = {"nome": "Lobo", "vida": 40}\ng["vida"] -= 15\nprint(g["vida"])`, o:["25","40","15"], c:0, e:"40 - 15."},
{s:1, cod:`g = {"vida": 40}\nprint(g.get("escudo", 0))`, o:["0","None","Dá erro"], c:0, e:"get devolve o padrão quando a chave não existe."},
{s:1, cod:`pos = (3, 7)\nx, y = pos\nprint(y)`, o:["7","3","(3, 7)"], c:0, e:"Desempacotar: x pega o 3 e y o 7."},
{p:"Qual a diferença entre lista e tupla?", o:["A tupla não muda depois de criada","A tupla só guarda números","Nenhuma"], c:0, e:"Para posições, tupla é ótima."},
{s:1, cod:`print([n for n in [4, 0, 9, 0] if n > 0])`, o:["[4, 9]","[0, 0]","2"], c:0, e:"Só quem passa no if."},
{s:1, cod:`def curar(vida, quanto=20):\n    return vida + quanto\n\nprint(curar(10, 5))`, o:["15","30","25"], c:0, e:"Mandou o 5: o padrão não é usado."},
{s:1, cod:`def f(a, b=2):\n    return a * b\n\nprint(f(b=5, a=3))`, o:["15","6","10"], c:0, e:"Com o nome, a ordem não importa."},
{s:1, cod:`g = {"a": 1, "b": 2}\nfor chave in g:\n    print(chave)`, o:["a e b","1 e 2","a: 1 e b: 2"], c:0, e:"O for num dicionário passa pelas chaves."},
{p:"<code>g[\"escudo\"]</code> num dicionário sem essa chave dá...", o:["KeyError","None","0"], c:0, e:"Use get para não dar erro."},
{s:1, cod:`print(len({"x": 1, "y": 2, "z": 3}))`, o:["3","6","1"], c:0, e:"Três chaves."}
],
[ /* módulos, erros e save */
{p:"<code>random.randint(1, 6)</code> pode dar 6?", o:["Sim: os dois números entram","Não: o último não entra","Só às vezes dá erro"], c:0, e:"Diferente do range, o randint inclui o último."},
{s:1, cod:`import math\nprint(math.sqrt(25))`, o:["5.0","25","12.5"], c:0, e:"Raiz quadrada, com ponto."},
{s:1, cod:`try:\n    n = int("abc")\nexcept ValueError:\n    n = 0\nprint(n)`, o:["0","abc","Dá erro"], c:0, e:"Deu erro no try: o except pôs 0."},
{s:1, cod:`import json\nprint(json.loads('{"moedas": 5}')["moedas"] + 1)`, o:["6","51","Dá erro"], c:0, e:"loads transforma o texto em dicionário."},
{p:"Para que serve o <code>json</code> no save de um jogo?", o:["Transformar o dicionário em texto para guardar, e o texto de volta em dicionário","Deixar o jogo mais rápido","Desenhar na tela"], c:0, e:"Guardar e ler de volta."},
{s:1, cod:`def pelo_v(g):\n    return g["v"]\n\nl = [{"n": "A", "v": 2}, {"n": "B", "v": 9}]\nl.sort(key=pelo_v, reverse=True)\nprint(l[0]["n"])`, o:["B","A","9"], c:0, e:"Do maior v para o menor."},
{p:"O que <code>import random</code> faz?", o:["Traz as ferramentas do módulo random para o seu código","Sorteia um número","Apaga os números"], c:0, e:"Depois do import, use random.randint e companhia."},
{s:1, cod:`import json\nsave = {"m": 1}\ntexto = json.dumps(save)\nprint(type(texto) == str)`, o:["True","False","{\"m\": 1}"], c:0, e:"dumps devolve um texto (str)."},
{p:"Por que usar try e except ao ler o que o jogador digitou?", o:["Para o jogo não quebrar se ele digitar algo que não é número","Para digitar mais rápido","Não serve para isso"], c:0, e:"Quem digita sempre surpreende."},
{s:1, cod:`print(max([3, 8, 2]), min([3, 8, 2]))`, o:["8 2","2 8","3 2"], c:0, e:"O maior e o menor."}
],
[ /* objetos */
{s:1, cod:`class G:\n    def __init__(self, vida):\n        self.vida = vida\n\ng = G(30)\ng.vida -= 10\nprint(g.vida)`, o:["20","30","10"], c:0, e:"30 - 10."},
{p:"O que é o <code>self</code> dentro de um método?", o:["O próprio objeto que está usando o método","A classe inteira","Um erro"], c:0, e:"self.vida é a vida deste gladiador."},
{s:1, cod:`class A:\n    def oi(self):\n        return "A"\n\nclass B(A):\n    pass\n\nprint(B().oi())`, o:["A","B","Dá erro"], c:0, e:"B herdou o oi de A."},
{s:1, cod:`class A:\n    def oi(self):\n        return "A"\n\nclass B(A):\n    def oi(self):\n        return "B"\n\nprint(B().oi())`, o:["B","A","AB"], c:0, e:"B trocou o oi."},
{p:"O que <code>__init__</code> faz?", o:["Prepara o objeto quando ele é criado","Apaga o objeto","Mostra o objeto"], c:0, e:"Roda sozinho no G(...)."},
{s:1, cod:`def proximo(estado, vida):\n    if vida <= 0:\n        return "caido"\n    return estado\n\nprint(proximo("pronto", 0))`, o:["caido","pronto","0"], c:0, e:"Vida 0: caído."},
{p:"Quando um <code>assert</code> passa, o que aparece?", o:["Nada: o programa continua","A palavra OK","Um erro"], c:0, e:"Ele só fala quando falha."},
{s:1, cod:`class G:\n    def __init__(self):\n        self.moedas = 0\n    def ganhar(self, n):\n        self.moedas += n\n\ng = G()\ng.ganhar(5)\ng.ganhar(5)\nprint(g.moedas)`, o:["10","5","0"], c:0, e:"Duas vezes 5."},
{p:"Por que usar herança para Cassius, Octavius e Helios?", o:["Eles compartilham o que é igual e cada um muda só o que é diferente","Para o código ficar maior","Porque o Python obriga"], c:0, e:"Escreve uma vez, cada um ajusta o seu."},
{s:1, cod:`print(isinstance(5, int))`, o:["True","False","int"], c:0, e:"5 é um int."}
]
];

/* ---------- aulas novas de Python (3º e 4º ano) ---------- */
const PY_NOVAS = [
{id:"pn1", t:"Arquivos: escrever e ler",
h:`<p>Até agora tudo sumia quando o programa acabava. Com <b>arquivos</b>, o programa guarda coisas no disco. Aqui na escola existe um disco de mentirinha, que dura enquanto a página está aberta.</p>
<pre>with open("placar.txt", "w") as f:
    f.write("Cassius 7\\n")
    f.write("Helios 4\\n")

with open("placar.txt") as f:
    for linha in f:
        print(linha.strip())</pre>
<p><code>open(nome, "w")</code> abre para <b>escrever</b> (apaga o que tinha). <code>"a"</code> acrescenta no fim. Sem letra, abre para <b>ler</b>. O <code>with</code> fecha o arquivo sozinho no fim do bloco. O <code>\\n</code> é a quebra de linha, e o <code>strip()</code> tira ela na hora de mostrar.</p>
<div class="ideia"><b>Ler tudo de uma vez:</b> <code>f.readlines()</code> devolve uma lista com as linhas.</div>`,
ex:{d:`Escreva no arquivo <code>diario.txt</code> três linhas: <code>Dia 1: treino</code>, <code>Dia 2: luta</code> e <code>Dia 3: vitória</code>. Depois abra o arquivo para ler e mostre quantas linhas ele tem (<code>3</code>) e a última linha.`,
 py:{c:`with open("placar.txt", "w") as f:\n    f.write("Cassius 7\\n")\n\nwith open("placar.txt") as f:\n    for linha in f:\n        print(linha.strip())`, r:`with open("diario.txt", "w") as f:\n    f.write("Dia 1: treino\\n")\n    f.write("Dia 2: luta\\n")\n    f.write("Dia 3: vitória\\n")\n\nwith open("diario.txt") as f:\n    linhas = f.readlines()\nprint(len(linhas))\nprint(linhas[-1].strip())`, dica:`Para ler: linhas = f.readlines(). O tamanho é len(linhas) e a última é linhas[-1].strip().`},
 linhas:["3","Dia 3: vitória"], cod:[/open\(\s*["']diario\.txt["']\s*,\s*["']w["']\s*\)/, /open\(\s*["']diario\.txt["']\s*(,\s*["']r["']\s*)?\)/]},
q:[{p:"O que o modo <code>\"w\"</code> faz com um arquivo que já existe?", o:["Apaga o que tinha e escreve do zero","Acrescenta no fim","Só lê"], c:0, e:"Para acrescentar, use \"a\"."},
 {p:"Para que serve o <code>with</code>?", o:["Fecha o arquivo sozinho no fim do bloco","Abre a internet","Repete o bloco"], c:0, e:"Arquivo aberto e esquecido pode perder dados."}]},

{id:"pn2", t:"O save num arquivo JSON",
h:`<p>Juntando arquivos e JSON, sai o save de verdade: <code>json.dump</code> escreve o dicionário direto no arquivo, e <code>json.load</code> lê de volta.</p>
<pre>import json

save = {"moedas": 55, "itens": ["espada"]}
with open("jogo.json", "w") as f:
    json.dump(save, f)

with open("jogo.json") as f:
    lido = json.load(f)
print(lido["moedas"])  # 55</pre>
<p>Repare na diferença: <code>dumps</code> e <code>loads</code> (com <b>s</b>, de <i>string</i>) trabalham com texto. <code>dump</code> e <code>load</code> trabalham com arquivo.</p>`,
ex:{d:`Crie <code>salvar(save, nome)</code>, que grava o save no arquivo com <code>json.dump</code>, e <code>carregar(nome)</code>, que lê o arquivo com <code>json.load</code> e devolve o dicionário. A escola salva, carrega e confere.`,
 py:{c:`import json\n\ndef salvar(save, nome):\n    pass\n\ndef carregar(nome):\n    pass\n`, r:`import json\n\ndef salvar(save, nome):\n    with open(nome, "w") as f:\n        json.dump(save, f)\n\ndef carregar(nome):\n    with open(nome) as f:\n        return json.load(f)\n\nsalvar({"moedas": 55}, "jogo.json")\nprint(carregar("jogo.json"))`, dica:`Dentro de cada função, um with open(...) as f: e, nele, json.dump(save, f) ou return json.load(f).`},
 fim:{py:`(lambda: (salvar({"moedas": 7, "itens": ["elmo"]}, "teste-escola.json"), carregar("teste-escola.json"))[1])() if callable(globals().get("carregar")) else None`}, espera:{moedas:7, itens:["elmo"]}, cod:[/json\.dump\s*\(/, /json\.load\s*\(/]},
q:[{p:"Qual a diferença entre <code>json.dumps</code> e <code>json.dump</code>?", o:["dumps devolve um texto; dump escreve direto num arquivo","Nenhuma","dump apaga o arquivo"], c:0, e:"O s é de string (texto)."},
 {s:1, cod:`import json\nwith open("s.json", "w") as f:\n    json.dump({"v": 3}, f)\nwith open("s.json") as f:\n    print(json.load(f)["v"] * 2)`, o:["6","33","Dá erro"], c:0, e:"Leu o dicionário de volta: 3 vezes 2."}]},

{id:"pn3", t:"Classes a fundo: __str__ e métodos",
h:`<p>Dois truques de classe muito usados. O <code>__str__</code> diz como o objeto aparece no <code>print</code>. E métodos podem <b>mudar</b> o objeto ou <b>devolver</b> uma resposta.</p>
<pre>class Gladiador:
    def __init__(self, nome, vida):
        self.nome = nome
        self.vida = vida

    def __str__(self):
        return f"{self.nome} ({self.vida} de vida)"

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

    def esta_de_pe(self):
        return self.vida > 0

g = Gladiador("Cassius", 100)
g.levar_golpe(30)
print(g)               # Cassius (70 de vida)
print(g.esta_de_pe())  # True</pre>`,
ex:{d:`Crie a classe <code>Bau</code>: as moedas começam em 0; <code>guardar(n)</code> soma n moedas; <code>gastar(n)</code> só gasta se tiver moedas suficientes e devolve <code>True</code> (gastou) ou <code>False</code> (não deu); e o <code>__str__</code> devolve <code>Baú com N moedas</code>.`,
 py:{c:`class Bau:\n    def __init__(self):\n        self.moedas = 0\n`, r:`class Bau:\n    def __init__(self):\n        self.moedas = 0\n\n    def guardar(self, n):\n        self.moedas += n\n\n    def gastar(self, n):\n        if self.moedas >= n:\n            self.moedas -= n\n            return True\n        return False\n\n    def __str__(self):\n        return f"Baú com {self.moedas} moedas"\n\nb = Bau()\nb.guardar(10)\nprint(b)`, dica:`No gastar, um if self.moedas >= n: que tira as moedas e devolve True; senão, devolve False.`},
 fim:{py:`(lambda b: (b.guardar(10), [b.gastar(4), b.gastar(10), b.moedas, str(b)])[1])(Bau()) if callable(globals().get("Bau")) else None`}, espera:[true,false,6,"Baú com 6 moedas"], cod:[/__str__/]},
q:[{p:"Para que serve o <code>__str__</code>?", o:["Dizer como o objeto aparece no print","Criar o objeto","Apagar o objeto"], c:0, e:"Sem ele, o print mostra um endereço estranho."},
 {s:1, cod:`class G:\n    def __str__(self):\n        return "Lobo!"\n\nprint(G())`, o:["Lobo!","G","<G object>"], c:0, e:"O print usa o __str__."}]},

{id:"pn4", t:"Herança a fundo: super()",
h:`<p>Quando a classe filha precisa de algo a mais, ela chama a mãe com <code>super()</code>. Assim não repete o que a mãe já sabe fazer.</p>
<pre>class Gladiador:
    def __init__(self, nome, vida):
        self.nome = nome
        self.vida = vida

    def golpe(self):
        return 10

class Campeao(Gladiador):
    def __init__(self, nome, vida, titulo):
        super().__init__(nome, vida)   # a mãe cuida do nome e da vida
        self.titulo = titulo

    def golpe(self):
        return super().golpe() * 2     # o golpe da mãe, dobrado

c = Campeao("Helios", 90, "Sol de Roma")
print(c.nome, c.titulo, c.golpe())  # Helios Sol de Roma 20</pre>`,
ex:{d:`Com a classe <code>Gladiador</code> pronta, crie <code>Mago(Gladiador)</code>. Ele recebe também <code>mana</code> (use <code>super().__init__</code> para o resto). O <code>golpe()</code> dele devolve o golpe normal <b>mais 5</b> se tiver pelo menos 10 de mana (e gasta 10 de mana); senão, devolve o golpe normal.`,
 py:{c:`class Gladiador:\n    def __init__(self, nome, vida, forca):\n        self.nome = nome\n        self.vida = vida\n        self.forca = forca\n\n    def golpe(self):\n        return self.forca\n`, r:`class Gladiador:\n    def __init__(self, nome, vida, forca):\n        self.nome = nome\n        self.vida = vida\n        self.forca = forca\n\n    def golpe(self):\n        return self.forca\n\nclass Mago(Gladiador):\n    def __init__(self, nome, vida, forca, mana):\n        super().__init__(nome, vida, forca)\n        self.mana = mana\n\n    def golpe(self):\n        if self.mana >= 10:\n            self.mana -= 10\n            return super().golpe() + 5\n        return super().golpe()\n`, dica:`No __init__ do Mago: super().__init__(nome, vida, forca) e depois self.mana = mana.`},
 fim:{py:`(lambda m: [m.nome, m.vida, m.golpe(), m.mana, m.golpe(), m.mana, isinstance(m, Gladiador)])(Mago("Merlin", 50, 6, 15)) if callable(globals().get("Mago")) else None`}, espera:["Merlin",50,11,5,6,5,true], cod:[/super\(\)\s*\.\s*__init__/]},
q:[{p:"O que <code>super().__init__(nome, vida)</code> faz?", o:["Chama o __init__ da classe mãe para preparar o que é igual","Cria uma classe nova","Apaga o objeto"], c:0, e:"A mãe cuida da parte dela."},
 {s:1, cod:`class A:\n    def golpe(self):\n        return 10\n\nclass B(A):\n    def golpe(self):\n        return super().golpe() + 1\n\nprint(B().golpe())`, o:["11","10","1"], c:0, e:"O golpe da mãe mais 1."}]},

{id:"pn5", t:"Recursão: a função que chama ela mesma",
h:`<p>Uma função pode chamar <b>ela mesma</b>. Isso se chama <b>recursão</b>. Funciona como uma boneca russa: cada chamada resolve um pedaço menor, até chegar no menor de todos.</p>
<pre>def contagem(n):
    if n == 0:          # o caso base: aqui para
        print("Lutem!")
        return
    print(n)
    contagem(n - 1)     # chama ela mesma com um número menor

contagem(3)</pre>
<p>Toda recursão precisa de duas coisas: um <b>caso base</b> (quando parar) e um <b>passo menor</b> (cada chamada chega mais perto do caso base). Sem isso, ela chama ela mesma para sempre e o Python reclama com <code>RecursionError</code>.</p>`,
ex:{d:`Crie <code>fatorial(n)</code> com recursão, sem <code>for</code> nem <code>while</code>: <code>fatorial(0)</code> é 1, e <code>fatorial(n)</code> é <code>n * fatorial(n - 1)</code>. Exemplo: <code>fatorial(5)</code> é 5 x 4 x 3 x 2 x 1 = 120.`,
 py:{c:`def fatorial(n):\n    # caso base\n\n    # passo menor\n    pass\n`, r:`def fatorial(n):\n    if n == 0:\n        return 1\n    return n * fatorial(n - 1)\n\nprint(fatorial(5))`, dica:`if n == 0: return 1. Senão: return n * fatorial(n - 1).`},
 fn:[{py:"fatorial", casos:[[[0],1],[[1],1],[[5],120],[[6],720]]}], cod:[/fatorial\s*\(\s*n\s*-\s*1\s*\)/], semCod:/\bfor\b|\bwhile\b/},
q:[{p:"O que é o caso base?", o:["A situação em que a função para de chamar ela mesma","A primeira linha do arquivo","Uma classe"], c:0, e:"Sem caso base, a recursão não para."},
 {s:1, cod:`def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(3))`, o:["6","3","0"], c:0, e:"3 + 2 + 1 + 0."}]},

{id:"pn6", t:"Recursão com listas",
h:`<p>A recursão também anda por listas: resolve o <b>primeiro</b> item e deixa o <b>resto</b> para a próxima chamada.</p>
<pre>def soma(lista):
    if len(lista) == 0:     # caso base: lista vazia
        return 0
    return lista[0] + soma(lista[1:])

print(soma([3, 4, 5]))  # 12</pre>
<p><code>lista[1:]</code> é a lista sem o primeiro item. A cada chamada a lista fica menor, até ficar vazia.</p>`,
ex:{d:`Crie <code>contar(lista, alvo)</code> com recursão, que devolve quantas vezes o <code>alvo</code> aparece na lista. Sem <code>for</code>, sem <code>while</code> e sem <code>.count</code>.`,
 py:{c:`def contar(lista, alvo):\n    pass\n`, r:`def contar(lista, alvo):\n    if len(lista) == 0:\n        return 0\n    resto = contar(lista[1:], alvo)\n    if lista[0] == alvo:\n        return 1 + resto\n    return resto\n\nprint(contar([1, 2, 1, 1], 1))`, dica:`Caso base: lista vazia devolve 0. Senão: conte o resto com contar(lista[1:], alvo) e some 1 se o primeiro for o alvo.`},
 fn:[{py:"contar", casos:[[[[1,2,1,1],1],3],[[[],5],0],[[["a","b"],"b"],1],[[[7,7],3],0]]}], semCod:/\bfor\b|\bwhile\b|\.count\s*\(/},
q:[{p:"Em <code>soma(lista[1:])</code>, o que é <code>lista[1:]</code>?", o:["A lista sem o primeiro item","Só o primeiro item","A lista inteira"], c:0, e:"Da posição 1 até o fim."},
 {p:"O que acontece numa recursão sem caso base?", o:["Ela chama ela mesma até dar RecursionError","Ela para sozinha","Ela vira um for"], c:0, e:"O Python desiste depois de umas mil chamadas."}]},

{id:"pn7", t:"Buscar: linear e binária",
h:`<p>Achar um item numa lista é um problema clássico. A <b>busca linear</b> olha um por um, do começo ao fim:</p>
<pre>def busca_linear(lista, alvo):
    for i in range(len(lista)):
        if lista[i] == alvo:
            return i
    return -1   # não achou</pre>
<p>Se a lista estiver <b>ordenada</b>, dá para ser muito mais rápido com a <b>busca binária</b>: olhe o meio; se o alvo for maior, jogue fora a metade da esquerda; se for menor, a da direita. É o jogo de adivinhar um número de 1 a 100: com "maior" e "menor", 7 chutes bastam.</p>
<pre>ini, fim = 0, len(lista) - 1
while ini &lt;= fim:
    meio = (ini + fim) // 2
    ...</pre>`,
ex:{d:`Crie <code>busca_binaria(lista, alvo)</code>, que devolve a posição do alvo numa lista <b>ordenada</b>, ou <code>-1</code> se ele não estiver lá. Use <code>while</code> e o meio <code>(ini + fim) // 2</code>. Não vale usar <code>.index</code>.`,
 py:{c:`def busca_linear(lista, alvo):\n    for i in range(len(lista)):\n        if lista[i] == alvo:\n            return i\n    return -1\n\ndef busca_binaria(lista, alvo):\n    ini, fim = 0, len(lista) - 1\n    # complete aqui\n    return -1\n`, r:`def busca_binaria(lista, alvo):\n    ini, fim = 0, len(lista) - 1\n    while ini <= fim:\n        meio = (ini + fim) // 2\n        if lista[meio] == alvo:\n            return meio\n        if lista[meio] < alvo:\n            ini = meio + 1\n        else:\n            fim = meio - 1\n    return -1\n\nprint(busca_binaria([1, 3, 5, 7, 9], 7))`, dica:`Dentro do while: se lista[meio] == alvo, devolva meio; se for menor que o alvo, ini = meio + 1; senão, fim = meio - 1.`},
 fn:[{py:"busca_binaria", casos:[[[[1,3,5,7,9,11],7],3],[[[1,3,5,7,9,11],1],0],[[[1,3,5,7,9,11],11],5],[[[1,3,5],4],-1],[[[],3],-1]]}], cod:[/while/, /\/\/\s*2/], semCod:/\.index\s*\(/},
q:[{p:"A busca binária só funciona se a lista estiver...", o:["Ordenada","Vazia","Só com textos"], c:0, e:"Ela depende de saber de que lado o alvo está."},
 {p:"Numa lista ordenada de 1000 itens, quantos passos a busca binária precisa, no máximo?", o:["Uns 10","500","1000"], c:0, e:"Cada passo corta pela metade: 1000, 500, 250... em uns 10 passos acaba."}]},

{id:"pn8", t:"Ordenar: o bubble sort",
h:`<p>O <code>sort()</code> do Python ordena sozinho. Mas como ele faz? Um dos jeitos mais simples é o <b>bubble sort</b> (ordenação por bolha): compare cada vizinho e troque se estiverem fora de ordem. A cada volta, o maior "borbulha" para o fim.</p>
<pre>l = [3, 1, 2]
for volta in range(len(l)):
    for i in range(len(l) - 1):
        if l[i] > l[i + 1]:
            l[i], l[i + 1] = l[i + 1], l[i]   # troca
print(l)  # [1, 2, 3]</pre>
<p>A linha <code>a, b = b, a</code> troca dois valores de lugar num passo só. Para não mudar a lista original, comece com uma cópia: <code>l = lista[:]</code>.</p>`,
ex:{d:`Crie <code>ordenar(lista)</code>, que devolve uma lista <b>nova</b> em ordem crescente usando bubble sort (sem <code>sort</code> nem <code>sorted</code>). A lista que entrou não pode mudar.`,
 py:{c:`def ordenar(lista):\n    l = lista[:]\n    # complete aqui\n    return l\n`, r:`def ordenar(lista):\n    l = lista[:]\n    for volta in range(len(l)):\n        for i in range(len(l) - 1):\n            if l[i] > l[i + 1]:\n                l[i], l[i + 1] = l[i + 1], l[i]\n    return l\n\nprint(ordenar([3, 9, 1, 7]))`, dica:`Dois for, um dentro do outro, e a troca com l[i], l[i + 1] = l[i + 1], l[i].`},
 fim:{py:`(lambda l: [ordenar(l), l, ordenar([]), ordenar([5, 4, 3, 2, 1])])([3, 9, 1, 7]) if callable(globals().get("ordenar")) else None`}, espera:[[1,3,7,9],[3,9,1,7],[],[1,2,3,4,5]], semCod:/\bsort\s*\(|sorted\s*\(/},
q:[{p:"No bubble sort, o que acontece em cada comparação?", o:["Se os vizinhos estão fora de ordem, eles trocam de lugar","Apaga o menor","Sorteia uma posição"], c:0, e:"Troca, troca, troca, até ninguém precisar trocar."},
 {s:1, cod:`a, b = 1, 2\na, b = b, a\nprint(a, b)`, o:["2 1","1 2","2 2"], c:0, e:"Os dois trocam de lugar num passo só."}]},

{id:"pn9", t:"Testes a fundo",
h:`<p>Programador profissional escreve <b>funções de teste</b>: uma função cheia de <code>assert</code> que confere outra função. Se todos passam, mostra uma mensagem; se um falha, o Python para e diz qual.</p>
<pre>def dano(forca, defesa):
    return max(0, forca - defesa)

def testar_dano():
    assert dano(10, 3) == 7
    assert dano(3, 10) == 0, "dano nunca é negativo"
    assert dano(5, 5) == 0

testar_dano()
print("Todos os testes passaram!")</pre>
<div class="ideia"><b>Onde os bugs se escondem:</b> na <b>beirada</b>. Teste o zero, o número exatamente no limite (99 e 100), a lista vazia. A mensagem depois da vírgula no assert ajuda a entender o que falhou.</div>`,
ex:{d:`A função <code>nivel(xp)</code> já vem pronta, mas tem um bug: o nível devia ser <b>1 + um nível a cada 100 de xp</b> (0 a 99 é nível 1; 100 a 199, nível 2; 250, nível 3). Escreva <code>testar_nivel()</code> com pelo menos <b>4 asserts</b>, rode para ver o teste falhar, ache o bug e conserte. No fim deve aparecer <code>Todos os testes passaram!</code>`,
 py:{c:`def nivel(xp):\n    return xp // 100\n\ndef testar_nivel():\n    assert nivel(0) == 1\n\ntestar_nivel()\nprint("Todos os testes passaram!")`, r:`def nivel(xp):\n    return xp // 100 + 1\n\ndef testar_nivel():\n    assert nivel(0) == 1\n    assert nivel(99) == 1\n    assert nivel(100) == 2\n    assert nivel(250) == 3\n\ntestar_nivel()\nprint("Todos os testes passaram!")`, dica:`O teste nivel(0) == 1 vai falhar primeiro. Falta somar 1 na conta.`},
 tem:["Todos os testes passaram!"], fn:[{py:"nivel", casos:[[[0],1],[[99],1],[[100],2],[[250],3],[[1000],11]]}], cod:[/(assert[\s\S]*){4}/, /def\s+testar_nivel/]},
q:[{p:"Por que testar os casos da beirada, como <code>nivel(99)</code> e <code>nivel(100)</code>?", o:["É onde os bugs mais se escondem","Porque são números redondos","Não precisa"], c:0, e:"Um < trocado por <= aparece justo na beirada."},
 {p:"Em <code>assert x == 3, \"mensagem\"</code>, quando a mensagem aparece?", o:["Quando o assert falha","Sempre","Nunca"], c:0, e:"Ela explica o que deu errado."}]},

{id:"pn10", t:"Projeto: desviar das pedras", tela:1, setas:1, anim:1,
h:`<p>Projeto de jogo na tela de pixels: pedras caem do céu e o herói, na última linha, anda para os lados para desviar. As partes do jogo viram <b>funções pequenas</b>, que dá para testar sozinhas:</p>
<ul><li><code>cair(pedras)</code>: recebe a lista de pedras (tuplas <code>(x, y)</code>) e devolve uma lista nova com cada pedra uma linha mais para baixo, jogando fora as que passaram do fim da tela (y maior que 15);</li><li><code>colidiu(heroi_x, pedras)</code>: devolve <code>True</code> se alguma pedra está na linha do herói (<code>y == 15</code>) e no mesmo <code>x</code> que ele.</li></ul>
<p>O resto (as setas, o desenho, sortear pedras novas) já vem pronto. Leia o código: você conhece cada pedaço.</p>`,
ex:{d:`Complete as funções <code>cair</code> e <code>colidiu</code>. A escola testa as duas e roda o jogo. Depois jogue com as setas!`,
 py:{c:`import random\n\nheroi = {"x": 7}\npedras = []\nestado = {"perdeu": False, "pontos": 0}\n\ndef cair(pedras):\n    # devolva uma lista nova: cada pedra com y + 1, sem as que passaram de 15\n    return pedras\n\ndef colidiu(heroi_x, pedras):\n    # True se alguma pedra está em (heroi_x, 15)\n    return False\n\ndef apertou(tecla):\n    if tecla == "esquerda":\n        heroi["x"] = max(0, heroi["x"] - 1)\n    if tecla == "direita":\n        heroi["x"] = min(15, heroi["x"] + 1)\n\ndef quadro():\n    global pedras\n    if estado["perdeu"]:\n        return\n    if random.randint(1, 3) == 1:\n        pedras.append((random.randint(0, 15), 0))\n    pedras = cair(pedras)\n    if colidiu(heroi["x"], pedras):\n        estado["perdeu"] = True\n        print(f"Ai! Pontos: {estado['pontos']}")\n    estado["pontos"] += 1\n    limpar()\n    for x, y in pedras:\n        pixel(x, y, "gray")\n    pixel(heroi["x"], 15, "red")\n\nquando_apertar(apertou)\na_cada_quadro(quadro)\n`, r:`import random\n\nheroi = {"x": 7}\npedras = []\nestado = {"perdeu": False, "pontos": 0}\n\ndef cair(pedras):\n    nova = []\n    for x, y in pedras:\n        if y + 1 <= 15:\n            nova.append((x, y + 1))\n    return nova\n\ndef colidiu(heroi_x, pedras):\n    for x, y in pedras:\n        if x == heroi_x and y == 15:\n            return True\n    return False\n\ndef apertou(tecla):\n    if tecla == "esquerda":\n        heroi["x"] = max(0, heroi["x"] - 1)\n    if tecla == "direita":\n        heroi["x"] = min(15, heroi["x"] + 1)\n\ndef quadro():\n    global pedras\n    if estado["perdeu"]:\n        return\n    if random.randint(1, 3) == 1:\n        pedras.append((random.randint(0, 15), 0))\n    pedras = cair(pedras)\n    if colidiu(heroi["x"], pedras):\n        estado["perdeu"] = True\n        print(f"Ai! Pontos: {estado['pontos']}")\n    estado["pontos"] += 1\n    limpar()\n    for x, y in pedras:\n        pixel(x, y, "gray")\n    pixel(heroi["x"], 15, "red")\n\nquando_apertar(apertou)\na_cada_quadro(quadro)\n`, dica:`No cair: nova = [], um for x, y in pedras: e nova.append((x, y + 1)) só se y + 1 <= 15. No colidiu: um for que devolve True se x == heroi_x and y == 15.`},
 fim:{py:`[cair([(3, 0), (5, 15), (1, 14)]), colidiu(4, [(4, 15), (1, 3)]), colidiu(4, [(4, 14)]), colidiu(2, [])] if callable(globals().get("cair")) and callable(globals().get("colidiu")) else None`}, espera:[[[3,1],[1,15]],true,false,false], cod:[/quando_apertar/, /a_cada_quadro/]},
q:[{p:"Por que <code>cair</code> devolve uma lista nova em vez de mexer na lista que entrou?", o:["Fica mais fácil de testar e não estraga a lista de quem chamou","Porque tupla não pode estar em lista","Para o jogo ficar lento"], c:0, e:"Função que só recebe e devolve é a mais fácil de testar."},
 {p:"Em <code>for x, y in pedras:</code>, o que acontece com cada tupla?", o:["Ela é desempacotada: x pega a primeira parte e y a segunda","Ela é apagada","Ela vira um dicionário"], c:0, e:"Desempacotar tuplas, do 2º ano."}]}
];

/* ---------- OS CURSOS ---------- */
const ESCOLA_CURSOS = [
{id:"fund", nome:"Fundamentos", sub:"O 1º ano de todos os cursos.", lang:"ambas",
 ensina:"As ideias que valem para qualquer linguagem: variáveis, tipos, contas, decisões, repetição, listas, funções e objetos. Cada aula mostra o exemplo em TypeScript, Python, Java e C++, e você escreve o exercício na que escolher.",
 anos:[{n:1, nome:"Fundamentos", ensina:"O ano que vale para todas as linguagens. É obrigatório: os outros cursos abrem depois dele.", bims:[
  {nome:"As primeiras peças", ensina:"Mostrar mensagens, comentários, variáveis, tipos, contas, textos com variáveis e como ler um erro.", aulas:["f1","f2","f3","f4","f5","f6","f7"], praticas:["fp1-1","fp1-2","fp1-3","fp1-4"], banco:FUND_BANCO[0]},
  {nome:"Decisões", ensina:"if e else, comparações, e/ou/não, vários caminhos, blocos e como pensar antes de escrever.", aulas:["f8","f9","f10","f11","f12","f13"], praticas:["fp2-1","fp2-2","fp2-3","fp2-4"], banco:FUND_BANCO[1]},
  {nome:"Repetição e listas", ensina:"while, for, listas, passar por uma lista, somar, achar o maior, contar e filtrar.", aulas:["f14","f15","f16","f17","f18","f19"], praticas:["fp3-1","fp3-2","fp3-3","fp3-4"], banco:FUND_BANCO[2]},
  {nome:"Funções e objetos", ensina:"Funções, return, objetos e dicionários, listas de objetos, quebrar um problema em funções e um projeto de luta.", aulas:["f20","f21","f22","f23","f24","f25"], praticas:["fp4-1","fp4-2","fp4-3","fp4-4"], banco:FUND_BANCO[3]}
 ]}]},
{id:"ts", nome:"TypeScript", sub:"A linguagem do Coliseu das IAs e da internet.", lang:"js",
 ensina:"Do jogo na tela até ler o código de verdade do Coliseu: pixels, animação, atalhos do jogo, colisão, TypeScript, React, save, som, 3D e como revisar o que a IA escreve.",
 anos:[
 {n:2, nome:"O jogo na tela", ensina:"A tela de pixels, animação, as setas, os atalhos que o Coliseu usa em todo arquivo, a física do jogo, arquivos, tipos e testes.", bims:[
  {nome:"A tela de pixels", ensina:"Desenhar pixels, pixel art com uma lista de textos, animação e controlar com as setas.", aulas:["js9","js10","js11","js12"], praticas:["tp1-1","tp1-2","tp1-3"], banco:TS_BANCO[0]},
  {nome:"Atalhos do jogo", ensina:"Função seta e o ?, map/filter/find, copiar objetos com os três pontinhos e limites com Math.min e Math.max.", aulas:["js14","js15","js16","js17"], praticas:["tp2-1","tp2-2","tp2-3"], banco:TS_BANCO[1]},
  {nome:"O jogo se mexe", ensina:"A conta do dano, o laço do jogo com gravidade e pulo, e colisão entre retângulos.", aulas:["js18","js19","js20"], praticas:["tp3-1","tp3-2","tp3-3"], banco:TS_BANCO[2], extras:["xts1"]},
  {nome:"Organizar e conferir", ensina:"Arquivos que conversam (import e export), TypeScript de verdade, esperar sem travar, testes e caça aos bugs.", aulas:["js21","js22","js26","js27","js28"], praticas:["tp4-1","tp4-2","tp4-3"], banco:TS_BANCO[3], extras:["xts2"]}
 ]},
 {n:3, nome:"Telas, save, som e 3D", ensina:"Telas em React, Git, o save que nunca se perde, sons, estados, uma IA que persegue e o mundo em 3D.", bims:[
  {nome:"Telas em React", ensina:"Componentes, estado e listas de botões em React.", aulas:["js23","js24","js25"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Git e o save", ensina:"Git, salvar o jogo e nunca perder o save.", aulas:["js29","js30","js31"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Som, estados e IA", ensina:"Sons feitos de números, estados do gladiador e um inimigo que persegue.", aulas:["js32","js33","js34"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"O mundo em 3D", ensina:"Três direções, um Coliseu de blocos, a câmera que gira, publicar o site e o projeto final.", aulas:["js35","js36","js37","js38","js39"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."}
 ]},
 {n:4, nome:"Programar com IA e o jogo de verdade", ensina:"Ler código que você não escreveu, erros de verdade, os bugs da IA, conferir, ler um diff, pedir bem e as aulas de campo no código do Coliseu.", bims:[
  {nome:"Ler código e erros", ensina:"Ler código dos outros, seguir um nome pelo projeto, mensagens de erro de verdade e os bugs que a IA costuma criar.", aulas:["js40","js41","js42","js43"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Conferir o que a IA faz", ensina:"Conferir sem confiar, ler um diff, pedir bem e o console.log detetive.", aulas:["js44","js45","js46","js47"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Projetos e o jogo de verdade", ensina:"Ler um pedaço do Coliseu, o revisor de código e as primeiras aulas de campo: a luta e as telas do jogo.", aulas:["js48","js49","v1","v2","v3","v4","v5","v6"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas das aulas e das visitas."},
  {nome:"Aulas de campo no Coliseu", ensina:"Visitas aos arquivos de verdade do jogo: o save, a cidade 3D, os sons, os testes, a História e a publicação.", aulas:["v7","v8","v9","v10","v11","v12","v13","v14","v15","v16"], construcao:"Prática e exercícios de código próprios: em construção. A prova usa as perguntas das visitas."}
 ]}
 ]},
{id:"py", nome:"Python", sub:"Python de verdade, rodando dentro do navegador.", lang:"py",
 ensina:"A linguagem mais usada para aprender, para ciência e para IA: input, listas a fundo, dicionários, módulos, save em JSON, classes, a tela de pixels, arquivos, recursão, busca, ordenação e testes.",
 anos:[
 {n:2, nome:"O jeito do Python", ensina:"input, indentação, listas e dicionários a fundo, tuplas, list comprehension, módulos, erros, o save em JSON e classes.", bims:[
  {nome:"O jeito do Python", ensina:"input, a indentação obrigatória, listas a fundo e laços em listas e dicionários.", aulas:["py5","py8","py14","py17"], praticas:["pp1-1","pp1-2","pp1-3"], banco:PY_BANCO[0]},
  {nome:"Dicionários e tuplas", ensina:"Dicionários, tuplas, list comprehension e valores padrão.", aulas:["py15","py16","py18","py19"], praticas:["pp2-1","pp2-2","pp2-3"], banco:PY_BANCO[1]},
  {nome:"Módulos, erros e save", ensina:"random e math, try e except, o save em JSON e um projeto de ranking e loja.", aulas:["py20","py21","py22","py23"], praticas:["pp3-1","pp3-2","pp3-3"], banco:PY_BANCO[2]},
  {nome:"Objetos", ensina:"Classes, herança, estados e testes com assert.", aulas:["py24","py25","py26","py31"], praticas:["pp4-1","pp4-2","pp4-3"], banco:PY_BANCO[3]}
 ]},
 {n:3, nome:"Tela, arquivos e recursão", ensina:"A tela de pixels em Python, arquivos e JSON, classes a fundo e recursão.", bims:[
  {nome:"A tela de pixels", ensina:"Desenhar, pixel art, animação e um mini jogo com as setas.", aulas:["py27","py28","py29","py30"], construcao:"Prática e banco de prova próprios: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Arquivos e JSON", ensina:"Escrever e ler arquivos e o save num arquivo JSON.", aulas:["pn1","pn2"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Classes a fundo", ensina:"__str__, métodos e herança com super().", aulas:["pn3","pn4"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Recursão", ensina:"A função que chama ela mesma, com números e com listas.", aulas:["pn5","pn6"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e os exercícios das aulas."}
 ]},
 {n:4, nome:"Algoritmos, testes e projeto", ensina:"Buscar e ordenar, testes a fundo, um projeto de jogo e JavaScript e Python lado a lado.", bims:[
  {nome:"Buscar e ordenar", ensina:"Busca linear, busca binária e bubble sort.", aulas:["pn7","pn8"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e os exercícios das aulas."},
  {nome:"Testes a fundo", ensina:"Funções de teste e os casos da beirada.", aulas:["pn9"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e o exercício da aula."},
  {nome:"Projeto de jogo", ensina:"Um jogo de desviar das pedras, feito de funções pequenas e testadas.", aulas:["pn10"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas e o exercício da aula."},
  {nome:"Duas linguagens", ensina:"JavaScript e Python lado a lado.", aulas:["py32"], construcao:"Mais aulas, prática e banco de prova: em construção. A prova usa as perguntas da aula."}
 ]}
 ]},
{id:"java", nome:"Java", breve:true, sub:"A linguagem dos aplicativos Android e de muitos sistemas grandes.",
 ensina:"As mesmas ideias dos Fundamentos, com tipos escritos em tudo e classes desde o começo.",
 anos:[{n:2, nome:"Java: as peças com tipos", bims:[{nome:"Tipos e o main"},{nome:"Decisões e laços em Java"},{nome:"Arrays e ArrayList"},{nome:"Métodos"}]},
       {n:3, nome:"Java: objetos", bims:[{nome:"Classes"},{nome:"Herança e interfaces"},{nome:"Coleções"},{nome:"Projeto"}]}]},
{id:"cpp", nome:"C++", breve:true, sub:"A linguagem dos motores de jogos e de coisas muito rápidas.",
 ensina:"As mesmas ideias dos Fundamentos, mais perto da máquina: tipos, memória e velocidade.",
 anos:[{n:2, nome:"C++: as peças", bims:[{nome:"Tipos e cout"},{nome:"Decisões e laços em C++"},{nome:"Vetores"},{nome:"Funções"}]},
       {n:3, nome:"C++: mais perto da máquina", bims:[{nome:"Structs e classes"},{nome:"Referências e ponteiros"},{nome:"A biblioteca padrão"},{nome:"Projeto"}]}]}
];
