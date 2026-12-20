/* Escola do Código: o CURSO DE PYTHON. 33 lições em 3 partes.
   Cada lição: t = título, h = explicação, c = código inicial, d = desafio, dica, r = resposta,
   ok = a conferência (recebe x: out = linhas da saída, code, ret = o valor de "fim", px/pxAll = pixels, quadros, ent = entradas),
   fim = uma expressão em Python que a escola calcula depois do código do aluno (para testar as funções dele),
   ent = as ENTRADAS que já vêm escritas (para o input), tela/setas/anim = a tela de pixels, tipo:"quiz" = só perguntas.
   Os endereços são #py-1 até #py-33. */

const LP = [
/* ================= PARTE 1: PRIMEIROS PASSOS ================= */
{t:"O Python obedece",
h:`<p>Python é outra linguagem de programação. Ela é muito usada para ensinar, para ciência, para IA e para robôs. As ideias são as mesmas do JavaScript: o computador faz exatamente o que está escrito, uma linha de cada vez, de cima para baixo.</p>
<p>A primeira ordem é o <code>print</code>. Ela mostra uma mensagem na caixa preta de baixo, a <b>saída</b>.</p>
<pre>print("Olá, Roma!")</pre>
<p>O texto fica entre <b>aspas</b>. Repare: no Python não tem <code>;</code> no fim da linha. Cada linha já é uma ordem.</p>
<div class="ideia"><b>Experimente:</b> aperte RODAR. Na primeira vez o Python demora uns segundos para carregar: ele é um Python de verdade, rodando dentro do navegador. Depois tire uma das aspas de propósito e veja o erro.</div>`,
c:`print("Olá, Roma!")
print("Eu estou aprendendo Python.")`,
d:`Mostre três linhas com <code>print</code>: o seu nome, a frase <code>Eu vou fazer um jogo</code> e <code>Ave, Coliseu!</code>`,
dica:`Escreva três linhas, cada uma com print("...")`,
r:`print("Lucas")
print("Eu vou fazer um jogo")
print("Ave, Coliseu!")`,
ok:x=>/print\s*\(/.test(x.code)&&x.out.length>=3&&x.out.some(s=>/coliseu/i.test(s))&&x.out.some(s=>/jogo/i.test(s))},

{t:"Comentários: bilhetes no código",
h:`<p>No Python, tudo que vem depois de <code>#</code> é um <b>comentário</b>: um bilhete para pessoas. O computador ignora.</p>
<pre># Este programa apresenta o gladiador
print("Cassius entra na arena")  # o nome dele</pre>
<p>No JavaScript o comentário era <code>//</code>. No Python é <code>#</code>.</p>
<p>Um truque que todo programador usa: colocar <code>#</code> na frente de uma linha para <b>desligar</b> ela sem apagar. Depois, para ligar de novo, é só tirar o <code>#</code>.</p>`,
c:`# Este programa apresenta o gladiador
print("Cassius entra na arena")  # o nome dele
print("Isto não devia aparecer")`,
d:`Desligue a linha <code>print("Isto não devia aparecer")</code> colocando <code>#</code> na frente dela. Na saída deve aparecer só <code>Cassius entra na arena</code>.`,
dica:`Coloque # bem no começo da terceira linha: # print("Isto não devia aparecer")`,
r:`# Este programa apresenta o gladiador
print("Cassius entra na arena")  # o nome dele
# print("Isto não devia aparecer")`,
ok:x=>x.out.length===1&&x.out[0]==="Cassius entra na arena"&&/#\s*print\s*\(\s*"Isto/.test(x.code)},

{t:"Variáveis: caixinhas com nome",
h:`<p>Uma variável é uma caixinha com nome que guarda uma coisa. No Python é mais curto que no JavaScript: <b>não tem <code>let</code></b>. É só o nome, o <code>=</code> e o valor.</p>
<pre>nome = "Cassius"
vida = 100
print(nome)
print(vida)</pre>
<p>O <code>=</code> quer dizer <b>"guarde isto aqui dentro"</b>. Sem aspas, <code>print(nome)</code> mostra o que está dentro da caixinha.</p>
<div class="ideia"><b>Nomes no Python:</b> sem espaço, sem acento, e não pode começar com número. Para duas palavras, o Python usa <b>sublinhado</b>: <code>vida_maxima</code>. (No JavaScript era <code>vidaMaxima</code>.)</div>`,
c:`nome = "Cassius"
vida = 100
print(nome)
print(vida)`,
d:`Crie uma variável <code>heroi</code> com o texto <code>"Helios"</code> e uma variável <code>forca</code> com o número <code>12</code>. Mostre as duas.`,
dica:`Número não leva aspas: forca = 12`,
r:`heroi = "Helios"
forca = 12
print(heroi)
print(forca)`,
ok:x=>/^\s*heroi\s*=/m.test(x.code)&&/^\s*forca\s*=/m.test(x.code)&&x.out.includes("Helios")&&x.out.includes("12")},

{t:"Números e contas",
h:`<p>Os sinais das contas: <code>+</code> somar, <code>-</code> diminuir, <code>*</code> multiplicar e <code>/</code> dividir. O Python tem mais três:</p>
<pre>print(10 / 2)   # 5.0  (a divisão / sempre dá número com ponto)
print(7 // 2)   # 3    (divisão inteira: joga fora o que sobra)
print(7 % 2)    # 1    (o resto da divisão)
print(2 ** 3)   # 8    (potência: 2 x 2 x 2)</pre>
<p>Para tirar vida, leia assim: <b>"pegue o que tem em vida, tire 25 e guarde de volta em vida"</b>:</p>
<pre>vida = 100
vida = vida - 25
print(vida)   # 75</pre>
<div class="ideia"><b>Atalho:</b> <code>vida -= 25</code> é o mesmo que <code>vida = vida - 25</code>. No Python <b>não existe</b> <code>vida++</code>: use <code>vida += 1</code>.</div>`,
c:`vida = 100
vida = vida - 25
print(vida)

print(10 / 2)
print(7 // 2)
print(7 % 2)`,
d:`Cassius tem <code>100</code> de vida e leva <b>3 golpes</b> de <code>15</code>. Faça as contas com código e mostre a vida que sobrou. Não vale escrever a resposta direto!`,
dica:`Comece com vida = 100 e depois tire 15 três vezes (ou use vida -= 15).`,
r:`vida = 100
vida -= 15
vida -= 15
vida -= 15
print(vida)`,
ok:x=>x.out.includes("55")&&/15/.test(x.code)&&!/55/.test(x.code)},

{t:"Textos e f-strings",
h:`<p>Dá para juntar textos com <code>+</code>, mas só texto com texto. Juntar texto com número dá erro no Python (no JavaScript não dava):</p>
<pre>vida = 80
print("Vida: " + vida)        # erro!
print("Vida: " + str(vida))   # str() transforma em texto</pre>
<p>O jeito mais fácil é o <b>f-string</b>: um <code>f</code> antes das aspas. Dentro dele, o que estiver entre <code>{ }</code> é trocado pelo valor:</p>
<pre>nome = "Cassius"
vida = 100
print(f"{nome} tem {vida} de vida")</pre>
<p>É igual à crase do JavaScript, mas com <code>f"..."</code> e <code>{ }</code> sem o <code>$</code>.</p>`,
c:`nome = "Cassius"
vida = 100
print(nome + " tem " + str(vida) + " de vida")
print(f"{nome} tem {vida} de vida")`,
d:`Crie as variáveis <code>nome</code> com <code>"Octavius"</code> e <code>vida</code> com <code>80</code>, e mostre exatamente <code>Octavius tem 80 de vida</code> usando um <b>f-string</b> com as variáveis.`,
dica:`print(f"{nome} tem {vida} de vida"). Não esqueça o f antes das aspas.`,
r:`nome = "Octavius"
vida = 80
print(f"{nome} tem {vida} de vida")`,
ok:x=>x.out.includes("Octavius tem 80 de vida")&&/\bf["']/.test(x.code)&&/=\s*80\b/.test(x.code)},

{t:"input: perguntar ao jogador",
ent:"Lucas\n30",
h:`<p>O <code>input</code> faz uma pergunta e espera a pessoa escrever a resposta:</p>
<pre>nome = input("Qual é o seu nome? ")
print(f"Ave, {nome}!")</pre>
<p>Num computador, o programa pararia e esperaria você digitar. Aqui na escola é assim: você escreve as respostas <b>antes</b>, na caixa <b>ENTRADAS</b> embaixo do editor, uma por linha. Cada <code>input()</code> pega a próxima linha. A pergunta e a resposta aparecem juntas na saída.</p>
<p>Muito importante: o <code>input</code> sempre devolve um <b>texto</b>, mesmo que a pessoa escreva um número. Para fazer contas, transforme com <code>int()</code>:</p>
<pre>moedas = int(input("Quantas moedas? "))
print(moedas + 10)</pre>
<div class="ideia"><b>Experimente:</b> troque <code>Lucas</code> por outro nome na caixa ENTRADAS e rode de novo.</div>`,
c:`nome = input("Qual é o seu nome? ")
print(f"Ave, {nome}!")`,
d:`Use <b>dois</b> <code>input</code>: o nome do gladiador e quantas moedas ele tem. Mostre <code>Lucas tem 30 moedas</code> e depois <code>Depois da luta: 40 moedas</code> (as moedas mais 10, calculado pelo código). Use os valores que vierem das ENTRADAS, não escreva Lucas nem 30 no código.`,
dica:`moedas = int(input("Quantas moedas? ")). Depois print(f"{nome} tem {moedas} moedas") e print(f"Depois da luta: {moedas + 10} moedas").`,
r:`nome = input("Nome do gladiador: ")
moedas = int(input("Quantas moedas? "))
print(f"{nome} tem {moedas} moedas")
print(f"Depois da luta: {moedas + 10} moedas")`,
ok:x=>x.ent.length>=2&&(x.code.match(/input\s*\(/g)||[]).length>=2&&/int\s*\(/.test(x.code)&&!x.code.includes(x.ent[0])&&x.out.some(s=>s.includes(`${x.ent[0]} tem ${+x.ent[1]} moedas`))&&x.out.some(s=>s.includes(`Depois da luta: ${+x.ent[1]+10} moedas`))},

{t:"Decisões: if, elif e else",
h:`<p>Para decidir, o Python usa <code>if</code> (se), <code>elif</code> (senão, se) e <code>else</code> (senão):</p>
<pre>moedas = 25
if moedas &gt;= 20:
    print("Pode comprar a espada!")
elif moedas &gt;= 10:
    print("Dá para comprar o escudo.")
else:
    print("Faltam moedas.")</pre>
<p>Repare em duas coisas que são do Python:</p>
<p><b>1.</b> A linha da pergunta termina com <b>dois pontos</b> <code>:</code><br><b>2.</b> O que fica <b>dentro</b> do if vai com <b>4 espaços</b> no começo. No JavaScript eram as chaves <code>{ }</code>. No Python são os espaços.</p>
<p>O Python testa de cima para baixo e só faz o primeiro que der certo.</p>`,
c:`moedas = 25
if moedas >= 20:
    print("Pode comprar a espada!")
elif moedas >= 10:
    print("Dá para comprar o escudo.")
else:
    print("Faltam moedas.")`,
d:`Com <code>vida = 20</code>, mostre <code>Derrotado!</code> se a vida for 0 ou menos, <code>Quase caindo!</code> se for menor que 30, e <code>De pé!</code> nos outros casos. Use <code>if</code>, <code>elif</code> e <code>else</code>. Depois troque a vida para 0 e para 80 e veja as outras mensagens.`,
dica:`if vida <= 0: ... elif vida < 30: ... else: ... (não esqueça os dois pontos e os 4 espaços)`,
r:`vida = 20
if vida <= 0:
    print("Derrotado!")
elif vida < 30:
    print("Quase caindo!")
else:
    print("De pé!")`,
ok:x=>{ const m=x.code.match(/^\s*vida\s*=\s*(-?\d+)/m); if(!m||!/\bif\b/.test(x.code)||!/\belif\b/.test(x.code)||!/\belse\s*:/.test(x.code)) return false; const v=+m[1]; const e=v<=0?"Derrotado!":v<30?"Quase caindo!":"De pé!"; return x.out.length===1&&x.out[0]===e; }},

{t:"Comparações: True, False, and, or, not",
h:`<p>Uma pergunta como <code>vida &gt; 0</code> tem duas respostas possíveis: <code>True</code> (verdadeiro) ou <code>False</code> (falso). No Python elas começam com <b>letra maiúscula</b>.</p>
<pre>print(5 &gt;= 3)    # True
print(5 == 5)    # True   (dois iguais perguntam)
print(5 != 5)    # False  (!= é diferente)</pre>
<p>Para juntar perguntas, o Python usa <b>palavras</b> no lugar dos sinais do JavaScript:</p>
<p><code>and</code> (e, era <code>&amp;&amp;</code>): as duas precisam ser verdade.<br><code>or</code> (ou, era <code>||</code>): basta uma.<br><code>not</code> (não, era <code>!</code>): vira o contrário.</p>
<pre>pode_atacar = vida &gt; 0 and folego &gt;= 2</pre>`,
c:`folego = 5
cansado = False
print(folego >= 3)
print(folego == 5)
print(not cansado)`,
d:`Crie a variável <code>pode_pular</code>, que é verdade quando o fôlego é <b>pelo menos 3</b> e o herói <b>não</b> está cansado. Use <code>and</code> e <code>not</code>. Mostre <code>pode_pular</code> (com <code>folego = 5</code> e <code>cansado = False</code> deve sair <code>True</code>).`,
dica:`pode_pular = folego >= 3 and not cansado`,
r:`folego = 5
cansado = False
pode_pular = folego >= 3 and not cansado
print(pode_pular)`,
fim:`pode_pular`,
ok:x=>/pode_pular\s*=/.test(x.code)&&/\band\b/.test(x.code)&&/\bnot\b/.test(x.code)&&x.out.includes("True")&&x.ret===true},

{t:"Indentação: os espaços contam",
h:`<p>Os espaços no começo da linha se chamam <b>indentação</b> (ou recuo). No Python eles são parte do código: dizem o que está <b>dentro</b> do <code>if</code>, do <code>while</code>, do <code>for</code> e do <code>def</code>.</p>
<pre>vida = 0
if vida &lt;= 0:
    print("Derrotado!")              # dentro do if
    print("Volte para a enfermaria.") # dentro do if
print("Fim da luta")                  # fora: sempre aparece</pre>
<p>No JavaScript, quem dizia isso eram as chaves <code>{ }</code>, e os espaços eram só para ficar bonito. No Python, se os espaços estiverem errados, o código nem roda: dá <b>IndentationError</b>.</p>
<div class="ideia"><b>A regra:</b> depois de uma linha que termina com <code>:</code>, as linhas de dentro ganham <b>4 espaços</b>. Todas as linhas do mesmo bloco começam na mesma coluna. Aqui no editor, a tecla Tab coloca 4 espaços, e o Enter depois de <code>:</code> já coloca o recuo para você.</div>`,
c:`vida = 0
if vida <= 0:
print("Derrotado!")
    print("Volte para a enfermaria.")
print("Fim da luta")`,
d:`O código ao lado está com a indentação errada. Aperte RODAR, leia o erro e arrume os espaços para aparecerem as três mensagens. Depois, para testar, mude a vida para <code>50</code>: só <code>Fim da luta</code> deve aparecer.`,
dica:`As duas linhas com print que ficam dentro do if precisam começar com 4 espaços. A última fica encostada na esquerda.`,
r:`vida = 0
if vida <= 0:
    print("Derrotado!")
    print("Volte para a enfermaria.")
print("Fim da luta")`,
ok:x=>/^ {2,}print\("Derrotado!"\)/m.test(x.code)&&/^ {2,}print\("Volte/m.test(x.code)&&(eq(x.out,["Derrotado!","Volte para a enfermaria.","Fim da luta"])||eq(x.out,["Fim da luta"]))},

{t:"while: repetir enquanto",
h:`<p>O <code>while</code> (enquanto) repete as linhas de dentro <b>enquanto</b> a pergunta for verdade:</p>
<pre>vida = 100
while vida &gt; 0:
    vida = vida - 30
    print(f"Golpe! Vida: {vida}")
print("Caiu!")</pre>
<p>A cada volta o Python pergunta de novo: <code>vida &gt; 0</code>? Quando a resposta vira <code>False</code>, ele sai do laço e continua na linha de fora.</p>
<div class="ideia"><b>Cuidado:</b> se a pergunta nunca virar <code>False</code>, o código repete para sempre. Aqui na escola a página não trava: aparece o botão <b>PARAR</b>. Experimente apagar a linha <code>vida = vida - 30</code>, rodar e apertar PARAR.</div>`,
c:`vida = 100
while vida > 0:
    vida = vida - 30
    print(f"Golpe! Vida: {vida}")
print("Caiu!")`,
d:`Comece com <code>folego = 10</code>. Enquanto o fôlego for maior que 0, mostre <code>Correndo... fôlego 10</code> (com o número atual) e gaste 2. No fim, mostre <code>Cansado!</code>`,
dica:`while folego > 0: com print(f"Correndo... fôlego {folego}") e folego -= 2 dentro. O print("Cansado!") fica fora, sem os espaços.`,
r:`folego = 10
while folego > 0:
    print(f"Correndo... fôlego {folego}")
    folego -= 2
print("Cansado!")`,
ok:x=>/\bwhile\b/.test(x.code)&&eq(x.out,["Correndo... fôlego 10","Correndo... fôlego 8","Correndo... fôlego 6","Correndo... fôlego 4","Correndo... fôlego 2","Cansado!"])},

{t:"for e range: contar sem errar",
h:`<p>Para repetir um número certo de vezes, o Python usa <code>for</code> com <code>range</code>:</p>
<pre>for i in range(3):
    print(i)      # 0, 1, 2</pre>
<p><code>range(3)</code> conta <b>do 0 até antes do 3</b>. Para escolher onde começa: <code>range(1, 4)</code> dá 1, 2 e 3. E o terceiro número é o passo: <code>range(10, 0, -1)</code> conta para trás, de 10 até 1.</p>
<pre>for i in range(1, 4):
    print(f"Golpe {i}")</pre>
<p>Compare com o JavaScript: <code>for (let i = 1; i &lt;= 3; i++)</code> virou <code>for i in range(1, 4):</code>. Bem mais curto.</p>`,
c:`for i in range(1, 4):
    print(f"Golpe {i}")`,
d:`Faça uma contagem regressiva de <code>10</code> até <code>1</code>, um número por linha, usando <code>for</code> e <code>range</code>, e depois mostre <code>LUTEM!</code>`,
dica:`for i in range(10, 0, -1): e o print("LUTEM!") fica fora do for, sem os espaços.`,
r:`for i in range(10, 0, -1):
    print(i)
print("LUTEM!")`,
ok:x=>/for\s+\w+\s+in\s+range/.test(x.code)&&x.out[0]==="10"&&x.out[9]==="1"&&/LUTEM/.test(x.out[10]||"")},

{t:"Listas",
h:`<p>Uma <b>lista</b> guarda várias coisas em ordem, entre colchetes:</p>
<pre>herois = ["Cassius", "Helios", "Octavius"]
print(herois[0])     # Cassius
print(herois[-1])    # Octavius (o último)
print(len(herois))   # 3</pre>
<p>A contagem começa no <b>0</b>. <code>len()</code> diz quantas coisas tem (no JavaScript era <code>.length</code>). Para colocar mais uma no fim: <code>herois.append("Lívia")</code> (era <code>push</code>).</p>
<p>Para passar por todos, o <code>for</code> é ainda mais simples:</p>
<pre>for h in herois:
    print(f"{h} entra na arena")</pre>`,
c:`herois = ["Cassius", "Helios", "Octavius"]
print(herois[0])
print(len(herois))

for h in herois:
    print(f"{h} entra na arena")`,
d:`Crie a lista <code>inimigos</code> com <code>"Lobo de Ferro"</code>, <code>"Censor"</code> e <code>"Arqueiro"</code>. Coloque <code>"Leão Mecânico"</code> no fim com <code>append</code>. Mostre <code>NOME entra na arena</code> para cada um com <code>for</code>, e no fim <code>4 inimigos</code> usando <code>len</code>.`,
dica:`inimigos.append("Leão Mecânico") e depois print(f"{len(inimigos)} inimigos")`,
r:`inimigos = ["Lobo de Ferro", "Censor", "Arqueiro"]
inimigos.append("Leão Mecânico")
for i in inimigos:
    print(f"{i} entra na arena")
print(f"{len(inimigos)} inimigos")`,
ok:x=>/\.append\s*\(/.test(x.code)&&/len\s*\(/.test(x.code)&&/for\s+\w+\s+in\s+inimigos/.test(x.code)&&x.out.includes("Lobo de Ferro entra na arena")&&x.out.includes("Leão Mecânico entra na arena")&&x.out.includes("4 inimigos")},

{t:"Funções: def e return",
h:`<p>Uma função é uma ordem nova que você inventa. No Python ela começa com <code>def</code> (de "definir"):</p>
<pre>def golpe(vida, dano):
    return vida - dano

print(golpe(100, 25))   # 75</pre>
<p><code>vida</code> e <code>dano</code> são os <b>parâmetros</b>: as caixinhas que recebem os valores quando você chama a função. O <code>return</code> manda o resultado de volta.</p>
<p>A linha do <code>def</code> termina com <code>:</code> e o que é da função vai com 4 espaços. Uma função sem <code>return</code> devolve <code>None</code> (o "nada" do Python, parecido com o <code>null</code> do JavaScript).</p>`,
c:`def golpe(vida, dano):
    return vida - dano

print(golpe(100, 25))`,
d:`Crie a função <code>calcular_dano(forca, defesa)</code>, que devolve <code>forca - defesa</code>, mas <b>nunca menos que 1</b>. A escola vai testar: <code>calcular_dano(10, 3)</code> dá 7 e <code>calcular_dano(5, 9)</code> dá 1.`,
dica:`Guarde dano = forca - defesa. Se dano < 1, troque dano para 1. No fim, return dano.`,
r:`def calcular_dano(forca, defesa):
    dano = forca - defesa
    if dano < 1:
        dano = 1
    return dano

print(calcular_dano(10, 3))
print(calcular_dano(5, 9))`,
fim:`[calcular_dano(10, 3), calcular_dano(5, 9), calcular_dano(4, 4), calcular_dano(20, 0)]`,
ok:x=>/def\s+calcular_dano/.test(x.code)&&eq(x.ret,[7,1,1,20])},

{t:"Projeto: uma luta por turnos",
h:`<p>Hora de juntar tudo numa luta de verdade, só com texto. Cassius e o Lobo de Ferro trocam golpes, um turno de cada vez, <b>enquanto</b> os dois estiverem de pé.</p>
<p>O código ao lado já faz Cassius atacar. Falta o Lobo atacar de volta e falta dizer quem venceu.</p>
<div class="ideia"><b>Cuidado com o detalhe:</b> se o Lobo caiu com o golpe de Cassius, ele não pode atacar mais. Por isso o ataque do Lobo vai dentro de um <code>if vida_lobo &gt; 0:</code>. Esse tipo de detalhe é onde os bugs gostam de morar.</div>`,
c:`vida_cassius = 50
vida_lobo = 40
forca_cassius = 12
forca_lobo = 9
turno = 1

def atacar(vida, forca):
    return vida - forca

while vida_cassius > 0 and vida_lobo > 0:
    print(f"Turno {turno}")
    vida_lobo = atacar(vida_lobo, forca_cassius)
    print(f"Cassius ataca! Lobo fica com {vida_lobo}")
    # falta: se o Lobo ainda estiver de pé, ele ataca de volta
    turno = turno + 1

# falta: mostrar quem venceu`,
d:`Complete a luta: <b>1.</b> Dentro do <code>while</code>, se o Lobo ainda tiver vida (maior que 0), ele ataca Cassius e mostra <code>Lobo ataca! Cassius fica com 41</code> (com a vida atual). <b>2.</b> Depois do laço, mostre <code>Cassius venceu!</code> ou <code>Lobo venceu!</code> com <code>if</code> e <code>else</code>.`,
dica:`Dentro do while: if vida_lobo > 0: (8 espaços nas linhas de dentro) vida_cassius = atacar(vida_cassius, forca_lobo) e o print. Depois, fora do while: if vida_cassius > 0: print("Cassius venceu!") else: print("Lobo venceu!")`,
r:`vida_cassius = 50
vida_lobo = 40
forca_cassius = 12
forca_lobo = 9
turno = 1

def atacar(vida, forca):
    return vida - forca

while vida_cassius > 0 and vida_lobo > 0:
    print(f"Turno {turno}")
    vida_lobo = atacar(vida_lobo, forca_cassius)
    print(f"Cassius ataca! Lobo fica com {vida_lobo}")
    if vida_lobo > 0:
        vida_cassius = atacar(vida_cassius, forca_lobo)
        print(f"Lobo ataca! Cassius fica com {vida_cassius}")
    turno = turno + 1

if vida_cassius > 0:
    print("Cassius venceu!")
else:
    print("Lobo venceu!")`,
ok:x=>/\belse\b/.test(x.code)&&x.out.includes("Lobo ataca! Cassius fica com 41")&&x.out.includes("Lobo ataca! Cassius fica com 23")&&!x.out.includes("Lobo ataca! Cassius fica com 14")&&x.out[x.out.length-1]==="Cassius venceu!"},

/* ================= PARTE 2: ORGANIZANDO DADOS ================= */
{t:"Listas a fundo",
h:`<p>As listas têm várias ferramentas. As mais usadas:</p>
<pre>mochila = ["espada", "escudo", "poção", "corda"]
mochila.append("elmo")      # coloca no fim
mochila.remove("corda")     # tira pelo nome
print("escudo" in mochila)  # True: está na lista?
print(len(mochila))         # quantos tem
mochila.sort()              # organiza em ordem</pre>
<p>E o <b>fatiamento</b> (em inglês, <i>slicing</i>): pegar um pedaço da lista com <code>[início:fim]</code>. O fim fica de fora, igual no <code>range</code>.</p>
<pre>print(mochila[0:2])   # os dois primeiros
print(mochila[:2])    # o mesmo: sem início, começa no 0
print(mochila[1:])    # do segundo até o fim
print(mochila[-1])    # o último</pre>`,
c:`mochila = ["espada", "escudo", "poção", "corda"]
print(len(mochila))
print("escudo" in mochila)
print(mochila[0:2])
print(mochila[-1])`,
d:`Com a mochila ao lado: tire a <code>"corda"</code> com <code>remove</code>, coloque <code>"elmo"</code> com <code>append</code>, organize com <code>sort()</code> e mostre <b>os dois primeiros itens</b> usando fatiamento.`,
dica:`mochila.remove("corda"), mochila.append("elmo"), mochila.sort() e print(mochila[:2])`,
r:`mochila = ["espada", "escudo", "poção", "corda"]
mochila.remove("corda")
mochila.append("elmo")
mochila.sort()
print(mochila[:2])`,
fim:`mochila`,
ok:x=>eq(x.ret,["elmo","escudo","espada","poção"])&&x.out.includes("['elmo', 'escudo']")&&/\.remove\s*\(/.test(x.code)&&/\.append\s*\(/.test(x.code)&&/\.sort\s*\(/.test(x.code)&&/\[\s*0?\s*:\s*2\s*\]/.test(x.code)},

{t:"Dicionários: o gladiador inteiro",
h:`<p>Um <b>dicionário</b> guarda coisas com <b>nome</b>: cada valor tem uma <b>chave</b>. É o jeito de guardar um gladiador inteiro numa variável só:</p>
<pre>gladiador = {"nome": "Cassius", "vida": 100, "forca": 12}
print(gladiador["nome"])     # Cassius
gladiador["vida"] -= 30      # muda a vida
gladiador["arma"] = "gládio" # chave nova
print(gladiador)</pre>
<p>É parecido com o objeto do JavaScript, mas as chaves ficam entre aspas e se pega com colchetes: <code>gladiador["vida"]</code>.</p>
<div class="ideia"><b>Sem erro:</b> pedir uma chave que não existe dá <b>KeyError</b>. Para pedir com um valor de reserva, use <code>gladiador.get("escudo", 0)</code>. E <code>"vida" in gladiador</code> diz se a chave existe.</div>`,
c:`gladiador = {"nome": "Cassius", "vida": 100, "forca": 12}
print(gladiador["nome"])
gladiador["vida"] -= 30
gladiador["arma"] = "gládio"
print(gladiador)`,
d:`Crie <code>helios</code> com <code>"nome": "Helios"</code>, <code>"vida": 80</code> e <code>"forca": 9</code>. Ele leva um golpe de <code>15</code> (tire da vida com código), ganha a chave <code>"arma"</code> com <code>"lança"</code>, e no fim mostre <code>Helios tem 65 de vida</code> usando o dicionário.`,
dica:`helios["vida"] -= 15 e helios["arma"] = "lança". No f-string, use aspas simples dentro: f"{helios['nome']} tem {helios['vida']} de vida"`,
r:`helios = {"nome": "Helios", "vida": 80, "forca": 9}
helios["vida"] -= 15
helios["arma"] = "lança"
print(f"{helios['nome']} tem {helios['vida']} de vida")`,
fim:`helios`,
ok:x=>!!x.ret&&x.ret.nome==="Helios"&&x.ret.vida===65&&x.ret.forca===9&&x.ret.arma==="lança"&&x.out.includes("Helios tem 65 de vida")&&!/65/.test(x.code)},

{t:"Tuplas: pares que não mudam",
h:`<p>Uma <b>tupla</b> é como uma lista, mas com parênteses e <b>não pode mudar</b> depois de criada. Serve para coisas que andam juntas, como a posição <code>(x, y)</code>:</p>
<pre>posicao = (3, 7)
print(posicao[0])   # 3
x, y = posicao      # desempacotar: x = 3 e y = 7
posicao[0] = 5      # erro! tupla não muda</pre>
<p>Para "mudar" uma tupla, você cria outra: <code>posicao = (x + 1, y)</code>.</p>
<p>Tuplas também deixam uma função devolver <b>dois valores</b> de uma vez:</p>
<pre>def centro():
    return (8, 8)

cx, cy = centro()</pre>`,
c:`posicao = (3, 7)
print(posicao[0])
x, y = posicao
print(f"x = {x}, y = {y}")

nova = (x + 1, y)
print(nova)`,
d:`Crie a função <code>andar(pos, dx, dy)</code>. Ela recebe uma posição (uma tupla <code>(x, y)</code>) e devolve uma <b>tupla nova</b> com <code>(x + dx, y + dy)</code>. Exemplo: <code>andar((3, 7), 1, 0)</code> devolve <code>(4, 7)</code>.`,
dica:`Dentro da função: x, y = pos e depois return (x + dx, y + dy)`,
r:`def andar(pos, dx, dy):
    x, y = pos
    return (x + dx, y + dy)

print(andar((3, 7), 1, 0))`,
fim:`[andar((3, 7), 1, 0), andar((0, 0), -1, 2), isinstance(andar((1, 1), 0, 0), tuple)]`,
ok:x=>/def\s+andar/.test(x.code)&&eq(x.ret,[[4,7],[-1,2],true])},

{t:"Laços em listas e dicionários",
h:`<p>O <code>for</code> passa por qualquer coleção. Numa lista, pega cada item. Com <code>enumerate</code>, pega a posição também:</p>
<pre>ranking = ["Cassius", "Helios", "Octavius"]
for posicao, nome in enumerate(ranking, 1):
    print(f"{posicao}. {nome}")</pre>
<p>Num dicionário, <code>.items()</code> dá cada chave junto com o seu valor:</p>
<pre>loja = {"espada": 20, "escudo": 15}
for item, preco in loja.items():
    print(f"{item} custa {preco} moedas")</pre>
<p>E para somar tudo, crie uma caixinha antes do laço e vá somando dentro dele: <code>total += preco</code>.</p>`,
c:`ranking = ["Cassius", "Helios", "Octavius"]
for posicao, nome in enumerate(ranking, 1):
    print(f"{posicao}. {nome}")`,
d:`Crie <code>loja = {"espada": 20, "escudo": 15, "poção": 5}</code>. Com um <code>for</code> em <code>loja.items()</code>, mostre cada item como <code>espada custa 20 moedas</code> e, no fim, <code>Total: 40 moedas</code>, somando dentro do laço.`,
dica:`total = 0 antes do for. Dentro: print(f"{item} custa {preco} moedas") e total += preco. Depois do for: print(f"Total: {total} moedas")`,
r:`loja = {"espada": 20, "escudo": 15, "poção": 5}
total = 0
for item, preco in loja.items():
    print(f"{item} custa {preco} moedas")
    total += preco
print(f"Total: {total} moedas")`,
ok:x=>/\.items\s*\(\s*\)/.test(x.code)&&!/40/.test(x.code)&&["espada custa 20 moedas","escudo custa 15 moedas","poção custa 5 moedas","Total: 40 moedas"].every(s=>x.out.includes(s))},

{t:"List comprehension: listas num passo só",
h:`<p>Criar uma lista nova a partir de outra é tão comum que o Python tem um atalho, a <b>list comprehension</b>:</p>
<pre>numeros = [1, 2, 3, 4]
dobros = [n * 2 for n in numeros]       # [2, 4, 6, 8]
grandes = [n for n in numeros if n &gt; 2] # [3, 4]</pre>
<p>Leia assim: <b>"n vezes 2, para cada n em numeros"</b>. Com o <code>if</code> no fim, só entram os que passam na pergunta.</p>
<p>No JavaScript isso era o <code>map</code> e o <code>filter</code>. Aqui fica tudo num colchete só.</p>`,
c:`inimigos = [
    {"nome": "Lobo de Ferro", "vida": 0},
    {"nome": "Censor", "vida": 40},
    {"nome": "Arqueiro", "vida": 25},
    {"nome": "Leão Mecânico", "vida": 0},
]

nomes = [i["nome"] for i in inimigos]
print(nomes)`,
d:`Usando uma list comprehension com <code>if</code>, crie a lista <code>vivos</code> só com os <b>nomes</b> dos inimigos que ainda têm vida (maior que 0). Mostre <code>vivos</code>.`,
dica:`vivos = [i["nome"] for i in inimigos if i["vida"] > 0]`,
r:`inimigos = [
    {"nome": "Lobo de Ferro", "vida": 0},
    {"nome": "Censor", "vida": 40},
    {"nome": "Arqueiro", "vida": 25},
    {"nome": "Leão Mecânico", "vida": 0},
]

vivos = [i["nome"] for i in inimigos if i["vida"] > 0]
print(vivos)`,
fim:`vivos`,
ok:x=>eq(x.ret,["Censor","Arqueiro"])&&/vivos\s*=\s*\[.*\bfor\b.*\bin\b.*\bif\b.*\]/.test(x.code)},

{t:"Funções com valores padrão",
h:`<p>Um parâmetro pode ter um <b>valor padrão</b>: se ninguém mandar, ele usa esse.</p>
<pre>def golpe(vida, dano=10):
    return vida - dano

print(golpe(50))       # 40: usou o dano padrão
print(golpe(50, 25))   # 25: mandou outro dano</pre>
<p>Dá também para chamar dizendo o nome do parâmetro, em qualquer ordem: <code>golpe(dano=5, vida=50)</code>. Fica fácil de ler.</p>
<div class="ideia"><b>Ferramentas prontas:</b> <code>min(a, b)</code> devolve o menor e <code>max(a, b)</code> devolve o maior. <code>min(vida + 20, 100)</code> cura 20, mas nunca passa de 100.</div>`,
c:`def golpe(vida, dano=10):
    return vida - dano

print(golpe(50))
print(golpe(50, 25))
print(golpe(dano=5, vida=50))`,
d:`Crie <code>curar(vida, quanto=20, maximo=100)</code>, que devolve a vida mais <code>quanto</code>, mas <b>nunca mais que</b> <code>maximo</code>. Exemplos: <code>curar(50)</code> dá 70; <code>curar(90)</code> dá 100; <code>curar(10, quanto=50, maximo=40)</code> dá 40.`,
dica:`def curar(vida, quanto=20, maximo=100): e dentro return min(vida + quanto, maximo)`,
r:`def curar(vida, quanto=20, maximo=100):
    return min(vida + quanto, maximo)

print(curar(50))
print(curar(90))
print(curar(10, quanto=50, maximo=40))`,
fim:`[curar(50), curar(90), curar(10, 5), curar(10, quanto=50, maximo=40)]`,
ok:x=>/def\s+curar\s*\(\s*vida\s*,\s*quanto\s*=\s*20\s*,\s*maximo\s*=\s*100\s*\)/.test(x.code)&&eq(x.ret,[70,100,15,40])},

{t:"Módulos: import random e math",
h:`<p>O Python vem com muitas ferramentas prontas, guardadas em <b>módulos</b>. Para usar um, faça <code>import</code>:</p>
<pre>import random
print(random.randint(1, 6))               # sorteia de 1 a 6 (os dois entram)
print(random.choice(["Lobo", "Censor"]))  # sorteia um da lista

import math
print(math.sqrt(16))    # 4.0: a raiz quadrada
print(math.floor(2.7))  # 2: arredonda para baixo</pre>
<p>No JavaScript era <code>Math.random()</code> e <code>Math.sqrt()</code>. No Python, cada assunto tem o seu módulo.</p>
<div class="ideia"><b>Bibliotecas:</b> além dos módulos que vêm com o Python, tem milhares de <b>bibliotecas</b> feitas por outras pessoas, que se instalam com o <code>pip</code> (por exemplo <code>pip install pygame</code>, para jogos). Aqui no navegador usamos só os módulos que já vêm com o Python.</div>`,
c:`import random
import math

print(random.randint(1, 6))
print(random.choice(["Lobo de Ferro", "Censor", "Arqueiro"]))
print(math.sqrt(16))`,
d:`Crie <code>sortear_dano()</code>, que devolve um número sorteado de <code>5</code> a <code>10</code> com <code>random.randint</code>. E crie <code>distancia(x1, y1, x2, y2)</code>, que devolve a distância entre dois pontos: a raiz quadrada (<code>math.sqrt</code>) de <code>(x2 - x1) ** 2 + (y2 - y1) ** 2</code>.`,
dica:`def sortear_dano(): return random.randint(5, 10). E return math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2). Não esqueça os dois import no topo.`,
r:`import random
import math

def sortear_dano():
    return random.randint(5, 10)

def distancia(x1, y1, x2, y2):
    return math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)

print(sortear_dano())
print(distancia(0, 0, 3, 4))`,
fim:`[all(5 <= sortear_dano() <= 10 for _ in range(300)), len(set(sortear_dano() for _ in range(300))), distancia(0, 0, 3, 4), distancia(1, 1, 1, 1)]`,
ok:x=>/import\s+random/.test(x.code)&&/import\s+math|from\s+math/.test(x.code)&&eq(x.ret,[true,6,5,0])},

{t:"try e except: quando dá erro",
h:`<p>Alguns erros você não consegue evitar antes: o jogador pode escrever <code>abc</code> quando você pediu um número. <code>int("abc")</code> dá <b>ValueError</b> e o programa para.</p>
<p>O <code>try</code> (tente) e o <code>except</code> (se der erro) deixam você cuidar disso:</p>
<pre>texto = "abc"
try:
    moedas = int(texto)
except ValueError:
    print("Isso não é um número!")
    moedas = 0</pre>
<p>Se o que está no <code>try</code> funcionar, o <code>except</code> é pulado. Se der aquele erro, o Python vai para o <code>except</code> em vez de parar. Esses erros se chamam <b>exceções</b>.</p>
<div class="ideia"><b>Outros erros comuns:</b> <code>ZeroDivisionError</code> (dividir por zero), <code>KeyError</code> (chave que não existe), <code>IndexError</code> (posição que não existe).</div>`,
c:`texto = "abc"
try:
    moedas = int(texto)
except ValueError:
    print("Isso não é um número!")
    moedas = 0
print(moedas)`,
d:`Crie <code>ler_moedas(texto)</code>, que devolve o número que está no texto, ou <code>0</code> se o texto não for um número. Exemplos: <code>ler_moedas("30")</code> dá 30, <code>ler_moedas("abc")</code> dá 0. Use <code>try</code> e <code>except</code>.`,
dica:`Dentro da função: try: return int(texto) e embaixo except ValueError: return 0`,
r:`def ler_moedas(texto):
    try:
        return int(texto)
    except ValueError:
        return 0

print(ler_moedas("30"))
print(ler_moedas("abc"))`,
fim:`[ler_moedas("30"), ler_moedas("abc"), ler_moedas(""), ler_moedas("-5")]`,
ok:x=>/\btry\s*:/.test(x.code)&&/\bexcept\b/.test(x.code)&&eq(x.ret,[30,0,0,-5])},

{t:"Salvar o jogo com json",
h:`<p>Num computador, um programa Python salva coisas em <b>arquivos</b>. Seria assim (só a ideia, aqui no navegador não vamos usar):</p>
<pre>with open("save.json", "w") as arquivo:
    arquivo.write(texto)</pre>
<p>O que importa é o <b>formato</b>: o save vira um texto em <b>JSON</b>, o mesmo formato que o Coliseu usa. O módulo <code>json</code> faz as duas viagens:</p>
<pre>import json
save = {"moedas": 55, "itens": ["espada"]}
texto = json.dumps(save)    # dicionário vira texto
lido = json.loads(texto)    # texto vira dicionário de novo</pre>
<p><code>dumps</code> é "despejar" em texto, <code>loads</code> é "carregar" do texto. No JavaScript eram <code>JSON.stringify</code> e <code>JSON.parse</code>.</p>`,
c:`import json

save = {"moedas": 55, "itens": ["espada"]}
texto = json.dumps(save)
print(texto)`,
d:`Transforme o <code>save</code> em <code>texto</code> com <code>json.dumps</code> e mostre o texto. Depois leia de volta com <code>json.loads</code> numa variável <code>lido</code>, dê 10 moedas a mais em <code>lido</code> e mostre <code>lido["moedas"]</code> (deve dar 65). O <code>save</code> original continua com 55.`,
dica:`lido = json.loads(texto), depois lido["moedas"] += 10 e print(lido["moedas"])`,
r:`import json

save = {"moedas": 55, "itens": ["espada"]}
texto = json.dumps(save)
print(texto)

lido = json.loads(texto)
lido["moedas"] += 10
print(lido["moedas"])`,
fim:`[lido["moedas"], save["moedas"], isinstance(texto, str)]`,
ok:x=>/json\.dumps/.test(x.code)&&/json\.loads/.test(x.code)&&eq(x.ret,[65,55,true])&&x.out.includes("65")&&x.out.some(s=>s.includes('"moedas": 55'))},

{t:"Projeto: ranking de gladiadores e loja",
h:`<p>Último projeto da Parte 2: o <b>ranking</b> e a <b>loja</b> do Coliseu.</p>
<p>Para ordenar uma lista de dicionários, o <code>sorted</code> precisa saber <b>pelo que</b> ordenar. Você passa uma função no <code>key</code>:</p>
<pre>def pelas_vitorias(g):
    return g["vitorias"]

ordem = sorted(gladiadores, key=pelas_vitorias, reverse=True)</pre>
<p><code>reverse=True</code> põe do maior para o menor. O <code>sorted</code> cria uma lista nova e não mexe na original.</p>
<p>Na loja, a regra de ouro do save: <b>nunca mexer no save original</b>. Crie um dicionário novo. Para a lista de itens, <code>save["itens"] + [item["nome"]]</code> cria uma lista nova com o item no fim.</p>`,
c:`gladiadores = [
    {"nome": "Helios", "vitorias": 4},
    {"nome": "Cassius", "vitorias": 7},
    {"nome": "Octavius", "vitorias": 5},
]

def pelas_vitorias(g):
    return g["vitorias"]

def ranking(gladiadores):
    # devolva a lista de nomes, do que tem mais vitórias para o que tem menos
    return []

def comprar(save, item):
    # se tiver moedas, devolva um save NOVO; se não, devolva o save igual
    return save

for posicao, nome in enumerate(ranking(gladiadores), 1):
    print(f"{posicao}. {nome}")

save = {"moedas": 30, "itens": []}
print(comprar(save, {"nome": "Espada de Bronze", "preco": 20}))`,
d:`<b>1.</b> <code>ranking(gladiadores)</code> devolve a lista de <b>nomes</b>, do que tem mais vitórias para o que tem menos. <b>2.</b> <code>comprar(save, item)</code>: se as moedas forem <b>pelo menos</b> o preço, devolve um save <b>novo</b> com as moedas descontadas e o nome do item no fim da lista de itens; se não, devolve o save igual. Ela não pode mudar o save que entrou.`,
dica:`ranking: ordem = sorted(gladiadores, key=pelas_vitorias, reverse=True) e return [g["nome"] for g in ordem]. comprar: if save["moedas"] >= item["preco"]: return {"moedas": save["moedas"] - item["preco"], "itens": save["itens"] + [item["nome"]]}`,
r:`gladiadores = [
    {"nome": "Helios", "vitorias": 4},
    {"nome": "Cassius", "vitorias": 7},
    {"nome": "Octavius", "vitorias": 5},
]

def pelas_vitorias(g):
    return g["vitorias"]

def ranking(gladiadores):
    ordem = sorted(gladiadores, key=pelas_vitorias, reverse=True)
    return [g["nome"] for g in ordem]

def comprar(save, item):
    if save["moedas"] >= item["preco"]:
        return {"moedas": save["moedas"] - item["preco"], "itens": save["itens"] + [item["nome"]]}
    return save

for posicao, nome in enumerate(ranking(gladiadores), 1):
    print(f"{posicao}. {nome}")

save = {"moedas": 30, "itens": []}
print(comprar(save, {"nome": "Espada de Bronze", "preco": 20}))`,
fim:`[ranking([{"nome": "A", "vitorias": 2}, {"nome": "B", "vitorias": 9}, {"nome": "C", "vitorias": 5}]), comprar({"moedas": 20, "itens": []}, {"nome": "Espada", "preco": 20}), comprar({"moedas": 5, "itens": ["X"]}, {"nome": "Espada", "preco": 20}), (lambda s: (comprar(s, {"nome": "Elmo", "preco": 10}), s)[1])({"moedas": 50, "itens": []})]`,
ok:x=>eq(x.ret,[["B","C","A"],{moedas:0,itens:["Espada"]},{moedas:5,itens:["X"]},{moedas:50,itens:[]}])&&x.out.includes("1. Cassius")},

/* ================= PARTE 3: IDEIAS MAIORES ================= */
{t:"Classes: a forma do gladiador",
h:`<p>Uma <b>classe</b> é uma forma de fazer coisas parecidas. A classe <code>Gladiador</code> diz o que todo gladiador tem (nome, vida, força) e o que ele sabe fazer (os <b>métodos</b>):</p>
<pre>class Gladiador:
    def __init__(self, nome, vida, forca):
        self.nome = nome
        self.vida = vida
        self.forca = forca

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

cassius = Gladiador("Cassius", 100, 12)
cassius.levar_golpe(30)
print(cassius.vida)   # 70</pre>
<p><code>__init__</code> (com dois sublinhados de cada lado) roda quando o gladiador nasce. <code>self</code> quer dizer <b>"este gladiador aqui"</b>: todo método recebe o <code>self</code> primeiro, e é por ele que se mexe na vida <b>deste</b> gladiador.</p>
<p>Cada gladiador criado com a forma é um <b>objeto</b>, com a sua própria vida.</p>`,
c:`class Gladiador:
    def __init__(self, nome, vida, forca):
        self.nome = nome
        self.vida = vida
        self.forca = forca

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

    def esta_de_pe(self):
        return self.vida > 0

cassius = Gladiador("Cassius", 100, 12)
cassius.levar_golpe(30)
print(cassius.vida)
print(cassius.esta_de_pe())`,
d:`Na classe <code>Gladiador</code>, crie o método <code>curar(self, quanto)</code>, que soma vida mas <b>nunca passa de 100</b>, e o método <code>descricao(self)</code>, que devolve o texto <code>Cassius (70 de vida)</code> (com o nome e a vida deste gladiador).`,
dica:`def curar(self, quanto): self.vida = min(100, self.vida + quanto). E def descricao(self): return f"{self.nome} ({self.vida} de vida)". Os dois com 4 espaços, dentro da classe.`,
r:`class Gladiador:
    def __init__(self, nome, vida, forca):
        self.nome = nome
        self.vida = vida
        self.forca = forca

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

    def esta_de_pe(self):
        return self.vida > 0

    def curar(self, quanto):
        self.vida = min(100, self.vida + quanto)

    def descricao(self):
        return f"{self.nome} ({self.vida} de vida)"

cassius = Gladiador("Cassius", 100, 12)
cassius.levar_golpe(30)
print(cassius.descricao())`,
fim:`(lambda g: (g.levar_golpe(40), g.curar(10), [g.vida, g.esta_de_pe(), g.descricao(), (g.curar(500), g.vida)[1]])[2])(Gladiador("Cassius", 100, 12))`,
ok:x=>/class\s+Gladiador/.test(x.code)&&eq(x.ret,[70,true,"Cassius (70 de vida)",100])},

{t:"Herança: Cassius, Octavius e Helios",
h:`<p>Cassius, Octavius e Helios são todos gladiadores, mas cada um tem o seu jeito. Com <b>herança</b>, uma classe nova ganha tudo de outra e muda só o que é diferente:</p>
<pre>class Cassius(Gladiador):
    def __init__(self):
        super().__init__("Cassius", 100, 12)

    def golpe(self):
        return self.forca * 2   # o golpe dele é dobrado</pre>
<p><code>class Cassius(Gladiador)</code> quer dizer <b>"Cassius é um Gladiador"</b>. <code>super().__init__(...)</code> chama o <code>__init__</code> do Gladiador, para não escrever tudo de novo. E quando Cassius tem um método com o mesmo nome (<code>golpe</code>), o dele vale no lugar do original.</p>`,
c:`class Gladiador:
    def __init__(self, nome, vida, forca):
        self.nome = nome
        self.vida = vida
        self.forca = forca

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

    def golpe(self):
        return self.forca

class Cassius(Gladiador):
    def __init__(self):
        super().__init__("Cassius", 100, 12)

    def golpe(self):
        return self.forca * 2

c = Cassius()
print(c.nome, c.golpe())`,
d:`Crie mais dois, herdando de <code>Gladiador</code>: <b>Octavius</b> (vida 120, força 8), que tem escudo: o <code>levar_golpe</code> dele só tira <b>metade</b> do dano (use <code>dano // 2</code>); e <b>Helios</b> (vida 80, força 10), cujo <code>golpe</code> devolve a força <b>mais 5</b>.`,
dica:`class Octavius(Gladiador): com __init__ chamando super().__init__("Octavius", 120, 8) e def levar_golpe(self, dano): self.vida = max(0, self.vida - dano // 2). Helios parecido, com def golpe(self): return self.forca + 5`,
r:`class Gladiador:
    def __init__(self, nome, vida, forca):
        self.nome = nome
        self.vida = vida
        self.forca = forca

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano)

    def golpe(self):
        return self.forca

class Cassius(Gladiador):
    def __init__(self):
        super().__init__("Cassius", 100, 12)

    def golpe(self):
        return self.forca * 2

class Octavius(Gladiador):
    def __init__(self):
        super().__init__("Octavius", 120, 8)

    def levar_golpe(self, dano):
        self.vida = max(0, self.vida - dano // 2)

class Helios(Gladiador):
    def __init__(self):
        super().__init__("Helios", 80, 10)

    def golpe(self):
        return self.forca + 5

o = Octavius()
o.levar_golpe(30)
print(o.nome, o.vida)
print(Helios().golpe())`,
fim:`[Cassius().golpe(), (lambda o: (o.levar_golpe(30), o.vida)[1])(Octavius()), Octavius().nome, Helios().golpe(), Helios().vida, isinstance(Helios(), Gladiador), isinstance(Octavius(), Gladiador)]`,
ok:x=>/class\s+Octavius\s*\(\s*Gladiador\s*\)/.test(x.code)&&/class\s+Helios\s*\(\s*Gladiador\s*\)/.test(x.code)&&eq(x.ret,[24,105,"Octavius",15,80,true,true])},

{t:"Estados: o que o gladiador está fazendo",
h:`<p>No Coliseu, o gladiador está sempre em um <b>estado</b>: pronto, cansado, caído... O estado decide o que ele pode fazer. Uma função olha o estado de agora e os números e decide o <b>próximo</b> estado:</p>
<pre>def proximo_estado(estado, vida, folego):
    if vida &lt;= 0:
        return "caido"
    ...</pre>
<p>A ordem das perguntas importa: a primeira regra que der certo decide. Por isso a regra mais forte (vida zerada) vem primeiro.</p>
<div class="ideia"><b>Por que estados?</b> Sem eles, o código vira um monte de variáveis soltas (<code>caido = True</code>, <code>cansado = False</code>...) que podem se contradizer. Com um estado só, o gladiador nunca está caído e correndo ao mesmo tempo.</div>`,
c:`def proximo_estado(estado, vida, folego):
    if vida <= 0:
        return "caido"
    if estado == "caido":
        return "caido"
    # falta: as regras do cansaço
    return "pronto"

print(proximo_estado("pronto", 0, 10))
print(proximo_estado("pronto", 50, 0))
print(proximo_estado("cansado", 50, 3))`,
d:`Complete <code>proximo_estado</code> com as regras, nesta ordem: <b>1.</b> vida 0 ou menos: <code>"caido"</code>. <b>2.</b> quem está <code>"caido"</code> continua caído. <b>3.</b> fôlego igual a 0: <code>"cansado"</code>. <b>4.</b> quem está <code>"cansado"</code> e tem fôlego menor que 5 continua <code>"cansado"</code>. <b>5.</b> nos outros casos: <code>"pronto"</code>.`,
dica:`Depois das duas regras prontas: if folego == 0: return "cansado". Depois: if estado == "cansado" and folego < 5: return "cansado". O return "pronto" fica no fim.`,
r:`def proximo_estado(estado, vida, folego):
    if vida <= 0:
        return "caido"
    if estado == "caido":
        return "caido"
    if folego == 0:
        return "cansado"
    if estado == "cansado" and folego < 5:
        return "cansado"
    return "pronto"

print(proximo_estado("pronto", 0, 10))
print(proximo_estado("pronto", 50, 0))
print(proximo_estado("cansado", 50, 3))`,
fim:`[proximo_estado("pronto", 0, 10), proximo_estado("caido", 50, 10), proximo_estado("pronto", 50, 0), proximo_estado("cansado", 50, 3), proximo_estado("cansado", 50, 5), proximo_estado("pronto", 50, 7), proximo_estado("cansado", 0, 0)]`,
ok:x=>eq(x.ret,["caido","caido","cansado","cansado","pronto","pronto","caido"])},

{t:"Desenhar na tela de pixels",
tela:1,
h:`<p>A tela de pixels também funciona no Python. Ela tem 16 por 16 quadradinhos. As ordens são:</p>
<pre>pixel(x, y, cor)   # pinta um quadradinho
limpar()           # apaga a tela toda</pre>
<p>O <code>x</code> vai de 0 (esquerda) a 15 (direita). O <code>y</code> vai de 0 (em cima) a 15 (embaixo): no computador, o y cresce para baixo. A cor é um nome em inglês (<code>"red"</code>, <code>"gold"</code>, <code>"sienna"</code>, <code>"white"</code>) ou um código como <code>"#a8321f"</code>.</p>
<p>Com <code>for</code> e <code>range</code>, uma linha inteira sai num instante. E um <code>for</code> dentro de outro pinta um retângulo.</p>`,
c:`pixel(0, 0, "red")
pixel(15, 0, "gold")

for x in range(16):
    pixel(x, 8, "white")`,
d:`Desenhe o <b>chão</b>: a linha de baixo inteira (<code>y = 15</code>) com a cor <code>"sienna"</code>. E um <b>gladiador</b>: um retângulo <code>"red"</code> de 2 de largura por 3 de altura, com os pés no chão: <code>x</code> de 7 a 8 e <code>y</code> de 12 a 14. Use <code>for</code>.`,
dica:`for x in range(16): pixel(x, 15, "sienna"). Para o gladiador, um for dentro do outro: for x in range(7, 9): e dentro for y in range(12, 15): pixel(x, y, "red")`,
r:`for x in range(16):
    pixel(x, 15, "sienna")

for x in range(7, 9):
    for y in range(12, 15):
        pixel(x, y, "red")`,
ok:x=>{ const m=telaFinal(x.px); if(!/\bfor\b/.test(x.code)) return false; for(let i=0;i<16;i++) if(m.get(i+",15")!=="sienna") return false; for(let i=7;i<=8;i++) for(let j=12;j<=14;j++) if(m.get(i+","+j)!=="red") return false; return true; }},

{t:"Pixel art com uma lista de textos",
tela:1,
h:`<p>Um jeito esperto de desenhar: cada linha do desenho é um <b>texto</b>, e cada letra é um pixel. Um <b>dicionário</b> diz a cor de cada letra:</p>
<pre>desenho = [
    "..X..",
    ".XXX.",
    "XXXXX",
]
cores = {"X": "red", "O": "gold"}

for y, linha in enumerate(desenho):
    for x, letra in enumerate(linha):
        if letra in cores:
            pixel(x, y, cores[letra])</pre>
<p>O ponto não está no dicionário, então ele não pinta nada. É assim que o Coliseu guarda a pixel art dos personagens: textos e uma tabela de cores.</p>`,
c:`desenho = [
    "......O.",
    ".....OO.",
    "....OO..",
    ".X.OO...",
    "..XO....",
    "..XX....",
    ".X..X...",
]
cores = {"X": "sienna", "O": "silver"}

for y, linha in enumerate(desenho):
    for x, letra in enumerate(linha):
        if letra in cores:
            pixel(x + 4, y + 4, cores[letra])`,
d:`Desenhe um <b>coração</b> (ou o que você quiser) com <b>pelo menos 12 pixels</b> e <b>pelo menos 2 cores</b>, usando uma lista de textos, um dicionário de cores e <code>enumerate</code>.`,
dica:`Troque os textos do desenho pela forma de um coração, por exemplo ".RR.RR." na primeira linha, e coloque "R": "red" e "B": "white" no dicionário (B para o brilho).`,
r:`desenho = [
    ".RR.RR.",
    "RBRRRRR",
    "RRRRRRR",
    ".RRRRR.",
    "..RRR..",
    "...R...",
]
cores = {"R": "red", "B": "white"}

for y, linha in enumerate(desenho):
    for x, letra in enumerate(linha):
        if letra in cores:
            pixel(x + 4, y + 5, cores[letra])`,
ok:x=>{ const m=telaFinal(x.px); return m.size>=12&&new Set(m.values()).size>=2&&/enumerate/.test(x.code)&&/\{[^}]*:[^}]*\}/.test(x.code); }},

{t:"Animação: a_cada_quadro",
tela:1, anim:1,
h:`<p>Um desenho que muda rápido vira <b>animação</b>. A ordem <code>a_cada_quadro(funcao)</code> faz a escola chamar a sua função <b>10 vezes por segundo</b>. Cada chamada é um <b>quadro</b>: apaga, muda as posições e desenha de novo.</p>
<pre>bola = {"x": 0, "y": 8}

def quadro():
    limpar()
    pixel(bola["x"], bola["y"], "gold")
    bola["x"] = bola["x"] + 1
    if bola["x"] &gt; 15:
        bola["x"] = 0

a_cada_quadro(quadro)</pre>
<p>Por que a posição fica num dicionário? Porque uma função do Python <b>não pode trocar</b> uma variável de fora dela sem avisar (daria erro). Mas pode mudar o que está <b>dentro</b> de um dicionário. É o jeito mais simples de guardar o estado do jogo.</p>
<div class="ideia"><b>Repare:</b> a função vai sem parênteses em <code>a_cada_quadro(quadro)</code>. Você está entregando a função para a escola chamar depois, e não chamando agora. Para parar a animação, aperte PARAR.</div>`,
c:`bola = {"x": 0, "y": 8}

def quadro():
    limpar()
    pixel(bola["x"], bola["y"], "gold")
    bola["x"] = bola["x"] + 1
    if bola["x"] > 15:
        bola["x"] = 0

a_cada_quadro(quadro)`,
d:`Faça a bola andar na <b>diagonal</b>: a cada quadro, some 1 no <code>x</code> <b>e</b> 1 no <code>y</code>. Quando cada um passar de 15, ele volta para 0.`,
dica:`Copie as linhas do x para o y: bola["y"] = bola["y"] + 1 e if bola["y"] > 15: bola["y"] = 0`,
r:`bola = {"x": 0, "y": 8}

def quadro():
    limpar()
    pixel(bola["x"], bola["y"], "gold")
    bola["x"] = bola["x"] + 1
    if bola["x"] > 15:
        bola["x"] = 0
    bola["y"] = bola["y"] + 1
    if bola["y"] > 15:
        bola["y"] = 0

a_cada_quadro(quadro)`,
ok:x=>{ const pos=x.quadros.map(f=>f.filter(p=>p.x>=0&&p.x<=15&&p.y>=0&&p.y<=15)).filter(f=>f.length).map(f=>f[f.length-1]); let n=0; for(let i=1;i<pos.length;i++){ const dx=(pos[i].x-pos[i-1].x+16)%16, dy=(pos[i].y-pos[i-1].y+16)%16; if(dx===1&&dy===1) n++; } return /a_cada_quadro/.test(x.code)&&n>=15; }},

{t:"Controlar com as setas: um mini jogo",
tela:1, setas:1,
h:`<p>Para o jogador mandar no herói, use <code>quando_apertar</code>. Tem dois jeitos:</p>
<pre>quando_apertar("cima", pular)   # chama pular() quando apertar a seta para cima
quando_apertar(apertou)         # chama apertou(tecla) em qualquer seta</pre>
<p>As teclas são <code>"cima"</code>, <code>"baixo"</code>, <code>"esquerda"</code> e <code>"direita"</code>. Funciona com as setas do teclado (clique na tela primeiro) ou com os botões ao lado da tela.</p>
<p>O código ao lado é um mini jogo completo: pegue as moedas douradas com o herói vermelho. Só que ele tem um bug: o herói sai da tela! Isso se chama <b>colisão com a borda</b>: depois de mexer, confira se passou do limite.</p>`,
c:`import random

heroi = {"x": 7, "y": 7}
moeda = {"x": 3, "y": 3}
pontos = {"n": 0}

def mover(x, y, tecla):
    if tecla == "cima":
        y = y - 1
    if tecla == "baixo":
        y = y + 1
    if tecla == "esquerda":
        x = x - 1
    if tecla == "direita":
        x = x + 1
    # falta: não deixar sair da tela (de 0 a 15)
    return (x, y)

def apertou(tecla):
    heroi["x"], heroi["y"] = mover(heroi["x"], heroi["y"], tecla)

def quadro():
    limpar()
    if heroi["x"] == moeda["x"] and heroi["y"] == moeda["y"]:
        pontos["n"] = pontos["n"] + 1
        print(f"Moeda! Pontos: {pontos['n']}")
        moeda["x"] = random.randint(0, 15)
        moeda["y"] = random.randint(0, 15)
    pixel(moeda["x"], moeda["y"], "gold")
    pixel(heroi["x"], heroi["y"], "red")

quando_apertar(apertou)
a_cada_quadro(quadro)`,
d:`Conserte <code>mover</code> para o herói <b>nunca sair da tela</b>: depois de mexer, o <code>x</code> e o <code>y</code> precisam ficar entre 0 e 15. Depois jogue: pegue algumas moedas com as setas.`,
dica:`Antes do return: x = max(0, min(15, x)) e y = max(0, min(15, y)). Ou com if: if x < 0: x = 0 e if x > 15: x = 15 (e igual para o y).`,
r:`import random

heroi = {"x": 7, "y": 7}
moeda = {"x": 3, "y": 3}
pontos = {"n": 0}

def mover(x, y, tecla):
    if tecla == "cima":
        y = y - 1
    if tecla == "baixo":
        y = y + 1
    if tecla == "esquerda":
        x = x - 1
    if tecla == "direita":
        x = x + 1
    x = max(0, min(15, x))
    y = max(0, min(15, y))
    return (x, y)

def apertou(tecla):
    heroi["x"], heroi["y"] = mover(heroi["x"], heroi["y"], tecla)

def quadro():
    limpar()
    if heroi["x"] == moeda["x"] and heroi["y"] == moeda["y"]:
        pontos["n"] = pontos["n"] + 1
        print(f"Moeda! Pontos: {pontos['n']}")
        moeda["x"] = random.randint(0, 15)
        moeda["y"] = random.randint(0, 15)
    pixel(moeda["x"], moeda["y"], "gold")
    pixel(heroi["x"], heroi["y"], "red")

quando_apertar(apertou)
a_cada_quadro(quadro)`,
fim:`[mover(0, 0, "esquerda"), mover(0, 0, "cima"), mover(15, 5, "direita"), mover(5, 15, "baixo"), mover(5, 5, "cima"), mover(5, 5, "direita")]`,
ok:x=>/quando_apertar/.test(x.code)&&eq(x.ret,[[0,0],[0,0],[15,5],[5,15],[5,4],[6,5]])},

{t:"Testes com assert",
h:`<p>Um <b>teste</b> é um código que confere outro código. No Python, o jeito mais simples é o <code>assert</code> (afirmar):</p>
<pre>assert calcular_dano(10, 3) == 7
assert calcular_dano(5, 9) == 1, "o dano mínimo é 1"</pre>
<p>Se a conta for verdade, nada acontece. Se for mentira, o programa para com <b>AssertionError</b> e mostra a mensagem que vem depois da vírgula. Assim você descobre o bug na hora, e não quando o jogador reclamar.</p>
<div class="ideia"><b>O jeito de quem programa com IA:</b> a IA escreveu uma função? Escreva os <code>assert</code> com o que ela <b>promete</b>, rode e veja se passam. Se falhar, ou a função está errada, ou a promessa estava errada. Os dois você precisa saber.</div>`,
c:`def aplicar_desconto(preco, porcento):
    desconto = preco * porcento / 100
    return preco - desconto

assert aplicar_desconto(100, 10) == 90
assert aplicar_desconto(99, 50) == 49, "tem que arredondar para baixo"
assert aplicar_desconto(10, 150) == 0, "nunca menor que 0"
print("Todos os testes passaram!")`,
d:`Rode e veja um teste falhar. Conserte <code>aplicar_desconto</code> até aparecer <code>Todos os testes passaram!</code>: o preço final é <b>arredondado para baixo</b> e <b>nunca menor que 0</b>. Depois escreva mais um <code>assert</code> seu (pelo menos 4 no total). A escola também testa uns casos escondidos.`,
dica:`Uma conta só resolve o arredondamento: preco * (100 - porcento) // 100. E max(0, ...) não deixa ficar negativo. Exemplo de assert novo: assert aplicar_desconto(50, 0) == 50`,
r:`def aplicar_desconto(preco, porcento):
    return max(0, preco * (100 - porcento) // 100)

assert aplicar_desconto(100, 10) == 90
assert aplicar_desconto(99, 50) == 49, "tem que arredondar para baixo"
assert aplicar_desconto(10, 150) == 0, "nunca menor que 0"
assert aplicar_desconto(50, 0) == 50, "sem desconto fica igual"
print("Todos os testes passaram!")`,
fim:`[aplicar_desconto(100, 10), aplicar_desconto(99, 50), aplicar_desconto(10, 150), aplicar_desconto(50, 0), aplicar_desconto(7, 33)]`,
ok:x=>(x.code.match(/^\s*assert\b/gm)||[]).length>=4&&x.out.includes("Todos os testes passaram!")&&eq(x.ret,[90,49,0,50,4])},

{t:"JavaScript x Python",
tipo:"quiz",
h:`<p>Você agora conhece duas linguagens. A boa notícia: as <b>ideias</b> são as mesmas. Muda o jeito de escrever. Aqui está o mesmo código nas duas:</p>
<div class="lado-a-lado">
<div><p class="etiq-ling">JavaScript</p><pre>// a luta
let vida = 100;
const cansado = false;

function golpe(vida, dano) {
  return vida - dano;
}

if (vida &gt; 0 &amp;&amp; !cansado) {
  vida = golpe(vida, 30);
  console.log(\`Vida: \${vida}\`);
} else {
  console.log("Caiu!");
}

const herois = ["Cassius", "Helios"];
herois.push("Octavius");
for (const h of herois) {
  console.log(h);
}
console.log(herois.length);
let escudo = null;
console.log(vida === 70);</pre></div>
<div><p class="etiq-ling">Python</p><pre># a luta
vida = 100
cansado = False

def golpe(vida, dano):
    return vida - dano

if vida &gt; 0 and not cansado:
    vida = golpe(vida, 30)
    print(f"Vida: {vida}")
else:
    print("Caiu!")

herois = ["Cassius", "Helios"]
herois.append("Octavius")
for h in herois:
    print(h)

print(len(herois))
escudo = None
print(vida == 70)</pre></div>
</div>
<p><b>O que muda:</b></p>
<p><b>Blocos:</b> chaves <code>{ }</code> viram <code>:</code> e indentação.<br>
<b>Variáveis:</b> <code>let</code> e <code>const</code> somem: é só o nome.<br>
<b>Mostrar:</b> <code>console.log</code> vira <code>print</code>.<br>
<b>Verdadeiro e falso:</b> <code>true</code>/<code>false</code> viram <code>True</code>/<code>False</code>. O "nada": <code>null</code> vira <code>None</code>.<br>
<b>Perguntar se é igual:</b> <code>===</code> vira <code>==</code>.<br>
<b>Juntar perguntas:</b> <code>&amp;&amp;</code>, <code>||</code> e <code>!</code> viram <code>and</code>, <code>or</code> e <code>not</code>.<br>
<b>Listas:</b> <code>.length</code> vira <code>len()</code> e <code>push</code> vira <code>append</code>.<br>
<b>Comentário:</b> <code>//</code> vira <code>#</code>. <b>Função:</b> <code>function</code> vira <code>def</code>.</p>
<div class="ideia"><b>Para a vida toda:</b> quem entende as ideias aprende uma linguagem nova em dias. Quando ler um código numa linguagem que você não conhece, procure as peças de sempre: variáveis, decisões, repetições, listas e funções.</div>`,
q:[
{p:"Como se escreve <code>console.log(\"Oi\")</code> em Python?",o:["print(\"Oi\")","console.print(\"Oi\")","log(\"Oi\")"],c:0,e:"No Python, mostrar na saída é print."},
{p:"O que faz o papel das chaves <code>{ }</code> do JavaScript no Python?",o:["Os parênteses","Os dois pontos e a indentação (os espaços no começo)","O ponto e vírgula"],c:1,e:"Depois do :, as linhas de dentro vão com 4 espaços."},
{p:"<code>let escudo = null;</code> em Python fica...",o:["let escudo = None","escudo = null","escudo = None"],c:2,e:"Sem let, e o nada do Python é None, com maiúscula."},
{p:"Qual destas linhas é Python?",o:["if (vida === 0) {","if vida == 0:","if vida = 0:"],c:1,e:"Pergunta com ==, sem parênteses obrigatórios, e com : no fim."},
{p:"<code>herois.length</code> do JavaScript, em Python é...",o:["herois.length()","len(herois)","herois.size"],c:1,e:"len() funciona com listas, textos e dicionários."},
{p:"<code>if (vivo &amp;&amp; !cansado)</code> em Python fica...",o:["if vivo and not cansado:","if vivo && !cansado:","if vivo + not cansado:"],c:0,e:"&& vira and e ! vira not."}
]}
];
LP.forEach(l => { l.lang = "py"; });

const PARTES_PY = [{n:"PARTE 1: PRIMEIROS PASSOS", de:0, ate:13}, {n:"PARTE 2: ORGANIZANDO DADOS", de:14, ate:23}, {n:"PARTE 3: IDEIAS MAIORES", de:24, ate:LP.length-1}];

/* Perguntas da revisão de surpresa sobre as lições de Python (l = posição da lição, começando no 0). */
const RP = [
{l:0,p:"Como se mostra <code>Oi</code> na saída em Python?",o:["print(\"Oi\")","console.log(\"Oi\")","mostrar(\"Oi\")"],c:0,e:"No Python é print."},
{l:0,p:"No Python, a linha precisa de <code>;</code> no fim?",o:["Sim, sempre","Não: cada linha já é uma ordem","Só no print"],c:1,e:"O Python não usa ; no fim da linha."},
{l:1,p:"Qual sinal começa um comentário no Python?",o:["//","#","--"],c:1,e:"Tudo depois do # é ignorado pelo computador."},
{l:2,p:"Como se cria a variável vida com 100 no Python?",o:["let vida = 100","vida = 100","var vida: 100"],c:1,e:"Sem let: só o nome, o = e o valor."},
{l:2,p:"Qual é o jeito Python de escrever um nome com duas palavras?",o:["vidaMaxima","vida_maxima","vida maxima"],c:1,e:"O Python usa sublinhado entre as palavras."},
{l:3,p:"Quanto dá <code>7 // 2</code> no Python?",o:["3.5","3","1"],c:1,e:"// é a divisão inteira: joga fora o que sobra."},
{l:3,p:"Quanto dá <code>7 % 2</code>?",o:["1","3","3.5"],c:0,e:"% é o resto da divisão: 7 dividido por 2 dá 3 e sobra 1."},
{l:4,p:"Qual linha mostra <code>Cassius tem 100 de vida</code>?",o:["print(\"{nome} tem {vida} de vida\")","print(f\"{nome} tem {vida} de vida\")","print(f\"${nome} tem ${vida} de vida\")"],c:1,e:"O f antes das aspas faz o { } virar o valor."},
{l:4,p:"<code>print(\"Vida: \" + 80)</code> no Python...",o:["Mostra Vida: 80","Dá erro: não junta texto com número","Mostra Vida: + 80"],c:1,e:"Use str(80) ou um f-string."},
{l:5,p:"O que o <code>input()</code> sempre devolve?",o:["Um número","Um texto","True ou False"],c:1,e:"Para fazer contas, transforme com int(...)."},
{l:5,p:"Aqui na escola, de onde o <code>input()</code> pega a resposta?",o:["De uma janelinha que abre","Da caixa ENTRADAS, uma linha por input","Ele inventa uma resposta"],c:1,e:"Cada input pega a próxima linha da caixa ENTRADAS."},
{l:6,p:"Como se escreve \"senão, se\" no Python?",o:["else if","elif","elseif"],c:1,e:"elif é o jeito curto do Python."},
{l:6,p:"Como termina a linha de um <code>if</code> no Python?",o:["Com {","Com :","Com ;"],c:1,e:"if, elif, else, while, for, def e class terminam com dois pontos."},
{l:7,p:"Como se escreve verdadeiro no Python?",o:["true","True","TRUE"],c:1,e:"True e False começam com letra maiúscula."},
{l:7,p:"<code>&amp;&amp;</code> do JavaScript, no Python é...",o:["and","&","plus"],c:0,e:"&& vira and, || vira or e ! vira not."},
{l:8,p:"O que acontece se a indentação estiver errada no Python?",o:["Nada, é só visual","O código nem roda: IndentationError","O Python arruma sozinho"],c:1,e:"No Python os espaços são parte do código."},
{l:8,p:"Depois de uma linha que termina com <code>:</code>, quantos espaços a mais se usa?",o:["2","4","Nenhum"],c:1,e:"O costume do Python é 4 espaços."},
{l:9,p:"Quando o <code>while</code> para de repetir?",o:["Depois de 10 voltas","Quando a pergunta vira False","Nunca"],c:1,e:"Ele pergunta de novo a cada volta."},
{l:10,p:"Que números <code>range(3)</code> dá?",o:["1, 2, 3","0, 1, 2","0, 1, 2, 3"],c:1,e:"Começa no 0 e para antes do 3."},
{l:10,p:"Como contar de 10 até 1?",o:["range(10, 1)","range(10, 0, -1)","range(1, 10, -1)"],c:1,e:"O terceiro número é o passo, e o fim fica de fora."},
{l:11,p:"Como se coloca um item no fim de uma lista no Python?",o:["lista.push(x)","lista.append(x)","lista.add(x)"],c:1,e:"No Python é append."},
{l:11,p:"Como saber quantos itens a lista tem?",o:["lista.length","len(lista)","lista.count"],c:1,e:"len() diz o tamanho."},
{l:12,p:"Que palavra cria uma função no Python?",o:["function","def","func"],c:1,e:"def, de definir."},
{l:12,p:"O que uma função sem <code>return</code> devolve?",o:["0","None","Um erro"],c:1,e:"None é o nada do Python."},
{l:13,p:"Na luta por turnos, por que o ataque do Lobo fica dentro de <code>if vida_lobo &gt; 0:</code>?",o:["Para ficar bonito","Para o Lobo caído não atacar","Para o laço repetir mais"],c:1,e:"Quem caiu não ataca: um bug clássico."},
{l:14,p:"O que <code>mochila[:2]</code> devolve?",o:["Os dois primeiros itens","O item da posição 2","Os dois últimos"],c:0,e:"Fatiamento: do começo até antes da posição 2."},
{l:14,p:"O que <code>\"escudo\" in mochila</code> devolve?",o:["A posição do escudo","True ou False","O escudo"],c:1,e:"in pergunta se está na lista."},
{l:15,p:"Como pegar a vida do dicionário <code>gladiador</code>?",o:["gladiador.vida","gladiador[\"vida\"]","gladiador(vida)"],c:1,e:"No dicionário, a chave vai entre colchetes e aspas."},
{l:15,p:"Pedir uma chave que não existe no dicionário dá...",o:["KeyError","None","0"],c:0,e:"Para não dar erro, use .get(chave, reserva)."},
{l:16,p:"O que tem de especial na tupla?",o:["Ela não pode mudar depois de criada","Ela só guarda textos","Ela é mais lenta"],c:0,e:"Para mudar, se cria outra tupla."},
{l:17,p:"Para passar pelas chaves e valores de um dicionário, use...",o:["for k, v in d.items():","for k, v in d:","for d.items() in k, v:"],c:0,e:".items() dá cada chave com o seu valor."},
{l:18,p:"O que <code>[n * 2 for n in [1, 2, 3]]</code> dá?",o:["[2, 4, 6]","[1, 2, 3, 1, 2, 3]","6"],c:0,e:"Uma list comprehension: n vezes 2 para cada n."},
{l:19,p:"Com <code>def golpe(vida, dano=10)</code>, quanto dá <code>golpe(50)</code>?",o:["50","40","Erro: faltou o dano"],c:1,e:"Sem mandar o dano, ele usa o padrão 10."},
{l:20,p:"O que <code>random.randint(1, 6)</code> pode devolver?",o:["De 1 a 5","De 1 a 6, os dois entram","De 0 a 6"],c:1,e:"No randint, as duas pontas entram."},
{l:20,p:"Antes de usar <code>random.choice</code>, o que precisa?",o:["import random","install random","Nada"],c:0,e:"Os módulos entram com import."},
{l:21,p:"O que acontece quando o código dentro do <code>try</code> dá ValueError e tem <code>except ValueError</code>?",o:["O programa para","O Python vai para o except e continua","O erro some sem fazer nada"],c:1,e:"O except cuida do erro."},
{l:22,p:"O que <code>json.dumps(save)</code> faz?",o:["Transforma o dicionário em texto","Apaga o save","Lê um arquivo"],c:0,e:"dumps despeja em texto; loads carrega de volta."},
{l:23,p:"Para que serve o <code>key=</code> no <code>sorted</code>?",o:["Dizer pelo que ordenar","Trancar a lista","Escolher a cor"],c:0,e:"Você passa uma função que diz o valor de cada item."},
{l:24,p:"Numa classe, o que <code>self</code> quer dizer?",o:["Este objeto aqui","A classe inteira","Uma variável global"],c:0,e:"Por self se mexe na vida deste gladiador."},
{l:24,p:"Quando roda o <code>__init__</code>?",o:["Quando o objeto nasce","Quando o programa termina","Só se chamar __init__()"],c:0,e:"Gladiador(\"Cassius\", 100, 12) chama o __init__."},
{l:25,p:"<code>class Cassius(Gladiador):</code> quer dizer...",o:["Cassius é um Gladiador e herda tudo dele","Cassius apaga o Gladiador","Gladiador é um Cassius"],c:0,e:"É a herança: ganha tudo e muda o que é diferente."},
{l:26,p:"Por que a regra \"vida 0 ou menos: caído\" vem primeiro?",o:["Porque a primeira regra que der certo decide","Porque é a mais curta","Tanto faz a ordem"],c:0,e:"A ordem das perguntas importa."},
{l:27,p:"Na tela de pixels, onde fica <code>pixel(0, 15, \"red\")</code>?",o:["Em cima, na esquerda","Embaixo, na esquerda","Embaixo, na direita"],c:1,e:"x = 0 é a esquerda e y = 15 é embaixo."},
{l:28,p:"Na pixel art com textos, o que o dicionário de cores faz?",o:["Diz a cor de cada letra","Guarda as posições","Apaga a tela"],c:0,e:"Letra que não está no dicionário não pinta nada."},
{l:29,p:"Em <code>a_cada_quadro(quadro)</code>, por que <code>quadro</code> vai sem parênteses?",o:["Porque você entrega a função para a escola chamar depois","Porque esqueceram","Para rodar mais rápido"],c:0,e:"Com parênteses, ela rodaria uma vez só, agora."},
{l:30,p:"Como não deixar o x sair da tela?",o:["x = max(0, min(15, x))","x = x + 15","x = 0"],c:0,e:"min segura no 15 e max segura no 0."},
{l:31,p:"O que acontece quando um <code>assert</code> é falso?",o:["Nada","O programa para com AssertionError","Ele vira True"],c:1,e:"Assim o bug aparece na hora."},
{l:32,p:"<code>===</code> do JavaScript, no Python é...",o:["===","==","="],c:1,e:"Um = guarda, dois == perguntam."},
{l:32,p:"<code>null</code> do JavaScript, no Python é...",o:["null","None","Nothing"],c:1,e:"None, com N maiúsculo."}
];
