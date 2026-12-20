/* Escola do Código: as páginas INÍCIO, TRILHA (os cursos), CURSO (as partes e lições de um curso), CÓDIGO DO JOGO, GLOSSÁRIO e PROGRESSO. */

/* O que cada parte da trilha ensina. */
const PARTES_INFO = [
  {nome: "As peças", ensina: "As peças de qualquer programa: variáveis, contas, decisões, repetição, listas, funções e objetos. Depois, desenhar na tela de pixels, animar, andar com as setas e um projeto de luta."},
  {nome: "Do jeito do jogo", ensina: "O jeito que o Coliseu é escrito: atalhos que o jogo usa em todo arquivo, a conta do dano, o fôlego, o laço do jogo, colisão, arquivos que conversam, TypeScript, telas em React, testes e Git."},
  {nome: "Save, som, IA e 3D", ensina: "Salvar o jogo sem nunca perder o save, sons feitos de números, estados do gladiador, um inimigo que persegue, a cidade em 3D com three.js e como publicar o seu próprio site."},
  {nome: "Programar com IA", ensina: "Ler código que você não escreveu, seguir um nome pelo projeto, entender erros em inglês, achar os bugs que a IA costuma criar, conferir sem confiar, ler um diff, pedir bem e revisar uma mudança."}
];

const PARTES_PY_INFO = [
  {nome: "Primeiros passos", ensina: "print, comentários, variáveis, contas, f-strings, input, decisões com if/elif/else, a indentação (que no Python é obrigatória), while, for com range, listas, funções e um projeto: uma luta por turnos no texto."},
  {nome: "Organizando dados", ensina: "Listas a fundo, dicionários (o gladiador inteiro numa variável), tuplas, laços em listas e dicionários, list comprehension, valores padrão, os módulos random e math, try/except, o save em JSON e um projeto: ranking e loja."},
  {nome: "Ideias maiores", ensina: "Classes e objetos, herança com Cassius, Octavius e Helios, estados, desenho na tela de pixels, um mini jogo com as setas, testes com assert e, no fim, JavaScript e Python lado a lado."}
];

const Paginas = (() => {
const visitaFeita = i => VS.feitos.includes(i);
const licaoFeita = i => S.feitos.includes(i);
const contaLicoes = (de, ate) => S.feitos.filter(i => i >= de && i <= ate).length;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const barra = (a, b) => `<div class="mini-barra" role="img" aria-label="${a} de ${b}"><i style="width:${pct(a, b)}%"></i></div>`;
const tipoDaLicao = l => l.tipo === "quiz" ? "perguntas" : l.tipo === "react" ? "React" : l.tipo === "3d" ? "3D" : l.tela ? "tela de pixels" : "código";
const slug = t => "termo-" + semAcento(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* a próxima lição a fazer: a atual, se não foi feita; senão a primeira que falta depois dela */
function proximaLicao(){
  if (!licaoFeita(S.atual)) return S.atual;
  for (let k = 1; k <= L.length; k++) { const i = (S.atual + k) % L.length; if (!licaoFeita(i)) return i; }
  return -1;
}
function proximaVisita(){
  for (let k = 0; k < V.length; k++) { const i = (VS.atual + k) % V.length; if (!visitaFeita(i)) return i; }
  return -1;
}

/* ================= OS CURSOS ================= */
const CURSOS_INFO = [
  {id: "js", nome: "JavaScript e TypeScript", sub: "A linguagem do Coliseu das IAs e da internet.", ensina: "Do zero até ler o código de verdade do jogo: variáveis, funções, a tela de pixels, React, 3D, save, testes e como revisar o que a IA escreve.", href: "#curso-js"},
  {id: "py", nome: "Python", sub: "Python de verdade, rodando dentro do navegador.", ensina: "A linguagem mais usada para aprender, para ciência e para IA: print, input, listas, dicionários, classes, a tela de pixels e um mini jogo. E no fim, JavaScript e Python lado a lado.", href: "#curso-py"},
  {id: "outras", nome: "Outras linguagens", breve: true, ensina: "Java, C#, Lua e outras. As mesmas ideias que você já sabe, com outras roupas."},
  {id: "ia", nome: "Programar com IA", breve: true, ensina: "Um curso só sobre trabalhar com a IA em projetos inteiros: pedir bem, conferir, revisar e consertar."}
];
const licaoPyFeita = i => SP.feitos.includes(i);
const contaPy = (de, ate) => SP.feitos.filter(i => i >= de && i <= ate).length;
const feitasJs = () => S.feitos.filter(i => i >= 0 && i < L.length).length;
const feitasPy = () => SP.feitos.filter(i => i >= 0 && i < LP.length).length;
const tipoDaLicaoPy = l => l.tipo === "quiz" ? "perguntas" : l.anim || l.setas ? "jogo na tela" : l.tela ? "tela de pixels" : l.ent !== undefined ? "código com input" : "código";
function proximaLicaoPy(){
  if (!licaoPyFeita(SP.atual)) return SP.atual;
  for (let k = 1; k <= LP.length; k++) { const i = (SP.atual + k) % LP.length; if (!licaoPyFeita(i)) return i; }
  return -1;
}
/* um cartão grande de curso (o mesmo no INÍCIO e na TRILHA) */
function cartaoCurso(c, ultimo){
  if (c.breve) return `<article class="curso breve" aria-label="${esc(c.nome)}: em breve">
    <span class="etapa">EM BREVE</span><h3>${esc(c.nome)}</h3><p>${esc(c.ensina)}</p>
    <button class="bt" disabled>AINDA NÃO ABRIU</button></article>`;
  const js = c.id === "js";
  const partes = js ? PARTES.map((p, k) => ({n: PARTES_INFO[k].nome, tot: p.ate - p.de + 1, f: contaLicoes(p.de, p.ate), href: `#parte-${k + 1}`}))
                    : PARTES_PY.map((p, k) => ({n: PARTES_PY_INFO[k].nome, tot: p.ate - p.de + 1, f: contaPy(p.de, p.ate), href: `#py-parte-${k + 1}`}));
  const tot = js ? L.length : LP.length, f = js ? feitasJs() : feitasPy();
  const prox = js ? proximaLicao() : proximaLicaoPy();
  const cont = prox < 0 ? "" : `<a class="bt pri" href="${js ? "#licao-" : "#py-"}${prox + 1}">${f ? "CONTINUAR" : "COMEÇAR"}<span class="so-leitor"> o curso de ${esc(c.nome)}</span></a>`;
  return `<article class="curso ${c.id === ultimo ? "agora" : ""}" aria-labelledby="tc-${c.id}">
    <span class="etapa">CURSO · ${tot} LIÇÕES${c.id === ultimo ? " · VOCÊ PAROU AQUI" : ""}</span>
    <h3 id="tc-${c.id}">${esc(c.nome)}</h3>
    <p class="sub">${esc(c.sub)}</p>
    <p>${esc(c.ensina)}</p>
    <span class="quanto">${f} de ${tot} lições feitas</span>${barra(f, tot)}
    <ul class="curso-partes">${partes.map((p, k) => `<li><a href="${p.href}"><span>Parte ${k + 1}: ${esc(p.n)}</span><small>${p.f} de ${p.tot}</small></a></li>`).join("")}</ul>
    <div class="linha-bt">${cont}<a class="bt" href="${c.href}">VER AS LIÇÕES</a></div>
  </article>`;
}
const cartaoJogo = () => { const nv = VS.feitos.length; return `<article class="curso jogo">
    <span class="etapa">DEPOIS DO JAVASCRIPT: O JOGO DE VERDADE</span>
    <h3>Código do jogo</h3>
    <p>16 visitas aos arquivos de verdade do Coliseu das IAs: a luta, a pixel art, o save, a cidade 3D, os sons, os testes, a História e a publicação. Toque em cada linha para ver a explicação.</p>
    <span class="quanto">${nv} de ${V.length} visitas feitas</span>${barra(nv, V.length)}
    <div class="linha-bt"><a class="bt" href="#jogo">VER AS VISITAS</a></div>
  </article>`; };

/* ================= INÍCIO ================= */
function inicio(){
  const ultimo = cursoUltimo();
  const nj = feitasJs(), npy = feitasPy();
  const nv = VS.feitos.length, nd = D.filter(d => SD.feitos[d.id]).length;
  let cont;
  const n = proximaLicao(), np = proximaLicaoPy();
  if (ultimo === "py" && np >= 0) cont = `<a class="bt claro continuar" href="#py-${np + 1}">${npy ? "CONTINUAR DE ONDE PAREI" : "COMEÇAR O PYTHON"}<small>Python · lição ${np + 1} · ${esc(LP[np].t)}</small></a>`;
  else if (n >= 0) cont = `<a class="bt claro continuar" href="#licao-${n + 1}">${nj ? "CONTINUAR DE ONDE PAREI" : "COMEÇAR A PRIMEIRA LIÇÃO"}<small>JavaScript · lição ${n + 1} · ${esc(L[n].t)}</small></a>`;
  else if (np >= 0) cont = `<a class="bt claro continuar" href="#py-${np + 1}">JAVASCRIPT COMPLETO: SIGA NO PYTHON<small>Python · lição ${np + 1} · ${esc(LP[np].t)}</small></a>`;
  else { const v = proximaVisita(); cont = v >= 0 ? `<a class="bt claro continuar" href="#visita-${v + 1}">CURSOS COMPLETOS: SIGA NO CÓDIGO DO JOGO<small>Visita ${v + 1} · ${esc(V[v].t)}</small></a>` : `<a class="bt claro continuar" href="#desafios">TUDO FEITO! QUE TAL UM DESAFIO LIVRE?<small>${nd} de ${D.length} desafios feitos</small></a>`; }
  $("vInicio").innerHTML = `
  <div class="faixa heroi"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Escola do Código</h1>
    <p>Aprender a ler, escrever e conferir código, do zero, uma ideia de cada vez. Você lê, roda, muda as coisas e cumpre o desafio. Errar faz parte: o computador sempre te diz onde foi.</p>
    <div class="linha-bt">${cont}<a class="bt vazado" href="#trilha">VER OS CURSOS</a></div>
    <div class="resumo"><span>${nj} de ${L.length} lições de JavaScript</span><span>${npy} de ${LP.length} lições de Python</span><span>${nv} de ${V.length} visitas</span><span>${nd} de ${D.length} desafios</span></div>
  </div></div>
  <div class="wrap corpo">
    <section class="caixa-ia" aria-labelledby="tIdeia">
      <div>
        <h2 id="tIdeia">A ideia desta escola</h2>
        <p>No Coliseu das IAs, quem escreve a maior parte do código é a IA. Ela é a ferramenta principal, e isso não vai mudar. Mas quem decide o jogo é você. Para decidir bem, você precisa entender o que ela escreveu.</p>
        <p>Você também vai escrever código aqui, porque é escrevendo que se aprende a ler. E não só numa linguagem: quem entende as ideias lê qualquer uma.</p>
      </div>
      <div>
        <p><b>Esta escola treina três coisas:</b></p>
        <ol>
          <li><b>Ler código:</b> saber o que cada linha faz, até num arquivo que você nunca viu.</li>
          <li><b>Achar bugs:</b> perceber quando algo está errado, e por quê.</li>
          <li><b>Revisar o que a IA faz:</b> ler o diff, conferir com testes e pedir melhor.</li>
        </ol>
      </div>
    </section>

    <h2 class="titulo-sec">O mapa dos cursos</h2>
    <p class="sem">Comece pelo JavaScript: é a linguagem do Coliseu. O Python pode vir junto ou depois: as ideias são as mesmas e uma linguagem ajuda a entender a outra. O código do jogo não é trancado: dá para espiar a qualquer hora.</p>
    <div class="cursos">${CURSOS_INFO.map(c => cartaoCurso(c, ultimo)).join("")}${cartaoJogo()}</div>

    <h2 class="titulo-sec">Fora da trilha</h2>
    <div class="extras">
      <a href="#desafios"><b>Desafios livres</b><span>${D.length} pedidos sem resposta pronta, em três níveis, em JavaScript e em Python. Você faz do zero. ${nd} feitos.</span></a>
      <a href="#caderno"><b>Caderno</b><span>Guarde os seus códigos com nome, em JavaScript ou Python, para abrir e rodar quando quiser.</span></a>
      <a href="#glossario"><b>Glossário</b><span>${GLOS.length} palavras difíceis, por assunto, com tradução do inglês e exemplo.</span></a>
      <a href="#progresso"><b>Progresso</b><span>Tudo o que você já fez, por curso. E como levar o progresso para outro aparelho.</span></a>
      <a href="#inicio" data-acao="revisao"><b>Revisão de surpresa</b><span>A cada 3 lições aparecem 3 perguntas rápidas sobre o que você já fez. Ou abra quando quiser.</span></a>
    </div>

    <h2 class="titulo-sec">Usar como aplicativo</h2>
    <p class="sem">No iPhone: abra no Safari, toque em Compartilhar e depois em <b>Adicionar à Tela de Início</b>. No Android: no Chrome, toque nos três pontinhos e em <b>Instalar app</b>. Depois da primeira visita, a escola funciona até sem internet (o Python fica guardado depois da primeira lição de Python). O progresso fica guardado neste aparelho; para levar para outro, use <a href="#progresso">Progresso</a>.</p>
  </div>`;
}

/* ================= TRILHA: os cursos ================= */
function trilhaPagina(){
  const ultimo = cursoUltimo();
  $("vTrilha").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Trilha</h1>
    <p>Os cursos da escola. Cada curso tem as suas partes e lições, com explicação, um editor para rodar o código e um desafio que confere sozinho.</p>
    <p><b>${feitasJs()} de ${L.length} lições de JavaScript · ${feitasPy()} de ${LP.length} lições de Python.</b></p>
  </div></div>
  <div class="wrap corpo">
    <div class="cursos">${CURSOS_INFO.map(c => cartaoCurso(c, ultimo)).join("")}${cartaoJogo()}</div>
  </div>`;
}

/* ================= um CURSO: as partes e as lições ================= */
function cursoJs(){
  const tot = feitasJs(), atual = proximaLicao();
  const blocos = PARTES.map((p, k) => {
    const n = p.ate - p.de + 1, f = contaLicoes(p.de, p.ate);
    const itens = L.slice(p.de, p.ate + 1).map((l, j) => {
      const i = p.de + j, feita = licaoFeita(i);
      const vs = V.map((v, vi) => vi).filter(vi => recomendadaDepois(vi) === i + 1);
      return `<li class="${feita ? "feito" : ""} ${i === atual ? "atual" : ""}"><a href="#licao-${i + 1}"><span class="n">${i + 1}</span><span>${esc(l.t)}</span><small>${feita ? "<b>feita</b> · " : ""}${tipoDaLicao(l)}${vs.length ? " · libera " + vs.map(vi => "a visita " + (vi + 1)).join(" e ") : ""}</small></a></li>`;
    }).join("");
    const visitas = V.map((v, vi) => vi).filter(vi => { const r = recomendadaDepois(vi) - 1; return r >= p.de && r <= p.ate; });
    return `<section class="bloco-parte" id="bloco-parte-${k + 1}" aria-labelledby="tParte${k + 1}">
      <div class="cab-parte"><span class="etapa">PARTE ${k + 1} · LIÇÕES ${p.de + 1} A ${p.ate + 1}</span><h2 id="tParte${k + 1}">${esc(PARTES_INFO[k].nome)}</h2><span class="quanto">${f} de ${n}</span><p>${esc(PARTES_INFO[k].ensina)}</p>${barra(f, n)}</div>
      <ol class="licoes-lista">${itens}</ol>
      ${visitas.length ? `<p class="sem" style="margin-top:12px">No código do jogo, depois desta parte: ${visitas.map(vi => `<a href="#visita-${vi + 1}">visita ${vi + 1} (${esc(V[vi].t)})</a>`).join(", ")}.</p>` : ""}
    </section>`;
  }).join("");
  $("vCurso").innerHTML = `
  <div class="faixa"><div class="wrap">
    <div class="migalha"><a href="#trilha">TRILHA</a> <span aria-hidden="true">›</span> CURSO</div>
    <h1 tabindex="-1" data-titulo>JavaScript e TypeScript</h1>
    <p>As ${L.length} lições, em 4 partes. Cada lição tem explicação, um editor para rodar o código e um desafio que confere sozinho.</p>
    <div class="barra" aria-hidden="true"><i style="width:${pct(tot, L.length)}%"></i></div>
    <p><b>${tot} de ${L.length} lições feitas.</b></p>
  </div></div>
  <div class="wrap corpo">
    <nav class="chips" aria-label="Partes do curso">${PARTES.map((p, k) => `<a href="#parte-${k + 1}">PARTE ${k + 1}: ${esc(PARTES_INFO[k].nome.toUpperCase())}</a>`).join("")}<a href="#jogo">DEPOIS: CÓDIGO DO JOGO</a></nav>
    ${blocos}
  </div>`;
}
function cursoPy(){
  const tot = feitasPy(), atual = proximaLicaoPy();
  const blocos = PARTES_PY.map((p, k) => {
    const n = p.ate - p.de + 1, f = contaPy(p.de, p.ate);
    const itens = LP.slice(p.de, p.ate + 1).map((l, j) => {
      const i = p.de + j, feita = licaoPyFeita(i);
      return `<li class="${feita ? "feito" : ""} ${i === atual ? "atual" : ""}"><a href="#py-${i + 1}"><span class="n">${i + 1}</span><span>${esc(l.t)}</span><small>${feita ? "<b>feita</b> · " : ""}${tipoDaLicaoPy(l)}</small></a></li>`;
    }).join("");
    return `<section class="bloco-parte" id="bloco-py-parte-${k + 1}" aria-labelledby="tPyParte${k + 1}">
      <div class="cab-parte"><span class="etapa">PARTE ${k + 1} · LIÇÕES ${p.de + 1} A ${p.ate + 1}</span><h2 id="tPyParte${k + 1}">${esc(PARTES_PY_INFO[k].nome)}</h2><span class="quanto">${f} de ${n}</span><p>${esc(PARTES_PY_INFO[k].ensina)}</p>${barra(f, n)}</div>
      <ol class="licoes-lista">${itens}</ol>
    </section>`;
  }).join("");
  $("vCurso").innerHTML = `
  <div class="faixa"><div class="wrap">
    <div class="migalha"><a href="#trilha">TRILHA</a> <span aria-hidden="true">›</span> CURSO</div>
    <h1 tabindex="-1" data-titulo>Python</h1>
    <p>As ${LP.length} lições, em 3 partes. É Python de verdade, rodando dentro do navegador: na primeira lição ele demora uns segundos para carregar, e depois fica guardado (funciona até sem internet).</p>
    <div class="barra" aria-hidden="true"><i style="width:${pct(tot, LP.length)}%"></i></div>
    <p><b>${tot} de ${LP.length} lições feitas.</b></p>
  </div></div>
  <div class="wrap corpo">
    <nav class="chips" aria-label="Partes do curso">${PARTES_PY.map((p, k) => `<a href="#py-parte-${k + 1}">PARTE ${k + 1}: ${esc(PARTES_PY_INFO[k].nome.toUpperCase())}</a>`).join("")}<a href="#desafios">DESAFIOS DE PYTHON</a></nav>
    ${blocos}
  </div>`;
}

/* ================= CÓDIGO DO JOGO ================= */
function jogo(){
  const nv = VS.feitos.length;
  const grupos = GRUPOS_VISITAS.map(g => `<section class="grupo-jogo" aria-labelledby="g-${semAcento(g.t).replace(/\W+/g, "-")}">
    <h2 id="g-${semAcento(g.t).replace(/\W+/g, "-")}">${esc(g.t)}</h2><p>${esc(g.d)}</p>
    <ul class="visitas-lista">${g.v.map(n => {
      const i = n - 1, v = V[i], r = recomendadaDepois(i), feita = visitaFeita(i), pronto = v.licoes.every(x => licaoFeita(x - 1));
      const est = feita ? "Feita" : pronto ? "Pronta para você: já fez as lições dela" : `Recomendada depois da lição ${r}`;
      return `<li class="${feita ? "feito" : pronto ? "pronto" : ""}"><a href="#visita-${n}"><b>Visita ${n}: ${esc(v.t)}</b><span class="arq">${esc(v.arq)}</span><span class="est">${est}</span></a></li>`;
    }).join("")}</ul></section>`).join("");
  $("vJogo").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Código do jogo</h1>
    <p>Agora é para valer: ${V.length} visitas aos arquivos de verdade do Coliseu das IAs. Toque numa linha do código para ver a explicação. Cada visita termina com perguntas e um desafio de mexer no jogo.</p>
    <div class="barra" aria-hidden="true"><i style="width:${pct(nv, V.length)}%"></i></div>
    <p><b>${nv} de ${V.length} visitas feitas.</b> Nada é trancado: cada visita diz depois de qual lição ela fica fácil.</p>
  </div></div>
  <div class="wrap corpo">
    ${grupos}
    <section class="como-abrir" aria-labelledby="tComo">
      <h2 id="tComo" class="titulo-sec" style="margin-top:4px">Como abrir um arquivo novo sozinho</h2>
      <ol>
        <li><b>Comece pelo comentário do topo.</b> Quase todo arquivo do jogo começa com um texto em português explicando para que ele serve.</li>
        <li><b>Leia os nomes, não as contas.</b> <code>golpearHeroi</code>, <code>lugarDe</code>, <code>portaSorteada</code>: o nome da função já conta a história. As contas você entende depois.</li>
        <li><b>Siga um nome pelo projeto.</b> Achou uma função? Procure quem chama ela. É assim que você descobre o caminho do botão até a tela.</li>
        <li><b>Ache o teste.</b> Em <code>tests/</code> quase sempre tem um arquivo com nome parecido. O teste mostra como usar o código e o que ele deve fazer.</li>
        <li><b>Mexa com segurança.</b> Sempre num branch (<code>git switch -c meu-teste</code>), nunca direto no main, e nunca nos saves de ninguém. Errou? <code>git restore</code> desfaz. Na dúvida, peça para a IA mexer e leia o diff antes de aceitar.</li>
      </ol>
    </section>
  </div>`;
}

/* ================= GLOSSÁRIO ================= */
let glosMontado = false;
function glossario(){
  if (glosMontado) return;
  glosMontado = true;
  const onde = x => {
    const ls = (x.l || []).map(n => `<a href="#licao-${n}">lição ${n}</a>`);
    const vs = (x.v || []).map(n => `<a href="#visita-${n}">visita ${n} do jogo</a>`);
    const ps = (x.p || []).map(n => `<a href="#py-${n}">lição ${n} de Python</a>`);
    const partes = [];
    if (ps.length) partes.push("Aparece na " + ps.join(", "));
    if (ls.length) partes.push("Aparece na " + ls.join(", "));
    if (vs.length) partes.push((ls.length ? "e na " : "Aparece na ") + vs.join(", "));
    if (x.d2) partes.push("Aparece no " + esc(x.d2));
    return partes.length ? `<p class="onde">${partes.join(" ")}</p>` : `<p class="onde">Ainda não aparece nas lições.</p>`;
  };
  const grupos = GLOS_GRUPOS.map(g => `<section class="glos-grupo" id="gg-${g.id}" aria-labelledby="ggt-${g.id}"><h2 id="ggt-${g.id}">${esc(g.t)}</h2><div class="glos-lista">${GLOS.filter(x => x.g === g.id).map(x =>
    `<article class="termo" id="${slug(x.t)}" data-busca="${esc(semAcento(x.t + " " + (x.en || "") + " " + x.d))}"><h3>${esc(x.t)}${x.en && semAcento(x.en) !== semAcento(x.t) ? `<span class="en">inglês: ${esc(x.en)}</span>` : x.en ? `<span class="en">(inglês)</span>` : ""}</h3><p>${esc(x.d)}</p>${x.ex ? `<pre><code>${esc(x.ex)}</code></pre>` : ""}${onde(x)}</article>`).join("")}</div></section>`).join("");
  $("vGlossario").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Glossário</h1>
    <p>${GLOS.length} palavras difíceis, separadas por assunto. Muitas vêm do inglês: a tradução fica do lado. Toque em "lição" para ver a palavra sendo usada.</p>
  </div></div>
  <div class="wrap corpo">
    <div class="busca" role="search">
      <label for="glosBusca">Procurar uma palavra</label>
      <input class="campo" id="glosBusca" type="search" placeholder="ex.: bug, commit, undefined, dt" autocomplete="off" autocapitalize="off" spellcheck="false">
      <button class="bt peq" id="glosLimpar" type="button">LIMPAR</button>
    </div>
    <p class="sem" id="glosConta" role="status"></p>
    <nav class="chips" aria-label="Assuntos do glossário">${GLOS_GRUPOS.map(g => `<a href="#glossario" data-ir="gg-${g.id}">${esc(g.t.toUpperCase())}</a>`).join("")}</nav>
    <div id="glosGrupos">${grupos}</div>
    <p class="nada" id="glosNada" hidden>Não achei essa palavra. Tente escrever de outro jeito, sem acento ou em inglês. Se ela devia estar aqui, peça para a IA colocar.</p>
  </div>`;
  const filtrar = () => {
    const q = semAcento($("glosBusca").value.trim());
    let n = 0;
    for (const t of document.querySelectorAll("#glosGrupos .termo")) { const ok = !q || t.dataset.busca.includes(q); t.hidden = !ok; if (ok) n++; }
    for (const g of document.querySelectorAll(".glos-grupo")) g.hidden = !g.querySelector(".termo:not([hidden])");
    $("glosNada").hidden = n > 0;
    document.querySelector("#vGlossario .chips").hidden = !!q;
    $("glosConta").textContent = q ? (n === 1 ? "1 palavra encontrada." : n + " palavras encontradas.") : "";
  };
  $("glosBusca").addEventListener("input", filtrar);
  $("glosLimpar").onclick = () => { $("glosBusca").value = ""; filtrar(); $("glosBusca").focus(); };
  $("vGlossario").addEventListener("click", e => {
    const a = e.target.closest("[data-ir]"); if (!a) return;
    e.preventDefault();
    if ($("glosBusca").value) { $("glosBusca").value = ""; filtrar(); }
    const alvo = $(a.dataset.ir); if (alvo) { alvo.scrollIntoView({block: "start"}); const h = alvo.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); } }
  });
}

/* ================= PROGRESSO ================= */
let pedeApagarTudo = false, importPendente = null;
function revisaoNumeros(){
  let n = 0, e = 0;
  for (const h of Object.values(SR.hist || {})) { if (h && typeof h === "object") { n += +h.n || 0; e += +h.e || 0; } }
  return {n, certas: Math.max(0, n - e)};
}
function exportar(){
  const dados = {};
  for (const k of Object.values(CHAVES)) { try { const v = localStorage.getItem(k); if (v !== null) dados[k] = JSON.parse(v); } catch(e) {} }
  return JSON.stringify({escola: "escola-do-codigo", versao: 1, quando: new Date().toISOString(), dados}, null, 1);
}
function validarImport(txt){
  let o; try { o = JSON.parse(txt); } catch(e) { return "Esse texto não é um progresso da escola (não consegui ler). Copie o texto inteiro, do { até o }."; }
  if (!o || o.escola !== "escola-do-codigo" || !o.dados || typeof o.dados !== "object") return "Esse texto não parece um progresso exportado pela Escola do Código.";
  const validas = Object.values(CHAVES), dados = {};
  for (const [k, v] of Object.entries(o.dados)) if (validas.includes(k) && v && typeof v === "object" && !Array.isArray(v)) dados[k] = v;
  if (!Object.keys(dados).length) return "Esse progresso está vazio: não tem nada para importar.";
  return {dados, quando: o.quando};
}
function progresso(){
  const nl = S.feitos.filter(i => i < L.length).length, nv = VS.feitos.length, nd = D.filter(d => SD.feitos[d.id]).length, rv = revisaoNumeros();
  const porParte = PARTES.map((p, k) => { const n = p.ate - p.de + 1, f = contaLicoes(p.de, p.ate); return `<div class="item"><span>Parte ${k + 1}: ${esc(PARTES_INFO[k].nome)}</span><small>${f} de ${n}</small>${barra(f, n)}</div>`; }).join("");
  const porPartePy = PARTES_PY.map((p, k) => { const n = p.ate - p.de + 1, f = contaPy(p.de, p.ate); return `<div class="item"><span>Parte ${k + 1}: ${esc(PARTES_PY_INFO[k].nome)}</span><small>${f} de ${n}</small>${barra(f, n)}</div>`; }).join("");
  const npy = feitasPy();
  const porGrupo = GRUPOS_VISITAS.map(g => { const f = g.v.filter(n => visitaFeita(n - 1)).length; return `<div class="item"><span>${esc(g.t)}</span><small>${f} de ${g.v.length}</small>${barra(f, g.v.length)}</div>`; }).join("");
  const porNivel = [1, 2, 3].map(nv2 => { const l = D.filter(d => d.nivel === nv2), f = l.filter(d => SD.feitos[d.id]).length; return `<div class="item"><span>${NIVEL[nv2][0].toUpperCase() + NIVEL[nv2].slice(1)}</span><small>${f} de ${l.length}</small>${barra(f, l.length)}</div>`; }).join("");
  let imp = "";
  if (importPendente) imp = `<div class="confirma" role="alert"><p>Trocar o progresso deste aparelho pelo importado${importPendente.quando ? " (exportado em " + esc(new Date(importPendente.quando).toLocaleDateString("pt-BR")) + ")" : ""}? O que está aqui agora será substituído.</p><div class="linha-bt"><button class="bt pri" data-p="impSim">SIM, IMPORTAR</button><button class="bt" data-p="impNao">NÃO</button></div></div>`;
  let apagar = `<button class="bt" data-p="apagar">APAGAR O PROGRESSO</button>`;
  if (pedeApagarTudo) apagar = `<div class="confirma" role="alert"><p>Apagar as lições (dos dois cursos), visitas, desafios e revisões feitas neste aparelho? Não dá para desfazer. Dica: exporte antes, para guardar uma cópia.</p><label><input type="checkbox" id="apagarCaderno"> Apagar também o caderno (os seus códigos guardados)</label><div class="linha-bt"><button class="bt pri" data-p="apagarSim">SIM, APAGAR</button><button class="bt" data-p="apagarNao">NÃO</button></div></div>`;
  $("vProgresso").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Progresso</h1>
    <p>Tudo o que você já fez. O progresso fica guardado neste navegador, neste aparelho. Para levar para outro aparelho, exporte aqui e importe lá.</p>
  </div></div>
  <div class="wrap corpo">
    <div class="num-grande">
      <div><b>${nl}/${L.length}</b>lições de JavaScript</div>
      <div><b>${npy}/${LP.length}</b>lições de Python</div>
      <div><b>${nv}/${V.length}</b>visitas ao jogo</div>
      <div><b>${nd}/${D.length}</b>desafios livres</div>
      <div><b>${rv.certas}/${rv.n}</b>respostas certas na revisão</div>
      <div><b>${SC.itens.length}</b>${SC.itens.length === 1 ? "código no caderno" : "códigos no caderno"}</div>
    </div>
    <section class="painel" aria-labelledby="pp1"><h2 id="pp1">Curso de JavaScript e TypeScript, por parte</h2><div class="barras">${porParte}</div></section>
    <section class="painel" aria-labelledby="pp1b"><h2 id="pp1b">Curso de Python, por parte</h2><div class="barras">${porPartePy}</div></section>
    <section class="painel" aria-labelledby="pp2"><h2 id="pp2">Código do jogo, por assunto</h2><div class="barras">${porGrupo}</div></section>
    <section class="painel" aria-labelledby="pp3"><h2 id="pp3">Desafios livres, por nível</h2><div class="barras">${porNivel}</div></section>
    <section class="painel" aria-labelledby="pp4"><h2 id="pp4">Levar o progresso para outro aparelho</h2>
      <p><b>1. Exportar:</b> aperte EXPORTAR, depois COPIAR (ou BAIXAR ARQUIVO) e mande para você mesmo.</p>
      <div class="linha-bt"><button class="bt pri" data-p="exportar">EXPORTAR PROGRESSO</button></div>
      <div id="expCaixa" hidden>
        <label class="sem" for="expTexto">O seu progresso, em texto:</label>
        <textarea class="caixa-texto" id="expTexto" readonly></textarea>
        <div class="linha-bt"><button class="bt" data-p="copiar">COPIAR</button><button class="bt" data-p="baixar">BAIXAR ARQUIVO</button></div>
      </div>
      <p style="margin-top:18px"><b>2. Importar:</b> no outro aparelho, cole o texto aqui (ou escolha o arquivo) e aperte IMPORTAR.</p>
      <label class="sem" for="impTexto">Cole o progresso aqui:</label>
      <textarea class="caixa-texto" id="impTexto" spellcheck="false" placeholder='{"escola":"escola-do-codigo", ...}'></textarea>
      <div class="linha-bt"><button class="bt pri" data-p="importar">IMPORTAR PROGRESSO</button><button class="bt" data-p="arquivo">ESCOLHER ARQUIVO</button><input type="file" id="impArquivo" accept=".json,application/json,text/plain" hidden></div>
      ${imp}
      <p class="msg" id="pMsg" role="status"></p>
    </section>
    <section class="painel" aria-labelledby="pp5"><h2 id="pp5">Começar do zero</h2>
      <p>Apaga o que foi feito neste aparelho. Os outros aparelhos não mudam.</p>
      ${apagar}
    </section>
  </div>`;
}
function msg(t, ok){ const m = $("pMsg"); if (m) { m.className = "msg " + (ok ? "ok" : "erro"); m.textContent = t; } }
document.addEventListener("click", e => {
  const b = e.target.closest("#vProgresso [data-p]"); if (!b) return;
  const a = b.dataset.p;
  if (a === "exportar") { $("expTexto").value = exportar(); $("expCaixa").hidden = false; $("expTexto").focus(); $("expTexto").select(); }
  else if (a === "copiar") {
    const t = $("expTexto").value;
    const feito = () => msg("Copiado! Agora cole numa mensagem para você mesmo.", true);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(feito, () => { $("expTexto").select(); document.execCommand && document.execCommand("copy"); feito(); });
    else { $("expTexto").select(); try { document.execCommand("copy"); feito(); } catch(x) { msg("Não consegui copiar sozinho: selecione o texto e copie.", false); } }
  }
  else if (a === "baixar") {
    const blob = new Blob([$("expTexto").value], {type: "application/json"}), url = URL.createObjectURL(blob), l = document.createElement("a");
    l.href = url; l.download = "progresso-escola-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(l); l.click(); l.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    msg("Arquivo baixado.", true);
  }
  else if (a === "importar") {
    const r = validarImport($("impTexto").value.trim());
    if (typeof r === "string") { importPendente = null; msg(r, false); return; }
    const txt = $("impTexto").value; importPendente = r; progresso(); $("impTexto").value = txt;
    const s = document.querySelector('#vProgresso [data-p="impNao"]'); if (s) s.focus();
  }
  else if (a === "arquivo") $("impArquivo").click();
  else if (a === "impNao") { importPendente = null; progresso(); msg("Nada foi importado.", true); }
  else if (a === "impSim") {
    const r = importPendente; importPendente = null; let ok = true;
    for (const [k, v] of Object.entries(r.dados)) ok = gravar(k, v) && ok;
    if (!ok) { progresso(); msg("Não consegui guardar neste navegador.", false); return; }
    location.hash = "#progresso"; location.reload();
  }
  else if (a === "apagar") { pedeApagarTudo = true; progresso(); const s = document.querySelector('#vProgresso [data-p="apagarNao"]'); if (s) s.focus(); }
  else if (a === "apagarNao") { pedeApagarTudo = false; progresso(); }
  else if (a === "apagarSim") {
    const caderno = $("apagarCaderno") && $("apagarCaderno").checked;
    for (const k of Object.values(CHAVES)) if (k !== CHAVES.caderno || caderno) { try { localStorage.removeItem(k); } catch(x) {} }
    pedeApagarTudo = false; location.hash = "#progresso"; location.reload();
  }
});
document.addEventListener("change", e => {
  if (e.target.id !== "impArquivo" || !e.target.files || !e.target.files[0]) return;
  const f = e.target.files[0];
  if (f.size > 2e6) { msg("Esse arquivo é grande demais para ser um progresso.", false); return; }
  f.text().then(t => { $("impTexto").value = t; msg("Arquivo lido. Agora aperte IMPORTAR PROGRESSO.", true); }, () => msg("Não consegui ler esse arquivo.", false));
});
/* o cartão da revisão no início */
document.addEventListener("click", e => {
  const b = e.target.closest('[data-acao="revisao"]'); if (!b) return;
  e.preventDefault(); abrirRevisao(faltamResp() ? "As perguntas que ficaram para depois:" : "Três perguntas rápidas sobre lições que você já fez.");
});

return {inicio, trilha: trilhaPagina, cursoJs, cursoPy, jogo, glossario, progresso};
})();
