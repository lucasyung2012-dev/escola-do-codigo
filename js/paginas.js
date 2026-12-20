/* Escola do Código: as páginas INÍCIO, TRILHA (os cursos), CÓDIGO DO JOGO, GLOSSÁRIO e BOLETIM.
   As páginas de curso, ano, bimestre, revisão, prova e diploma ficam em escola.js. */

const Paginas = (() => {
const visitaFeita = i => VS.feitos.includes(i);
const licaoFeita = i => S.feitos.includes(i) || Escola.aulaFeita(Escola.aulaDaLicao(i));
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const barra = (a, b) => `<div class="mini-barra" role="img" aria-label="${a} de ${b}"><i style="width:${pct(a, b)}%"></i></div>`;
const slug = t => "termo-" + semAcento(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ================= INÍCIO ================= */
function inicio(){
  const p = Escola.proximoPasso() || {href: "#trilha", titulo: "VER OS CURSOS", sub: ""};
  const r = Escola.resumo(), nv = VS.feitos.length, nd = D.filter(d => SD.feitos[d.id]).length;
  const comecou = Object.values(r).some(x => x.f);
  const cont = `<a class="bt claro continuar" href="${p.href}">${comecou ? (p.titulo === "CONTINUAR" ? "CONTINUAR DE ONDE PAREI" : p.titulo) : "COMEÇAR O 1º ANO"}<small>${esc(p.sub)}</small></a>`;
  $("vInicio").innerHTML = `
  <div class="faixa heroi"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Escola do Código</h1>
    <p>A sua escola de programação, do zero. Como uma escola de verdade: anos, bimestres, aulas, prática, testes, revisão e prova. Errar faz parte: o computador sempre te diz onde foi.</p>
    <div class="linha-bt">${cont}<a class="bt vazado" href="#boletim">VER O BOLETIM</a></div>
    <div class="resumo"><span>Fundamentos: ${r.fund.f} de ${r.fund.t} aulas</span><span>TypeScript: ${r.ts.f} de ${r.ts.t}</span><span>Python: ${r.py.f} de ${r.py.t}</span><span>${nd} de ${D.length} desafios</span></div>
  </div></div>
  <div class="wrap corpo">
    <section class="caixa-ia" aria-labelledby="tIdeia">
      <div>
        <h2 id="tIdeia">Como esta escola funciona</h2>
        <p>Todo mundo começa pelo <b>1º ano, Fundamentos</b>: as ideias que valem para qualquer linguagem. Cada aula mostra o exemplo em TypeScript, Python, Java e C++, e você escreve na que quiser.</p>
        <p>Depois vêm os cursos: <b>TypeScript</b> (a linguagem do Coliseu) e <b>Python</b>, do 2º ao 4º ano. Java e C++ estão chegando.</p>
      </div>
      <div>
        <p><b>Em cada bimestre:</b></p>
        <ol>
          <li><b>Aulas</b> com exercício e um teste rápido no fim.</li>
          <li><b>Prática:</b> exercícios sem explicação.</li>
          <li><b>Revisão</b> do que você mais errou.</li>
          <li><b>Prova</b> com tempo. Passa com 7. Se não der, tem recuperação.</li>
        </ol>
      </div>
    </section>

    <h2 class="titulo-sec">Os cursos</h2>
    ${Escola.paginaTrilha()}

    <h2 class="titulo-sec">Fora da sala de aula</h2>
    <div class="extras">
      <a href="#desafios"><b>Desafios livres</b><span>${D.length} pedidos sem resposta pronta, em três níveis, em JavaScript e em Python. Você faz do zero. ${nd} feitos.</span></a>
      <a href="#caderno"><b>Caderno</b><span>Guarde os seus códigos com nome, em JavaScript ou Python, para abrir e rodar quando quiser. Nunca é apagado.</span></a>
      <a href="#glossario"><b>Glossário</b><span>${GLOS.length} palavras difíceis, por assunto, com tradução do inglês e exemplo.</span></a>
      <a href="#boletim"><b>Boletim</b><span>As suas notas de cada bimestre, os diplomas e como levar o progresso para outro aparelho.</span></a>
      <a href="#jogo"><b>Código do jogo</b><span>${nv} de ${V.length} visitas ao código de verdade do Coliseu das IAs.</span></a>
      <a href="#inicio" data-acao="revisao"><b>Revisão de surpresa</b><span>A cada 3 aulas aparecem 3 perguntas rápidas sobre o que você já fez. Ou abra quando quiser.</span></a>
    </div>

    <h2 class="titulo-sec">Usar como aplicativo</h2>
    <p class="sem">No iPhone: abra no Safari, toque em Compartilhar e depois em <b>Adicionar à Tela de Início</b>. No Android: no Chrome, toque nos três pontinhos e em <b>Instalar app</b>. Depois da primeira visita, a escola funciona até sem internet (o Python fica guardado depois da primeira vez que você roda Python). O progresso fica guardado neste aparelho; para levar para outro, use o <a href="#boletim">Boletim</a>.</p>
  </div>`;
}

/* ================= TRILHA: os cursos ================= */
function trilhaPagina(){
  const r = Escola.resumo();
  $("vTrilha").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Trilha</h1>
    <p>Os cursos da escola. Cada curso tem anos, e cada ano tem 4 bimestres. O 1º ano, Fundamentos, é igual para todos e abre os outros.</p>
    <p><b>Fundamentos: ${r.fund.f} de ${r.fund.t} aulas · TypeScript: ${r.ts.f} de ${r.ts.t} · Python: ${r.py.f} de ${r.py.t}.</b></p>
  </div></div>
  <div class="wrap corpo">
    ${Escola.paginaTrilha()}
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
  return JSON.stringify({escola: "escola-do-codigo", versao: 2, quando: new Date().toISOString(), dados}, null, 1);
}
function validarImport(txt){
  let o; try { o = JSON.parse(txt); } catch(e) { return "Esse texto não é um progresso da escola (não consegui ler). Copie o texto inteiro, do { até o }."; }
  if (!o || o.escola !== "escola-do-codigo" || !o.dados || typeof o.dados !== "object") return "Esse texto não parece um progresso exportado pela Escola do Código.";
  const validas = Object.values(CHAVES), dados = {};
  for (const [k, v] of Object.entries(o.dados)) if (validas.includes(k) && v && typeof v === "object" && !Array.isArray(v)) dados[k] = v;
  if (!Object.keys(dados).length) return "Esse progresso está vazio: não tem nada para importar.";
  return {dados, quando: o.quando, versao: o.versao || 1};
}
function progresso(){
  const nv = VS.feitos.length, nd = D.filter(d => SD.feitos[d.id]).length, rv = revisaoNumeros();
  const porGrupo = GRUPOS_VISITAS.map(g => { const f = g.v.filter(n => visitaFeita(n - 1)).length; return `<div class="item"><span>${esc(g.t)}</span><small>${f} de ${g.v.length}</small>${barra(f, g.v.length)}</div>`; }).join("");
  const porNivel = [1, 2, 3].map(nv2 => { const l = D.filter(d => d.nivel === nv2), f = l.filter(d => SD.feitos[d.id]).length; return `<div class="item"><span>${NIVEL[nv2][0].toUpperCase() + NIVEL[nv2].slice(1)}</span><small>${f} de ${l.length}</small>${barra(f, l.length)}</div>`; }).join("");
  let imp = "";
  if (importPendente) imp = `<div class="confirma" role="alert"><p>Trocar o progresso deste aparelho pelo importado${importPendente.quando ? " (exportado em " + esc(new Date(importPendente.quando).toLocaleDateString("pt-BR")) + ")" : ""}? O que está aqui agora será substituído.</p><div class="linha-bt"><button class="bt pri" data-p="impSim">SIM, IMPORTAR</button><button class="bt" data-p="impNao">NÃO</button></div></div>`;
  let apagar = `<button class="bt" data-p="apagar">APAGAR O PROGRESSO</button>`;
  if (pedeApagarTudo) apagar = `<div class="confirma" role="alert"><p>Apagar as aulas, notas, provas, diplomas, visitas, desafios e revisões feitas neste aparelho? Não dá para desfazer. Dica: exporte antes, para guardar uma cópia.</p><label><input type="checkbox" id="apagarCaderno"> Apagar também o caderno (os seus códigos guardados)</label><div class="linha-bt"><button class="bt pri" data-p="apagarSim">SIM, APAGAR</button><button class="bt" data-p="apagarNao">NÃO</button></div></div>`;
  $("vProgresso").innerHTML = `
  <div class="faixa"><div class="wrap">
    <h1 tabindex="-1" data-titulo>Boletim</h1>
    <p>As suas notas de cada curso, ano e bimestre, os diplomas e tudo o que você já fez. Fica guardado neste navegador, neste aparelho. Para levar para outro aparelho, exporte aqui e importe lá.</p>
  </div></div>
  <div class="wrap corpo">
    ${Escola.htmlBoletim()}
    <h2 class="titulo-sec">Fora da sala de aula</h2>
    <div class="num-grande">
      <div><b>${nv}/${V.length}</b>visitas ao jogo</div>
      <div><b>${nd}/${D.length}</b>desafios livres</div>
      <div><b>${rv.certas}/${rv.n}</b>respostas certas na revisão de surpresa</div>
      <div><b>${SC.itens.length}</b>${SC.itens.length === 1 ? "código no caderno" : "códigos no caderno"}</div>
    </div>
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
    /* progresso antigo (sem a escola de anos): a escola refaz a migração a partir das lições importadas */
    if (!r.dados[CHAVES.escola]) { try { localStorage.removeItem(CHAVES.escola); } catch(x) {} }
    location.hash = "#boletim"; location.reload();
  }
  else if (a === "apagar") { pedeApagarTudo = true; progresso(); const s = document.querySelector('#vProgresso [data-p="apagarNao"]'); if (s) s.focus(); }
  else if (a === "apagarNao") { pedeApagarTudo = false; progresso(); }
  else if (a === "apagarSim") {
    const caderno = $("apagarCaderno") && $("apagarCaderno").checked;
    for (const k of Object.values(CHAVES)) if (k !== CHAVES.caderno || caderno) { try { localStorage.removeItem(k); } catch(x) {} }
    pedeApagarTudo = false; location.hash = "#boletim"; location.reload();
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
  e.preventDefault(); abrirRevisao(faltamResp() ? "As perguntas que ficaram para depois:" : "Três perguntas rápidas sobre aulas que você já fez.");
});

return {inicio, trilha: trilhaPagina, jogo, glossario, progresso};
})();
