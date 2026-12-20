// Desenha os ícones da Escola do Código em pixel art (grade 16x16) e grava PNG.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2];
const G = [
"................",
"................",
"....CC....CC....",
"...C........C...",
"...C........C...",
"...C........C...",
"...C........C...",
"..C..........C..",
"...C...GG...C...",
"...C...GG...C...",
"...C........C...",
"...C........C...",
"...C........C...",
"....CC....CC....",
"................",
"................"];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [nome, tam] of [['icone-512.png', 512], ['icone-192.png', 192], ['apple-touch-icon.png', 180], ['icone-32.png', 32]]) {
    const url = await p.evaluate(({G, tam}) => {
      const c = document.createElement('canvas'); c.width = c.height = tam; const g = c.getContext('2d');
      g.imageSmoothingEnabled = false;
      const pad = tam >= 64 ? Math.round(tam * 0.0) : 0;
      const u = (tam - 2 * pad) / 16;
      g.fillStyle = '#a8321f'; g.fillRect(0, 0, tam, tam);
      // borda de pixel mais escura
      g.fillStyle = '#7a2416'; g.fillRect(0, tam - Math.ceil(u), tam, Math.ceil(u)); g.fillRect(tam - Math.ceil(u), 0, Math.ceil(u), tam);
      const cor = {C: '#fff8ec', G: '#f0b93c'};
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const ch = G[y][x]; if (cor[ch]) { g.fillStyle = '#2b1d14'; g.fillRect(Math.round(pad + (x + 1) * u - u * 0.0), Math.round(pad + (y + 1) * u), Math.ceil(u), Math.ceil(u)); } }
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const ch = G[y][x]; if (cor[ch]) { g.fillStyle = cor[ch]; g.fillRect(Math.round(pad + x * u), Math.round(pad + y * u), Math.ceil(u), Math.ceil(u)); } }
      return c.toDataURL('image/png');
    }, {G, tam});
    fs.writeFileSync(path.join(OUT, nome), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); console.log('ícones ok');
})();
