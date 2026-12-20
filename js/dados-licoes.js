const L = [
/* ================= PARTE 1 ================= */
{t:"O computador obedece",
h:`<p>Programar é escrever <b>ordens</b> para o computador. Ele não pensa sozinho: faz exatamente o que está escrito, uma linha de cada vez, de cima para baixo.</p>
<p>A primeira ordem que todo programador aprende é <code>console.log</code>. Ela mostra uma mensagem na caixa preta de baixo, a <b>saída</b>.</p>
<pre>console.log("Olá, Roma!");</pre>
<p>O texto fica entre <b>aspas</b> para o computador saber que aquilo é uma mensagem, e não uma ordem. O <code>;</code> no fim é como o ponto final da frase.</p>
<div class="ideia"><b>Experimente:</b> aperte RODAR. Depois troque a mensagem e rode de novo. Tire uma das aspas de propósito e veja o erro: ler erros é metade do trabalho de um programador.</div>`,
c:`console.log("Olá, Roma!");
console.log("Eu estou aprendendo a programar.");`,
d:`Mostre três linhas com <code>console.log</code>: o seu nome, a frase <code>Eu vou fazer um jogo</code> e <code>Ave, Coliseu!</code>`,
dica:`Escreva três linhas, cada uma com console.log("...");`,
r:`console.log("Lucas");
console.log("Eu vou fazer um jogo");
console.log("Ave, Coliseu!");`,
ok:x=>x.out.length>=3&&x.out.some(s=>/coliseu/i.test(s))&&x.out.some(s=>/jogo/i.test(s))},

{t:"Variáveis: caixinhas com nome",
h:`<p>Um jogo precisa <b>lembrar</b> das coisas: o nome do herói, quanta vida ele tem, quantas moedas. Para isso existem as <b>variáveis</b>: caixinhas com um nome escrito do lado de fora e uma coisa guardada dentro.</p>
<pre>let nome = "Cassius";
let vida = 100;
console.log(nome);
console.log(vida);</pre>
<p><code>let</code> quer dizer "crie uma caixinha". O <code>=</code> aqui <b>não</b> é "igual" da matemática: quer dizer <b>"guarde isto aqui dentro"</b>.</p>
<p>Repare: <code>console.log(nome)</code> sem aspas mostra o que está <b>dentro</b> da caixinha (Cassius). Com aspas, <code>console.log("nome")</code> mostraria a palavra nome mesmo.</p>
<div class="ideia"><b>Regras dos nomes:</b> sem espaço e sem acento, e não pode começar com número. Para nomes com duas palavras, junte e use maiúscula: <code>vidaMaxima</code>.</div>`,
c:`let nome = "Cassius";
let vida = 100;
console.log(nome);
console.log(vida);`,
d:`Crie uma variável <code>heroi</code> com o texto <code>"Helios"</code> e uma variável <code>forca</code> com o número <code>12</code>. Mostre as duas.`,
dica:`Número não leva aspas: let forca = 12;`,
r:`let heroi = "Helios";
let forca = 12;
console.log(heroi);
console.log(forca);`,
ok:x=>/let\s+heroi\b/.test(x.code)&&/let\s+forca\b/.test(x.code)&&x.out.includes("Helios")&&x.out.includes("12")},

{t:"Contas: a vida diminui",
h:`<p>O computador é ótimo em contas. Os sinais são: <code>+</code> somar, <code>-</code> diminuir, <code>*</code> multiplicar (não é x!) e <code>/</code> dividir.</p>
<pre>let vida = 100;
vida = vida - 25;
console.log(vida); // 75</pre>
<p>A linha <code>vida = vida - 25</code> parece estranha, mas leia assim: <b>"pegue o que tem na caixinha vida, tire 25, e guarde de volta na caixinha vida"</b>. É assim que um golpe tira vida no Coliseu.</p>
<p>Tudo que vem depois de <code>//</code> é um <b>comentário</b>: um bilhete para pessoas. O computador ignora.</p>
<div class="ideia"><b>Atalho:</b> <code>vida -= 25</code> é o mesmo que <code>vida = vida - 25</code>. E <code>moedas += 1</code> soma 1.</div>`,
c:`let vida = 100;
vida = vida - 25;
console.log(vida);

let moedas = 3 * 10;
console.log(moedas);`,
d:`Cassius tem <code>100</code> de vida e leva <b>3 golpes</b> de <code>15</code>. Faça as contas com código (uma linha por golpe ou uma conta só) e mostre a vida que sobrou. Não vale escrever a resposta direto!`,
dica:`Comece com let vida = 100; e depois tire 15 três vezes.`,
r:`let vida = 100;
vida = vida - 15;
vida = vida - 15;
vida = vida - 15;
console.log(vida);`,
ok:x=>x.out.includes("55")&&/15/.test(x.code)&&!/55/.test(x.code)},

{t:"Textos juntos",
h:`<p>Dá para <b>juntar</b> textos com <code>+</code>. Quando você junta texto com número, o número vira texto.</p>
<pre>let nome = "Cassius";
let vida = 100;
console.log(nome + " tem " + vida + " de vida");</pre>
<p>Cuidado com os espaços: eles ficam <b>dentro</b> das aspas. Sem eles sairia <code>Cassiustem100de vida</code>.</p>
<p>Tem um jeito mais fácil: a <b>crase</b> (\`). Dentro dela, o que estiver em <code>\${ }</code> é trocado pelo valor da variável:</p>
<pre>console.log(\`\${nome} tem \${vida} de vida\`);</pre>`,
c:`let nome = "Cassius";
let vida = 100;
console.log(nome + " tem " + vida + " de vida");
console.log(\`\${nome} tem \${vida} de vida\`);`,
d:`Crie as variáveis <code>nome</code> com <code>"Octavius"</code> e <code>vida</code> com <code>80</code>, e mostre exatamente: <code>Octavius tem 80 de vida</code> usando as variáveis.`,
dica:`Copie a linha do exemplo e só troque o que tem dentro das variáveis.`,
r:`let nome = "Octavius";
let vida = 80;
console.log(\`\${nome} tem \${vida} de vida\`);`,
ok:x=>x.out.includes("Octavius tem 80 de vida")&&/let\s+\w+\s*=\s*80/.test(x.code)},

{t:"Decisões: se... senão...",
h:`<p>Jogos decidem coisas o tempo todo: o golpe acertou? O herói perdeu? Para isso existe o <code>if</code> (se) e o <code>else</code> (senão).</p>
<pre>let vida = 30;
if (vida &lt;= 0) {
  console.log("Derrotado!");
} else {
  console.log("Ainda de pé!");
}</pre>
<p>Dentro dos parênteses vai uma <b>pergunta</b> que só pode ter resposta sim ou não. O que está entre as <b>chaves</b> <code>{ }</code> só acontece se a resposta for sim.</p>
<div class="ideia"><b>Perguntas:</b> <code>&gt;</code> maior, <code>&lt;</code> menor, <code>&gt;=</code> maior ou igual, <code>&lt;=</code> menor ou igual, <code>===</code> é igual (três sinais!), <code>!==</code> é diferente. Juntar perguntas: <code>&amp;&amp;</code> (e), <code>||</code> (ou).</div>`,
c:`let vida = 30;
if (vida <= 0) {
  console.log("Derrotado!");
} else {
  console.log("Ainda de pé!");
}`,
d:`Faça um código com <code>let moedas = 25;</code> que mostre <code>Pode comprar a espada!</code> se tiver <b>20 moedas ou mais</b>, e <code>Faltam moedas.</code> se não tiver. Depois mude para 10 moedas e veja a outra mensagem.`,
dica:`A pergunta é moedas >= 20`,
r:`let moedas = 25;
if (moedas >= 20) {
  console.log("Pode comprar a espada!");
} else {
  console.log("Faltam moedas.");
}`,
ok:x=>/if\s*\(/.test(x.code)&&/else/.test(x.code)&&/>=\s*20/.test(x.code)&&x.out.some(s=>/espada|faltam/i.test(s))},

{t:"Repetir sem cansar",
h:`<p>Imagine escrever 100 linhas iguais. O computador não se cansa: o <code>for</code> repete uma coisa quantas vezes você quiser.</p>
<pre>for (let i = 1; i &lt;= 3; i++) {
  console.log("Golpe " + i);
}</pre>
<p>Tem três partes, separadas por <code>;</code>:</p>
<p><b>1.</b> <code>let i = 1</code>: comece contando do 1.<br><b>2.</b> <code>i &lt;= 3</code>: continue enquanto i for até 3.<br><b>3.</b> <code>i++</code>: depois de cada volta, some 1 no i.</p>
<p>Para contar para trás: comece grande e use <code>i--</code> (tirar 1) e <code>i &gt;= 1</code>.</p>
<div class="ideia"><b>Cuidado:</b> se a pergunta nunca virar "não", o computador repete para sempre. Esta escola percebe e para o código para você.</div>`,
c:`for (let i = 1; i <= 3; i++) {
  console.log("Golpe " + i);
}`,
d:`Faça uma contagem regressiva de <code>10</code> até <code>1</code>, um número por linha, usando <code>for</code>, e depois mostre <code>LUTEM!</code>`,
dica:`for (let i = 10; i >= 1; i--) { ... } e o LUTEM! fica fora das chaves, depois delas.`,
r:`for (let i = 10; i >= 1; i--) {
  console.log(i);
}
console.log("LUTEM!");`,
ok:x=>/for\s*\(/.test(x.code)&&x.out[0]==="10"&&x.out[9]==="1"&&/LUTEM/.test(x.out[10]||"")},

{t:"Listas",
h:`<p>Uma variável guarda uma coisa. Uma <b>lista</b> guarda várias, em ordem, entre colchetes <code>[ ]</code>:</p>
<pre>let herois = ["Cassius", "Helios", "Octavius"];
console.log(herois[0]);     // Cassius
console.log(herois.length); // 3</pre>
<p>Cada coisa tem uma posição, e a contagem <b>começa no 0</b>. Então <code>herois[1]</code> é Helios. <code>.length</code> diz quantas coisas tem. <code>herois.push("Lívia")</code> coloca mais uma no fim.</p>
<p>Para passar por todos, use <code>for...of</code> ("para cada um de"):</p>
<pre>for (let h of herois) {
  console.log(h + " entra na arena");
}</pre>`,
c:`let herois = ["Cassius", "Helios", "Octavius"];
console.log(herois[0]);
console.log(herois.length);

for (let h of herois) {
  console.log(h + " entra na arena");
}`,
d:`Crie uma lista <code>inimigos</code> com <b>4</b> inimigos (invente os nomes), mostre cada um com <code>for...of</code> e, no fim, mostre <code>Total: 4</code> usando <code>.length</code>.`,
dica:`console.log("Total: " + inimigos.length);`,
r:`let inimigos = ["Lobo de Ferro", "Censor", "Arqueiro", "Leão Mecânico"];
for (let i of inimigos) {
  console.log(i);
}
console.log("Total: " + inimigos.length);`,
ok:x=>/for\s*\(\s*let\s+\w+\s+of/.test(x.code)&&/\.length/.test(x.code)&&x.out[x.out.length-1]==="Total: 4"},

{t:"Funções: suas próprias ordens",
h:`<p>Uma <b>função</b> é uma receita com nome. Você escreve uma vez e usa quantas vezes quiser. Ela pode receber coisas (entre parênteses) e devolver uma resposta com <code>return</code>.</p>
<pre>function golpe(vida, dano) {
  return vida - dano;
}

let v = golpe(100, 30);
console.log(v); // 70</pre>
<p>Quando você escreve <code>golpe(100, 30)</code>, o 100 entra no lugar de <code>vida</code> e o 30 no lugar de <code>dano</code>. O <code>return</code> manda o resultado de volta.</p>
<div class="ideia"><b>Por que isso é bom:</b> se um dia você quiser que todo golpe tire 10% a mais, muda só dentro da função, e o jogo inteiro muda junto.</div>`,
c:`function golpe(vida, dano) {
  return vida - dano;
}

let v = golpe(100, 30);
console.log(v);
console.log(golpe(50, 5));`,
d:`Crie uma função <code>dobro(n)</code> que devolve o número vezes 2. Mostre <code>dobro(21)</code>. A escola também vai testar a sua função com outros números.`,
dica:`function dobro(n) { return n * 2; }`,
r:`function dobro(n) {
  return n * 2;
}
console.log(dobro(21));`,
fim:`return typeof dobro==="function"?[dobro(7),dobro(-3)]:null;`,
ok:x=>x.out.includes("42")&&eq(x.ret,[14,-6])},

{t:"Objetos: um herói inteiro",
h:`<p>Um herói tem nome, vida, força... Em vez de muitas variáveis soltas, um <b>objeto</b> guarda tudo junto, com etiquetas, entre chaves:</p>
<pre>let heroi = {
  nome: "Cassius",
  vida: 100,
  forca: 12
};
heroi.vida = heroi.vida - 20;
console.log(heroi.nome + ": " + heroi.vida);</pre>
<p>Para pegar uma parte, use o <b>ponto</b>: <code>heroi.vida</code>. Para mudar, guarde de novo nela.</p>
<p>No Coliseu das IAs, cada gladiador e cada inimigo é um objeto assim, só que com muito mais etiquetas.</p>`,
c:`let heroi = {
  nome: "Cassius",
  vida: 100,
  forca: 12
};
heroi.vida = heroi.vida - 20;
console.log(heroi.nome + ": " + heroi.vida);`,
d:`Crie um objeto <code>inimigo</code> com <code>nome</code> e <code>vida</code>. Tire <code>30</code> da vida dele e mostre algo como <code>Censor: 70</code>.`,
dica:`inimigo.vida = inimigo.vida - 30;`,
r:`let inimigo = { nome: "Censor", vida: 100 };
inimigo.vida = inimigo.vida - 30;
console.log(inimigo.nome + ": " + inimigo.vida);`,
ok:x=>/let\s+inimigo\s*=\s*\{/.test(x.code)&&/inimigo\.vida/.test(x.code)&&/30/.test(x.code)&&x.out.some(s=>/:\s*-?\d+/.test(s))},

{t:"Desenhar pixels",
tela:1,
h:`<p>Agora a parte de jogo! Do lado do código aparece uma <b>tela de 16 por 16 pixels</b>. Para pintar um quadradinho, use a ordem <code>pixel(x, y, cor)</code> (ela foi feita para esta escola).</p>
<pre>pixel(0, 0, "red");    // canto de cima, à esquerda
pixel(15, 15, "gold"); // canto de baixo, à direita</pre>
<p><code>x</code> anda para a <b>direita</b> (de 0 a 15). <code>y</code> anda para <b>baixo</b> (de 0 a 15). É ao contrário da matemática da escola, mas quase toda tela de computador funciona assim.</p>
<p>Cores: em inglês (<code>"red"</code>, <code>"gold"</code>, <code>"white"</code>, <code>"skyblue"</code>) ou em código, como <code>"#a8321f"</code>.</p>
<div class="ideia"><b>Juntando com o for:</b> um <code>for</code> que vai de 0 a 15 desenha uma linha inteira com uma ordem só.</div>`,
c:`pixel(0, 0, "red");
pixel(15, 15, "gold");

for (let x = 4; x <= 11; x++) {
  pixel(x, 4, "skyblue");
}`,
d:`Desenhe uma <b>linha deitada de 16 pixels</b> no meio da tela (no <code>y = 8</code>), usando <code>for</code>.`,
dica:`for (let x = 0; x <= 15; x++) { pixel(x, 8, "white"); }`,
r:`for (let x = 0; x <= 15; x++) {
  pixel(x, 8, "white");
}`,
ok:x=>/for/.test(x.code)&&new Set(x.px.filter(p=>p.y===8).map(p=>p.x)).size===16},

{t:"Desenho de pixel art",
tela:1,
h:`<p>Pintar pixel por pixel cansa. Os jogos antigos (e o Coliseu das IAs) guardam o desenho como uma <b>lista de linhas de texto</b>, em que cada letra é uma cor:</p>
<pre>let desenho = [
  "..G..",
  ".GGG.",
  "..M..",
];</pre>
<p>Depois, dois <code>for</code>, um dentro do outro, passam por cada linha (<code>y</code>) e cada letra (<code>x</code>). <code>desenho[y][x]</code> pega a letra. Um <b>objeto</b> diz qual cor é cada letra, e o ponto <code>.</code> é transparente.</p>
<p>Rode o exemplo: é uma espada. Mude as letras e veja o desenho mudar.</p>`,
c:`let cores = { P: "#d9d9e3", C: "#8a5a2b", G: "gold" };
let desenho = [
  ".......P",
  "......PP",
  ".....PP.",
  "....PP..",
  "G..PP...",
  ".GPP....",
  "..C.....",
  ".C.G....",
];
for (let y = 0; y < desenho.length; y++) {
  for (let x = 0; x < desenho[y].length; x++) {
    let letra = desenho[y][x];
    if (letra !== ".") {
      pixel(x + 4, y + 4, cores[letra]);
    }
  }
}`,
d:`Desenhe o <b>seu próprio escudo</b> (ou outra coisa) com uma lista de linhas, com pelo menos <b>20 pixels</b> pintados e pelo menos <b>2 cores</b>.`,
dica:`Troque o desenho da espada por outro e coloque novas letras no objeto cores, por exemplo V: "#a8321f".`,
r:`let cores = { V: "#a8321f", O: "gold" };
let desenho = [
  ".OOOOOO.",
  "OVVVVVVO",
  "OVVOOVVO",
  "OVOOOOVO",
  "OVVOOVVO",
  ".OVVVVO.",
  "..OVVO..",
  "...OO...",
];
for (let y = 0; y < desenho.length; y++) {
  for (let x = 0; x < desenho[y].length; x++) {
    let letra = desenho[y][x];
    if (letra !== ".") pixel(x + 4, y + 4, cores[letra]);
  }
}`,
ok:x=>x.px.length>=20&&new Set(x.px.map(p=>String(p.c))).size>=2},

{t:"Animação",
tela:1,
h:`<p>Desenho animado é um monte de desenhos parados trocando bem rápido. Cada desenho se chama <b>quadro</b>. Nesta escola, <code>aCadaQuadro(funcao)</code> chama a sua função umas 10 vezes por segundo.</p>
<pre>let x = 0;
aCadaQuadro(function () {
  limpar();             // apaga a tela
  pixel(x, 8, "gold");  // desenha
  x = x + 1;            // anda um pouco
  if (x > 15) x = 0;    // saiu da tela? volta
});</pre>
<p>A receita de toda animação é sempre a mesma: <b>apagar, desenhar, mudar um pouquinho</b>. Repetir.</p>
<p>A variável <code>x</code> fica <b>fora</b> da função, porque ela precisa lembrar onde estava de um quadro para o outro.</p>`,
c:`let x = 0;
aCadaQuadro(function () {
  limpar();
  pixel(x, 8, "gold");
  x = x + 1;
  if (x > 15) x = 0;
});`,
d:`Faça uma bolinha que <b>cai</b> de cima para baixo (o <code>y</code> aumenta) e volta para o topo quando chega no fim.`,
dica:`Use let y = 0; e dentro da função pixel(8, y, "skyblue"); y = y + 1; if (y > 15) y = 0;`,
r:`let y = 0;
aCadaQuadro(function () {
  limpar();
  pixel(8, y, "skyblue");
  y = y + 1;
  if (y > 15) y = 0;
});`,
anim:1,
ok:x=>x.anim&&new Set(x.pxAll.filter(p=>p.x===x.pxAll[0]?.x).map(p=>p.y)).size>=6},

{t:"Controlar com as setas",
tela:1,setas:1,
h:`<p>Um jogo de verdade <b>escuta</b> o jogador. Nesta escola, <code>quandoApertar(funcao)</code> chama a sua função cada vez que alguém aperta uma seta, e entrega o nome da seta: <code>"cima"</code>, <code>"baixo"</code>, <code>"esquerda"</code> ou <code>"direita"</code>.</p>
<pre>quandoApertar(function (seta) {
  if (seta === "direita") x = x + 1;
});</pre>
<p>O herói é só um <code>x</code> e um <code>y</code>. Apertar a seta muda os números; a animação desenha onde ele está agora. É assim que o Cassius anda pela cidade, só que em 3D.</p>
<div class="ideia"><b>Não sair da tela:</b> depois de mudar, confira. Se <code>x &lt; 0</code>, volte para 0. Se <code>x &gt; 15</code>, volte para 15. Isso se chama <b>colisão com a borda</b>.</div>`,
c:`let x = 8;
let y = 8;

quandoApertar(function (seta) {
  if (seta === "direita") x = x + 1;
  if (seta === "esquerda") x = x - 1;
});

aCadaQuadro(function () {
  limpar();
  pixel(x, y, "#a8321f");
});`,
d:`Faça o herói andar nas <b>4 direções</b> e <b>nunca sair da tela</b>.`,
dica:`Complete com cima (y - 1) e baixo (y + 1). Depois: if (x < 0) x = 0; if (x > 15) x = 15; e o mesmo para y.`,
r:`let x = 8;
let y = 8;

quandoApertar(function (seta) {
  if (seta === "direita") x = x + 1;
  if (seta === "esquerda") x = x - 1;
  if (seta === "cima") y = y - 1;
  if (seta === "baixo") y = y + 1;
  if (x < 0) x = 0;
  if (x > 15) x = 15;
  if (y < 0) y = 0;
  if (y > 15) y = 15;
});

aCadaQuadro(function () {
  limpar();
  pixel(x, y, "#a8321f");
});`,
ok:x=>/quandoApertar/.test(x.code)&&/"cima"|'cima'/.test(x.code)&&/"baixo"|'baixo'/.test(x.code)&&/<\s*0/.test(x.code)&&/>\s*15/.test(x.code)},

{t:"Projeto: luta no Coliseu",
h:`<p>Hora de juntar tudo: objetos, funções, <code>if</code>, repetição e sorte. <code>Math.random()</code> dá um número quebrado entre 0 e 1, diferente a cada vez. Com ele dá para sortear o dano:</p>
<pre>function sortear(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}</pre>
<p><code>while</code> é um irmão do <code>for</code>: repete <b>enquanto</b> a pergunta for sim. Aqui: enquanto os dois estiverem vivos, eles trocam golpes.</p>
<p>Rode várias vezes: cada luta sai diferente.</p>
<div class="ideia"><b>Você é o criador agora:</b> mude a força, dê mais vida a um, crie um golpe crítico (se o sorteio der 10, o dano dobra) ou uma defesa.</div>`,
c:`function sortear(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

let a = { nome: "Cassius", vida: 60, forca: 10 };
let b = { nome: "Lobo de Ferro", vida: 50, forca: 9 };

function atacar(quem, alvo) {
  let dano = sortear(1, quem.forca);
  alvo.vida = alvo.vida - dano;
  console.log(\`\${quem.nome} acerta \${dano}. \${alvo.nome} fica com \${alvo.vida}.\`);
}

let rodada = 1;
while (a.vida > 0 && b.vida > 0) {
  console.log("Rodada " + rodada);
  atacar(a, b);
  if (b.vida > 0) atacar(b, a);
  rodada++;
}

if (a.vida > 0) {
  console.log(a.nome + " venceu!");
} else {
  console.log(b.nome + " venceu!");
}`,
d:`Mude a luta do seu jeito: coloque um <b>golpe crítico</b>. Quando o dano sorteado for o maior possível (igual à força), ele dobra e aparece <code>CRÍTICO!</code>. A luta precisa terminar mostrando quem venceu.`,
dica:`Dentro de atacar, depois de sortear: if (dano === quem.forca) { dano = dano * 2; console.log("CRÍTICO!"); }`,
r:`function sortear(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

let a = { nome: "Cassius", vida: 60, forca: 10 };
let b = { nome: "Lobo de Ferro", vida: 50, forca: 9 };

function atacar(quem, alvo) {
  let dano = sortear(1, quem.forca);
  if (dano === quem.forca) {
    dano = dano * 2;
    console.log("CRÍTICO!");
  }
  alvo.vida = alvo.vida - dano;
  console.log(\`\${quem.nome} acerta \${dano}. \${alvo.nome} fica com \${alvo.vida}.\`);
}

let rodada = 1;
while (a.vida > 0 && b.vida > 0) {
  console.log("Rodada " + rodada);
  atacar(a, b);
  if (b.vida > 0) atacar(b, a);
  rodada++;
}

console.log((a.vida > 0 ? a.nome : b.nome) + " venceu!");`,
ok:x=>/CR[IÍ]TICO/.test(x.code)&&/\*\s*2|\+=\s*dano|dano\s*\+\s*dano/.test(x.code)&&x.out.some(s=>/venceu/i.test(s))},

/* ================= PARTE 2 ================= */
{t:"Atalhos: função seta e o ?",
h:`<p>Bem-vindo à <b>Parte 2</b>! Agora você vai aprender o jeito que o Coliseu das IAs é escrito de verdade. Primeiro, três atalhos que aparecem em quase todo arquivo do jogo.</p>
<p><b>1. const:</b> igual ao <code>let</code>, mas a caixinha <b>não pode trocar</b> de valor. O jogo usa <code>const</code> sempre que pode, para ninguém mudar sem querer.</p>
<p><b>2. Função seta (<code>=&gt;</code>):</b> um jeito curto de escrever função.</p>
<pre>function dobro(n) { return n * 2; }
// é o mesmo que:
const dobro = (n) =&gt; n * 2;</pre>
<p>Com uma linha só, o <code>return</code> é automático.</p>
<p><b>3. O <code>?</code> (ternário):</b> um <code>if</code> de uma linha que escolhe entre duas coisas.</p>
<pre>const texto = vida &gt; 0 ? "de pé" : "caiu";
// pergunta ? se sim : se não</pre>
<div class="ideia"><b>No jogo:</b> <code>const vivo = (h) =&gt; h.vida &gt; 0;</code> é uma função que responde se um herói está vivo.</div>`,
c:`const dobro = (n) => n * 2;
console.log(dobro(21));

const vida = 0;
const texto = vida > 0 ? "de pé" : "caiu";
console.log(texto);`,
d:`Crie <code>const metade = (n) =&gt; ...</code> que devolve a metade de um número, e <code>const situacao = (vida) =&gt; ...</code> que devolve <code>"de pé"</code> se a vida for maior que 0 e <code>"caiu"</code> se não. Use função seta e o <code>?</code>. A escola vai testar as duas.`,
dica:`const situacao = (vida) => vida > 0 ? "de pé" : "caiu";`,
r:`const metade = (n) => n / 2;
const situacao = (vida) => vida > 0 ? "de pé" : "caiu";
console.log(metade(10));
console.log(situacao(5));`,
fim:`return [typeof metade==="function"?metade(10):null, typeof situacao==="function"?situacao(5):null, typeof situacao==="function"?situacao(0):null];`,
ok:x=>/=>/.test(x.code)&&/\?/.test(x.code)&&eq(x.ret,[5,"de pé","caiu"])},

{t:"Mexer na lista inteira",
h:`<p>Com <code>for</code> dá para fazer tudo com listas, mas o jogo usa três ajudantes que deixam o código bem mais curto. Todos recebem uma <b>função seta</b> que diz o que fazer com cada item:</p>
<pre>const vivos = inimigos.filter((i) =&gt; i.vida &gt; 0); // filtra: só os que passam na pergunta
const nomes = inimigos.map((i) =&gt; i.nome);        // transforma: cada item vira outra coisa
const forte = inimigos.find((i) =&gt; i.forca &gt; 10); // acha: o primeiro que passa</pre>
<p><code>filter</code> devolve uma lista menor. <code>map</code> devolve uma lista do mesmo tamanho. <code>find</code> devolve um item só (ou <code>undefined</code>, se ninguém passar).</p>
<p>E <code>lista.join(", ")</code> junta tudo num texto, separado por vírgula.</p>
<div class="ideia"><b>Dá para encadear:</b> <code>inimigos.filter(...).map(...)</code> filtra e depois transforma, numa linha só.</div>`,
c:`const inimigos = [
  { nome: "Lobo de Ferro", vida: 0, forca: 8 },
  { nome: "Censor", vida: 40, forca: 14 },
  { nome: "Arqueiro", vida: 25, forca: 6 },
  { nome: "Leão Mecânico", vida: 0, forca: 20 },
];

const nomes = inimigos.map((i) => i.nome);
console.log(nomes.join(", "));`,
d:`Com a lista <code>inimigos</code>, mostre <b>só os nomes dos que estão vivos</b>, separados por vírgula (deve dar <code>Censor, Arqueiro</code>). Depois mostre o nome do <b>primeiro com força maior que 10</b>. Use <code>filter</code>, <code>map</code> e <code>find</code>.`,
dica:`inimigos.filter((i) => i.vida > 0).map((i) => i.nome).join(", ")  e  inimigos.find((i) => i.forca > 10).nome`,
r:`const inimigos = [
  { nome: "Lobo de Ferro", vida: 0, forca: 8 },
  { nome: "Censor", vida: 40, forca: 14 },
  { nome: "Arqueiro", vida: 25, forca: 6 },
  { nome: "Leão Mecânico", vida: 0, forca: 20 },
];

const vivos = inimigos.filter((i) => i.vida > 0).map((i) => i.nome);
console.log(vivos.join(", "));
console.log(inimigos.find((i) => i.forca > 10).nome);`,
ok:x=>/\.filter\(/.test(x.code)&&/\.map\(/.test(x.code)&&/\.find\(/.test(x.code)&&x.out.includes("Censor, Arqueiro")&&x.out.includes("Censor")},

{t:"Copiar e mudar: os três pontinhos",
h:`<p>No Coliseu, quase nunca se muda um objeto direto. Em vez disso, o jogo faz uma <b>cópia com a mudança</b>. Parece mais trabalho, mas evita bugs: quem estava olhando o objeto antigo não leva susto, e o React (lição 24) só percebe que algo mudou se for um objeto novo.</p>
<p>Os <b>três pontinhos</b> <code>...</code> espalham tudo de um objeto dentro de outro:</p>
<pre>const heroi = { nome: "Cassius", vida: 100 };
const ferido = { ...heroi, vida: heroi.vida - 10 };
// ferido = { nome: "Cassius", vida: 90 }
// heroi continua com 100</pre>
<p>Funciona com listas também: <code>const mais = [...lista, "novo"]</code>.</p>
<p>E dá para <b>desmontar</b> um objeto em caixinhas: <code>const { nome, vida } = heroi;</code> cria as variáveis <code>nome</code> e <code>vida</code> de uma vez.</p>`,
c:`const heroi = { nome: "Cassius", vida: 100 };
const ferido = { ...heroi, vida: heroi.vida - 10 };
console.log(heroi.vida);
console.log(ferido.vida);

const { nome, vida } = ferido;
console.log(nome + " " + vida);`,
d:`Crie a função <code>curarHeroi(h, qtd)</code> que devolve um <b>herói novo</b> com a vida somada, <b>sem mudar</b> o herói que entrou. A escola vai conferir se o original continua igual.`,
dica:`const curarHeroi = (h, qtd) => ({ ...h, vida: h.vida + qtd });  (os parênteses em volta das chaves dizem que é um objeto, e não o corpo da função)`,
r:`const curarHeroi = (h, qtd) => ({ ...h, vida: h.vida + qtd });

const helios = { nome: "Helios", vida: 50 };
const curado = curarHeroi(helios, 20);
console.log(helios.vida, curado.vida);`,
fim:`if(typeof curarHeroi!=="function")return null;const h={nome:"X",vida:10};const n=curarHeroi(h,5);return [h.vida,n&&n.vida,n&&n.nome,h===n];`,
ok:x=>/\.\.\./.test(x.code)&&eq(x.ret,[10,15,"X",false])},

{t:"Limites: o fôlego",
h:`<p>No Coliseu, correr gasta <b>fôlego</b> e ficar parado recupera. Mas o fôlego nunca pode ficar negativo nem passar do máximo. Toda barra do jogo (vida, fôlego, ânimo) tem esse cuidado.</p>
<p>Dois ajudantes resolvem isso: <code>Math.min(a, b)</code> devolve o <b>menor</b> e <code>Math.max(a, b)</code> devolve o <b>maior</b>.</p>
<pre>Math.max(0, -5)   // 0  (nunca menos que 0)
Math.min(10, 14)  // 10 (nunca mais que 10)</pre>
<p>Juntando os dois, você <b>prende</b> um número entre um mínimo e um máximo. Programadores chamam isso de "clamp" (grampo):</p>
<pre>const limitar = (v, min, max) =&gt; Math.min(max, Math.max(min, v));</pre>`,
c:`const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

console.log(limitar(15, 0, 10));
console.log(limitar(-3, 0, 10));
console.log(limitar(7, 0, 10));`,
d:`Usando <code>limitar</code>, crie <code>passo(folego, correndo)</code>: se estiver correndo, gasta <code>2</code>; se não, recupera <code>1</code>. O resultado fica sempre entre <code>0</code> e <code>10</code>. A escola testa vários casos.`,
dica:`const passo = (folego, correndo) => limitar(correndo ? folego - 2 : folego + 1, 0, 10);`,
r:`const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
const passo = (folego, correndo) => limitar(correndo ? folego - 2 : folego + 1, 0, 10);

console.log(passo(5, true));
console.log(passo(10, false));`,
fim:`if(typeof passo!=="function")return null;return [passo(1,true),passo(10,false),passo(5,true),passo(5,false),passo(0,true)];`,
ok:x=>eq(x.ret,[0,10,3,6,0])},

{t:"A conta do dano",
h:`<p>Toda luta do Coliseu passa por uma função que calcula o dano. A de verdade tem muitos detalhes (tipo de golpe, ânimo, equipamento), mas a ideia é esta:</p>
<p><b>1.</b> O dano começa como <code>forca - defesa</code>.<br><b>2.</b> Nunca menos que <code>1</code>: todo golpe que acerta dói um pouquinho.<br><b>3.</b> Se for <b>crítico</b>, dobra.<br><b>4.</b> Se o alvo estava <b>defendendo</b>, cai pela metade, arredondando para cima.</p>
<p>Arredondar: <code>Math.ceil(3.5)</code> dá 4 (para cima), <code>Math.floor(3.5)</code> dá 3 (para baixo) e <code>Math.round</code> vai para o mais perto.</p>
<div class="ideia"><b>Por que uma função só:</b> se o golpe do Cassius, a flecha do Arqueiro e a mordida do Lobo usam a mesma conta, consertar a conta conserta todos de uma vez.</div>`,
c:`function calcularDano(forca, defesa, critico, defendendo) {
  let dano = forca - defesa;
  // complete as regras aqui
  return dano;
}

console.log(calcularDano(10, 3, false, false)); // 7
console.log(calcularDano(10, 3, true, false));  // 14
console.log(calcularDano(10, 3, false, true));  // 4
console.log(calcularDano(2, 5, false, false));  // 1`,
d:`Complete <code>calcularDano</code> com as 4 regras, nessa ordem. Os comentários mostram o que cada linha deve dar. A escola ainda testa uns casos escondidos.`,
dica:`Depois da primeira linha: dano = Math.max(1, dano); if (critico) dano = dano * 2; if (defendendo) dano = Math.ceil(dano / 2);`,
r:`function calcularDano(forca, defesa, critico, defendendo) {
  let dano = forca - defesa;
  dano = Math.max(1, dano);
  if (critico) dano = dano * 2;
  if (defendendo) dano = Math.ceil(dano / 2);
  return dano;
}

console.log(calcularDano(10, 3, false, false));
console.log(calcularDano(10, 3, true, false));
console.log(calcularDano(10, 3, false, true));
console.log(calcularDano(2, 5, false, false));`,
fim:`if(typeof calcularDano!=="function")return null;return [calcularDano(10,3,false,false),calcularDano(10,3,true,false),calcularDano(10,3,false,true),calcularDano(2,5,false,false),calcularDano(10,3,true,true),calcularDano(2,5,true,true)];`,
ok:x=>eq(x.ret,[7,14,4,1,7,1])},

{t:"O laço do jogo e o pulo",
tela:1,
h:`<p>Todo jogo tem um <b>laço</b>: muitas vezes por segundo ele atualiza tudo e desenha de novo. O Coliseu faz isso umas 60 vezes por segundo.</p>
<p>Só que o computador nem sempre consegue a mesma velocidade. Por isso o jogo mede o tempo que passou desde o último quadro, o <code>dt</code> (de "delta tempo", em segundos), e move as coisas <b>por segundo</b>:</p>
<pre>y = y + velocidade * dt;</pre>
<p>Assim, num celular lento ou rápido, o herói anda a mesma distância. Nesta escola, <code>aCadaQuadro</code> entrega o <code>dt</code> para a sua função.</p>
<p>Para o <b>pulo</b> e a queda, o jogo usa uma velocidade que muda: a <b>gravidade</b> aumenta a velocidade para baixo a cada quadro (<code>vy</code> é a velocidade no y).</p>
<div class="ideia"><b>Quicar:</b> quando bate no chão, a velocidade vira para o outro lado (<code>vy = -vy</code>) e perde um pouco de força (vezes 0.7).</div>`,
c:`let y = 0;
let vy = 0;
const gravidade = 40;

aCadaQuadro(function (dt) {
  vy = vy + gravidade * dt;
  y = y + vy * dt;
  if (y > 15) {
    y = 15;
    vy = 0; // parou no chão
  }
  limpar();
  pixel(8, y, "gold");
});`,
d:`Faça a bolinha <b>quicar</b> no chão em vez de parar: quando passar do chão, a velocidade vira para cima e perde um pouco de força.`,
dica:`Troque vy = 0; por vy = -vy * 0.7;`,
r:`let y = 0;
let vy = 0;
const gravidade = 40;

aCadaQuadro(function (dt) {
  vy = vy + gravidade * dt;
  y = y + vy * dt;
  if (y > 15) {
    y = 15;
    vy = -vy * 0.7;
  }
  limpar();
  pixel(8, y, "gold");
});`,
anim:1,
ok:x=>{ if(!x.anim||!/dt/.test(x.code))return false; const ys=x.pxAll.map(p=>p.y); let desceu=false; for(let i=1;i<ys.length;i++){ if(ys[i]>ys[i-1]) desceu=true; if(desceu&&ys[i]<ys[i-1]&&ys[i-1]>=14) return true; } return false; }},

{t:"Colisão: encostou?",
tela:1,setas:1,
h:`<p>Para saber se a espada acertou o inimigo, o jogo imagina um <b>retângulo invisível</b> em volta de cada coisa (a "caixa de acerto", ou hitbox) e pergunta: <b>os dois retângulos estão encostando?</b></p>
<p>Cada retângulo tem <code>x</code>, <code>y</code> (o canto de cima à esquerda), <code>w</code> (largura) e <code>h</code> (altura). Dois retângulos se encostam quando os quatro testes são verdade ao mesmo tempo:</p>
<pre>a.x &lt; b.x + b.w   // a começa antes de b acabar (na largura)
a.x + a.w &gt; b.x   // a acaba depois de b começar
a.y &lt; b.y + b.h   // o mesmo na altura
a.y + a.h &gt; b.y</pre>
<p>Junte os quatro com <code>&amp;&amp;</code>. Na tela, use as setas para levar o herói vermelho até o inimigo azul: quando a sua função estiver certa, o inimigo fica dourado ao encostar.</p>`,
c:`function encosta(a, b) {
  return false; // escreva os 4 testes aqui
}

const heroi = { x: 1, y: 6, w: 2, h: 3 };
const inimigo = { x: 10, y: 5, w: 3, h: 4 };

quandoApertar(function (seta) {
  if (seta === "direita") heroi.x++;
  if (seta === "esquerda") heroi.x--;
  if (seta === "cima") heroi.y--;
  if (seta === "baixo") heroi.y++;
});

function caixa(r, cor) {
  for (let y = r.y; y < r.y + r.h; y++)
    for (let x = r.x; x < r.x + r.w; x++) pixel(x, y, cor);
}

aCadaQuadro(function () {
  limpar();
  caixa(inimigo, encosta(heroi, inimigo) ? "gold" : "skyblue");
  caixa(heroi, "#a8321f");
});`,
d:`Escreva a função <code>encosta(a, b)</code> com os 4 testes. A escola testa com retângulos encostando, longe, um em cima do outro e só raspando a borda (raspar a borda <b>não</b> conta).`,
dica:`return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;`,
r:`function encosta(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

const heroi = { x: 1, y: 6, w: 2, h: 3 };
const inimigo = { x: 10, y: 5, w: 3, h: 4 };

quandoApertar(function (seta) {
  if (seta === "direita") heroi.x++;
  if (seta === "esquerda") heroi.x--;
  if (seta === "cima") heroi.y--;
  if (seta === "baixo") heroi.y++;
});

function caixa(r, cor) {
  for (let y = r.y; y < r.y + r.h; y++)
    for (let x = r.x; x < r.x + r.w; x++) pixel(x, y, cor);
}

aCadaQuadro(function () {
  limpar();
  caixa(inimigo, encosta(heroi, inimigo) ? "gold" : "skyblue");
  caixa(heroi, "#a8321f");
});`,
fim:`if(typeof encosta!=="function")return null;const R=(x,y,w,h)=>({x,y,w,h});const b=R(5,5,4,4);return [encosta(R(4,4,2,2),b),encosta(R(0,0,2,2),b),encosta(R(6,6,1,1),b),encosta(R(9,5,2,2),b),encosta(R(5,1,4,4),b),encosta(R(3,3,10,10),b)].map(Boolean);`,
ok:x=>eq(x.ret,[true,false,true,false,false,true])},

{t:"Arquivos que conversam",
tipo:"quiz",
h:`<p>O Coliseu das IAs não é um arquivo só: são <b>centenas</b>. Um arquivo cuida da conta do dano, outro desenha o Cassius, outro guarda o save. Isso deixa cada pedaço pequeno e fácil de achar.</p>
<p>Para um arquivo usar uma coisa de outro, existem duas palavras:</p>
<p><b>export</b> ("exportar"): coloca na frente do que você quer <b>emprestar</b> para os outros arquivos.</p>
<pre>// arquivo: golpes.ts
export function calcularDano(forca, defesa) {
  return Math.max(1, forca - defesa);
}

function segredo() { } // sem export: só este arquivo usa</pre>
<p><b>import</b> ("importar"): no começo do outro arquivo, você diz o que quer e de onde vem.</p>
<pre>// arquivo: luta.ts
import { calcularDano } from './golpes';

const dano = calcularDano(10, 3);</pre>
<p>O <code>./</code> quer dizer "nesta mesma pasta". <code>../</code> quer dizer "na pasta de cima". Quando você abrir um arquivo do jogo, as primeiras linhas quase sempre são <code>import</code>: é a lista de peças que ele pega emprestado.</p>
<div class="ideia"><b>Nesta lição não tem editor:</b> o navegador desta página não consegue criar arquivos de verdade. Responda as perguntas ao lado.</div>`,
q:[
{p:"O arquivo golpes.ts tem <code>export function calcularDano</code>. Como o arquivo luta.ts, na mesma pasta, usa essa função?",o:["<code>import { calcularDano } from './golpes';</code>","<code>include golpes.ts</code>","Não precisa fazer nada: todo arquivo vê tudo"],c:0,e:"Isso: import, o nome entre chaves e o caminho do arquivo."},
{p:"E uma função escrita <b>sem</b> <code>export</code>?",o:["Todo mundo pode usar","Só o próprio arquivo consegue usar","O jogo quebra"],c:1,e:"Isso deixa coisas de ajuda escondidas e evita que outro arquivo mexa sem querer."},
{p:"<code>import { tocarSom } from '../sons/tocar';</code> O que o <code>../</code> quer dizer?",o:["Na mesma pasta","Na pasta de cima, e depois entra em sons","Na internet"],c:1,e:"Dois pontos sobem uma pasta. Daí ele entra na pasta sons e acha o arquivo tocar."}
]},

{t:"TypeScript: o JavaScript que avisa",
tipo:"quiz",
h:`<p>O Coliseu é escrito em <b>TypeScript</b>. É o mesmo JavaScript que você já aprendeu, com uma coisa a mais: os <b>tipos</b>. Você diz o que cada caixinha pode guardar, e o editor avisa (com um risquinho vermelho) <b>antes</b> de rodar, se algo estiver misturado.</p>
<pre>let vida: number = 100;     // só número
let nome: string = "Helios"; // só texto
let vivo: boolean = true;    // só verdadeiro ou falso

vida = "cem"; // ERRO: texto numa caixinha de número</pre>
<p>Em funções, você diz o que entra e o que sai:</p>
<pre>function golpe(vida: number, dano: number): number {
  return vida - dano;
}</pre>
<p>E dá para criar o <b>formato</b> de um objeto com <code>type</code>:</p>
<pre>type Heroi = {
  nome: string;
  vida: number;
  forca?: number; // o ? quer dizer "pode faltar"
};

const cassius: Heroi = { nome: "Cassius", vida: 100 };</pre>
<p>Quando você abrir o código do jogo, vai ver um monte de <code>: number</code>, <code>: string</code> e <code>type</code>. Agora você sabe: são só etiquetas para o computador te ajudar. Se você apagar todos eles, sobra JavaScript normal.</p>`,
q:[
{p:"<code>let vida: number = \"cem\";</code> dá erro?",o:["Sim: \"cem\" é texto e a caixinha só aceita número","Não: o computador entende cem","Só dá erro quando o jogo abrir"],c:0,e:"E o melhor: o aviso aparece enquanto você escreve, antes de rodar."},
{p:"Em <code>function golpe(dano: number): number</code>, o que é o <code>: number</code> depois dos parênteses?",o:["O nome da função","Que a função devolve um número","Que ela recebe dois números"],c:1,e:"O que vem depois dos parênteses é o tipo do return."},
{p:"Com <code>type Heroi = { nome: string; vida: number }</code>, qual objeto está certo?",o:["<code>{ nome: \"Helios\", vida: 80 }</code>","<code>{ nome: \"Helios\" }</code>","<code>{ nome: 80, vida: \"Helios\" }</code>"],c:0,e:"O segundo esquece a vida, e o terceiro troca os tipos de lugar."},
{p:"Por que um jogo grande como o Coliseu usa TypeScript?",o:["Para deixar o jogo mais bonito","Para achar erros antes de jogar","Porque é obrigatório na internet"],c:1,e:"Com centenas de arquivos, os tipos pegam muitos erros que você só ia descobrir jogando."}
]},

{t:"React: telas feitas de pedaços",
tipo:"react",
h:`<p>Todas as telas do Coliseu (menus, a mochila, a barra de vida) são feitas com <b>React</b>. A ideia do React é montar a tela com <b>pedaços</b> chamados <b>componentes</b>.</p>
<p>Um componente é só uma <b>função</b> que devolve um desenho da tela. Esse desenho é escrito em <b>JSX</b>, que parece HTML (a língua das páginas da internet):</p>
<pre>function Cartao(props) {
  return &lt;div&gt;{props.nome}&lt;/div&gt;;
}</pre>
<p>Tudo que estiver entre <code>{ }</code> dentro do JSX é JavaScript: variáveis, contas, funções.</p>
<p>Um componente pode usar outro como se fosse uma tag: <code>&lt;Cartao nome="Cassius" /&gt;</code>. O que você escreve ali (<code>nome="Cassius"</code>) chega no componente dentro de <code>props</code> (de "propriedades").</p>
<div class="ideia"><b>Regras do JSX:</b> toda tag aberta precisa fechar (<code>&lt;div&gt;...&lt;/div&gt;</code> ou <code>&lt;Cartao /&gt;</code>), e o componente principal desta escola sempre se chama <code>App</code>. Números vão entre chaves: <code>vida={100}</code>.</div>`,
c:`function Cartao(props) {
  return (
    <div style={{ border: "3px solid #a8321f", padding: 8, margin: "6px 0" }}>
      <b>{props.nome}</b>: vida {props.vida}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Gladiadores</h1>
      <Cartao nome="Cassius" vida={100} />
      <Cartao nome="Helios" vida={80} />
    </div>
  );
}`,
d:`Adicione um terceiro cartão para o <code>Octavius</code> com vida <code>90</code>. Depois, faça o cartão mostrar também a <b>força</b> de cada um (passe <code>forca={12}</code>, por exemplo, e mostre <code>props.forca</code>).`,
dica:`Em Cartao, depois da vida: , força {props.forca}  e em App: <Cartao nome="Octavius" vida={90} forca={10} />`,
r:`function Cartao(props) {
  return (
    <div style={{ border: "3px solid #a8321f", padding: 8, margin: "6px 0" }}>
      <b>{props.nome}</b>: vida {props.vida}, força {props.forca}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Gladiadores</h1>
      <Cartao nome="Cassius" vida={100} forca={12} />
      <Cartao nome="Helios" vida={80} forca={9} />
      <Cartao nome="Octavius" vida={90} forca={10} />
    </div>
  );
}`,
ok:x=>/Octavius/.test(x.texto)&&/90/.test(x.texto)&&/props\.forca/.test(x.code)&&/forca=\{\d+\}/.test(x.code)},

{t:"React: estado, o que muda na tela",
tipo:"react",
h:`<p>Uma tela de jogo muda o tempo todo: a vida cai, as moedas sobem. No React, uma coisa que muda e aparece na tela se chama <b>estado</b>, e é criada com <code>useState</code>:</p>
<pre>const [vida, setVida] = useState(100);</pre>
<p>Isso cria duas coisas: <code>vida</code> (o valor agora, começando em 100) e <code>setVida</code> (a função que <b>troca</b> o valor). Quando você chama <code>setVida(90)</code>, o React <b>desenha a tela de novo</b> sozinho, já com 90.</p>
<p>Para reagir a um toque ou clique: <code>onClick={() =&gt; setVida(vida - 10)}</code>.</p>
<p>Para mostrar algo só às vezes: <code>{vida === 0 &amp;&amp; &lt;p&gt;Derrotado!&lt;/p&gt;}</code>. Se a pergunta for sim, aparece; se não, some.</p>
<div class="ideia"><b>Importante:</b> nunca escreva <code>vida = 90</code> direto. Só o <code>setVida</code> avisa o React para desenhar de novo. É por isso que a lição 17 ensinou a fazer cópias.</div>`,
c:`function App() {
  const [vida, setVida] = useState(100);

  return (
    <div>
      <h1>Lobo de Ferro</h1>
      <p>Vida: {vida}</p>
      <button onClick={() => setVida(vida - 10)}>GOLPE</button>
    </div>
  );
}`,
d:`Melhore a luta: (1) a vida <b>nunca fica abaixo de 0</b>; (2) quando chegar a 0, aparece <code>Derrotado!</code>; (3) um botão <code>CURAR</code> soma 5, mas <b>nunca passa de 100</b>. A escola vai apertar os seus botões para conferir.`,
dica:`setVida(Math.max(0, vida - 10)) no GOLPE, setVida(Math.min(100, vida + 5)) no CURAR e {vida === 0 && <p>Derrotado!</p>}`,
r:`function App() {
  const [vida, setVida] = useState(100);

  return (
    <div>
      <h1>Lobo de Ferro</h1>
      <p>Vida: {vida}</p>
      {vida === 0 && <p>Derrotado!</p>}
      <button onClick={() => setVida(Math.max(0, vida - 10))}>GOLPE</button>
      <button onClick={() => setVida(Math.min(100, vida + 5))}>CURAR</button>
    </div>
  );
}`,
ok:async x=>{
  const golpe=x.botao(/GOLPE/i), curar=x.botao(/CURAR/i); if(!golpe||!curar) return false;
  for(let i=0;i<12;i++){ golpe().click(); await x.tique(); }
  const t1=x.previa.textContent; if(!/Vida:\s*0(?!\d)/.test(t1)||!/Derrotado/i.test(t1)) return false;
  for(let i=0;i<25;i++){ curar().click(); await x.tique(); }
  return /Vida:\s*100(?!\d)/.test(x.previa.textContent);
}},

{t:"React: listas de botões",
tipo:"react",
h:`<p>Lembra do <code>map</code> da lição 16? No React, ele é o jeito de desenhar uma <b>lista</b>: cada item da lista vira um pedaço da tela.</p>
<pre>{herois.map((h) =&gt; (
  &lt;button key={h.nome}&gt;{h.nome}&lt;/button&gt;
))}</pre>
<p>O <code>key</code> é uma etiqueta única para cada item. O React usa ela para saber qual é qual quando a lista muda. Sem ela, ele reclama.</p>
<p>Juntando com o estado, dá para fazer a tela de escolher gladiador: o estado guarda <b>qual foi escolhido</b>, e cada botão troca o escolhido.</p>
<div class="ideia"><b>No jogo:</b> a tela de escolha do Arcade, a lista de golpes e os itens da mochila são feitos assim: uma lista de objetos passando por um <code>map</code>.</div>`,
c:`const herois = [
  { nome: "Cassius", forca: 12 },
  { nome: "Helios", forca: 9 },
  { nome: "Octavius", forca: 10 },
];

function App() {
  const [escolhido, setEscolhido] = useState(herois[0]);

  return (
    <div>
      <h1>Escolha seu gladiador</h1>
      {herois.map((h) => (
        <button key={h.nome} onClick={() => setEscolhido(h)}>
          {h.nome}
        </button>
      ))}
      <p>Você escolheu: {escolhido.nome}</p>
    </div>
  );
}`,
d:`Coloque uma quarta heroína, <code>Lívia</code> (invente a força), e faça a tela mostrar também <code>Força: ...</code> do gladiador escolhido. A escola vai clicar na Lívia para conferir.`,
dica:`Na lista: { nome: "Lívia", forca: 8 }, e embaixo: <p>Força: {escolhido.forca}</p>`,
r:`const herois = [
  { nome: "Cassius", forca: 12 },
  { nome: "Helios", forca: 9 },
  { nome: "Octavius", forca: 10 },
  { nome: "Lívia", forca: 8 },
];

function App() {
  const [escolhido, setEscolhido] = useState(herois[0]);

  return (
    <div>
      <h1>Escolha seu gladiador</h1>
      {herois.map((h) => (
        <button key={h.nome} onClick={() => setEscolhido(h)}>
          {h.nome}
        </button>
      ))}
      <p>Você escolheu: {escolhido.nome}</p>
      <p>Força: {escolhido.forca}</p>
    </div>
  );
}`,
ok:async x=>{
  if(x.previa.querySelectorAll("button").length<4) return false;
  const b=x.botao(/L[ií]via/); if(!b) return false; b().click(); await x.tique();
  const t=x.previa.textContent; return /escolheu:\s*L[ií]via/i.test(t)&&/For[cç]a:\s*\d+/i.test(t)&&/\.map\(/.test(x.code)&&/key=/.test(x.code);
}},

{t:"Esperar sem travar",
h:`<p>Algumas coisas demoram: carregar um som, salvar o jogo na nuvem, esperar a plateia terminar de gritar. Se o jogo ficasse parado esperando, a tela congelaria.</p>
<p>Por isso existem <code>await</code> e as <b>promessas</b>. <code>await</code> quer dizer: <b>"espere isso terminar, mas deixe o resto do computador trabalhando enquanto isso"</b>.</p>
<p>Nesta escola, <code>esperar(ms)</code> é uma promessa que termina depois de alguns milissegundos (1000 ms = 1 segundo):</p>
<pre>console.log("Carregando a arena...");
await esperar(1000);
console.log("Pronto!");</pre>
<p>No jogo de verdade, <code>await</code> só pode ser usado dentro de uma função marcada com <code>async</code>: <code>async function salvar() { await ... }</code>. Aqui a escola já faz isso por você.</p>
<div class="ideia"><b>No jogo:</b> carregar os sons e conversar com a nuvem usam <code>async</code> e <code>await</code>.</div>`,
c:`console.log("Carregando a arena...");
await esperar(1000);
console.log("Pronto!");`,
d:`Faça uma contagem <code>3</code>, <code>2</code>, <code>1</code> com <b>1 segundo</b> entre cada número, e depois <code>LUTEM!</code>. Pode usar um <code>for</code> com <code>await</code> dentro.`,
dica:`for (let i = 3; i >= 1; i--) { console.log(i); await esperar(1000); } console.log("LUTEM!");`,
r:`for (let i = 3; i >= 1; i--) {
  console.log(i);
  await esperar(1000);
}
console.log("LUTEM!");`,
ok:x=>/await\s+esperar/.test(x.code)&&eq(x.out.slice(0,4),["3","2","1","LUTEM!"])&&x.tempo>=2500},

{t:"Testes: o código que confere o código",
h:`<p>O Coliseu tem uns <b>4000 testes</b>. Um teste é um pedacinho de código que usa uma função e confere se a resposta está certa. Antes de publicar, todos rodam. Se um falhar, alguma coisa quebrou, e a gente descobre antes de você jogar.</p>
<p>Nesta escola você tem duas ordens de teste:</p>
<pre>testar("o nome do teste", () =&gt; {
  igual(dobro(2), 4); // confere: dobro(2) tem que dar 4
});</pre>
<p><code>igual(veio, esperado)</code> não faz nada se estiver certo, e <b>reclama</b> se estiver errado. O <code>testar</code> mostra OK ou FALHOU na saída.</p>
<p>Rode o exemplo: um dos testes está errado de propósito. Veja como a mensagem diz o que veio e o que era esperado.</p>
<div class="ideia"><b>Por que testar:</b> quando você mudar a conta do dano daqui a um mês, os testes avisam na hora se outra coisa quebrou.</div>`,
c:`const dobro = (n) => n * 2;

testar("dobro de 2 é 4", () => {
  igual(dobro(2), 4);
});

testar("dobro de 5 é 11 (errado de propósito)", () => {
  igual(dobro(5), 11);
});`,
d:`Crie a função <code>curar(vida, qtd, max)</code> que soma a cura mas <b>nunca passa do máximo</b>, e escreva <b>pelo menos 3 testes</b> para ela, todos passando. Pense nos casos difíceis: e se a cura passar do máximo? E se a vida já estiver cheia?`,
dica:`const curar = (vida, qtd, max) => Math.min(max, vida + qtd);  e testes como igual(curar(90, 20, 100), 100);`,
r:`const curar = (vida, qtd, max) => Math.min(max, vida + qtd);

testar("cura normal", () => {
  igual(curar(50, 20, 100), 70);
});

testar("não passa do máximo", () => {
  igual(curar(90, 20, 100), 100);
});

testar("vida cheia continua cheia", () => {
  igual(curar(100, 5, 100), 100);
});`,
fim:`return typeof curar==="function"?[curar(90,20,100),curar(50,20,100),curar(10,0,50)]:null;`,
ok:x=>x.testes.ok>=3&&x.testes.falhou===0&&eq(x.ret,[100,70,10])},

{t:"Caça aos bugs",
h:`<p>Todo programador passa muito tempo <b>caçando bugs</b>. Esse é o trabalho de detetive: o programa roda, mas faz a coisa errada.</p>
<p>A receita do detetive:</p>
<p><b>1. Compare</b> o que saiu com o que deveria sair. Onde fica diferente?<br><b>2. Leia</b> a linha suspeita devagar, palavra por palavra.<br><b>3. Coloque</b> <code>console.log</code> no meio para ver o valor das variáveis.<br><b>4. Mude uma coisa só</b> e rode de novo.</p>
<p>Os bugs mais comuns: um <code>=</code> onde deveria ser <code>===</code> (guarda em vez de perguntar), um <code>&lt;</code> onde deveria ser <code>&lt;=</code> (uma volta a menos) e um nome escrito errado.</p>
<div class="ideia"><b>O código ao lado tem 3 bugs.</b> Os comentários do topo dizem o que ele deveria mostrar. Ache e conserte os três.</div>`,
c:`// Este código deveria mostrar:
// Rodada 1
// Rodada 2
// Rodada 3
// Cassius venceu com 40 de vida!

let heroi = { nome: "Cassius", vida: 100 };
let rodadas = 3;

for (let i = 1; i < rodadas; i++) {
  console.log("Rodada " + i);
  heroi.vida = heroi.vida - 20;
}

if (heroi.vida = 0) {
  console.log("Cassius caiu...");
} else {
  console.log(heroi.nome + " venceu com " + heroi.vda + " de vida!");
}`,
d:`Conserte os 3 bugs para a saída ficar <b>exatamente</b> igual aos comentários do topo.`,
dica:`Olhe o < do for, o = do if e o nome depois de heroi. no último console.log.`,
r:`let heroi = { nome: "Cassius", vida: 100 };
let rodadas = 3;

for (let i = 1; i <= rodadas; i++) {
  console.log("Rodada " + i);
  heroi.vida = heroi.vida - 20;
}

if (heroi.vida <= 0) {
  console.log("Cassius caiu...");
} else {
  console.log(heroi.nome + " venceu com " + heroi.vida + " de vida!");
}`,
ok:x=>eq(x.out,["Rodada 1","Rodada 2","Rodada 3","Cassius venceu com 40 de vida!"])},

{t:"Git: a máquina do tempo",
tipo:"quiz",
h:`<p>Último assunto! O código do Coliseu fica guardado no <b>GitHub</b>, usando uma ferramenta chamada <b>Git</b>. O Git é uma <b>máquina do tempo</b> do código.</p>
<p><b>Commit:</b> uma foto salva do código, com um recado dizendo o que mudou ("Xadrez com xeque-mate"). Dá para voltar para qualquer foto antiga.</p>
<p><b>Branch</b> (galho): uma cópia separada para trabalhar sem estragar a principal. A principal se chama <code>main</code>.</p>
<p><b>Push</b> (empurrar): mandar os commits do seu computador para o GitHub.</p>
<p><b>Merge</b> (juntar): trazer o que foi feito num branch para outro.</p>
<p>É exatamente assim que eu trabalho no seu jogo: faço commits num branch separado, rodo os testes e, quando você deixa, faço o push para o <code>main</code>. Quando o código chega no <code>main</code>, o GitHub monta o jogo sozinho e coloca o site no ar.</p>
<div class="ideia"><b>Você terminou as duas partes!</b> Agora você conhece as peças de quase todo arquivo do Coliseu das IAs. O próximo passo é abrir um arquivo de verdade do jogo e tentar ler, com a outra escola ao lado.</div>`,
q:[
{p:"O que é um commit?",o:["Uma foto salva do código, com um recado do que mudou","Um erro no código","Apagar o código antigo"],c:0,e:"E dá para voltar para qualquer commit antigo, como numa máquina do tempo."},
{p:"Para que serve um branch?",o:["Para deixar o jogo mais rápido","Para trabalhar numa cópia sem estragar a principal","Para apagar arquivos"],c:1,e:"Se der errado, a principal (main) continua inteira."},
{p:"No Coliseu, o que acontece quando o código chega no main?",o:["Nada","O jogo de todo mundo apaga o save","O GitHub monta o jogo e coloca o site novo no ar"],c:2,e:"É por isso que eu sempre pergunto antes de mandar para o main."}
]},
/* ================= PARTE 3 ================= */
{t:"Salvar o jogo",
h:`<p>Bem-vindo à <b>Parte 3</b>! Quando você fecha o Coliseu e abre de novo, as moedas e o ponto da história continuam lá. Isso é o <b>save</b>.</p>
<p>O navegador tem uma gaveta chamada <code>localStorage</code>. Ela guarda <b>textos</b> com uma etiqueta (a "chave"), e eles continuam lá mesmo depois de fechar a página:</p>
<pre>localStorage.setItem("nome", "Lucas");      // guarda
const n = localStorage.getItem("nome");     // pega de volta</pre>
<p>Mas o save é um <b>objeto</b>, e a gaveta só aceita texto. Por isso existe o <b>JSON</b>, um jeito de transformar objeto em texto e voltar:</p>
<pre>const texto = JSON.stringify({ moedas: 30 }); // '{"moedas":30}'
const obj = JSON.parse(texto);               // { moedas: 30 } de novo</pre>
<div class="ideia"><b>No jogo:</b> o Coliseu faz exatamente isso, com um save bem grande: heróis, missões, peças, opções. Nesta escola, a gaveta é separada da do jogo, então pode testar à vontade.</div>`,
c:`const save = { heroi: "Cassius", moedas: 30 };

localStorage.setItem("meuSave", JSON.stringify(save));

const texto = localStorage.getItem("meuSave");
console.log("Na gaveta tem: " + texto);`,
d:`Pegue o save de volta da gaveta com <code>JSON.parse</code>, some <code>10</code> moedas, guarde de novo e mostre as moedas: deve aparecer <code>40</code>.`,
dica:`const lido = JSON.parse(localStorage.getItem("meuSave")); lido.moedas += 10; localStorage.setItem("meuSave", JSON.stringify(lido)); console.log(lido.moedas);`,
r:`const save = { heroi: "Cassius", moedas: 30 };
localStorage.setItem("meuSave", JSON.stringify(save));

const lido = JSON.parse(localStorage.getItem("meuSave"));
lido.moedas += 10;
localStorage.setItem("meuSave", JSON.stringify(lido));
console.log(lido.moedas);`,
ok:x=>/JSON\.parse/.test(x.code)&&/JSON\.stringify/.test(x.code)&&/getItem/.test(x.code)&&x.out.includes("40")},

{t:"Nunca perder o save",
h:`<p>Uma das regras mais importantes do Coliseu: <b>nunca estragar o save de ninguém</b>. Imagine jogar 10 horas e perder tudo porque o jogo ganhou uma novidade.</p>
<p>O problema: o save antigo não tem as coisas novas. Se o jogo ganhou <b>ânimo</b> hoje, o save de ontem não tem <code>animo</code>. Se o código tentar usar, quebra.</p>
<p>A solução se chama <b>migrar</b>: quando o jogo abre um save antigo, ele completa o que falta com valores padrão, sem mexer no que o jogador já tinha. Os três pontinhos (lição 17) fazem isso numa linha:</p>
<pre>const PADRAO = { moedas: 0, vida: 100, animo: 0 };
const novo = { ...PADRAO, ...antigo };</pre>
<p>Quem vem <b>depois</b> ganha. Então o que o jogador tinha (<code>antigo</code>) passa por cima do padrão, e só o que falta vem do <code>PADRAO</code>.</p>
<div class="ideia"><b>Versão:</b> o save guarda um número de versão. Assim o jogo sabe que um save da versão 1 precisa de ajustes para virar versão 2.</div>`,
c:`const PADRAO = { moedas: 0, vida: 100, animo: 0 };

const antigo = { moedas: 55, vida: 40 }; // um save de antes do ânimo existir
const novo = { ...PADRAO, ...antigo };
console.log(novo);`,
d:`Crie <code>migrar(save)</code> que devolve um save novo com os padrões completando o que falta, <b>sem mudar</b> o que o jogador tinha, e com <code>versao: 2</code>. Não pode mexer no objeto que entrou.`,
dica:`const migrar = (save) => ({ ...PADRAO, ...save, versao: 2 });`,
r:`const PADRAO = { moedas: 0, vida: 100, animo: 0 };
const migrar = (save) => ({ ...PADRAO, ...save, versao: 2 });

console.log(migrar({ moedas: 55, vida: 40 }));`,
fim:`if(typeof migrar!=="function")return null;const a={moedas:5};const m=migrar(a);const b=migrar({moedas:7,vida:30,versao:1});return [m.moedas,m.vida,m.animo,m.versao,b.vida,b.versao,a.versao===undefined,m!==a];`,
ok:x=>eq(x.ret,[5,100,0,2,30,2,true,true])},

{t:"Sons feitos de números",
h:`<p>Som é o ar <b>tremendo</b>. Quanto mais rápido ele treme, mais aguda a nota. Quantas vezes ele treme por segundo é a <b>frequência</b>, medida em Hertz (Hz).</p>
<p>A nota Lá do meio do piano é <b>440 Hz</b>. Dobrando a frequência, a mesma nota soa uma oitava acima (880 Hz é o Lá de cima).</p>
<p>O navegador consegue criar som do nada com números, usando a <b>Web Audio</b>. Nesta escola, <code>tocar(frequencia, segundos, tipo)</code> faz isso por você. O <b>tipo</b> é o formato da onda:</p>
<p><code>"square"</code> (quadrada): o som dos videogames antigos, de 8 bits.<br><code>"triangle"</code> (triângulo): mais macio, como uma flauta.<br><code>"sine"</code> (seno): bem limpo, como um apito.<br><code>"sawtooth"</code> (serra): mais áspero.</p>
<pre>await tocar(440, 0.3, "square"); // Lá por 0,3 segundo</pre>
<div class="ideia"><b>Algumas notas:</b> Dó 262, Ré 294, Mi 330, Fá 349, Sol 392, Lá 440, Si 494, Dó de cima 523.</div>`,
c:`await tocar(262, 0.2, "square");
await tocar(330, 0.2, "square");
await tocar(392, 0.4, "square");
console.log("Tocou!");`,
d:`Faça uma <b>fanfarra de vitória</b> para o Coliseu: pelo menos <b>5 notas</b>, com pelo menos <b>3 frequências diferentes</b>. Aumente o som do aparelho antes de rodar.`,
dica:`Use await tocar(...) várias vezes. Uma fanfarra clássica sobe: 392, 523, 659 e termina longa no 784.`,
r:`await tocar(392, 0.15, "square");
await tocar(392, 0.15, "square");
await tocar(523, 0.15, "square");
await tocar(659, 0.15, "square");
await tocar(784, 0.6, "square");
console.log("Vitória!");`,
ok:x=>x.sons.length>=5&&new Set(x.sons.map(s=>s.f)).size>=3},

{t:"Estados: o que o gladiador está fazendo",
h:`<p>Um gladiador no Coliseu está sempre fazendo <b>uma coisa</b>: parado, andando, atacando ou defendendo. Isso se chama <b>estado</b>, e o código que decide o próximo estado é uma <b>máquina de estados</b>.</p>
<p>Ela evita bugs esquisitos, como atacar e defender ao mesmo tempo. Cada regra diz: <b>"se estou neste estado e acontece isto, vou para aquele estado"</b>.</p>
<pre>function proximo(estado, acao) {
  if (acao === "defender") return "defendendo";
  if (acao === "soltar") return "parado";
  return estado; // nada mudou
}</pre>
<p>No Coliseu de verdade são muitos estados: pulando, caindo, tonto, golpe especial, apanhou. Mas a ideia é igual: uma função, regras claras, um estado de cada vez.</p>`,
c:`function proximo(estado, acao) {
  if (acao === "defender") return "defendendo";
  if (acao === "soltar") return "parado";
  return estado;
}

console.log(proximo("parado", "defender"));
console.log(proximo("defendendo", "soltar"));`,
d:`Complete a máquina com mais duas regras: <code>"andar"</code> só funciona se estiver <code>"parado"</code> (vira <code>"andando"</code>), e <code>"atacar"</code> vira <code>"atacando"</code>, <b>menos</b> se estiver <code>"defendendo"</code> (aí continua defendendo). A escola testa várias combinações.`,
dica:`if (acao === "andar" && estado === "parado") return "andando";  e  if (acao === "atacar") return estado === "defendendo" ? "defendendo" : "atacando";`,
r:`function proximo(estado, acao) {
  if (acao === "defender") return "defendendo";
  if (acao === "soltar") return "parado";
  if (acao === "andar" && estado === "parado") return "andando";
  if (acao === "atacar") return estado === "defendendo" ? "defendendo" : "atacando";
  return estado;
}

console.log(proximo("parado", "andar"));
console.log(proximo("defendendo", "atacar"));`,
fim:`if(typeof proximo!=="function")return null;return [proximo("parado","andar"),proximo("atacando","andar"),proximo("andando","atacar"),proximo("defendendo","atacar"),proximo("atacando","defender"),proximo("defendendo","soltar")];`,
ok:x=>eq(x.ret,["andando","atacando","atacando","defendendo","defendendo","parado"])},

{t:"Uma IA que persegue",
tela:1,setas:1,
h:`<p>O nome do jogo é Coliseu das <b>IAs</b>, então os inimigos precisam pensar um pouquinho! A "inteligência" mais simples de um inimigo é <b>andar na direção do herói</b>.</p>
<p><code>Math.sign(n)</code> devolve <code>1</code> se o número for positivo, <code>-1</code> se for negativo e <code>0</code> se for zero. Então:</p>
<pre>inimigo.x += Math.sign(heroi.x - inimigo.x);</pre>
<p>Se o herói está à direita, a diferença é positiva e o inimigo dá um passo para a direita. Se está à esquerda, dá um passo para a esquerda.</p>
<p>Um inimigo que anda todo quadro é rápido demais para fugir. Por isso o código conta os quadros e só deixa ele andar de vez em quando: <code>if (quadro % 3 === 0)</code>. O <code>%</code> é o <b>resto</b> da divisão, então isso é verdade a cada 3 quadros.</p>`,
c:`const heroi = { x: 2, y: 2 };
const inimigo = { x: 13, y: 13 };
let quadro = 0;

quandoApertar(function (seta) {
  if (seta === "direita") heroi.x++;
  if (seta === "esquerda") heroi.x--;
  if (seta === "cima") heroi.y--;
  if (seta === "baixo") heroi.y++;
});

aCadaQuadro(function () {
  quadro++;
  if (quadro % 3 === 0) {
    inimigo.x += Math.sign(heroi.x - inimigo.x);
    // falta andar no y
  }
  limpar();
  pixel(heroi.x, heroi.y, "#a8321f");
  pixel(inimigo.x, inimigo.y, "skyblue");
});`,
d:`Faça o inimigo perseguir também no <code>y</code>. E quando ele <b>pegar</b> o herói (mesmo x e mesmo y), mostre <code>PEGOU!</code> e mande o inimigo de volta para o canto <code>13, 13</code>.`,
dica:`inimigo.y += Math.sign(heroi.y - inimigo.y);  e depois: if (inimigo.x === heroi.x && inimigo.y === heroi.y) { console.log("PEGOU!"); inimigo.x = 13; inimigo.y = 13; }`,
r:`const heroi = { x: 2, y: 2 };
const inimigo = { x: 13, y: 13 };
let quadro = 0;

quandoApertar(function (seta) {
  if (seta === "direita") heroi.x++;
  if (seta === "esquerda") heroi.x--;
  if (seta === "cima") heroi.y--;
  if (seta === "baixo") heroi.y++;
});

aCadaQuadro(function () {
  quadro++;
  if (quadro % 3 === 0) {
    inimigo.x += Math.sign(heroi.x - inimigo.x);
    inimigo.y += Math.sign(heroi.y - inimigo.y);
  }
  if (inimigo.x === heroi.x && inimigo.y === heroi.y) {
    console.log("PEGOU!");
    inimigo.x = 13;
    inimigo.y = 13;
  }
  limpar();
  pixel(heroi.x, heroi.y, "#a8321f");
  pixel(inimigo.x, inimigo.y, "skyblue");
});`,
anim:1,
ok:x=>x.anim&&/heroi\.y\s*-\s*inimigo\.y/.test(x.code)&&/PEGOU/.test(x.code)&&x.out.includes("PEGOU!")},

{t:"3D: o mundo em três direções",
tipo:"3d",
h:`<p>A cidade do Coliseu é <b>3D</b>. Na tela de pixels você usou duas direções: <code>x</code> (lado) e <code>y</code> (cima e baixo). O 3D tem uma terceira: <code>z</code>, que é <b>para frente e para trás</b>.</p>
<p>O jogo usa uma biblioteca chamada <b>three.js</b>. Nela, tudo precisa de três coisas:</p>
<p><b>Cena</b> (<code>cena</code>): o mundo, onde as coisas ficam.<br><b>Câmera</b> (<code>camera</code>): o olho que olha a cena.<br><b>Malha</b> (Mesh): cada objeto. Ela junta uma <b>forma</b> (geometria) e um <b>material</b> (a cor e como a luz bate).</p>
<pre>const forma = new THREE.BoxGeometry(1, 1, 1); // uma caixa
const material = new THREE.MeshLambertMaterial({ color: "#a8321f" });
const caixa = new THREE.Mesh(forma, material);
cena.add(caixa);</pre>
<p><code>new</code> quer dizer "fabrique um novo". Nesta escola, a cena, a câmera e a luz já vêm prontas: você só coloca as coisas.</p>
<div class="ideia"><b>Mexer:</b> <code>caixa.position.x = 2</code> move. <code>caixa.rotation.y += 1</code> gira (em radianos: 3,14 é meia volta).</div>`,
c:`const forma = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshLambertMaterial({ color: "#a8321f" });
const caixa = new THREE.Mesh(forma, material);
cena.add(caixa);

aCadaQuadro(function (dt) {
  caixa.rotation.y += dt;
});`,
d:`Coloque um <b>segundo objeto</b> de outra cor ao lado (em <code>x = 2</code>), e faça ele girar em <b>outra direção</b> (no <code>x</code>). Para variar, use uma esfera: <code>new THREE.SphereGeometry(0.6, 16, 12)</code>.`,
dica:`const bola = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), new THREE.MeshLambertMaterial({ color: "gold" })); bola.position.x = 2; cena.add(bola);  e no quadro: bola.rotation.x += dt;`,
r:`const forma = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshLambertMaterial({ color: "#a8321f" });
const caixa = new THREE.Mesh(forma, material);
cena.add(caixa);

const bola = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), new THREE.MeshLambertMaterial({ color: "gold" }));
bola.position.x = 2;
cena.add(bola);

aCadaQuadro(function (dt) {
  caixa.rotation.y += dt;
  bola.rotation.x += dt;
});`,
anim:1,
ok:x=>{ const m=x.malhas(); return m.length>=2&&m.some(o=>Math.abs(o.position.x-2)<0.01)&&m.some(o=>Math.abs(o.rotation.x)>0.05); }},

{t:"3D: um Coliseu de blocos",
tipo:"3d",
h:`<p>A cidade do Coliseu é feita de <b>blocos</b>, como uma construção de peças. Ninguém coloca milhares de blocos um por um: um <code>for</code> faz isso.</p>
<p>Para colocar blocos em <b>círculo</b> (como a arena), o jogo usa duas funções da matemática: <code>Math.cos</code> e <code>Math.sin</code>. Dado um ângulo, elas dizem onde fica um ponto num círculo:</p>
<pre>const angulo = (i / total) * Math.PI * 2; // de 0 até uma volta inteira
const x = Math.cos(angulo) * raio;
const z = Math.sin(angulo) * raio;</pre>
<p><code>Math.PI * 2</code> é uma volta inteira em radianos. Dividindo pelo total, cada bloco fica num pedaço do círculo.</p>
<div class="ideia"><b>Andares:</b> um <code>for</code> dentro de outro: o de fora conta os andares (o <code>y</code>), o de dentro dá a volta no círculo.</div>`,
c:`const material = new THREE.MeshLambertMaterial({ color: "#d9c39a" });
const forma = new THREE.BoxGeometry(0.9, 0.9, 0.9);

for (let i = 0; i < 5; i++) {
  const bloco = new THREE.Mesh(forma, material);
  bloco.position.set(i - 2, 0, 0);
  cena.add(bloco);
}`,
d:`Construa um <b>Coliseu</b>: um anel com pelo menos <b>16 blocos</b> em círculo (raio 4), com pelo menos <b>2 andares</b>.`,
dica:`for (let andar = 0; andar < 2; andar++) { for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ... bloco.position.set(Math.cos(a) * 4, andar, Math.sin(a) * 4); } }`,
r:`const material = new THREE.MeshLambertMaterial({ color: "#d9c39a" });
const forma = new THREE.BoxGeometry(0.9, 0.9, 0.9);
const total = 20;

for (let andar = 0; andar < 3; andar++) {
  for (let i = 0; i < total; i++) {
    const a = (i / total) * Math.PI * 2;
    const bloco = new THREE.Mesh(forma, material);
    bloco.position.set(Math.cos(a) * 4, andar, Math.sin(a) * 4);
    bloco.rotation.y = -a;
    cena.add(bloco);
  }
}`,
ok:x=>{ const m=x.malhas(); if(m.length<32) return false; const ys=new Set(m.map(o=>Math.round(o.position.y))); const r=m.map(o=>Math.hypot(o.position.x,o.position.z)); return ys.size>=2&&r.filter(v=>Math.abs(v-4)<0.3).length>=32; }},

{t:"3D: a câmera que gira",
tipo:"3d",
h:`<p>Na cidade do Coliseu, você gira a câmera em volta do herói. Isso usa a mesma ideia do círculo da lição anterior: a câmera anda num círculo e fica <b>sempre olhando para o centro</b>.</p>
<pre>angulo += dt * 0.5;
camera.position.set(Math.cos(angulo) * 10, 6, Math.sin(angulo) * 10);
camera.lookAt(0, 0, 0); // olhe para o centro</pre>
<p><code>lookAt</code> ("olhe para") vira a câmera para um ponto. Sem ele, a câmera andaria mas continuaria olhando para o mesmo lado.</p>
<p>O <code>6</code> no meio é a <b>altura</b> da câmera. Mais alto vê mais de cima; mais baixo vê mais de lado.</p>
<div class="ideia"><b>Os bugs de câmera</b> que a gente consertou no jogo (câmera dando meia-volta na praia, parede escondendo o herói) eram todos sobre isso: onde a câmera fica e para onde olha.</div>`,
c:`const material = new THREE.MeshLambertMaterial({ color: "#d9c39a" });
const forma = new THREE.BoxGeometry(0.9, 0.9, 0.9);
for (let andar = 0; andar < 2; andar++) {
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const bloco = new THREE.Mesh(forma, material);
    bloco.position.set(Math.cos(a) * 4, andar, Math.sin(a) * 4);
    cena.add(bloco);
  }
}
const heroi = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.6), new THREE.MeshLambertMaterial({ color: "#a8321f" }));
heroi.position.y = 0.1;
cena.add(heroi);

let angulo = 0;
aCadaQuadro(function (dt) {
  // faça a câmera girar aqui
});`,
d:`Faça a câmera <b>girar em volta da arena</b>, sempre olhando para o herói no meio.`,
dica:`Dentro do aCadaQuadro: angulo += dt * 0.5; camera.position.set(Math.cos(angulo) * 10, 6, Math.sin(angulo) * 10); camera.lookAt(0, 0, 0);`,
r:`const material = new THREE.MeshLambertMaterial({ color: "#d9c39a" });
const forma = new THREE.BoxGeometry(0.9, 0.9, 0.9);
for (let andar = 0; andar < 2; andar++) {
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const bloco = new THREE.Mesh(forma, material);
    bloco.position.set(Math.cos(a) * 4, andar, Math.sin(a) * 4);
    cena.add(bloco);
  }
}
const heroi = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.6), new THREE.MeshLambertMaterial({ color: "#a8321f" }));
heroi.position.y = 0.1;
cena.add(heroi);

let angulo = 0;
aCadaQuadro(function (dt) {
  angulo += dt * 0.5;
  camera.position.set(Math.cos(angulo) * 10, 6, Math.sin(angulo) * 10);
  camera.lookAt(0, 0, 0);
});`,
anim:1,
ok:x=>/lookAt/.test(x.code)&&x.camAntes&&Math.hypot(x.camAntes.x-x.camera.position.x,x.camAntes.z-x.camera.position.z)>0.5},

{t:"Publicar o seu site",
tipo:"quiz",
h:`<p>Todo site é feito de três línguas que trabalham juntas:</p>
<p><b>HTML:</b> o que tem na página (títulos, textos, botões).<br><b>CSS:</b> como fica (cores, tamanhos, posição).<br><b>JavaScript:</b> o que acontece (cliques, jogos, contas). Este é o que você aprendeu.</p>
<pre>&lt;!doctype html&gt;
&lt;html&gt;
  &lt;body&gt;
    &lt;h1&gt;Meu primeiro jogo&lt;/h1&gt;
    &lt;script&gt;
      console.log("Olá!");
    &lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<p>A página principal de um site sempre se chama <code>index.html</code>. Para colocar no ar de graça, o caminho mais fácil é o <b>GitHub Pages</b>: você põe os arquivos num repositório e o GitHub dá um endereço como <code>seunome.github.io/meujogo</code>. É assim que o Coliseu das IAs está no ar.</p>
<p>Um endereço próprio, como <code>meujogo.com.br</code>, é um <b>domínio</b>. Ele é alugado por ano (no Brasil, um <code>.com.br</code> custa por volta de 40 reais por ano) e depois é ligado ao GitHub Pages.</p>`,
q:[
{p:"Qual das três línguas diz <b>o que acontece</b> quando você clica num botão?",o:["HTML","CSS","JavaScript"],c:2,e:"HTML é o que tem, CSS é como fica e JavaScript é o que acontece."},
{p:"Como se chama o arquivo da página principal de um site?",o:["<code>index.html</code>","<code>principal.js</code>","<code>site.css</code>"],c:0,e:"Quando alguém abre o endereço do site, o navegador procura o index.html."},
{p:"O que é preciso para ter um endereço como <code>meujogo.com.br</code>?",o:["Nada, é automático","Alugar o domínio por ano e ligar ao site","Ter um computador ligado o dia inteiro"],c:1,e:"O GitHub Pages hospeda de graça; o domínio é o nome próprio, que se paga por ano."}
]},

{t:"Projeto final: seu mini jogo",
tela:1,setas:1,
h:`<p>Última lição! Este é um <b>jogo de verdade</b>, pequeno, com quase tudo o que você aprendeu: objetos, funções, <code>if</code>, sorteio, setas, animação, colisão e uma IA que persegue.</p>
<p>Pegue as moedas douradas com as setas e fuja do inimigo azul. Leia o código com calma: cada pedaço tem um comentário dizendo o que faz.</p>
<p>Agora ele é seu. Mude tudo: a velocidade, as cores, o tamanho, invente um poder. Quando você muda um jogo e ele faz o que você imaginou, você já é um programador.</p>
<div class="ideia"><b>O que fazer depois da escola:</b> refaça este jogo do zero, sem olhar. Depois invente outro. E quando quiser, abra um arquivo do Coliseu das IAs com a outra escola ao lado: agora você vai reconhecer as peças.</div>`,
c:`// o herói, o inimigo e a moeda
const heroi = { x: 2, y: 2 };
const inimigo = { x: 13, y: 13 };
const moeda = { x: 8, y: 8 };
let pontos = 0;
let quadro = 0;

// um número inteiro sorteado de 0 até 15
const sortear = () => Math.floor(Math.random() * 16);

// o jogador anda com as setas, sem sair da tela
quandoApertar(function (seta) {
  if (seta === "direita") heroi.x = Math.min(15, heroi.x + 1);
  if (seta === "esquerda") heroi.x = Math.max(0, heroi.x - 1);
  if (seta === "cima") heroi.y = Math.max(0, heroi.y - 1);
  if (seta === "baixo") heroi.y = Math.min(15, heroi.y + 1);
});

aCadaQuadro(function () {
  quadro++;

  // pegou a moeda: ganha ponto e a moeda pula para outro lugar
  if (heroi.x === moeda.x && heroi.y === moeda.y) {
    pontos++;
    console.log("Pontos: " + pontos);
    moeda.x = sortear();
    moeda.y = sortear();
  }

  // o inimigo persegue a cada 4 quadros
  if (quadro % 4 === 0) {
    inimigo.x += Math.sign(heroi.x - inimigo.x);
    inimigo.y += Math.sign(heroi.y - inimigo.y);
  }

  // o inimigo pegou o herói
  if (inimigo.x === heroi.x && inimigo.y === heroi.y) {
    console.log("Pego!");
    inimigo.x = 13;
    inimigo.y = 13;
  }

  // desenhar tudo
  limpar();
  pixel(moeda.x, moeda.y, "gold");
  pixel(inimigo.x, inimigo.y, "skyblue");
  pixel(heroi.x, heroi.y, "#a8321f");
});`,
d:`Dê <b>3 vidas</b> ao herói: crie <code>let vidas = 3;</code>, tire uma vida cada vez que o inimigo pegar, e quando as vidas acabarem mostre <code>FIM DE JOGO</code> e pare o jogo (dica: uma variável <code>acabou</code> que, quando for <code>true</code>, faz o quadro não fazer nada).`,
dica:`No topo: let vidas = 3; let acabou = false;  No começo do quadro: if (acabou) return;  Quando pegar: vidas--; console.log("Vidas: " + vidas); if (vidas === 0) { console.log("FIM DE JOGO"); acabou = true; }`,
r:`const heroi = { x: 2, y: 2 };
const inimigo = { x: 13, y: 13 };
const moeda = { x: 8, y: 8 };
let pontos = 0;
let quadro = 0;
let vidas = 3;
let acabou = false;

const sortear = () => Math.floor(Math.random() * 16);

quandoApertar(function (seta) {
  if (seta === "direita") heroi.x = Math.min(15, heroi.x + 1);
  if (seta === "esquerda") heroi.x = Math.max(0, heroi.x - 1);
  if (seta === "cima") heroi.y = Math.max(0, heroi.y - 1);
  if (seta === "baixo") heroi.y = Math.min(15, heroi.y + 1);
});

aCadaQuadro(function () {
  if (acabou) return;
  quadro++;

  if (heroi.x === moeda.x && heroi.y === moeda.y) {
    pontos++;
    console.log("Pontos: " + pontos);
    moeda.x = sortear();
    moeda.y = sortear();
  }

  if (quadro % 4 === 0) {
    inimigo.x += Math.sign(heroi.x - inimigo.x);
    inimigo.y += Math.sign(heroi.y - inimigo.y);
  }

  if (inimigo.x === heroi.x && inimigo.y === heroi.y) {
    vidas--;
    console.log("Vidas: " + vidas);
    inimigo.x = 13;
    inimigo.y = 13;
    if (vidas === 0) {
      console.log("FIM DE JOGO");
      acabou = true;
    }
  }

  limpar();
  pixel(moeda.x, moeda.y, "gold");
  pixel(inimigo.x, inimigo.y, "skyblue");
  pixel(heroi.x, heroi.y, "#a8321f");
});`,
ok:x=>/let\s+vidas\s*=\s*3/.test(x.code)&&/vidas\s*(--|-=\s*1|=\s*vidas\s*-\s*1)/.test(x.code)&&/FIM DE JOGO/.test(x.code)&&/acabou/.test(x.code)}
,
/* ================= PARTE 4 ================= */
{t:"Ler código que você não escreveu",
tipo:"quiz",
h:`<p>Bem-vindo à <b>Parte 4: programar com IA</b>. Quando a IA escreve o código, o seu trabalho muda: em vez de digitar tudo, você precisa <b>ler, entender e conferir</b>. Ler código é uma habilidade própria, e dá para treinar.</p>
<p>A receita para ler um pedaço de código que você nunca viu:</p>
<p><b>1. Leia os comentários primeiro.</b> Eles dizem a intenção.<br><b>2. Leia os nomes.</b> Bons nomes contam a história: <code>gastarFolego</code> gasta fôlego.<br><b>3. O que entra e o que sai?</b> Olhe os parênteses e o <code>return</code>.<br><b>4. Siga uma variável.</b> Escolha uma (como <code>h.folego</code>) e veja tudo o que acontece com ela, linha por linha.</p>
<p>Este pedaço é <b>de verdade</b>, do arquivo <code>src/game/acao/motor.ts</code> do Coliseu (só tirei os tipos do TypeScript para ficar mais fácil):</p>
<pre>/** Gasta o fôlego. Acabou: CANSADO. */
function gastarFolego(s, custo, grande) {
  const h = s.heroi;
  h.folego = Math.max(0, h.folego - custo);
  if (grande) h.gastouEm = s.t;
  if (h.folego &lt;= 0.5 &amp;&amp; !h.cansado) {
    h.folego = 0;
    h.cansado = true;
    h.gastouEm = s.t;
    evento(s, 'semfolego', h.x, 2.8, undefined, 'SEM FÔLEGO!');
  }
}</pre>
<p>Pistas: <code>s</code> é o estado da luta inteira, <code>h</code> é o herói, <code>s.t</code> é o tempo da luta e <code>!</code> quer dizer "não".</p>`,
q:[
{p:"Por que a linha usa <code>Math.max(0, h.folego - custo)</code>?",o:["Para o fôlego nunca ficar negativo","Para o fôlego dobrar","Para sortear o fôlego"],c:0,e:"É o mesmo grampo da lição 18: o menor valor possível é 0."},
{p:"O que acontece quando o fôlego chega perto de zero e o herói ainda não estava cansado?",o:["Nada","O herói fica cansado e aparece SEM FÔLEGO!","O herói ganha vida"],c:1,e:"Repare no !h.cansado: o aviso só aparece na primeira vez, não toda hora."},
{p:"Para que serve o <code>grande</code>?",o:["Deixar o herói maior na tela","Marcar a hora em que um golpe grande gastou fôlego","Dar dano dobrado"],c:1,e:"gastouEm guarda o tempo s.t. Outra parte do motor usa isso para o fôlego demorar um pouco antes de voltar."}
]},

{t:"Seguir um nome pelo projeto",
tipo:"quiz",
h:`<p>Num projeto grande, um pedaço de código quase sempre usa coisas que estão <b>em outro lugar</b>. O truque é <b>procurar o nome</b> pelo projeto inteiro. No editor de código, isso é a busca em todos os arquivos (no VS Code: Ctrl+Shift+F). Programadores fazem isso o tempo todo.</p>
<p>Mais um pedaço <b>de verdade</b> do <code>motor.ts</code>: quanto ânimo cada coisa dá na luta.</p>
<pre>export const ANIMO_GANHO = {
  acerto: 7,
  defendido: 3,   // golpe que bateu no escudo do inimigo
  bloqueio: 6,
  perfeita: 16,   // defesa perfeita
  esquiva: 6,
  apanhou: 5,     // quem apanha fica com raiva
};

/** Somar Ânimo (nunca passa do máximo). */
export function ganharAnimo(h, quanto) {
  h.animo = Math.min(ANIMO_MAX, h.animo + quanto);
}</pre>
<p>Repare: <code>ANIMO_MAX</code> não aparece aqui. Ele foi criado em outra linha. Para saber quanto vale, você procura <code>ANIMO_MAX</code> no projeto. Nesta pergunta, imagine que você procurou e achou <code>ANIMO_MAX = 100</code>.</p>
<div class="ideia"><b>Por que um objeto com os números:</b> se o Lucas achar que a defesa perfeita deve dar mais ânimo, muda um número só, num lugar só. Ninguém precisa caçar o 16 escondido no meio do código.</div>`,
q:[
{p:"Quanto ânimo uma <b>defesa perfeita</b> dá?",o:["7","16","100"],c:1,e:"ANIMO_GANHO.perfeita vale 16."},
{p:"O herói tem 95 de ânimo e acerta um golpe (<code>ganharAnimo(h, ANIMO_GANHO.acerto)</code>). Com quanto ele fica?",o:["102","100","95"],c:1,e:"95 + 7 daria 102, mas o Math.min prende no máximo, 100."},
{p:"Você achou <code>ganharAnimo</code> e quer saber em que momentos da luta ela é chamada. O que fazer?",o:["Procurar \"ganharAnimo\" em todos os arquivos","Ler o projeto inteiro do começo","Apagar a função e ver o que quebra"],c:0,e:"A busca mostra todas as linhas que chamam a função, e cada uma é um momento em que o ânimo sobe."}
]},

{t:"Mensagens de erro de verdade",
tipo:"quiz",
h:`<p>Nesta escola as mensagens de erro vêm em português. No mundo real, elas vêm <b>em inglês</b> e com um formato fixo. Depois que você aprende o formato, todas ficam fáceis:</p>
<pre>TypeError: Cannot read properties of undefined (reading 'vida')
    at calcularDano (luta.ts:42:15)</pre>
<p><b>TypeError</b> é o tipo do erro. Depois vem a <b>mensagem</b>. Embaixo, <b>onde</b> aconteceu: dentro da função <code>calcularDano</code>, no arquivo <code>luta.ts</code>, <b>linha 42</b>, coluna 15.</p>
<p>Os mais comuns:</p>
<p><code>ReferenceError: x is not defined</code>: o nome <code>x</code> não existe (escrito errado ou nunca criado).<br><code>TypeError: Cannot read properties of undefined (reading 'vida')</code>: você tentou pegar <code>.vida</code> de algo que não existe, como <code>inimigo.vida</code> quando <code>inimigo</code> é <code>undefined</code>.<br><code>TypeError: x is not a function</code>: tentou chamar com <code>()</code> algo que não é função.<br><code>SyntaxError: Unexpected token '}'</code>: erro de escrita, como uma chave sobrando.</p>
<p>E o TypeScript tem os dele, que aparecem antes de rodar:</p>
<pre>Type 'string' is not assignable to type 'number'.</pre>
<p>Quer dizer: você tentou guardar um texto onde só cabe número.</p>
<div class="ideia"><b>Com a IA:</b> quando der erro, copie a mensagem <b>inteira</b>, com a linha do "at", e mande para a IA. Ela acha muito mais rápido com isso do que com "deu erro".</div>`,
q:[
{p:"<code>TypeError: Cannot read properties of undefined (reading 'nome') at mostrar (menu.ts:18:20)</code>. Onde você olha primeiro?",o:["No arquivo menu.ts, linha 18","No arquivo index.html","Em todos os arquivos que têm \"nome\""],c:0,e:"O \"at\" diz o arquivo e a linha. Lá, alguma coisa antes do .nome está undefined."},
{p:"<code>ReferenceError: folego is not defined</code>. O que provavelmente aconteceu?",o:["O fôlego acabou","O nome folego não existe ali: foi escrito errado ou nunca foi criado","O computador está sem memória"],c:1,e:"Talvez o certo fosse heroi.folego, ou falta o let folego antes."},
{p:"O TypeScript avisa <code>Type 'string' is not assignable to type 'number'</code>. O que isso quer dizer?",o:["Tem um texto indo para um lugar que só aceita número","O número é grande demais","Falta um ponto e vírgula"],c:0,e:"É o TypeScript te salvando antes de rodar, como na lição 23."}
]},

{t:"Os bugs que a IA costuma criar",
h:`<p>A IA escreve código que <b>parece</b> certo. O perigo é exatamente esse: ele roda, parece bonito, e esconde um erro que só aparece num caso especial. Os mais comuns:</p>
<p><b>1. Lista vazia:</b> dividir pelo tamanho de uma lista vazia dá <code>NaN</code> ("não é um número"). Sempre pergunte: e se a lista estiver vazia?<br><b>2. Uma posição a mais:</b> a última posição de uma lista é <code>lista.length - 1</code>, e não <code>lista.length</code> (lembra que começa no 0?).<br><b>3. Mexer no objeto que entrou:</b> mudar o objeto que a função recebeu, em vez de devolver uma cópia (lição 17). No Coliseu, isso pode estragar um save.<br><b>4. Esquecer o limite:</b> curar acima da vida máxima, gastar abaixo de zero.</p>
<p>As três funções ao lado foram "escritas por uma IA". Cada uma tem <b>um</b> desses bugs. Rode e veja os resultados estranhos.</p>`,
c:`// A IA disse: "a média do dano dos golpes"
function media(lista) {
  let soma = 0;
  for (const n of lista) soma += n;
  return soma / lista.length;
}

// A IA disse: "o último golpe da lista"
function ultimoGolpe(lista) {
  return lista[lista.length];
}

// A IA disse: "devolve o herói curado, sem passar da vida máxima"
function curar(heroi, qtd) {
  heroi.vida = heroi.vida + qtd;
  return heroi;
}

console.log(media([10, 20, 30]), media([]));
console.log(ultimoGolpe(["corte", "chute", "investida"]));
const h = { vida: 90, max: 100 };
const c = curar(h, 30);
console.log(h.vida, c.vida);`,
d:`Conserte as três funções: <code>media</code> de uma lista vazia devolve <code>0</code>; <code>ultimoGolpe</code> devolve o último de verdade; <code>curar</code> devolve um herói <b>novo</b>, sem mexer no original, e nunca passa de <code>heroi.max</code>.`,
dica:`if (lista.length === 0) return 0;   lista[lista.length - 1]   return { ...heroi, vida: Math.min(heroi.max, heroi.vida + qtd) };`,
r:`function media(lista) {
  if (lista.length === 0) return 0;
  let soma = 0;
  for (const n of lista) soma += n;
  return soma / lista.length;
}

function ultimoGolpe(lista) {
  return lista[lista.length - 1];
}

function curar(heroi, qtd) {
  return { ...heroi, vida: Math.min(heroi.max, heroi.vida + qtd) };
}

console.log(media([10, 20, 30]), media([]));
console.log(ultimoGolpe(["corte", "chute", "investida"]));
const h = { vida: 90, max: 100 };
const c = curar(h, 30);
console.log(h.vida, c.vida);`,
fim:`if(typeof media!=="function"||typeof ultimoGolpe!=="function"||typeof curar!=="function")return null;const h={vida:90,max:100};const c=curar(h,30);const d=curar({vida:10,max:100},5);return [media([]),media([4,8]),ultimoGolpe(["a","b","c"]),h.vida,c.vida,c!==h,d.vida];`,
ok:x=>eq(x.ret,[0,6,"c",90,100,true,15])},

{t:"Conferir sem confiar",
h:`<p>Uma regra de ouro de quem programa com IA: <b>"a IA disse que funciona" não é prova</b>. Prova é um teste que passou.</p>
<p>A IA pode dizer "pronto, ordenei do mais forte para o mais fraco e não mudei a lista original" e ter feito o contrário. Ela não está mentindo de propósito: ela realmente acha que fez certo. Por isso você confere.</p>
<p>Ao lado, a função <code>ordenarPorForca</code> veio com esta promessa da IA:</p>
<div class="ideia"><b>A IA disse:</b> "Fiz a função ordenarPorForca. Ela devolve os heróis do <b>mais forte para o mais fraco</b> e <b>não muda</b> a lista original."</div>
<p>Uma pista: <code>lista.sort(...)</code> organiza a lista <b>dentro dela mesma</b> (muda a original). E a conta <code>a.forca - b.forca</code> deixa o menor primeiro. Para não mudar a original, copie antes: <code>[...lista].sort(...)</code>.</p>`,
c:`function ordenarPorForca(lista) {
  return lista.sort((a, b) => a.forca - b.forca);
}

const herois = [
  { nome: "Helios", forca: 9 },
  { nome: "Cassius", forca: 12 },
  { nome: "Octavius", forca: 10 },
];

// escreva os testes aqui, com testar e igual
`,
d:`Primeiro escreva <b>2 testes</b> que conferem as duas promessas da IA (a ordem e a lista original intacta) e veja eles <b>falharem</b>. Depois conserte a função até os testes passarem.`,
dica:`testar("mais forte primeiro", () => { igual(ordenarPorForca(herois)[0].nome, "Cassius"); });  testar("não muda a original", () => { ordenarPorForca(herois); igual(herois[0].nome, "Helios"); });  Conserto: return [...lista].sort((a, b) => b.forca - a.forca);`,
r:`function ordenarPorForca(lista) {
  return [...lista].sort((a, b) => b.forca - a.forca);
}

const herois = [
  { nome: "Helios", forca: 9 },
  { nome: "Cassius", forca: 12 },
  { nome: "Octavius", forca: 10 },
];

testar("mais forte primeiro", () => {
  igual(ordenarPorForca(herois).map((h) => h.nome), ["Cassius", "Octavius", "Helios"]);
});

testar("não muda a lista original", () => {
  ordenarPorForca(herois);
  igual(herois[0].nome, "Helios");
});`,
fim:`if(typeof ordenarPorForca!=="function")return null;const l=[{n:"a",forca:1},{n:"b",forca:5},{n:"c",forca:3}];const o=ordenarPorForca(l);return [o.map(h=>h.n).join(""),l.map(h=>h.n).join("")];`,
ok:x=>x.testes.ok>=2&&x.testes.falhou===0&&eq(x.ret,["bca","abc"])},

{t:"Ler um diff",
tipo:"quiz",
h:`<p>Quando a IA (ou qualquer programador) muda o código, a mudança aparece como um <b>diff</b> (de "diferença"). É o que você revisa antes de aceitar. As regras:</p>
<p>Linha que começa com <code>-</code> (vermelha nos sites): <b>saiu</b>.<br>Linha que começa com <code>+</code> (verde): <b>entrou</b>.<br>Linha sem sinal: ficou igual, só aparece para dar contexto.</p>
<p>Este diff é <b>de verdade</b>, do Coliseu, de hoje: o conserto daquele teste que confundia a grama da rua com a saída das casas (simplifiquei um pouco):</p>
<pre>  for (const q of s.portas) {
    livre(q.para.andar, q.para.x, q.para.y);
-   if (ladrilho(q.para.andar, q.para.x, q.para.y) === SALA.SAIDA)
+   // a SAÍDA só existe dentro das salas (na rua o mesmo número é a GRAMA)
+   if (q.para.andar.startsWith('sala:') &amp;&amp;
+       ladrilho(q.para.andar, q.para.x, q.para.y) === SALA.SAIDA)
      erros.push('chega em cima de uma saída');
  }</pre>
<p><code>startsWith('sala:')</code> pergunta se o texto <b>começa com</b> "sala:". Os andares das salas se chamam <code>sala:alguma-coisa</code>, e a rua se chama <code>rua</code>.</p>
<div class="ideia"><b>Revisar um diff</b> é perguntar: o que mudou? Por quê? Isso pode quebrar outra coisa? O que antes acontecia e agora não acontece mais?</div>`,
q:[
{p:"Quantas linhas <b>saíram</b> e quantas <b>entraram</b> nesse diff?",o:["1 saiu, 3 entraram","3 saíram, 1 entrou","Nenhuma saiu"],c:0,e:"Uma linha com - e três com + (uma delas é só um comentário)."},
{p:"Antes do conserto, uma porta que chegava na grama da rua era marcada como erro. E agora?",o:["Continua sendo erro","Não é mais erro, porque o teste só confere dentro das salas","O jogo apaga a porta"],c:1,e:"O && faz a segunda pergunta só acontecer quando o andar começa com sala:."},
{p:"Qual é a pergunta mais importante ao revisar uma mudança num <b>teste</b>?",o:["Se o código ficou mais curto","Se o teste ficou mais fácil de passar só para esconder um erro de verdade","Se tem comentário"],c:1,e:"Aqui o teste estava errado de verdade (grama não é saída). Mas \"afrouxar o teste para passar\" é um truque perigoso, e quem revisa precisa perceber."}
]},

{t:"Pedir bem para a IA",
tipo:"quiz",
h:`<p>A IA é tão boa quanto o pedido. O mesmo pedido, escrito de dois jeitos, dá resultados muito diferentes. Um bom pedido tem:</p>
<p><b>Onde:</b> qual tela, qual lugar, qual personagem.<br><b>O que você fez:</b> os passos para o problema acontecer.<br><b>O que esperava</b> e <b>o que aconteceu</b>.<br><b>Prova:</b> print, vídeo ou a mensagem de erro inteira.<br><b>Limites:</b> o que a IA <b>não</b> pode mexer ("não mexa nos saves").</p>
<p>Você já faz muito disso! Quando você mandou as 5 prints da cidade (herói sumindo, parede, portas, barril, praia), cada problema virou um conserto certinho. Já um pedido como "tá tudo ruim" deixa a IA sem saber por onde começar.</p>
<div class="ideia"><b>Mais dois truques:</b> peça para a IA <b>explicar antes de mudar</b> quando a mudança for grande. E peça <b>um passo de cada vez</b>: é mais fácil conferir 3 coisas do que 30.</div>`,
q:[
{p:"Qual pedido é melhor?",o:["\"Arruma a luta.\"","\"Nas Ondas, quando o Cassius defende de costas, o dano não diminui. Era para cair pela metade. Acontece sempre, no celular. Mando um vídeo.\"","\"A luta tá estranha, faz ela ficar boa.\""],c:1,e:"Tem onde, o que acontece, o que era para acontecer, quando e uma prova."},
{p:"A IA respondeu: \"Pronto, consertei!\". O que você faz?",o:["Acredito e passo para a próxima coisa","Testo eu mesmo, do jeito que o problema acontecia","Peço para ela consertar de novo"],c:1,e:"Conferir sem confiar, como na lição 45. Se o problema era no celular, teste no celular."},
{p:"Por que dizer limites como \"não mexa nos saves\"?",o:["Porque a IA não sabe o que é importante para você se você não disser","Para o código ficar mais rápido","Não precisa, a IA sempre sabe"],c:0,e:"Você conhece as regras do seu projeto. A IA só conhece as que você contou."},
{p:"Você quer uma mudança grande, como trocar o jeito de andar na cidade. O que pedir primeiro?",o:["Que ela faça tudo de uma vez","Que ela explique o plano antes de mudar","Que ela apague o código antigo"],c:1,e:"Assim você corrige a ideia antes de virar código, que é muito mais barato."}
]},

{t:"O console.log detetive",
h:`<p>Quando um bug está escondido, o melhor truque de detetive é <b>espiar as variáveis no meio do caminho</b>. Coloque <code>console.log</code> dentro do código e veja o valor de cada coisa, passo a passo. Os programadores profissionais fazem isso o tempo todo.</p>
<pre>for (const golpe of combo) {
  soma = soma + golpe;
  console.log("golpe:", golpe, "soma:", soma); // espiando
}</pre>
<p>O código ao lado soma o dano de um combo de três golpes: <code>10 + 5 + 8</code>. Deveria dar <code>23</code>... mas dá uma coisa muito estranha.</p>
<p>Pista: <code>typeof x</code> diz o <b>tipo</b> de uma coisa: <code>"number"</code> (número) ou <code>"string"</code> (texto). Lembra da lição 4? Texto + número vira texto grudado.</p>
<div class="ideia"><b>Depois de achar:</b> apague os console.log de espiar. Eles são ferramenta, não fazem parte do jogo.</div>`,
c:`// o dano de cada golpe veio de uma tela de opções
const combo = [10, "5", 8];

let soma = 0;
for (const golpe of combo) {
  soma = soma + golpe;
}
console.log("Dano do combo: " + soma);`,
d:`Use <code>console.log</code> e <code>typeof</code> para descobrir o culpado e conserte o código <b>sem mudar a lista</b>: transforme cada golpe em número antes de somar. Deve aparecer <code>Dano do combo: 23</code>.`,
dica:`O "5" é um texto. Number("5") vira o número 5: soma = soma + Number(golpe);`,
r:`const combo = [10, "5", 8];

let soma = 0;
for (const golpe of combo) {
  soma = soma + Number(golpe);
}
console.log("Dano do combo: " + soma);`,
ok:x=>x.out.includes("Dano do combo: 23")&&/\[\s*10\s*,\s*"5"\s*,\s*8\s*\]/.test(x.code)},

{t:"Ler um pedaço do Coliseu",
tipo:"quiz",
h:`<p>Agora um pedaço <b>de verdade</b>, exatamente como está no <code>motor.ts</code>, com o TypeScript e tudo. Ele decide se o herói pode gastar fôlego (para pular, esquivar ou dar o golpe forte):</p>
<pre>/** Dá para gastar? Com fôlego, sempre (a última esquiva sai,
    mas cansa); cansado, só se tiver o custo inteiro. */
export const podeGastar = (h: Heroi, custo: number) =&gt;
  (h.cansado ? h.folego &gt;= custo : h.folego &gt; 0);</pre>
<p>Você já conhece todas as peças: <code>export</code> (lição 22), função seta (15), os tipos <code>: Heroi</code> e <code>: number</code> (23) e o <code>?</code> (15).</p>
<p>Leia assim: <b>"se o herói está cansado, ele só pode gastar se tiver o fôlego inteiro do custo; se não está cansado, pode gastar se tiver qualquer fôlego"</b>.</p>
<div class="ideia"><b>Repare no comentário:</b> ele explica a <b>regra do jogo</b>, não o código. "A última esquiva sai, mas cansa" é uma decisão de design, e o código só obedece.</div>`,
q:[
{p:"Herói <b>não</b> cansado, com <code>folego = 1</code>, quer uma esquiva que custa <code>30</code>. <code>podeGastar</code> devolve...",o:["true: sem cansaço, qualquer fôlego deixa","false: não tem 30","Dá erro"],c:0,e:"Não cansado, a pergunta é só folego > 0. É a \"última esquiva sai, mas cansa\" do comentário."},
{p:"Herói <b>cansado</b>, com <code>folego = 20</code>, quer um golpe forte que custa <code>30</code>. <code>podeGastar</code> devolve...",o:["true","false: cansado precisa do custo inteiro","Depende do Ânimo"],c:1,e:"Cansado, a pergunta vira folego >= custo, e 20 não é maior ou igual a 30."},
{p:"Se você apagar <code>: Heroi</code> e <code>: number</code>, o que acontece com o jogo?",o:["O jogo para de funcionar","Funciona igual: os tipos só ajudam a achar erros antes de rodar","O fôlego some"],c:1,e:"Tirando os tipos, sobra JavaScript normal (lição 23). Mas você perde os avisos."}
]},

{t:"Projeto: revisor de código",
h:`<p>Última lição da Parte 4! Você é o <b>revisor</b>. A IA mandou a função <code>comprar</code>, da loja do jogo, com esta descrição:</p>
<div class="ideia"><b>A IA disse:</b> "A função comprar(save, item) compra o item se o jogador tiver moedas suficientes: tira as moedas e coloca o item na lista. Se não tiver moedas, devolve o save sem mudar nada. Ela nunca mexe no save original."</div>
<p>Leia o código ao lado com calma, como um detetive, e compare <b>cada frase</b> da promessa com o que o código faz de verdade. Tem <b>3 problemas</b>. Pense nos casos especiais: e se o jogador tiver <b>exatamente</b> o preço? E se não tiver moedas? O save original continua igual?</p>
<p>Escreva testes para as promessas, veja eles falharem, conserte e veja eles passarem. Esse é o trabalho de quem programa com IA, todos os dias.</p>`,
c:`function comprar(save, item) {
  if (save.moedas > item.preco) {
    save.moedas = save.moedas - item.preco;
    save.itens.push(item.nome);
    return save;
  }
}

const espada = { nome: "Espada de Bronze", preco: 20 };

// escreva os seus testes aqui
`,
d:`Escreva <b>pelo menos 3 testes</b> (compra com o preço exato, sem moedas devolve o save igual, save original intacto) e conserte <code>comprar</code> até todos passarem. A escola ainda testa uns casos escondidos.`,
dica:`Os 3 bugs: > devia ser >=; ela muda o save original (use {...save, moedas: ..., itens: [...save.itens, item.nome]}); e quando falta moeda ela não devolve nada (falta return save no fim).`,
r:`function comprar(save, item) {
  if (save.moedas >= item.preco) {
    return { ...save, moedas: save.moedas - item.preco, itens: [...save.itens, item.nome] };
  }
  return save;
}

const espada = { nome: "Espada de Bronze", preco: 20 };

testar("compra com o preço exato", () => {
  const novo = comprar({ moedas: 20, itens: [] }, espada);
  igual(novo.moedas, 0);
  igual(novo.itens, ["Espada de Bronze"]);
});

testar("sem moedas devolve o save igual", () => {
  const save = { moedas: 5, itens: [] };
  igual(comprar(save, espada), save);
});

testar("não mexe no save original", () => {
  const save = { moedas: 50, itens: [] };
  comprar(save, espada);
  igual(save.moedas, 50);
  igual(save.itens.length, 0);
});`,
fim:`if(typeof comprar!=="function")return null;const it={nome:"X",preco:10};const a={moedas:10,itens:["Y"]};const n=comprar(a,it);const b={moedas:3,itens:[]};const m=comprar(b,it);return [n&&n.moedas,n&&n.itens.join(","),a.moedas,a.itens.length,m===b||eq(m,b),m&&m.moedas];`,
ok:x=>x.testes.ok>=3&&x.testes.falhou===0&&eq(x.ret,[0,"Y,X",10,1,true,3])}

];

const PARTES = [{n:"PARTE 1: AS PEÇAS", de:0, ate:13}, {n:"PARTE 2: DO JEITO DO JOGO", de:14, ate:29}, {n:"PARTE 3: SAVE, SOM, IA E 3D", de:30, ate:39}, {n:"PARTE 4: PROGRAMAR COM IA", de:40, ate:L.length-1}];
