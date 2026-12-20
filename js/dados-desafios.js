const D = [
{id:"tabuada7", nivel:1, parte:1, t:"A tabuada do 7",
p:`Mostre a tabuada do 7, do <code>7 x 1 = 7</code> até o <code>7 x 10 = 70</code>, uma conta por linha. Quem faz as contas é o código: não vale escrever os resultados à mão.`,
dica:`Um for que conta de 1 até 10. Dentro dele, mostre 7 + " x " + i + " = " + (7 * i).`,
ok:x=>/\bfor\b|\bwhile\b/.test(x.code)&&!/\b70\b/.test(x.code)&&[1,2,3,4,5,6,7,8,9,10].every(k=>x.out.some(s=>new RegExp("7\\s*[x*×]\\s*"+k+"\\s*=\\s*"+(7*k)+"(?!\\d)").test(s)))},

{id:"parimpar", nivel:1, parte:1, t:"Par ou ímpar",
p:`Crie a função <code>parOuImpar(n)</code> que devolve o texto <code>"par"</code> quando o número é par e <code>"ímpar"</code> quando não é. A escola vai testar com vários números, até com zero e com negativos.`,
dica:`O sinal % dá o resto da divisão: 7 % 2 dá 1, e 8 % 2 dá 0. Se n % 2 === 0, o número é par.`,
fim:`if(typeof parOuImpar!=="function")return null;return [4,7,0,-3,10,1].map(n=>String(parOuImpar(n)));`,
ok:x=>Array.isArray(x.ret)&&eq(x.ret.map(semAcento),["par","impar","par","impar","par","impar"])},

{id:"bandeira", nivel:1, parte:1, tela:1, t:"Bandeira de duas cores",
p:`Pinte a <b>tela inteira</b>: a metade de cima (do <code>y = 0</code> até o <code>y = 7</code>) de uma cor, e a metade de baixo (do <code>y = 8</code> até o <code>y = 15</code>) de outra cor.`,
dica:`Dois for, um dentro do outro: o de fora conta o y de 0 a 15, o de dentro conta o x de 0 a 15. Um if (y < 8) escolhe a cor.`,
ok:x=>{ const m=telaFinal(x.px); if(m.size<256) return false; const c1=new Set(), c2=new Set(); m.forEach((c,k)=>{ (+k.split(",")[1]<8?c1:c2).add(c); }); return c1.size===1&&c2.size===1&&[...c1][0]!==[...c2][0]; }},

{id:"maior", nivel:1, parte:1, t:"O maior da lista",
p:`Crie a função <code>maiorDaLista(lista)</code> que devolve o <b>maior número</b> de uma lista, <b>sem usar</b> <code>Math.max</code>. Por exemplo, <code>maiorDaLista([3, 9, 4])</code> devolve <code>9</code>. Cuidado: a escola também testa listas só com números negativos.`,
dica:`Comece guardando o primeiro: let maior = lista[0]; depois passe por todos com for...of e, se achar um maior, guarde ele no lugar.`,
fim:`if(typeof maiorDaLista!=="function")return null;return [maiorDaLista([3,9,4]),maiorDaLista([-5,-2,-9]),maiorDaLista([7]),maiorDaLista([1,2,3,10])];`,
ok:x=>!/Math\s*\.\s*max/.test(x.code)&&eq(x.ret,[9,-2,7,10])},

{id:"quadrado", nivel:1, parte:1, tela:1, t:"Quadrado oco",
p:`Desenhe só a <b>borda</b> de um quadrado de <b>10 por 10</b> pixels, em qualquer lugar da tela. Por dentro ele fica vazio. Use repetição: nada de 36 linhas de pixel!`,
dica:`Um for com i de 0 a 9 pode desenhar os quatro lados de uma vez: pixel(3 + i, 3, cor), pixel(3 + i, 12, cor), pixel(3, 3 + i, cor) e pixel(12, 3 + i, cor).`,
ok:x=>{ if(!/\bfor\b|\bwhile\b/.test(x.code)) return false; const m=telaFinal(x.px); if(m.size!==36) return false; const ps=pontos(m); const mx=Math.min(...ps.map(p=>p[0])), my=Math.min(...ps.map(p=>p[1])); return ps.every(([a,b])=>a<=mx+9&&b<=my+9&&(a===mx||a===mx+9||b===my||b===my+9)); }},

{id:"gladiador", nivel:2, parte:2, tela:1, anim:1, t:"Gladiador que pisca",
p:`Desenhe um <b>gladiador de 8 por 8</b> pixels em pixel art (com pelo menos 20 pixels pintados e pelo menos 2 cores) e faça ele <b>piscar</b>: de tempos em tempos, os olhos (ou ele inteiro) mudam e voltam. A escola olha a tela por uns 4 segundos.`,
dica:`Desenhe com uma lista de linhas, como na lição 10, dentro de um aCadaQuadro. Conte os quadros (quadro++) e, quando quadro % 10 for menor que 2, pinte os olhos de outra cor.`,
ok:x=>{ if(!x.anim) return false; const qs=x.quadros.map(telaFinal).filter(m=>m.size); const chave=m=>[...m].map(e=>e.join("=")).sort().join("|"); if(new Set(qs.map(chave)).size<2) return false; return qs.some(m=>{ if(m.size<20||new Set(m.values()).size<2) return false; const ps=pontos(m), xs=ps.map(p=>p[0]), ys=ps.map(p=>p[1]); return Math.max(...xs)-Math.min(...xs)<8&&Math.max(...ys)-Math.min(...ys)<8; }); }},

{id:"vivos", nivel:2, parte:2, t:"Os nomes dos vivos",
p:`Crie a função <code>nomesVivos(lista)</code>. Ela recebe uma lista de heróis (objetos com <code>nome</code> e <code>vida</code>) e devolve uma lista <b>só com os nomes dos que estão vivos</b> (vida maior que 0), em <b>LETRAS MAIÚSCULAS</b>. Ela não pode mudar a lista que entrou.`,
dica:`filter para ficar só com os vivos, depois map para pegar o nome. Todo texto tem .toUpperCase(): "lobo".toUpperCase() dá "LOBO".`,
fim:`if(typeof nomesVivos!=="function")return null;const l=[{nome:"Cassius",vida:10},{nome:"Lobo",vida:0},{nome:"Lívia",vida:3},{nome:"Censor",vida:-2}];const r=nomesVivos(l);return [r,nomesVivos([]),l.length,l[0].nome];`,
ok:x=>eq(x.ret,[["CASSIUS","LÍVIA"],[],4,"Cassius"])},

{id:"pulo", nivel:2, parte:2, tela:1, setas:1, t:"Pular com a seta",
p:`Faça um herói que fica <b>no chão</b> (embaixo da tela) e <b>pula</b> quando você aperta a seta para cima: ele sobe e cai de volta sozinho, com gravidade. Ele também anda para os lados, sem sair da tela.`,
dica:`Guarde y e vy (a velocidade no y). Na seta cima, só se ele estiver no chão: vy = -20. A cada quadro: vy = vy + 40 * dt; y = y + vy * dt; e se y passar de 15, y = 15 e vy = 0. É a lição 20.`,
manual:["O herói começa parado no chão.","Apertando cima, ele sobe e depois cai sozinho.","Apertando cima no ar, ele não pula de novo (não sai voando).","Esquerda e direita andam, e ele nunca sai da tela."]},

{id:"placar", nivel:2, parte:2, tipo:"react", t:"Placar em React",
p:`Faça uma tela em React com o placar de dois gladiadores (os nomes que você quiser). Cada um tem um botão que soma <b>1 ponto</b> para ele, e um botão <code>ZERAR</code> volta os dois para 0. A escola vai apertar os seus botões.`,
dica:`Dois estados: const [a, setA] = useState(0); e o mesmo para b. Cada botão: onClick={() => setA(a + 1)}. O ZERAR chama setA(0) e setB(0).`,
ok:async x=>{ const B=()=>[...x.previa.querySelectorAll("button")]; const iz=B().findIndex(b=>/ZERAR/i.test(b.textContent)); const outros=B().map((b,i)=>i).filter(i=>i!==iz); if(iz<0||outros.length<2) return false; const t0=x.previa.textContent; if(!/0/.test(t0)) return false; B()[outros[0]].click(); await x.tique(); const t1=x.previa.textContent; if(t1===t0) return false; B()[outros[1]].click(); await x.tique(); const t2=x.previa.textContent; if(t2===t1) return false; B()[outros[0]].click(); await x.tique(); B()[iz].click(); await x.tique(); return x.previa.textContent===t0; }},

{id:"recorde", nivel:2, parte:3, t:"O recorde guardado",
p:`Crie a função <code>novoRecorde(pontos)</code>. Ela lê o recorde guardado na gaveta (<code>localStorage</code>, na chave <code>"recorde"</code>). Se os pontos forem <b>maiores</b> que o recorde, guarda os pontos como o novo recorde. No fim, devolve o recorde. Se a gaveta estiver vazia, qualquer ponto vira recorde.`,
dica:`const guardado = Number(localStorage.getItem("recorde")) || 0; se pontos > guardado, localStorage.setItem("recorde", String(pontos)). Não esqueça o return no fim.`,
fim:`if(typeof novoRecorde!=="function")return null;localStorage.removeItem("recorde");const a=novoRecorde(10),b=novoRecorde(5),c=novoRecorde(30);return [Number(a),Number(b),Number(c),Number(localStorage.getItem("recorde"))];`,
ok:x=>/localStorage/.test(x.code)&&eq(x.ret,[10,10,30,30])},

{id:"musica", nivel:2, parte:3, t:"Uma música de verdade",
p:`Toque o começo de uma música que você conhece (ou invente uma) com pelo menos <b>8 notas</b>, pelo menos <b>3 notas diferentes</b> e pelo menos <b>2 durações diferentes</b> (umas curtas, outras longas).`,
dica:`Guarde a música numa lista de pares [frequência, segundos] e toque com um for: for (const [f, s] of musica) await tocar(f, s);`,
ok:x=>x.sons.length>=8&&new Set(x.sons.map(s=>s.f)).size>=3&&new Set(x.sons.map(s=>s.seg)).size>=2},

{id:"media", nivel:2, parte:4, t:"A média que não quebra",
p:`Crie <code>mediaSegura(lista)</code>: devolve a média dos números da lista, mas <b>ignora</b> o que não for número (como textos), e devolve <code>0</code> se não sobrar nenhum número. Ela nunca pode devolver <code>NaN</code>.`,
dica:`Primeiro filtre: lista.filter((n) => typeof n === "number"). Se o filtrado estiver vazio, return 0. Senão, some e divida pelo tamanho do filtrado (lição 44).`,
fim:`if(typeof mediaSegura!=="function")return null;return [mediaSegura([10,20]),mediaSegura([]),mediaSegura([4,"x",8]),mediaSegura(["a","b"]),mediaSegura([3,"3"])];`,
ok:x=>eq(x.ret,[15,0,6,0,3])},

{id:"flechas", nivel:3, parte:3, tela:1, setas:1, t:"Desviar de flechas",
p:`Faça um jogo: o herói fica embaixo e anda para os lados. <b>Flechas</b> caem do alto em lugares sorteados. Se uma flecha acertar, ele perde uma vida. Ele tem <b>3 vidas</b>, e um <b>placar</b> conta quantas flechas ele já desviou. Quando as vidas acabarem, mostre <code>FIM DE JOGO</code> e pare o jogo.`,
dica:`Comece pequeno: uma flecha só ({ x, y }) que desce um pixel por quadro e, quando passa do chão, volta para o alto num x sorteado (e o placar sobe). Depois a colisão: mesmo x e mesmo y do herói. Depois as vidas, como no projeto da lição 40.`,
manual:["O herói anda para os lados e não sai da tela.","As flechas caem do alto, em lugares diferentes.","Quando uma flecha acerta, ele perde uma vida, e isso aparece na saída.","O placar sobe quando uma flecha passa sem acertar.","Com 0 vidas aparece FIM DE JOGO e o jogo para de verdade.","Você jogou pelo menos uma partida inteira, do começo ao fim."]},

{id:"fuga", nivel:3, parte:3, t:"O inimigo que foge",
p:`Crie <code>passoDeFuga(inimigo, heroi)</code>: ela devolve a <b>nova posição</b> do inimigo (um objeto <code>{ x, y }</code>), um passo <b>para longe</b> do herói no x e no y, mas sempre <b>dentro da tela</b> (de 0 a 15). Ela não pode mudar o inimigo que entrou. Depois, se quiser, use ela num pega-pega ao contrário.`,
dica:`É o contrário da lição 35: inimigo.x - Math.sign(heroi.x - inimigo.x). Depois prenda entre 0 e 15 com Math.min e Math.max (lição 18) e devolva { x: ..., y: ... }.`,
fim:`if(typeof passoDeFuga!=="function")return null;const i={x:5,y:5};const a=passoDeFuga(i,{x:2,y:9});const b=passoDeFuga({x:15,y:0},{x:10,y:3});return [a&&a.x,a&&a.y,b&&b.x,b&&b.y,i.x,i.y,a!==i];`,
ok:x=>eq(x.ret,[6,4,15,0,5,5,true])},

{id:"torre", nivel:3, parte:3, tipo:"3d", anim:1, t:"Torre 3D",
p:`Monte uma <b>torre de pelo menos 10 blocos</b>, um em cima do outro (cada um num <code>y</code> diferente), e faça a <b>câmera girar</b> em volta dela, sempre olhando para a torre.`,
dica:`Um for de 0 a 9 que cria um bloco e faz bloco.position.y = i. Para a câmera, use a ideia da lição 38: um angulo que cresce, camera.position.set(...) e camera.lookAt(0, 5, 0).`,
ok:x=>{ const m=x.malhas(); return m.length>=10&&new Set(m.map(o=>Math.round(o.position.y))).size>=10&&/lookAt/.test(x.code)&&!!x.camAntes&&Math.hypot(x.camAntes.x-x.camera.position.x,x.camAntes.z-x.camera.position.z)>0.5; }},

{id:"desconto", nivel:3, parte:4, t:"A loja com testes",
p:`Crie <code>aplicarDesconto(preco, porcento)</code>: devolve o preço com o desconto, <b>arredondado para baixo</b>, e <b>nunca menor que 0</b> (um desconto de 150% dá 0). Escreva <b>pelo menos 3 testes</b> com <code>testar</code> e <code>igual</code>, todos passando. A escola também testa uns casos escondidos.`,
dica:`O desconto é preco * porcento / 100. Depois Math.floor para arredondar para baixo e Math.max(0, ...) para não ficar negativo. Ideias de teste: um normal, um que arredonda, um com mais de 100%.`,
fim:`if(typeof aplicarDesconto!=="function")return null;return [aplicarDesconto(100,10),aplicarDesconto(99,50),aplicarDesconto(10,150),aplicarDesconto(50,0)];`,
ok:x=>x.testes.ok>=3&&x.testes.falhou===0&&eq(x.ret,[90,49,0,50])}
];
const NIVEL = {1:"fácil", 2:"médio", 3:"difícil"};
