# Escola do Código

Uma escola para aprender a ler, escrever e revisar código do zero, em português. Foi feita para quem criou o jogo **Coliseu das IAs** com a ajuda de uma IA e agora quer entender o código por dentro.

**Site:** https://lucasyung2012-dev.github.io/escola-do-codigo/

## O que tem

- **Trilha:** 50 lições em 4 partes (as peças, do jeito do jogo, save/som/IA/3D, programar com IA). Cada lição tem editor, botão RODAR, tela de pixels, React ou 3D, e um desafio que confere sozinho.
- **Código do jogo:** 16 visitas aos arquivos de verdade do Coliseu das IAs, linha por linha, separadas por assunto.
- **Desafios livres**, **caderno** para guardar códigos e **revisão de surpresa**.
- **Glossário** com mais de 140 palavras, separadas por assunto, com tradução do inglês.
- **Progresso**, com exportar e importar para levar de um aparelho para outro.

Funciona como aplicativo (no iPhone: Safari, Compartilhar, Adicionar à Tela de Início) e sem internet depois da primeira visita.

## Rodar no computador

É um site estático: não precisa instalar nada. Sirva a pasta com qualquer servidor, por exemplo:

```
python3 -m http.server 8000
```

e abra http://localhost:8000. (Abrir o `index.html` direto com dois cliques também funciona, mas sem o modo offline.)

## Arquivos

- `index.html`, `estilo.css`: a página e o visual.
- `js/`: `dados-*.js` são os conteúdos (lições, desafios, revisão, visitas, glossário); `motor.js` roda o código das lições; `visitas.js`, `paginas.js`, `revisao.js` e `rotas.js` montam as telas.
- `libs/`: React, ReactDOM, Babel e three.js guardados aqui (licenças em `libs/LICENCAS.txt`).
- `sw.js`: guarda o site para funcionar sem internet. Ao mudar arquivos, troque a `VERSAO` dentro dele.
- `ferramentas/visitas/gerar.js`: confere os trechos das visitas contra o código do jogo e gera `js/dados-visitas.js`. Uso: `node ferramentas/visitas/gerar.js /caminho/do/Coliseu-das-IAs`.
- `ferramentas/icones.js`: desenha os ícones em pixel art (precisa do Playwright).
