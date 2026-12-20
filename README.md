# Escola do Código

Uma escola para aprender a ler, escrever e revisar código do zero, em português, em mais de uma linguagem. Foi feita para quem criou o jogo **Coliseu das IAs** com a ajuda de uma IA e agora quer entender o código por dentro.

**Site:** https://lucasyung2012-dev.github.io/escola-do-codigo/

## O que tem

Uma escola de verdade: **cursos, anos e bimestres**.

- **1º ano: Fundamentos** (igual para todos e obrigatório): 25 aulas em 4 bimestres. Cada aula mostra o exemplo em TypeScript, Python, Java e C++ (abas), e o aluno escolhe escrever o exercício em TypeScript/JavaScript ou em Python.
- **TypeScript:** 2º, 3º e 4º ano (o jogo na tela; telas, save, som e 3D; programar com IA e as visitas ao código do jogo como aulas de campo).
- **Python:** 2º, 3º e 4º ano (o jeito do Python; tela, arquivos e recursão; algoritmos, testes e projeto). Python de verdade no navegador (Pyodide).
- **Java e C++:** 2º e 3º ano preparados, em breve.

Em cada bimestre: **aulas** (explicação + exercício que confere sozinho + **teste rápido**), **prática** (exercícios sem explicação), **revisão** obrigatória do que mais errou e **prova** com cronômetro, sem dica e sem caderno.

**Notas (0 a 10):** média do bimestre = prova 70% + testes 15% + prática 15%. Passa com 7. Abaixo de 7: recuperação (revisão + prova nova, com outras questões; se passar, a nota fica no máximo 7). Reprovou na recuperação: repete o bimestre (o caderno nunca é apagado). Depois dos 4 bimestres, **prova final** (30 min): média do ano = bimestres 60% + final 40%. Tem uma recuperação final; se reprovar de novo, repete o ano. Passou: **diploma** em pixel art.

- **Boletim:** notas de cada curso, ano e bimestre, situação, histórico de tentativas e diplomas. Exportar e importar o progresso (formato versão 2).
- **Código do jogo:** 16 visitas aos arquivos do Coliseu das IAs.
- **Desafios livres**, **caderno**, **revisão de surpresa** e **glossário**.
- Endereços: `#curso-ts`, `#ano-ts-2`, `#bimestre-fund-1-1`, `#aula-f1`, `#pratica-fp1-1`, `#revisao-fund-1-1`, `#prova-fund-1-1`, `#prova-fund-1-final`, `#boletim`. Os antigos `#licao-N`, `#py-N` e `#visita-N` continuam funcionando.
- O progresso antigo (lições feitas) é lido e vira aulas feitas, sem nota de prova. As chaves antigas nunca são apagadas.

Funciona como aplicativo (no iPhone: Safari, Compartilhar, Adicionar à Tela de Início) e sem internet depois da primeira visita. O Python (uns 14 MB) só é baixado na primeira lição de Python e depois fica guardado.

## Rodar no computador

É um site estático: não precisa instalar nada. Sirva a pasta com qualquer servidor, por exemplo:

```
python3 -m http.server 8000
```

e abra http://localhost:8000. (Abrir o `index.html` direto com dois cliques também funciona, mas sem o modo offline.)

## Arquivos

- `index.html`, `estilo.css`: a página e o visual.
- `js/`: `dados-fundamentos.js` (aulas, práticas e banco de prova do 1º ano), `dados-anos.js` (estrutura dos cursos e anos, práticas, bancos de prova e lições novas de Python) e `escola.js` (anos, bimestres, testes, revisão, provas, notas, boletim e diploma); os outros `dados-*.js` são os conteúdos (lições de JavaScript, lições e perguntas de revisão de Python em `dados-python.js`, desafios, revisão, visitas, glossário); `motor.js` roda o código das lições de JavaScript, os desafios e o caderno; `motor-python.js` é o motor do Python (editor, saída, erros em português, conferência); `python-worker.js` roda o Pyodide num Web Worker (assim a página não trava e o PARAR funciona); `visitas.js`, `paginas.js`, `revisao.js` e `rotas.js` montam as telas.
- `libs/`: React, ReactDOM, Babel, three.js e o núcleo do Pyodide 0.26.4 (`libs/pyodide/`: só o necessário para o Python e a biblioteca padrão, sem pacotes extras como numpy). Licenças em `libs/LICENCAS.txt`.
- `sw.js`: guarda o site para funcionar sem internet. Ao mudar arquivos, troque a `VERSAO` dentro dele. O Pyodide fica numa gaveta separada (`PYODIDE`), que só muda se trocar a versão do Pyodide.
- `ferramentas/teste.js`: o teste completo com o Playwright (todas as aulas e práticas em JavaScript e Python, testes rápidos, revisão, prova, recuperação, repetir bimestre e ano, diploma, boletim, migração, offline e layout). Uso: sirva a pasta (`python3 -m http.server 5392`) e rode `node ferramentas/teste.js http://localhost:5392/ pasta-dos-prints` (a variável `SECOES=3,4` roda só algumas partes).
- `ferramentas/visitas/gerar.js`: confere os trechos das visitas contra o código do jogo e gera `js/dados-visitas.js`. Uso: `node ferramentas/visitas/gerar.js /caminho/do/Coliseu-das-IAs`.
- `ferramentas/icones.js`: desenha os ícones em pixel art (precisa do Playwright).
