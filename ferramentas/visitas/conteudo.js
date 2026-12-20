// O conteúdo da Escola do jogo. Cada bloco aponta para linhas REAIS de um arquivo do jogo; o build.js copia as
// linhas do arquivo e confere as linhas com tipos escritas à mão aqui (⟦ ⟧ marca o que é só TypeScript).
// tipos: { linha: 'a linha inteira com as partes de tipo dentro de ⟦ ⟧' }  ou  { linha: '*' } (a linha toda é tipo)
const T = (de, ate) => Object.fromEntries(Array.from({ length: ate - de + 1 }, (_, k) => [de + k, '*']));

module.exports = [
  // ------------------------------------------------------------------ 1
  {
    t: 'A porta de entrada',
    arq: 'src/main.tsx',
    para: `É o primeiro arquivo de código que roda quando você abre o jogo. Ele prepara umas coisas (a conta do Dropbox, o toque no celular, o botão de instalar) e manda o React desenhar o <code>App</code>, que é o jogo inteiro.`,
    tela: `Você não vê este arquivo, mas sem ele a tela fica branca. Tudo o que aparece depois (a tela inicial, o Coliseu, a cidade) nasce na última linha dele.`,
    licoes: [22, 24, 39],
    blocos: [
      {
        arq: 'src/main.tsx', de: 1, ate: 18, lang: 'ts',
        ex: [
          [1, 3, `<code>import</code> é pegar emprestado de outro lugar. Estas três linhas pegam ferramentas de <b>bibliotecas</b> (código de outras pessoas, que fica em <code>node_modules</code>): o modo cuidadoso do React, o jeito de criar a raiz da tela e o roteador (que troca de tela pelo endereço).`],
          [4, 7, `Agora os imports com <code>./</code> no começo: esses são arquivos do PRÓPRIO jogo. <code>./App</code> é o arquivo <code>src/App.tsx</code> (o <code>.tsx</code> fica escondido). Cada um traz uma função para usar aqui.`],
          [8, 9, `Importar um <code>.css</code> não traz função nenhuma: só avisa que esses estilos (cores, fontes, tamanhos) entram no site.`],
          [10, 12, `A primeira ordem de verdade: <code>iniciarConta()</code>. O comentário explica por que ela vem ANTES de tudo: quando você entra no Dropbox, o site volta com um código no endereço, e esse código precisa ser lido antes que o roteador mexa no endereço.`],
          [13, 15, `Achou um bug! Olhe a linha 14: <code>botÃ£o nÃ£o</code> devia ser <code>botão não</code>. Isso acontece quando um texto com acento é salvo num formato e lido em outro (UTF-8 lido como Latin-1). Como está num comentário, não quebra nada: o computador ignora comentários. A linha 15 chama a função que impede o dedo de selecionar texto ou dar zoom sem querer.`],
          [16, 18, `<code>ouvirInstalacao()</code> fica escutando o aviso do navegador de "dá para instalar como aplicativo". O jogo guarda esse aviso para mostrar o botão lá nas Configurações.`],
        ],
      },
      {
        arq: 'src/main.tsx', de: 35, ate: 42, lang: 'ts',
        tipos: { 36: `createRoot(document.getElementById('root')⟦!⟧).render(` },
        ex: [
          [35, 35, `Um comentário explicando uma escolha: o GitHub Pages (onde o jogo fica publicado) não sabe responder a endereços como <code>/arena</code>. Por isso as telas ficam depois do <code>#</code>, tipo <code>...Coliseu-das-IAs/#/arena</code>.`],
          [36, 36, `A linha mais importante do arquivo. <code>document.getElementById('root')</code> acha a caixa vazia que existe no <code>index.html</code>. <code>createRoot</code> transforma essa caixa na raiz do React e <code>.render(...)</code> manda desenhar dentro dela. O <code>!</code> roxo é TypeScript: quer dizer "pode confiar, essa caixa existe". Escondendo os tipos, ele some.`],
          [37, 42, `O que é desenhado: o <code>App</code> (o jogo), dentro do <code>HashRouter</code> (as telas pelo <code>#</code>), dentro do <code>StrictMode</code> (um modo do React que avisa de erros enquanto você programa). Parece HTML, mas é JSX: cada <code>&lt;Nome&gt;</code> é um componente.`],
        ],
      },
    ],
    q: [
      { p: 'O que a linha <code>import App from \'./App\';</code> faz?', o: ['Baixa o jogo da internet', 'Traz o componente que está no arquivo src/App.tsx', 'Cria um arquivo novo chamado App', 'Apaga o App antigo'], c: 1, e: 'O ./ quer dizer "aqui do lado, na mesma pasta". O import traz o que o outro arquivo exportou.' },
      { p: 'A linha 14 tem letras quebradas (<code>botÃ£o</code>). O jogo quebra por causa disso?', o: ['Sim, a tela fica branca', 'Não: está num comentário, e o computador ignora comentários', 'Só no iPhone', 'Sim, mas só no modo História'], c: 1, e: 'Comentário (o que vem depois de //) é só para pessoas lerem. Mesmo assim vale consertar, porque confunde quem lê.' },
      { p: 'Sem a última parte (<code>createRoot(...).render(...)</code>), o que aconteceria?', o: ['Nada, o jogo abre igual', 'Só o som pararia', 'A página ficaria em branco: ninguém mandou o React desenhar', 'O jogo abriria sem cores'], c: 2, e: 'É essa linha que liga o React à página. Sem ela o index.html fica só com a caixa vazia.' },
    ],
    des: `Peça à IA (ou faça você, num branch): <i>"no src/main.tsx, linha 14, conserte as letras quebradas do comentário para 'botão não seleciona texto nem dá zoom'"</i>. Depois rode o jogo: nada muda na tela (é só um comentário), e esse é o teste. Para conferir o que mudou, use <code>git diff</code>: deve aparecer só a linha 14.`,
  },

  // ------------------------------------------------------------------ 2
  {
    t: 'Os golpes de cada gladiador',
    arq: 'src/game/acao/golpes.ts',
    para: `A ficha dos três gladiadores na luta de ação: velocidade, pulo, o quanto apanha, e a lista de golpes com dano, alcance e tempo. O motor da luta lê esta ficha; ele não sabe de cor nenhum número.`,
    tela: `Na aba GOLPES você vê os nomes (CORTE, ESTOCADA, PANCADA DE ESCUDO...) e o "jeito de lutar". Na arena, o número que pula em cima do inimigo vem do <code>dano</code> daqui.`,
    licoes: [9, 7, 23],
    blocos: [
      {
        arq: 'src/game/acao/golpes.ts', de: 7, ate: 19, lang: 'ts',
        tipos: T(7, 19),
        ex: [
          [7, 7, `Um <b>tipo</b>: <code>Quem</code> só pode ser um destes três textos. Se alguém escrever <code>'cassio'</code> (errado), o TypeScript reclama antes de o jogo rodar. Esse é o superpoder dos tipos: achar erro de digitação.`],
          [8, 8, `Os "momentos" de golpe: os três da sequência (<code>seq1</code>, <code>seq2</code>, <code>seq3</code>), o forte, o contra-ataque (<code>devolver</code>), correndo, no ar e o giro (esquiva + golpe).`],
          [10, 19, `Uma <code>interface</code> é a forma de um objeto: "todo golpe TEM nome, dano, alcance...". <code>antes</code>, <code>ativo</code> e <code>depois</code> são segundos: quanto tempo o braço leva para subir, o tempo em que o golpe machuca e o tempo para voltar. (A interface continua até a linha 32, com as coisas opcionais, marcadas com <code>?</code>.) Escondendo os tipos, este bloco inteiro some: o navegador nunca vê interface.`],
        ],
      },
      {
        arq: 'src/game/acao/golpes.ts', de: 65, ate: 89, lang: 'ts',
        tipos: { 65: `export const GLADIADORES_ACAO⟦: Record<Quem, DefGladiador>⟧ = {` },
        ex: [
          [65, 65, `<code>GLADIADORES_ACAO</code> é um objeto com uma ficha para cada gladiador. O tipo <code>Record&lt;Quem, DefGladiador&gt;</code> obriga a ter exatamente os três (cassius, octavius e helios), cada um com a forma de <code>DefGladiador</code>. Esquecer um? Erro.`],
          [66, 71, `A ficha do Cassius começa. <code>velocidade: 3.6</code> é lento (o Helios tem 5.2). <code>fragil: 0.75</code> quer dizer que ele leva só 75% do dano: é o mais duro. <code>cor</code> é um código de cor em hexadecimal (laranja).`],
          [72, 75, `Os golpes da sequência. Veja o <code>dano: 9</code> do CORTE e o <code>dano: 15</code> da ESTOCADA: o terceiro golpe do combo bate mais forte. <code>folego: 8</code> é quanto cada CORTE gasta de fôlego (cansado, a sequência ainda sai, fraquinha e sem gastar).`],
          [76, 76, `O golpe forte (segurar e soltar): PANCADA DE ESCUDO. <code>empurra: 6</code> joga o inimigo longe e <code>atordoa: 0.8</code> deixa ele tonto quase um segundo.`],
          [77, 80, `Os outros: <code>devolver</code> (o contra-ataque, o mais forte: 18), a investida correndo (<code>avanco: 9</code> faz ele andar durante o golpe), a queda do ar (<code>queda</code> com <code>raio: 2.2</code>, bate em volta) e o giro (<code>ambos: true</code>: pega dos dois lados).`],
          [81, 84, `Defesa, esquiva e especial do Cassius: ESCUDO, SALTO DE LADO e MURALHA DE LIVROS. O <code>tipo</code> é o que o motor olha para saber como cada coisa funciona.`],
          [85, 85, `O texto que aparece no topo da aba GOLPES. É só um texto: dá para reescrever com as suas palavras sem medo.`],
          [86, 89, `Os bônus do Cassius: a defesa perfeita tem janela 1,4 vez maior (<code>janelaPerfeita</code>), o contra-ataque fica pronto por 0,9 s e bate 1,5 vez mais forte. A ficha fecha com <code>},</code> e vem a do Octavius.`],
        ],
      },
    ],
    q: [
      { p: 'O Helios tem <code>fragil: 1.2</code> e o Cassius <code>fragil: 0.75</code>. Um golpe de 20 de dano tira mais vida de quem?', o: ['Do Cassius', 'Do Helios', 'Dos dois igual', 'De nenhum'], c: 1, e: '20 x 1.2 = 24 no Helios; 20 x 0.75 = 15 no Cassius. Fragilidade maior, mais dano.' },
      { p: 'O que acontece se alguém escrever <code>cassio: { ... }</code> no lugar de <code>cassius</code>?', o: ['O jogo cria um quarto gladiador', 'O TypeScript avisa o erro, porque Quem só aceita os três nomes certos', 'Nada', 'O Cassius fica mais rápido'], c: 1, e: 'O Record<Quem, DefGladiador> exige exatamente as chaves do tipo Quem. É o tipo achando um erro de digitação.' },
    ],
    des: `Num branch (ou pedindo à IA): mude o <code>dano: 9</code> do primeiro CORTE do Cassius (linha 73) para <code>30</code>. No treino, o primeiro golpe do combo vai mostrar um número bem maior que os outros. Quer outra? Mude o <code>fragil</code> do Helios (linha 117) de <code>1.2</code> para <code>0.5</code>: ele vira um tanque. Depois rode <code>npx vitest run tests/acao.test.ts</code> e veja se algum teste reclamou. Desfaça com <code>git restore src/game/acao/golpes.ts</code>.`,
  },

  // ------------------------------------------------------------------ 3
  {
    t: 'Quando o inimigo bate em você',
    arq: 'src/game/acao/motor.ts',
    para: `O <b>motor</b> da luta de ação: o maior arquivo da luta (mais de 3 mil linhas). Esta função, <code>golpearHeroi</code>, é chamada toda vez que um inimigo acerta o gladiador. Ela faz uma fila de perguntas: esquivou? bateu na muralha? defendeu? Se não, machucou.`,
    tela: `É ela que decide se aparece ESQUIVOU, PERFEITO, o número vermelho de dano, o piscar de invencível e o empurrão para trás.`,
    licoes: [19, 5, 34],
    blocos: [
      {
        arq: 'src/game/acao/motor.ts', de: 1595, ate: 1597, lang: 'ts',
        tipos: { 1595: `export function golpearHeroi(s⟦: EstadoAcao⟧, dano⟦: number⟧, deX⟦: number⟧, fogo⟦: boolean⟧, de⟦?: Inimigo⟧)⟦: 'acertou' | 'refletiu' | 'falhou'⟧ {` },
        ex: [
          [1595, 1595, `A assinatura da função. Ela recebe: <code>s</code> (o <b>estado</b> da luta inteira: relógio, herói, inimigos), <code>dano</code>, <code>deX</code> (de onde veio o golpe), <code>fogo</code> (se é fogo) e <code>de</code> (o inimigo que bateu; o <code>?</code> quer dizer que pode não ter, tipo uma pedra caindo). Depois do <code>)</code>, o tipo do que ela DEVOLVE: só três respostas possíveis.`],
          [1596, 1597, `Dois apelidos curtos: <code>h</code> é o herói e <code>d</code> é a ficha dele (a de golpes.ts). Assim o resto da função escreve <code>h.vida</code> em vez de <code>s.heroi.vida</code>.`],
        ],
      },
      {
        arq: 'src/game/acao/motor.ts', de: 1613, ate: 1626, lang: 'ts',
        ex: [
          [1613, 1613, `Pergunta 1: está invencível ou esquivando? <code>s.t</code> é o <b>relógio</b> da luta em segundos. <code>h.esquivaAte</code> é a HORA em que a esquiva acaba. Se o relógio ainda não chegou lá, ele está no meio da esquiva. O <code>||</code> é "OU". O jogo inteiro usa esse truque de anotar a hora do fim em vez de contar para trás.`],
          [1614, 1620, `A esquiva perfeita do Octavius: se ele rolou (<code>tipo === 'rolar'</code>) bem na hora (o golpe chegou no máximo 0,28 s depois de ele começar a rolar), ganha 0,7 s de contra-ataque, ganha ânimo e aparece PERFEITO. A linha 1620 é um poder da Árvore: com <code>octavius.tridente.1</code>, aparece CONTRA! na tela.`],
          [1621, 1624, `Esquiva comum: ganha um pouco de ânimo (só se for esquiva mesmo, não o piscar de invencível) e aparece ESQUIVOU.`],
          [1625, 1626, `<code>return 'falhou'</code>: o golpe do inimigo falhou e a função PARA aqui. Nenhuma das outras perguntas é feita. Isso se chama "sair cedo" e deixa o código fácil de ler.`],
        ],
      },
      {
        arq: 'src/game/acao/motor.ts', de: 1709, ate: 1721, lang: 'ts',
        ex: [
          [1709, 1709, `Pergunta 4 (passou por tudo): machucou. A conta do dano: multiplica pela fragilidade (<code>d.fragil</code>) e DIVIDE pela defesa (<code>s.mult.defesa</code>, que cresce com treino e equipamento). <code>Math.round</code> arredonda, para não aparecer dano 7,384.`],
          [1710, 1710, `Tira a vida, mas nunca abaixo de um limite: <code>Math.max(limite, conta)</code> escolhe o MAIOR. No treino (<code>s.naoPerde</code>) o limite é 1: dá para apanhar à vontade sem perder.`],
          [1711, 1713, `Três horários: ferido até daqui a 0,3 s (não consegue agir), invencível até daqui a 0,6 s (o piscar) e uma velocidade para trás (<code>vx</code>): o empurrão. <code>Math.sign</code> dá +1 ou -1, o lado para onde ele é jogado.`],
          [1714, 1716, `Perde o golpe que estava dando (<code>golpe = null</code>), o combo volta a zero e a luta "congela" um tiquinho (<code>paradaAte</code>): é aquela pausinha que deixa a pancada com peso. Nas Ondas a pausa é multiplicada por <code>PARADA_NAS_ONDAS</code>.`],
          [1717, 1718, `<code>evento(...)</code> avisa a tela: "mostre o número de dano aqui". E quem apanha ganha um pouco de ânimo (a raiva).`],
          [1719, 1721, `Se a vida chegou a zero, a luta acaba em derrota. E a resposta final: <code>'acertou'</code>.`],
        ],
      },
    ],
    q: [
      { p: 'O inimigo bate com dano 20, o herói tem <code>fragil</code> 1 e <code>s.mult.defesa</code> 2. Quanto de vida ele perde?', o: ['40', '20', '10', '22'], c: 2, e: '20 x 1 / 2 = 10. A defesa divide: quanto maior, menos dano.' },
      { p: 'Por que o jogo anota <code>esquivaAte</code> (a hora do fim) em vez de "faltam 0,2 segundos"?', o: ['Porque é mais bonito', 'Porque basta comparar com o relógio; não precisa ficar diminuindo um número todo quadro', 'Porque o JavaScript não sabe subtrair', 'Não tem motivo'], c: 1, e: 'Com a hora do fim, uma comparação (s.t < esquivaAte) responde tudo. Menos coisa para atualizar, menos bug.' },
      { p: 'No treino, com 3 de vida, o herói leva 50 de dano. Com quanto ele fica?', o: ['0', '-47', '1', '3'], c: 2, e: 'Math.max(1, 3 - 50) = Math.max(1, -47) = 1. O naoPerde segura a vida em 1.' },
    ],
    des: `Num branch: na linha 1711 mude <code>h.feridoAte = s.t + 0.3;</code> para <code>+ 1.0</code>. Agora cada pancada deixa o gladiador travado um segundo inteiro: dá para sentir na hora como esse número muda a luta. Rode <code>npx vitest run tests/acao.test.ts</code>: algum teste pode quebrar, e ler QUAL quebrou ensina muito. Desfaça com <code>git restore</code>.`,
  },

  // ------------------------------------------------------------------ 4
  {
    t: 'Ânimo e fôlego',
    arq: 'src/game/acao/motor.ts',
    para: `As duas barras de baixo da vida. O <b>ânimo</b> enche quando você luta bem e, cheio, libera o especial. O <b>fôlego</b> é gasto quando você pula, esquiva e dá golpe forte; se acaba, o gladiador fica CANSADO.`,
    tela: `A barra da estrela (especial) e a dos pulmões (fôlego). Os avisos SEM FÔLEGO!, CANSADO! e ÂNIMO: 40% saem daqui.`,
    licoes: [18, 9, 8],
    blocos: [
      {
        arq: 'src/game/acao/motor.ts', de: 84, ate: 104, lang: 'ts',
        tipos: { 102: `export function ganharAnimo(h⟦: { animo: number }⟧, quanto⟦: number⟧) {` },
        ex: [
          [84, 84, `<code>ANIMO_MAX</code>: a barra do especial vai até 100. O nome em LETRA MAIÚSCULA é um costume: quer dizer "número fixo do jogo, um ajuste".`],
          [85, 89, `Um comentário com data e motivo: os jogadores de teste reclamaram que a barra ficava vazia em 70 s de luta. A meta: o especial sair mais ou menos a cada 30 a 45 s de luta boa. Comentário bom explica o PORQUÊ, não só o quê.`],
          [90, 100, `A tabela do que enche o ânimo. Acertar um golpe: 7. Defesa perfeita: 16 (a melhor!). Esquivar: 6. Até apanhar dá 5. Juntar todos os números num objeto só deixa fácil ajustar o jogo sem caçar números espalhados pelo código.`],
          [101, 104, `A função que soma. <code>Math.min(ANIMO_MAX, ...)</code> escolhe o MENOR: se a soma passar de 100, fica 100. É o mesmo truque da lição do fôlego (limites). O tipo <code>{ animo: number }</code> diz: "me dê qualquer objeto que tenha um número chamado animo".`],
        ],
      },
      {
        arq: 'src/game/acao/motor.ts', de: 1496, ate: 1509, lang: 'ts',
        tipos: {
          1497: `export const podeGastar = (h⟦: Heroi⟧, custo⟦: number⟧) => (h.cansado ? h.folego >= custo : h.folego > 0);`,
          1499: `export function gastarFolego(s⟦: EstadoAcao⟧, custo⟦: number⟧, grande⟦: boolean⟧) {`,
        },
        ex: [
          [1496, 1497, `<code>podeGastar</code> é uma função seta de uma linha com o <code>? :</code> (se... senão...). Cansado: só pode se tiver o custo inteiro. Normal: basta ter um pouquinho (a última esquiva sempre sai, mas cansa).`],
          [1498, 1501, `<code>gastarFolego</code> tira o custo da barra, sem deixar passar de zero (<code>Math.max(0, ...)</code>).`],
          [1502, 1502, `Se foi uma ação "grande" (pulo, esquiva, golpe forte), anota a hora em <code>gastouEm</code>. Lá em <code>voltarFolego</code> o jogo espera 0,6 s depois dessa hora antes de o fôlego começar a voltar.`],
          [1503, 1508, `Acabou o fôlego (0,5 ou menos) e ainda não estava cansado? Zera, liga o <code>cansado</code>, anota a hora e manda a tela escrever SEM FÔLEGO!. O <code>!h.cansado</code> evita escrever o aviso duas vezes.`],
          [1509, 1509, `Fim da função.`],
        ],
      },
    ],
    q: [
      { p: 'O ânimo está em 95 e você faz uma defesa perfeita (+16). Com quanto fica?', o: ['111', '100', '95', '16'], c: 1, e: 'Math.min(100, 95 + 16) = Math.min(100, 111) = 100. Nunca passa do máximo.' },
      { p: 'Quantas defesas perfeitas seguidas enchem a barra vazia (sem contar mais nada)?', o: ['5', '7', '16', '100'], c: 1, e: '6 x 16 = 96 (ainda não), 7 x 16 = 112, que vira 100. Sete.' },
      { p: 'Cansado, com 5 de fôlego, ele pode fazer uma ação que custa 9?', o: ['Pode', 'Não pode: cansado precisa ter o custo inteiro', 'Pode, mas só pulando', 'Depende do gladiador'], c: 1, e: 'podeGastar: cansado ? folego >= custo. 5 >= 9 é falso.' },
    ],
    des: `O desafio clássico: num branch, mude <code>perfeita: 16</code> (linha 95) para <code>perfeita: 30</code>. A defesa perfeita passa a encher o especial quase duas vezes mais rápido: com 4 defesas perfeitas a barra enche. Jogue um pouco e decida se ficou fácil demais. Ajustar jogo é isso: mudar um número, testar, voltar.`,
  },

  // ------------------------------------------------------------------ 5
  {
    t: 'Um desenho em pixel art feito de código',
    arq: 'src/ui/pixel/desenho.ts',
    para: `O "pincel" do jogo. Em vez de desenhar cada pixel, o desenho é uma lista curta de retângulos coloridos. No fim, a função contorna tudo com uma borda escura sozinha. Personagens, ícones e bichos são feitos assim.`,
    tela: `O coração da barra de vida, os pulmões do fôlego, a estrela do especial e muitos ícones dos botões. Abaixo do código tem o coração de verdade, desenhado com esta mesma conta.`,
    licoes: [10, 11, 6],
    extra: 'pixel',
    blocos: [
      {
        arq: 'src/ui/pixel/desenho.ts', de: 6, ate: 29, lang: 'ts',
        tipos: {
          6: '*',
          8: `export function desenhar(largura⟦: number⟧, altura⟦: number⟧, passos⟦: Passo[]⟧, margem = 1)⟦: string[]⟧ {`,
          9: `  const tela = Array.from({ length: altura }, () => Array⟦<string>⟧(largura).fill('.'));`,
          15: `        if (py >= 0 && py < altura && px >= 0 && px < largura) tela[py]⟦!⟧[px] = cor;`,
          20: `  const cheio = (x⟦: number⟧, y⟦: number⟧) => tela[y]?.[x] !== undefined && tela[y]⟦!⟧[x] !== '.';`,
          21: `  const contorno⟦: [number, number][]⟧ = [];`,
          27: `  for (const [x, y] of contorno) tela[y]⟦!⟧[x] = 'K';`,
        },
        ex: [
          [6, 6, `O tipo de um passo: uma lista com a cor (uma letra), x, y, largura e altura. Por exemplo <code>['R', 1, 2, 5, 5]</code> = "pinte de R um retângulo de 5 por 5 começando em (1, 2)".`],
          [8, 9, `A função recebe o tamanho da tela e os passos. A linha 9 cria a <b>tela</b>: uma lista de linhas, cada linha uma lista de <code>'.'</code> (ponto = vazio). Uma grade de 16 por 16 tem 256 pontos.`],
          [10, 10, `Para cada passo, o <code>const [cor, x, y, w = 1, h = 1]</code> separa a lista em cinco nomes (isso se chama desestruturar). Se faltar largura ou altura, vale 1.`],
          [11, 17, `Dois laços, um dentro do outro: <code>j</code> anda nas linhas do retângulo e <code>i</code> nas colunas. Cada pixel vai para <code>tela[py][px]</code>. O <code>if</code> da linha 15 confere se está dentro da tela, para não pintar fora (isso daria erro).`],
          [18, 18, `Fecha o laço dos passos.`],
          [19, 20, `Agora o contorno. <code>cheio(x, y)</code> responde: "esse pixel existe e está pintado?". O <code>?.</code> evita erro quando <code>y</code> está fora da tela.`],
          [21, 26, `Passa por todos os pixels. Se o pixel está vazio e tem um vizinho pintado em cruz (esquerda, direita, cima, baixo), ele entra na lista do contorno. Repare: ele só ANOTA, ainda não pinta.`],
          [27, 27, `Agora pinta todos os anotados de <code>K</code> (quase preto). Se pintasse na hora, o contorno novo viraria "vizinho pintado" e o contorno ia engordando sem parar. Anotar primeiro e pintar depois evita esse bug.`],
          [28, 29, `Junta cada linha num texto só (<code>join('')</code>) e devolve. O desenho vira uma lista de textos, tipo <code>'..KRRK..'</code>, que o componente <code>Sprite</code> transforma em quadradinhos na tela.`],
        ],
      },
      {
        arq: 'src/ui/pixel/Icones.tsx', de: 85, ate: 85, lang: 'ts',
        ex: [
          [85, 85, `O coração do jogo, em Icones.tsx: seis retângulos de <code>R</code> (vermelho) e um de <code>r</code> (vermelho-escuro, o brilho). Duas bolas em cima, uma faixa larga, e faixas cada vez menores até a ponta. É exatamente o desenho que aparece abaixo.`],
        ],
      },
    ],
    q: [
      { p: 'O que o passo <code>[\'R\', 6, 12, 2, 1]</code> pinta?', o: ['Um quadrado 6 por 12', 'Um retângulo vermelho de 2 de largura e 1 de altura, começando em x 6, y 12', 'Seis pixels', 'Nada, falta a cor'], c: 1, e: 'A ordem é cor, x, y, largura, altura. É a pontinha de baixo do coração.' },
      { p: 'Por que o contorno é anotado numa lista antes de pintar?', o: ['Para ficar mais lento', 'Porque pintar na hora faria o contorno novo contar como vizinho e engordar sem parar', 'Porque o JavaScript exige', 'Para gastar memória'], c: 1, e: 'Quem lê a tela enquanto escreve nela se confunde. Primeiro olhar tudo, depois mudar.' },
    ],
    des: `Brinque aqui embaixo primeiro (tire o contorno, troque a cor do brilho). No jogo, num branch: em <code>src/ui/pixel/Icones.tsx</code> linha 85, troque o último passo <code>['r', 2, 3, 2, 2]</code> por <code>['W', 2, 3, 2, 2]</code>. O brilho do coração da barra de vida fica branco. Pequeno, mas você mudou um desenho do jogo com uma letra.`,
  },

  // ------------------------------------------------------------------ 6
  {
    t: 'A barra de vida em React',
    arq: 'src/ui/pixel/BarraPixel.tsx',
    para: `Um <b>componente React</b>: uma função que recebe informações (as <b>props</b>) e devolve o pedaço de tela. A mesma <code>BarraPixel</code> desenha a vida, o fôlego e o especial; só muda o <code>tipo</code>.`,
    tela: `As três barras grossas da luta, com o ícone do lado, os pedacinhos marcados, a cor que muda no fim e o pedaço branco ("fantasma") que fica um instante quando você apanha.`,
    licoes: [24, 25, 15],
    blocos: [
      {
        arq: 'src/ui/pixel/BarraPixel.tsx', de: 17, ate: 23, lang: 'ts',
        tipos: { 17: `export function corDaBarra(tipo⟦: TipoBarra⟧, frac⟦: number⟧, cansado = false, daltonico = false)⟦: string⟧ {` },
        ex: [
          [17, 17, `Uma função comum (não é componente): diz a cor da barra. <code>frac</code> é a fração cheia, de 0 a 1 (0.5 = metade). <code>cansado = false</code> é um valor padrão: se ninguém mandar, vale false.`],
          [18, 20, `O modo para daltônicos (lá nas Configurações): troca verde e vermelho por azul e laranja, que todo mundo consegue diferenciar.`],
          [21, 21, `A vida: menos de 25% fica vermelha, menos de 50% amarela, senão verde. Dois <code>? :</code> encadeados, lidos da esquerda para a direita.`],
          [22, 23, `O fôlego: vermelho se cansado, laranja no fim, azul normal. E o especial: dourado forte quando cheio (<code>frac >= 1</code>), dourado escuro enchendo.`],
        ],
      },
      {
        arq: 'src/ui/pixel/BarraPixel.tsx', de: 55, ate: 88, lang: 'tsx',
        tipos: Object.assign(T(66, 78), { 65: `}⟦: {⟧`, 79: `⟦}⟧) {` }),
        ex: [
          [55, 64, `O componente. Ele recebe UM objeto (as props) e já separa em nomes: <code>tipo</code>, <code>valor</code>, <code>max</code>... Os que têm <code>=</code> têm valor padrão: sem dizer nada, a barra tem 10 pedacinhos.`],
          [65, 79, `O tipo das props, escrito na hora. <code>alto?: string</code>: o <code>?</code> quer dizer "pode não vir". Os comentários <code>/** */</code> aparecem quando você passa o mouse no editor. Escondendo os tipos, tudo isso some e sobra <code>}) {</code>.`],
          [80, 80, `A fração cheia, presa entre 0 e 1 (<code>Math.max(0, Math.min(1, ...))</code>). E se <code>max</code> for 0, usa 0 para não dividir por zero.`],
          [81, 82, `Dois <b>hooks</b> (funções que começam com <code>use</code>): <code>useFantasma</code> (do próprio arquivo) lembra o valor de antes para fazer o pedaço branco descer devagar; <code>usePreferencias</code> lê as Configurações (aqui, o modo daltônico).`],
          [83, 87, `Contas para a tela: a cor, se o especial está pronto, se está "no fim" (para piscar), o texto de dentro (o <code>??</code> usa o <code>rotulo</code> se vier, senão escolhe SEM FÔLEGO! ou ESPECIAL PRONTO) e o nome para leitores de tela.`],
          [88, 88, `<code>return (</code>: daqui para baixo vem o JSX, o desenho da barra (linhas 89 a 120): o ícone, o trilho escuro, o fantasma, o enchimento e os pedacinhos.`],
        ],
      },
    ],
    q: [
      { p: 'A vida está em 30 de 100. Que cor <code>corDaBarra(\'vida\', 0.3)</code> devolve?', o: ['Verde #4ad46a', 'Amarelo #e8c040', 'Vermelho #e0402c', 'Azul'], c: 1, e: '0.3 não é menor que 0.25, mas é menor que 0.5: amarelo.' },
      { p: 'O que é uma prop?', o: ['Um arquivo CSS', 'Uma informação que quem usa o componente manda para ele, como tipo="vida"', 'Um erro do React', 'Uma variável global'], c: 1, e: 'Igual a argumentos de função: <BarraPixel tipo="vida" valor={80} max={100} />.' },
      { p: 'Escondendo os tipos, as linhas 66 a 78 somem. O jogo funciona igual sem elas?', o: ['Não, a barra some', 'Sim: tipos só ajudam quem programa; o navegador nunca vê', 'Só no computador', 'Funciona, mas mais devagar'], c: 1, e: 'Antes de ir para o navegador, os tipos são apagados. Eles servem para avisar erros enquanto você escreve.' },
    ],
    des: `Num branch: na linha 62 mude <code>pedacos = 10</code> para <code>pedacos = 20</code>. As barras que não dizem quantos pedacinhos querem passam a ter 20 marquinhas. Ou mude a cor verde da vida (<code>'#4ad46a'</code>, linha 21) para um verde de que você goste mais. Lembre: a cor também precisa funcionar para quem é daltônico.`,
  },

  // ------------------------------------------------------------------ 7
  {
    t: 'O save e o conserto de saves velhos',
    arq: 'src/game/progresso.ts',
    para: `Onde o progresso (troféus, XP, partidas, saves da História) é lido e gravado no aparelho, com <code>localStorage</code>. A parte mais cuidadosa é <code>validarProgresso</code>: ela confere e completa qualquer save que chega, até um de uma versão antiga do jogo.`,
    tela: `Quando você fecha o jogo e abre de novo, os troféus continuam lá: foi este arquivo. Se o save estiver estragado, o jogo começa do zero em vez de quebrar.`,
    licoes: [31, 32, 17],
    blocos: [
      {
        arq: 'src/game/progresso.ts', de: 89, ate: 101, lang: 'ts',
        tipos: {
          89: `export function validarProgresso(bruto⟦: unknown⟧)⟦: Progresso | null⟧ {`,
          90: `  const p = bruto⟦ as Partial<Progresso> | null⟧;`,
          97: `    estatisticas: Object.fromEntries(IAS.map((ia) => [ia, { ...estatisticasZeradas(), ...p.estatisticas?.[ia] }]))⟦ as Record<IaId, Estatisticas>⟧,`,
          100: `    historiaSegredos: Array.isArray(p.historiaSegredos) ? p.historiaSegredos.filter((x)⟦: x is string⟧ => typeof x === 'string') : undefined,`,
          101: `  }⟦ as Progresso⟧;`,
        },
        ex: [
          [89, 90, `Recebe o <code>bruto</code>: qualquer coisa (<code>unknown</code>), porque o que vem do aparelho ou da nuvem pode estar estragado. Devolve um <code>Progresso</code> certinho ou <code>null</code>. O <code>as Partial&lt;Progresso&gt;</code> diz ao TypeScript: "trate como um progresso que pode estar faltando pedaços".`],
          [91, 91, `A porta de segurança: se não existe, se a <code>versao</code> não é 1 ou se a IA escolhida não existe na lista, devolve <code>null</code> (não serve).`],
          [92, 94, `O truque principal, com os três pontinhos. Primeiro espalha um progresso NOVO (com tudo zerado) e depois espalha o save por cima. O que o save tem, ganha; o que falta no save (um campo que só existe nas versões novas do jogo), fica com o valor novo. É assim que um save antigo é "migrado" sem perder nada.`],
          [95, 96, `O mesmo truque dentro dos troféus e do XP: começa com zero para cada IA e põe por cima o que o save tem. Uma IA nova no jogo ganha 0 em vez de ficar vazia (o que daria erro).`],
          [97, 97, `Para cada IA, as estatísticas zeradas com as do save por cima. O <code>?.</code> não dá erro se o save nem tiver estatísticas.`],
          [98, 100, `Confere se as listas são listas mesmo (<code>Array.isArray</code>). Se o save tiver um número no lugar da lista de partidas, vira lista vazia. Os saves da História passam por outra função de conferir (<code>savesValidos</code>).`],
          [101, 101, `Fecha o objeto e diz ao TypeScript que agora é um <code>Progresso</code> completo.`],
        ],
      },
      {
        arq: 'src/game/progresso.ts', de: 124, ate: 131, lang: 'ts',
        tipos: { 124: `function ler()⟦: Progresso⟧ {` },
        ex: [
          [124, 127, `Ler o save: pega o texto guardado na chave <code>CHAVE</code> (<code>'coliseu.progresso.v1'</code>, na linha 70), transforma em objeto (<code>JSON.parse</code>) e confere. Se não tiver nada ou não servir, o <code>||</code> usa um progresso novo.`],
          [128, 131, `O <code>try</code>/<code>catch</code>: se qualquer coisa der erro (navegador que bloqueia o armazenamento, texto quebrado), em vez de a tela travar, começa do zero. Proteção que a escola básica também ensina.`],
        ],
      },
      {
        arq: 'src/game/progresso.ts', de: 142, ate: 150, lang: 'ts',
        tipos: { 142: `function gravar(novo⟦: Progresso⟧) {` },
        ex: [
          [142, 143, `Gravar: primeiro guarda na memória (<code>atual</code>), para o jogo usar na hora.`],
          [144, 148, `Depois tenta guardar no aparelho, como texto (<code>JSON.stringify</code>). Se o navegador não deixar, o <code>catch</code> não faz nada: o jogo segue, só não guarda.`],
          [149, 150, `Avisa todo mundo que está "ouvindo" (as telas): "o progresso mudou, desenhem de novo". É assim que o troféu novo aparece na tela na hora.`],
        ],
      },
    ],
    q: [
      { p: 'Um save antigo não tem o campo <code>recorde</code>, que só existe no jogo novo. O que acontece em <code>{ ...progressoInicial(), ...p }</code>?', o: ['O jogo quebra', 'O save é apagado', 'O recorde vem do progresso novo (zerado) e o resto vem do save', 'O recorde fica undefined para sempre'], c: 2, e: 'O que vem depois ganha. O save não tem recorde, então sobra o do progresso inicial.' },
      { p: 'Para que serve o <code>try { ... } catch { ... }</code> em <code>ler()</code>?', o: ['Para deixar mais rápido', 'Para o jogo não travar se ler o save der erro', 'Para apagar o save', 'Para mandar o save para a nuvem'], c: 1, e: 'Se der erro dentro do try, o catch roda no lugar, e o jogo continua com um progresso novo.' },
    ],
    des: `Este é um desafio de OLHAR, sem mexer: saves são o tesouro dos jogadores, e nunca se mexe neles para testar. Com o jogo aberto no computador, abra o console (F12) e digite <code>JSON.parse(localStorage.getItem('coliseu.progresso.v1')).xp</code>. Você vê o seu XP de cada IA, lido do jeito que a linha 126 lê. Só olhe. Se quiser experimentar com saves, peça à IA para escrever um TESTE (em <code>tests/</code>) com um save inventado.`,
  },

  // ------------------------------------------------------------------ 8
  {
    t: 'A luz dos lugares escuros',
    arq: 'src/features/roma/luz3d.ts',
    para: `Na cidade 3D, cada lugar tem a sua luz: a rua segue a hora do dia, a casa é um pouco mais escura, e porão, esgoto e catacumba são escuros de verdade, com tochas. Este começo do arquivo decide QUE lugar é este e qual a cor do fundo.`,
    tela: `Entrar num porão e tudo ficar castanho-escuro; descer no esgoto e ficar verde; a catacumba azulada. À noite, dentro de casa, o fundo fica azul-acinzentado.`,
    licoes: [36, 5, 23],
    blocos: [
      {
        arq: 'src/features/roma/luz3d.ts', de: 39, ate: 69, lang: 'ts',
        tipos: {
          39: '*',
          42: `export function lugarDe(andar⟦: Andar⟧, sala⟦?: SalaRoma⟧)⟦: Lugar⟧ {`,
          54: `export const ESCURO⟦: ReadonlySet<Lugar>⟧ = new Set⟦<Lugar>⟧(['porao', 'esgoto', 'catacumba', 'oraculo']);`,
          57: `const FUNDO_ESCURO⟦: Record<'porao' | 'esgoto' | 'catacumba' | 'oraculo', string>⟧ = {`,
          63: `const FUNDO_DA_CASA⟦: Record<Hora, string>⟧ = { manha: '#f0e4d0', tarde: '#e6c29c', noite: '#74789e' };`,
          64: `export function fundoDoLugar(l⟦: Lugar⟧, h⟦: Hora⟧)⟦: THREE.Color⟧ {`,
        },
        ex: [
          [39, 39, `Os sete tipos de lugar que existem para a luz. É um tipo, então some escondendo os tipos.`],
          [41, 44, `<code>lugarDe</code> responde que lugar é. Andar de baixo? Esgoto. Sem sala (está ao ar livre)? Rua. Cada <code>if</code> com <code>return</code> responde e sai: a primeira pergunta que bate ganha.`],
          [45, 47, `A arena e Óstia contam como rua (céu aberto). Catacumbas e oráculo têm luz própria.`],
          [48, 48, `Porão de verdade: a sala embaixo da terra, ou do estilo porão, cofre ou celas. O <code>||</code> junta tudo num "qualquer um destes".`],
          [49, 51, `A casa: se o <code>nivel</code> for negativo (andar abaixo do chão), é porão. O <code>?? 0</code> diz: sem nível, conte como 0. Se nada bateu, é um salão (templo, loja grande...).`],
          [53, 54, `Um <code>Set</code> (conjunto) com os lugares escuros de verdade. Para perguntar, o resto do código faz <code>ESCURO.has(lugar)</code>: rápido e fácil de ler.`],
          [56, 62, `A cor do fundo de cada lugar escuro, em hexadecimal. Os comentários do lado (<code>// castanho quente</code>) ajudam a imaginar a cor sem precisar abrir um programa de desenho.`],
          [63, 63, `Dentro de casa, a cor segue a hora: manhã clara, tarde alaranjada, noite azulada.`],
          [64, 69, `<code>fundoDoLugar</code> devolve uma cor do three.js (<code>THREE.Color</code>). Rua: a luz da hora. Casa: a tabela de cima. Salão: metade da casa, metade da rua (<code>lerp(..., 0.5)</code> mistura duas cores; 0.5 é meio a meio). O resto: a tabela dos escuros.`],
        ],
      },
    ],
    q: [
      { p: 'Uma sala com <code>estilo: \'casa\'</code> e <code>nivel: -1</code>. O que <code>lugarDe</code> devolve?', o: ["'casa'", "'porao'", "'rua'", "'salao'"], c: 1, e: 'Linha 31: estilo casa e nivel menor que 0, então porão.' },
      { p: 'O que <code>cor1.lerp(cor2, 0.5)</code> faz no salão?', o: ['Apaga a cor', 'Mistura as duas cores, meio a meio', 'Escolhe a mais escura', 'Troca as duas'], c: 1, e: 'Lerp é misturar: 0 é a primeira cor, 1 é a segunda, 0.5 é o meio.' },
    ],
    des: `Num branch: mude o porão de <code>'#5c4b3c'</code> (linha 58) para <code>'#2a2018'</code>, bem mais escuro. Entre num porão da cidade e veja a diferença (as tochas vão parecer mais fortes). Se ficar escuro demais para jogar no celular, você descobriu sozinho por que o número original foi escolhido.`,
  },

  // ------------------------------------------------------------------ 9
  {
    t: 'As quatro paredes de um prédio',
    arq: 'src/features/roma/paredes3d.ts',
    para: `Como uma casa da cidade 3D ganha as quatro paredes. Primeiro o código descreve cada parede como DADOS (uma linha no chão e uma altura); só depois outra parte transforma isso em formas 3D com o three.js.`,
    tela: `Andar em volta de um prédio e ver a frente com a loja, os fundos com a porta de trás e os lados com menos janelas.`,
    licoes: [36, 37, 9],
    blocos: [
      {
        arq: 'src/features/roma/paredes3d.ts', de: 29, ate: 38, lang: 'ts',
        tipos: T(29, 38),
        ex: [
          [29, 29, `O comentário que explica a interface de baixo: uma parede é uma linha no chão, vista de fora, da ponta <code>a</code> (esquerda) até a <code>b</code> (direita).`],
          [30, 38, `A forma de uma parede: o <code>lado</code>, as pontas <code>a</code> e <code>b</code> (cada uma um par <code>[x, z]</code> no chão), a altura de baixo (<code>y0</code>) e de cima (<code>y1</code>), e a altura do chão daquele lado (a cidade tem ladeira!). No 3D do jogo, <b>y é para cima</b> e x e z são o chão.`],
        ],
      },
      {
        arq: 'src/features/roma/paredes3d.ts', de: 48, ate: 66, lang: 'ts',
        tipos: {
          49: `export function paredesDaCaixa(x0⟦: number⟧, x1⟦: number⟧, z0⟦: number⟧, z1⟦: number⟧, y0⟦: number⟧, y1⟦: number⟧, chaoDe⟦: (x: number, z: number) => number⟧)⟦: Parede[]⟧ {`,
          50: `  const ch = (ax⟦: number⟧, az⟦: number⟧, bx⟦: number⟧, bz⟦: number⟧) => Math.max(chaoDe(ax, az), chaoDe(bx, bz));`,
          60: `export function medidas(pa⟦: Parede⟧) {`,
        },
        ex: [
          [48, 49, `Recebe uma caixa (de x0 a x1, de z0 a z1, da altura y0 a y1) e uma função <code>chaoDe</code> que diz a altura do chão em qualquer ponto. Devolve uma lista de paredes. Repare: uma função recebendo OUTRA função como informação.`],
          [50, 50, `Uma ajudante: a altura do chão de uma parede é a MAIOR das duas pontas (assim a porta nunca fica enterrada na ladeira).`],
          [51, 57, `As quatro paredes, uma por linha. A frente vai de (x0, z1) a (x1, z1). Repare que cada parede é dada "da esquerda para a direita de quem olha de fora": por isso o fundo vai de x1 para x0, ao contrário. O <code>y0, y1</code> sozinho é um atalho para <code>y0: y0, y1: y1</code>.`],
          [59, 63, `<code>medidas</code>: a largura da parede pelo teorema de Pitágoras (<code>Math.hypot(dx, dz)</code> = a raiz de dx² + dz²).`],
          [64, 66, `E a <b>normal</b>: a seta que aponta para FORA da parede, girando o caminho 90 graus (<code>-dz, dx</code>). Dividir pela largura deixa as setas com tamanho 1. É com ela que o jogo sabe para que lado empurrar janela, rodapé e porta.`],
        ],
      },
    ],
    q: [
      { p: 'Na cidade 3D, qual direção é "para cima"?', o: ['x', 'y', 'z', 'Nenhuma'], c: 1, e: 'No three.js, y é a altura. x e z são o chão (por isso a parede tem a: [x, z]).' },
      { p: 'Uma parede vai de (0, 0) até (3, 4). Qual a largura dela, pelo <code>Math.hypot</code>?', o: ['7', '5', '12', '1'], c: 1, e: 'A raiz de 3² + 4² = a raiz de 25 = 5. O famoso triângulo 3, 4, 5.' },
    ],
    des: `Logo abaixo deste trecho (linhas 74 a 76) ficam <code>ANDAR</code>, <code>JAN_W</code> e <code>JAN_H</code>: a altura de cada andar e o tamanho das janelas. Num branch, mude <code>JAN_W = 0.5</code> para <code>0.8</code> e ande pela cidade: as janelas ficam largas. Peça à IA para rodar os testes da cidade depois, porque janela grande pode encostar em porta.`,
  },

  // ------------------------------------------------------------------ 10
  {
    t: 'A câmera que segue o gladiador',
    arq: 'src/features/roma/camera3d.ts',
    para: `Dentro das casas, a câmera fica atrás do gladiador e vira junto com ele, devagar, sem tremer e sem atravessar parede. Este trecho é a conta do giro: quanto a câmera vira a cada quadro.`,
    tela: `Andar dentro de uma casa e a câmera ir girando suave para ficar nas suas costas. Voltar andando para baixo e ela NÃO dar meia-volta de repente.`,
    licoes: [38, 20, 8],
    blocos: [
      {
        arq: 'src/features/roma/camera3d.ts', de: 27, ate: 56, lang: 'ts',
        tipos: {
          28: `export function difAngulo(a⟦: number⟧, b⟦: number⟧) {`,
          36: `export const giroAtras = (dx⟦: number⟧, dz⟦: number⟧) => Math.atan2(-dx, -dz);`,
          49: `export function proximoGiro(giro⟦: number⟧, mov⟦: { x: number; z: number } | null⟧, dt⟦: number⟧, forca = 1) {`,
        },
        ex: [
          [27, 33, `<code>difAngulo</code>: quanto falta para ir do ângulo <code>a</code> ao <code>b</code>, sempre pelo caminho mais curto. Ângulos aqui são em radianos (uma volta inteira = <code>Math.PI * 2</code>, uns 6,28). O <code>%</code> é o resto da divisão. Sem isso, ir de 350 graus para 10 graus daria uma volta de 340 graus para trás em vez de 20 para a frente.`],
          [35, 36, `<code>giroAtras</code>: o ângulo para ficar nas costas de quem anda na direção (dx, dz). <code>Math.atan2</code> transforma uma direção num ângulo. Os sinais de menos são porque a câmera fica do lado oposto ao da caminhada.`],
          [38, 39, `A zona morta: abaixo de 8 graus, nada vira. Assim o dedo tremendo um tiquinho no joystick não faz a câmera tremer. A conta <code>* Math.PI / 180</code> transforma graus em radianos.`],
          [40, 43, `Dois ajustes: andando mais de 120 graus virado para a câmera (voltando), ela fica parada. E <code>TEMPO_DO_GIRO</code>: 480 milissegundos para fazer 2/3 do caminho. Esses números foram ajustados com o Lucas testando.`],
          [45, 50, `<code>proximoGiro</code> é chamada a cada quadro. Se ele está parado (<code>!mov</code>), quase parado (<code>hypot</code> pequenininho) ou sem força, a câmera fica onde está.`],
          [51, 52, `Calcula quanto falta (<code>d</code>). Se passou do limite de frente ou está na zona morta, não vira.`],
          [53, 54, `A mágica da suavidade: <code>1 - Math.exp(-dt / TEMPO)</code>. Com <code>dt</code> sendo o tempo do quadro em milissegundos, isso dá "que pedaço do caminho andar agora". O celular lento (quadros longos) anda um pedaço maior; o rápido, menor. No fim os dois chegam juntos.`],
          [55, 56, `Anda só esse pedaço (<code>d * k</code>), não o caminho todo. Todo quadro anda um pedaço do que falta: começa rápido e vai freando, como um carro chegando no ponto.`],
        ],
      },
    ],
    q: [
      { p: 'Por que existe a <code>ZONA_MORTA</code>?', o: ['Para a câmera nunca virar', 'Para o dedo tremendo um pouquinho no joystick não fazer a câmera tremer', 'Para matar inimigos', 'Para economizar bateria'], c: 1, e: 'Mudanças de menos de 8 graus são ignoradas.' },
      { p: 'O que aconteceria se a linha 55 fosse <code>return giro + d;</code> (sem o <code>* k</code>)?', o: ['A câmera viraria de uma vez, num pulo', 'A câmera pararia', 'Nada mudaria', 'A câmera viraria ao contrário'], c: 0, e: 'Sem o k, ela anda o caminho todo num quadro só: um pulo seco, nada de suave.' },
    ],
    des: `Num branch: mude <code>TEMPO_DO_GIRO = 480</code> (linha 43) para <code>2000</code>. A câmera fica preguiçosa, demora para chegar nas suas costas. Depois tente <code>100</code>: ela gruda nas costas na hora, meio nervosa. Achar o número bom é design de jogo. Os testes em <code>tests/camera3d.test.ts</code> conferem a câmera: rode e veja se algum depende desse número.`,
  },

  // ------------------------------------------------------------------ 11
  {
    t: 'Sons feitos de números',
    arq: 'src/ui/som.ts',
    para: `Os efeitos do jogo não são arquivos de áudio: são "desenhados" na hora com a Web Audio do navegador. Um <b>oscilador</b> faz uma onda numa frequência (a nota), e um <b>ganho</b> controla o volume, que vai sumindo.`,
    tela: `O clique dos botões, a moeda, a máquina ligando, o chiado da tela "bugando". Aperte o botão embaixo do código para ouvir a moeda feita com esta conta.`,
    licoes: [33, 9, 27],
    extra: 'som',
    blocos: [
      {
        arq: 'src/ui/som.ts', de: 238, ate: 259, lang: 'ts',
        tipos: Object.assign(T(238, 245), {
          247: `function tom(c⟦: AudioContext⟧, { freq, ate, dur, tipo = 'square', vol = 0.3, atraso = 0 }⟦: Tom⟧) {`,
          256: `  osc.connect(g).connect(alvo ?? saida⟦!⟧);`,
        }),
        ex: [
          [238, 245, `A forma de um tom: frequência (<code>freq</code>, em Hz: 440 é a nota Lá), até que frequência escorregar (<code>ate</code>), duração, tipo de onda, volume e atraso. Só tipo: some escondendo.`],
          [247, 247, `A função <code>tom</code> recebe o "aparelho de som" (<code>c</code>) e as opções, já separadas, com valores padrão. Sem dizer o tipo, a onda é <code>'square'</code> (quadrada): o som de videogame antigo.`],
          [248, 250, `<code>t</code> é QUANDO tocar (agora mais o atraso). Cria o oscilador (a onda) e o ganho (o botão de volume).`],
          [251, 253, `Escolhe o tipo de onda e a frequência. Se tiver <code>ate</code>, a frequência escorrega até lá durante o som (é o "piuu" que sobe ou desce). O <code>variacaoArcade</code> muda o tom um tiquinho a cada vez, para o mesmo som repetido não ficar robótico.`],
          [254, 255, `O volume começa em <code>vol</code> e cai até quase zero (0.0001) no fim. Por que não zero? A rampa exponencial não sabe chegar em zero exato.`],
          [256, 256, `Liga os fios: oscilador, depois ganho, depois a saída (as caixas de som). Igual montar pedais de guitarra em fila.`],
          [257, 259, `Começa no tempo <code>t</code> e para logo depois do fim. Um oscilador só toca uma vez: no próximo som, cria outro.`],
        ],
      },
      {
        arq: 'src/ui/som.ts', de: 304, ate: 315, lang: 'ts',
        tipos: { 307: `const SONS⟦: Record<NomeSom, (c: AudioContext) => void>⟧ = {` },
        ex: [
          [304, 305, `As notas musicais e suas frequências. <code>A4: 440</code> é o Lá do meio do piano. <code>A5: 880</code> é o mesmo Lá, uma oitava acima: o dobro.`],
          [307, 307, `<code>SONS</code>: um objeto com uma função para cada nome de som. O tipo garante que todo <code>NomeSom</code> tem a sua função.`],
          [308, 309, `O clique: um tom de 660 Hz que dura 0,05 s. Passar o mouse: mais agudo, mais curto e baixinho, com onda triangular (mais suave).`],
          [310, 315, `A moeda clássica: uma nota Si (<code>B5</code>) curtinha, depois um Mi bem agudo (<code>E6</code>) que começa 0,08 s depois e dura quase meio segundo, e um chiadinho no fim. Três linhas, e qualquer pessoa reconhece o som.`],
        ],
      },
    ],
    q: [
      { p: 'A nota <code>A4</code> é 440 Hz. Quanto é a mesma nota uma oitava acima?', o: ['441', '660', '880', '220'], c: 2, e: 'Subir uma oitava dobra a frequência. Por isso A5 é 880.' },
      { p: 'No som da moeda, por que o segundo <code>tom</code> tem <code>atraso: 0.08</code>?', o: ['Para tocar ao mesmo tempo', 'Para começar logo depois da primeira nota, que dura 0,08 s', 'Porque é mais grave', 'Para ficar mais alto'], c: 1, e: 'A primeira nota dura 0,08 s; a segunda entra exatamente quando ela acaba.' },
    ],
    des: `Ouça a moeda aqui embaixo. Depois, num branch, na linha 313 mude <code>dur: 0.45</code> para <code>dur: 1.5</code>: a moeda fica com um "plimmmm" comprido. Ou troque <code>N.E6</code> por <code>N.C6</code> e ouça a diferença de uma nota. Abaixe o volume antes!`,
  },

  // ------------------------------------------------------------------ 12
  {
    t: 'Um teste de verdade',
    arq: 'tests/acao.test.ts',
    para: `Um arquivo de <b>testes</b>: código que joga o jogo sozinho, em silêncio, e confere se tudo acontece como devia. O jogo tem centenas de arquivos assim. Eles rodam no seu computador (<code>npx vitest run</code>) e no GitHub, antes de publicar.`,
    tela: `Nada: teste não aparece na tela. Mas é por causa deles que uma mudança num lugar não quebra outro sem ninguém perceber.`,
    licoes: [28, 29, 20],
    blocos: [
      {
        arq: 'tests/acao.test.ts', de: 6, ate: 11, lang: 'ts',
        tipos: { 7: `function rodar(s0⟦: EstadoAcao⟧, e⟦: Partial<Entrada>⟧, segundos⟦: number⟧)⟦: EstadoAcao⟧ {` },
        ex: [
          [6, 6, `<code>DT</code>: um quadro dura 1/60 de segundo (o jogo roda a 60 quadros por segundo).`],
          [7, 11, `A ferramenta mais usada do arquivo: <code>rodar</code> faz a luta andar alguns segundos, quadro por quadro, como se alguém segurasse os botões de <code>e</code> (por exemplo <code>{ dir: true }</code> = segurar para a direita). <code>passoAcao</code> é o MESMO passo que o jogo usa de verdade. Meio segundo = 30 voltas do laço.`],
        ],
      },
      {
        arq: 'tests/acao.test.ts', de: 24, ate: 34, lang: 'ts',
        ex: [
          [24, 24, `<code>describe</code> junta testes parecidos num grupo, com um nome em português.`],
          [25, 25, `<code>it</code> é UM teste. O nome diz o que tem que acontecer: anda, pula e cai de volta no chão.`],
          [26, 27, `Começa uma luta com o herói sozinho e guarda onde ele está (<code>x0</code>).`],
          [28, 29, `Segura para a direita por meio segundo. <code>expect(...).toBeGreaterThan(...)</code>: "espero que o x agora seja MAIOR que x0 + 1,5". Se não for, o teste falha e diz o número que deu.`],
          [30, 31, `Aperta pular por 0,2 s e confere: ele subiu mais de 1 de altura.`],
          [32, 34, `Espera mais 1,2 s sem apertar nada e confere com <code>toBe(0)</code>: voltou exatamente para o chão. Se alguém quebrar a gravidade, este teste avisa.`],
        ],
      },
      {
        arq: 'tests/acao.test.ts', de: 258, ate: 264, lang: 'ts',
        ex: [
          [258, 260, `Outro teste, ligado à visita do dano: uma luta de treino (<code>treino: true</code>) com o herói quase morto, 3 de vida.`],
          [261, 261, `Deixa o inimigo bater por 12 segundos sem se defender.`],
          [262, 264, `Confere duas coisas: a luta NÃO acabou em derrota, e a vida é pelo menos 1. Lembra do <code>s.naoPerde ? 1 : 0</code>? É este teste que protege aquela linha.`],
        ],
      },
    ],
    q: [
      { p: 'Quantas vezes o laço de <code>rodar</code> roda para 0,5 segundo?', o: ['5', '30', '60', '1'], c: 1, e: '0,5 / (1/60) = 30 quadros.' },
      { p: 'Se alguém mudar <code>s.naoPerde ? 1 : 0</code> para só <code>0</code>, o que acontece?', o: ['Nada', 'O teste "no treino não dá para perder" falha e avisa', 'O jogo fica mais fácil', 'Todos os testes passam'], c: 1, e: 'Com 0, o herói pode morrer no treino; o expect(s.fim).not.toBe(\'derrota\') pega.' },
      { p: 'O que <code>expect(s.heroi.y).toBe(0)</code> confere?', o: ['Que o herói pulou', 'Que a altura do herói é exatamente 0, ou seja, está no chão', 'Que ele tem 0 de vida', 'Que o teste acabou'], c: 1, e: 'toBe confere se é exatamente igual.' },
    ],
    des: `Quebre de propósito (num branch!): em <code>src/game/acao/motor.ts</code>, linha 1710, troque <code>s.naoPerde ? 1 : 0</code> por <code>0</code>. Rode <code>npx vitest run tests/acao.test.ts</code> e veja o teste "no treino não dá para perder" ficar vermelho, com o motivo. Depois desfaça (<code>git restore src/game/acao/motor.ts</code>) e rode de novo: tudo verde. Agora você sabe para que servem testes.`,
  },

  // ------------------------------------------------------------------ 13
  {
    t: 'O roteiro da História',
    arq: 'src/game/historia/roteiro.ts',
    para: `O modo História inteiro está escrito como DADOS: cada capítulo é uma lista de cenas (conversa, luta, explorar...) e cada conversa é uma lista de falas. Quem desenha a tela lê esta lista e mostra uma cena depois da outra.`,
    tela: `As conversas com retrato grande, o balãozinho de emoção, o texto que treme no grito, o zoom de susto. Tudo isso vem de campos como <code>emocao</code>, <code>jeito</code> e <code>zoom</code>.`,
    licoes: [7, 9, 23],
    blocos: [
      {
        arq: 'src/game/historia/roteiro.ts', de: 62, ate: 77, lang: 'ts',
        tipos: T(62, 77),
        ex: [
          [62, 63, `As emoções possíveis de quem fala. Escrever <code>emocao: 'alegre'</code> (que não está na lista) dá erro: o tipo impede um retrato que não existe.`],
          [64, 67, `O jeito de falar (grito, sussurro, devagar) e o zoom (perto, susto). Cada um é uma escolha de uma lista pequena.`],
          [69, 77, `A forma de uma fala: <code>quem</code> fala e o <code>texto</code> são obrigatórios. Nome, emoção, jeito e zoom têm <code>?</code>: são opcionais. Este bloco inteiro é só tipo: escondendo os tipos, ele some, e o jogo funciona igual.`],
        ],
      },
      {
        arq: 'src/game/historia/roteiro.ts', de: 196, ate: 198, lang: 'ts',
        tipos: T(196, 198),
        ex: [
          [196, 198, `Uma <code>Cena</code> é UMA destas formas (a barra <code>|</code> é "ou"). Se o <code>tipo</code> é <code>'conversa'</code>, ela precisa ter <code>lugar</code> e <code>falas</code>. O TypeScript entende: dentro de <code>if (cena.tipo === 'conversa')</code>, ele sabe que <code>cena.falas</code> existe.`],
        ],
      },
      {
        arq: 'src/game/historia/roteiro.ts', de: 496, ate: 510, lang: 'ts',
        ex: [
          [496, 499, `Uma cena de verdade do Capítulo 1: uma conversa, com um <code>id</code> único (para o save lembrar onde você parou) e o lugar (o desenho de fundo).`],
          [500, 502, `A lista de falas. A Lívia grita com medo (<code>emocao: 'medo', jeito: 'grito'</code>): o texto treme e o retrato faz cara de medo. A fala do Cassius não diz emoção, então é a normal.`],
          [503, 508, `A conversa continua. Repare como é fácil de ler e mudar: é quase um roteiro de teatro, só que com chaves e aspas.`],
          [509, 510, `<code>],</code> fecha a lista de falas e <code>},</code> fecha a cena. A próxima cena (linha 511) é uma luta de treino.`],
        ],
      },
    ],
    q: [
      { p: 'Qual destas falas o TypeScript ACEITA?', o: ["{ quem: 'livia' }", "{ quem: 'livia', texto: 'Oi!', emocao: 'feliz' }", "{ texto: 'Oi!' }", "{ quem: 'livia', texto: 'Oi!', emocao: 'alegre' }"], c: 1, e: 'quem e texto são obrigatórios, e emocao precisa ser uma da lista (feliz está, alegre não).' },
      { p: 'Por que a história é escrita como dados (listas e objetos) e não como código cheio de if?', o: ['Porque é obrigatório', 'Para ficar fácil de ler, mudar e acrescentar cenas sem mexer em como a tela funciona', 'Para o jogo ficar mais pesado', 'Porque o React não aceita if'], c: 1, e: 'Separar o QUE acontece (dados) de COMO mostrar (componentes) é uma das ideias mais úteis da programação.' },
    ],
    des: `Num branch: acrescente uma fala depois da linha 508, por exemplo <code>{ quem: 'cassius', texto: 'Genial e mandona.', emocao: 'feliz' },</code>. Jogue o Capítulo 1 até a biblioteca e veja a sua fala aparecer. Agora troque <code>'feliz'</code> por <code>'alegre'</code> e rode <code>npx tsc -b</code>: o TypeScript reclama, mostrando a linha. É o tipo trabalhando para você.`,
  },

  // ------------------------------------------------------------------ 14
  {
    t: 'As portas dos fundos',
    arq: 'src/game/roma/portasDosFundos.ts',
    para: `Muitas casas tinham uma porta de trás desenhada que não abria. Este arquivo sorteia a porta de cada parede e só deixa ela existir se LEVA a algum lugar: chão de rua do lado de fora e uma parede livre do lado de dentro.`,
    tela: `Dar a volta numa casa, achar a porta dos fundos, aparecer o botão ENTRAR e sair dentro da casa, do lado certo.`,
    licoes: [42, 44, 16],
    blocos: [
      {
        arq: 'src/game/roma/portasDosFundos.ts', de: 31, ate: 40, lang: 'ts',
        tipos: {
          32: `function sementeDe(p⟦: Predio⟧) {`,
          37: `function sorteio(semente⟦: number⟧) {`,
        },
        ex: [
          [31, 36, `Um "número da sorte" fixo para cada prédio, feito com as letras do <code>id</code> dele. <code>charCodeAt(0)</code> é o número de cada letra; multiplicar por 31 e pegar o resto (<code>%</code>) mistura tudo. O mesmo prédio dá sempre o mesmo número: a porta não muda de lugar cada vez que você abre o jogo.`],
          [37, 38, `<code>sorteio</code> recebe a semente e prepara um sorteador. O <code>|| 7</code> evita começar em zero (o sorteador ficaria preso no zero).`],
          [39, 40, `Devolve uma FUNÇÃO. Cada vez que você chama, ela faz uma conta (vezes 9301, mais 49297, resto de 233280) e dá um número entre 0 e 1 que parece aleatório, mas é sempre a mesma sequência para a mesma semente. Isso se chama gerador pseudoaleatório.`],
        ],
      },
      {
        arq: 'src/game/roma/portasDosFundos.ts', de: 134, ate: 152, lang: 'ts',
        tipos: {
          135: `export function portasDeForaDo(ro⟦: Roma⟧, p⟦: Predio⟧, salas⟦: Record<string, SalaRoma>⟧ = ro.salas)⟦: PortaDeFora[]⟧ {`,
          139: `  const res⟦: PortaDeFora[]⟧ = [];`,
          140: `  for (const lado of ['fundo', 'leste', 'oeste']⟦ as const⟧) {`,
        },
        ex: [
          [134, 135, `A função principal: recebe a cidade, um prédio e as salas, e devolve a lista de portas de fora que FUNCIONAM.`],
          [136, 138, `As portas de segurança: prédio pequeno, sem sala, sem porta da frente ou redondo (templo, Coliseu)? Nenhuma porta. A sala não é casa ou é embaixo da terra? Nenhuma.`],
          [139, 142, `Para cada lado (fundo, leste, oeste), sorteia a porta. Se o sorteio disse "essa parede não tem porta" (<code>null</code>), <code>continue</code> pula para o próximo lado.`],
          [143, 143, `Calcula onde a porta fica na rua (o ponto na parede e o quadradinho da rua na frente).`],
          [144, 146, `Conferências do lado de fora: tem chão de rua de verdade ali (<code>livreRoma</code>)? E esse quadradinho não está dentro de outro prédio (<code>some</code> = "algum prédio"...)? Se falhar, <code>continue</code>: essa porta some do desenho.`],
          [147, 148, `Do lado de dentro: acha uma parede do térreo, com chão livre na frente, que vira a saída dos fundos. Não achou? Sem porta.`],
          [149, 152, `Passou em tudo: guarda a porta na lista. O <code>...dentro</code> espalha os dois campos (<code>parede</code> e <code>dentro</code>) no objeto. No fim, devolve a lista.`],
        ],
      },
    ],
    q: [
      { p: 'Por que a porta usa um sorteio com semente, e não <code>Math.random()</code>?', o: ['Math.random é proibido', 'Para a mesma casa ter a porta sempre no mesmo lugar, toda vez que o jogo abre', 'Para ficar mais aleatório', 'Para ser mais rápido'], c: 1, e: 'Com Math.random, a porta mudaria de lugar a cada vez. Com a semente do id, é sempre igual.' },
      { p: 'O que o <code>continue</code> faz dentro do <code>for</code>?', o: ['Para a função inteira', 'Pula o resto desta volta e vai para o próximo lado', 'Repete o mesmo lado', 'Apaga a porta do jogo todo'], c: 1, e: 'continue = "esta volta acabou, próxima". break pararia o laço inteiro.' },
    ],
    des: `Investigue como detetive (lição 42): procure no projeto quem chama <code>portasDeForaDo</code> (no VS Code, clique com o botão direito no nome e "Localizar todas as referências", ou peça à IA). Depois, num branch, apague a linha 145 e rode <code>npx vitest run tests/portasDosFundos.test.ts</code>: o teste "toda porta desenhada tem entrada" fica vermelho, porque aparecem portas que dão onde não tem rua. Desfaça com <code>git restore</code>.`,
  },

  // ------------------------------------------------------------------ 15
  {
    t: 'O xadrez: lances legais e xeque',
    arq: 'src/game/roma/xadrez.ts',
    para: `O xadrez da mesa, com todas as regras. O truque central é simples: gerar todos os lances que as peças sabem fazer, testar cada um de mentira, e jogar fora os que deixam o próprio rei atacado.`,
    tela: `O tabuleiro em cima da mesa de algumas casas. Tocar numa peça e aparecerem só as casas para onde ela PODE ir. O rei piscando quando está em xeque.`,
    licoes: [16, 8, 23],
    blocos: [
      {
        arq: 'src/game/roma/xadrez.ts', de: 57, ate: 61, lang: 'ts',
        tipos: {
          57: `export const VALOR⟦: Record<TipoPeca, number>⟧ = { peao: 1, cavalo: 3, bispo: 3, torre: 5, rainha: 9, rei: 0 };`,
          59: `export const dentro = (x⟦: number⟧, y⟦: number⟧) => x >= 0 && y >= 0 && x < 8 && y < 8;`,
          60: `export const casa = (t⟦: Tabuleiro⟧, x⟦: number⟧, y⟦: number⟧)⟦: Peca | null⟧ => (dentro(x, y) ? t[y * 8 + x] ?? null : null);`,
          61: `export const outra = (c⟦: Cor⟧)⟦: Cor⟧ => (c === 'branco' ? 'preto' : 'branco');`,
        },
        ex: [
          [57, 57, `Quanto vale cada peça (o rei vale 0 porque nunca é comido). É o valor que se ensina para quem aprende xadrez.`],
          [59, 59, `<code>dentro</code>: a casa (x, y) está dentro do tabuleiro 8 por 8? Quatro comparações ligadas por <code>&amp;&amp;</code> (todas precisam ser verdade).`],
          [60, 60, `<code>casa</code>: a peça que está em (x, y). O tabuleiro é UMA lista de 64 casas, linha por linha: a casa (x, y) fica na posição <code>y * 8 + x</code>. Fora do tabuleiro, devolve <code>null</code>.`],
          [61, 61, `<code>outra</code>: a cor do adversário. Uma função de uma linha com o <code>? :</code>.`],
        ],
      },
      {
        arq: 'src/game/roma/xadrez.ts', de: 134, ate: 145, lang: 'ts',
        tipos: {
          135: `  atacada(i⟦: number⟧, por⟦: number⟧)⟦: boolean⟧ {`,
          144: `    for (const j of CAVALO[i]⟦!⟧) if (b[j] === por * N) return true;`,
          145: `    for (const j of REI[i]⟦!⟧) if (b[j] === por * K) return true;`,
        },
        ex: [
          [134, 137, `Por dentro, o computador guarda o tabuleiro em números (peão 1, cavalo 2... positivo é branco, negativo é preto). <code>atacada</code> pergunta: a casa <code>i</code> está sendo atacada pela cor <code>por</code>? <code>i &amp; 7</code> é um jeito rápido de fazer <code>i % 8</code>: a coluna.`],
          [138, 143, `O peão ataca na diagonal, para a frente. Então quem ataca a casa <code>i</code> está uma fileira atrás, uma coluna para o lado. Os <code>x &gt; 0</code> e <code>x &lt; 7</code> evitam "dar a volta" na borda do tabuleiro.`],
          [144, 145, `<code>CAVALO[i]</code> é uma lista pronta das casas de onde um cavalo alcança <code>i</code> (feita uma vez só, no começo). Se tem um cavalo inimigo numa delas, a casa está atacada. O mesmo para o rei. (O resto da função, até a linha 160, olha as linhas retas e diagonais para torre, bispo e rainha.)`],
        ],
      },
      {
        arq: 'src/game/roma/xadrez.ts', de: 277, ate: 281, lang: 'ts',
        tipos: { 277: `    if (this.atacada(this.reis[v === 1 ? 0 : 1]⟦!⟧, -v)) {` },
        ex: [
          [277, 281, `O fim de <code>fazer</code> (que move a peça). Depois de mover, pergunta: o MEU rei ficou atacado? Se sim, desfaz o lance e devolve <code>false</code> ("esse lance não vale"). Esta conferência é a regra "ninguém pode deixar o próprio rei em xeque", que o Lucas pediu quando o computador comeu o rei dele.`],
        ],
      },
      {
        arq: 'src/game/roma/xadrez.ts', de: 311, ate: 319, lang: 'ts',
        tipos: {
          311: `  legais()⟦: number[]⟧ {`,
          312: `    const ps⟦: number[]⟧ = [];`,
        },
        ex: [
          [311, 313, `<code>legais</code>: primeiro <code>gerar</code> põe na lista <code>ps</code> todos os lances que as peças sabem fazer, sem pensar no rei.`],
          [314, 318, `Depois o <code>filter</code> (lição 16) fica só com os bons: para cada lance, tenta fazer. Se <code>fazer</code> disse que não vale, fora. Se valeu, desfaz (era só um teste) e guarda. Fazer, olhar e desfazer: é assim que computadores de xadrez pensam.`],
          [319, 319, `Fim da função.`],
        ],
      },
    ],
    q: [
      { p: 'Na lista de 64 casas, em que posição fica a casa x = 3, y = 2?', o: ['5', '19', '6', '32'], c: 1, e: 'y * 8 + x = 2 * 8 + 3 = 19.' },
      { p: 'Como <code>legais()</code> descobre que um lance deixa o rei em xeque?', o: ['Pergunta ao jogador', 'Faz o lance de mentira, confere se o rei ficou atacado e desfaz', 'Adivinha', 'Olha numa tabela pronta de todos os jogos possíveis'], c: 1, e: 'fazer devolve false quando o próprio rei fica atacado; o filter joga esses fora.' },
    ],
    des: `Recrie o bug antigo (num branch!): troque as linhas 314 a 318 (o <code>filter</code> inteiro) por <code>return ps;</code>, sem conferir o rei. Rode <code>npx vitest run tests/xadrez.test.ts</code>: o teste dos 20 lances iniciais até passa, mas 4 testes ficam vermelhos, entre eles "o rei nunca é comido" e "o mate do pastor". Era o bug que deixava comer o rei. Desfaça com <code>git restore src/game/roma/xadrez.ts</code>.`,
  },

  // ------------------------------------------------------------------ 16
  {
    t: 'Como o jogo é publicado',
    arq: '.github/workflows/ci.yml',
    para: `Do seu código até o site: o <code>vite.config.ts</code> diz ao Vite como montar o site, e o <code>ci.yml</code> é a receita que o GitHub segue sozinho a cada mudança: instala, confere os tipos, roda os testes, monta e, se for no main, publica.`,
    tela: `O endereço do jogo (que termina em <code>/Coliseu-das-IAs/</code>) e a versão nova aparecendo uns minutos depois de uma mudança entrar no main.`,
    licoes: [39, 30, 28],
    blocos: [
      {
        arq: 'vite.config.ts', de: 8, ate: 9, lang: 'ts',
        ex: [
          [8, 9, `O site fica numa "subpasta" do GitHub Pages: <code>/Coliseu-das-IAs/</code>. Todo arquivo do jogo é procurado a partir daí. O <code>??</code> deixa trocar isso por outra pasta, se um dia o jogo for para outro lugar.`],
        ],
      },
      {
        arq: 'vite.config.ts', de: 35, ate: 38, lang: 'ts',
        ex: [
          [35, 36, `A configuração do Vite. <code>command</code> diz se é desenvolvimento (<code>serve</code>) ou montagem do site (<code>build</code>).`],
          [37, 38, `Os plugins: o do React, configurado para usar o JSX do próprio jogo (que troca todo emoji por um ícone de pixel: regra do jogo, nunca emoji), e a <code>listaOffline</code>, que anota todos os arquivos para o jogo funcionar sem internet.`],
        ],
      },
      {
        arq: '.github/workflows/ci.yml', de: 18, ate: 47, lang: 'yaml',
        ex: [
          [18, 21, `Um <b>job</b> (tarefa) chamado "Tipos, testes e build", que roda num computador Linux emprestado pelo GitHub (<code>ubuntu-latest</code>). Este arquivo é YAML: a arrumação é feita com espaços, e os espaços importam.`],
          [22, 27, `Os passos (<code>steps</code>), um por <code>-</code>. Primeiro baixa o código (<code>checkout</code>) e instala o Node 22.`],
          [29, 30, `Instala as bibliotecas do <code>package.json</code> (React, three.js, Vitest...).`],
          [32, 34, `Confere os TIPOS em todo o projeto (<code>tsc -b</code>). Um tipo errado em qualquer arquivo e a publicação para aqui. O comentário explica o <code>--pretty false</code>: assim o erro vira um aviso com arquivo e linha na página do GitHub.`],
          [36, 38, `Roda TODOS os testes. O <code>if: success() || failure()</code> faz os testes rodarem mesmo se os tipos falharam, para você ver todos os problemas de uma vez.`],
          [40, 41, `Monta o site de verdade (<code>vite build</code>): junta e encolhe todo o código na pasta <code>dist</code>.`],
          [43, 47, `Só no main (<code>if: github.ref == 'refs/heads/main'</code>): guarda a pasta <code>dist</code> para publicar. Num branch ou num pull request, tudo é conferido mas nada é publicado. Depois disso, o job <code>deploy</code> (linha 49) põe o site no ar.`],
        ],
      },
    ],
    q: [
      { p: 'Você faz uma mudança num branch e abre um pull request. O que o GitHub faz?', o: ['Publica o jogo na hora', 'Confere tipos, testes e build, mas não publica (publicar é só no main)', 'Nada', 'Apaga o branch'], c: 1, e: 'O passo de guardar e o deploy têm if: github.ref == refs/heads/main.' },
      { p: 'Um teste falhou no passo "Testes". O site novo é publicado?', o: ['Sim', 'Não: o build e a publicação dependem dos passos de antes terem dado certo', 'Só metade', 'Sim, mas sem os testes'], c: 1, e: 'Um passo que falha para o job; sem build guardado, o deploy não acontece. O site antigo continua no ar.' },
    ],
    des: `Faça a receita do GitHub no seu computador, na ordem: <code>npx tsc -b</code>, depois <code>npx vitest run</code>, depois <code>npx vite build</code> e <code>npx vite preview</code> (abre o site montado, igual ao publicado). Se os três primeiros passarem aí, vão passar no GitHub. E lembre: mudanças vão para um branch e entram no main só depois de conferidas.`,
  },
];
