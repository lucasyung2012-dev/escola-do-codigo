# Escola do Código

Uma escola para aprender a ler, escrever e revisar código do zero, em português, em mais de uma linguagem. Foi feita para quem criou o jogo **Coliseu das IAs** com a ajuda de uma IA e agora quer entender o código por dentro.

**Site:** https://lucasyung2012-dev.github.io/escola-do-codigo/

## O que tem

- **Trilha com cursos:**
  - **JavaScript e TypeScript:** 50 lições em 4 partes (as peças, do jeito do jogo, save/som/IA/3D, programar com IA). Cada lição tem editor, botão RODAR, tela de pixels, React ou 3D, e um desafio que confere sozinho. Endereços `#licao-1` a `#licao-50`.
  - **Python:** 33 lições em 3 partes (primeiros passos, organizando dados, ideias maiores), com Python de verdade rodando no navegador (Pyodide). Tem `input()` com a caixa ENTRADAS, erros traduzidos para o português com a linha, botão PARAR para laço infinito, tela de pixels (`pixel`, `limpar`, `a_cada_quadro`, `quando_apertar`) e uma lição final de JavaScript x Python. Endereços `#py-1` a `#py-33`.
  - **Outras linguagens** e **Programar com IA:** em breve.
- **Código do jogo:** 16 visitas aos arquivos de verdade do Coliseu das IAs, linha por linha, separadas por assunto.
- **Desafios livres** (JavaScript e Python, com filtro por linguagem), **caderno** para guardar códigos em JavaScript ou Python e **revisão de surpresa** (com perguntas das lições feitas dos dois cursos).
- **Glossário** com mais de 140 palavras, separadas por assunto, com tradução do inglês.
- **Progresso** por curso, com exportar e importar para levar de um aparelho para outro.

Funciona como aplicativo (no iPhone: Safari, Compartilhar, Adicionar à Tela de Início) e sem internet depois da primeira visita. O Python (uns 14 MB) só é baixado na primeira lição de Python e depois fica guardado.

## Rodar no computador

É um site estático: não precisa instalar nada. Sirva a pasta com qualquer servidor, por exemplo:

```
python3 -m http.server 8000
```

e abra http://localhost:8000. (Abrir o `index.html` direto com dois cliques também funciona, mas sem o modo offline.)

## Arquivos

- `index.html`, `estilo.css`: a página e o visual.
- `js/`: `dados-*.js` são os conteúdos (lições de JavaScript, lições e perguntas de revisão de Python em `dados-python.js`, desafios, revisão, visitas, glossário); `motor.js` roda o código das lições de JavaScript, os desafios e o caderno; `motor-python.js` é o motor do Python (editor, saída, erros em português, conferência); `python-worker.js` roda o Pyodide num Web Worker (assim a página não trava e o PARAR funciona); `visitas.js`, `paginas.js`, `revisao.js` e `rotas.js` montam as telas.
- `libs/`: React, ReactDOM, Babel, three.js e o núcleo do Pyodide 0.26.4 (`libs/pyodide/`: só o necessário para o Python e a biblioteca padrão, sem pacotes extras como numpy). Licenças em `libs/LICENCAS.txt`.
- `sw.js`: guarda o site para funcionar sem internet. Ao mudar arquivos, troque a `VERSAO` dentro dele. O Pyodide fica numa gaveta separada (`PYODIDE`), que só muda se trocar a versão do Pyodide.
- `ferramentas/teste.js`: o teste completo com o Playwright (as 50 lições de JavaScript, as lições de Python, erros, input, PARAR, caderno, revisão, offline e layout). Uso: sirva a pasta (`python3 -m http.server 5391`) e rode `node ferramentas/teste.js http://localhost:5391/ pasta-dos-prints`.
- `ferramentas/visitas/gerar.js`: confere os trechos das visitas contra o código do jogo e gera `js/dados-visitas.js`. Uso: `node ferramentas/visitas/gerar.js /caminho/do/Coliseu-das-IAs`.
- `ferramentas/icones.js`: desenha os ícones em pixel art (precisa do Playwright).
