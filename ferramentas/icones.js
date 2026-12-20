// Desenha os ícones da Escola do Código em pixel art (grade 16x16) e grava PNG.
// O desenho: um monitor com { } e o quadradinho dourado no meio (escolhido pelo Lucas em 20/12/2026).
// Uso: node ferramentas/icones.js icones
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = process.argv[2] || 'icones';
const FUNDO = '#c8352b';
const COR = { B: '#2a1d17', D: '#1d2a26', C: '#f6ead0', G: '#e8b03a', S: '#8a93a0' };
const G = [
'................',
'.BBBBBBBBBBBBBB.',
'.BDDDDDDDDDDDDB.',
'.BDDCCDDDDCCDDB.',
'.BDDCDDDDDDCDDB.',
'.BDDCDDDDDDCDDB.',
'.BDCCDDGGDDCCDB.',
'.BDDCDDGGDDCDDB.',
'.BDDCDDDDDDCDDB.',
'.BDDCCDDDDCCDDB.',
'.BDDDDDDDDDDDDB.',
'.BBBBBBBBBBBBBB.',
'......BSSB......',
'....BBSSSSBB....',
'....BBBBBBBB....',
'................'];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [nome, tam, margem] of [['icone-512.png', 512, 64], ['icone-192.png', 192, 24], ['apple-touch-icon.png', 180, 18], ['icone-32.png', 32, 0]]) {
    const url = await p.evaluate(({ G, tam, margem, FUNDO, COR }) => {
      const c = document.createElement('canvas'); c.width = c.height = tam; const g = c.getContext('2d');
      g.imageSmoothingEnabled = false; g.fillStyle = FUNDO; g.fillRect(0, 0, tam, tam);
      const u = (tam - 2 * margem) / 16;
      G.forEach((linha, y) => [...linha].forEach((ch, x) => { if (ch !== '.') { g.fillStyle = COR[ch]; g.fillRect(Math.round(margem + x * u), Math.round(margem + y * u), Math.ceil(u), Math.ceil(u)); } }));
      return c.toDataURL('image/png');
    }, { G, tam, margem, FUNDO, COR });
    fs.writeFileSync(path.join(OUT, nome), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close();
})();
