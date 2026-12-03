// Genera la tarjeta: PDF de imprenta, pliego A4 (10 por hoja), previews y mockup.
// Uso: cd marketing/tarjetas && NODE_PATH=$(npm root -g) node build.cjs
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');

const DIR = __dirname;
const out = (f) => path.join(DIR, f);

// 1) QR (python qrcode) + icono WhatsApp (simple-icons, monocromo)
execSync('python3 qr.py', { cwd: DIR, stdio: 'inherit' });
const qrSvg = fs.readFileSync(out('qr.svg'), 'utf8');
const { siWhatsapp } = require(path.join(DIR, '../../node_modules/simple-icons'));
const waSvg = `<svg class="wa" viewBox="0 0 24 24" aria-hidden="true"><path d="${siWhatsapp.path}"/></svg>`;

const src = fs.readFileSync(out('tarjeta.html'), 'utf8')
  .replace('{{QR}}', qrSvg)
  .replaceAll('{{WA}}', waSvg);
const style = src.match(/<style>[\s\S]*?<\/style>/)[0];
const head = src.match(/<head>[\s\S]*?<\/head>/)[0];
const front = src.match(/<section class="side front">[\s\S]*?<\/section>/)[0];
const back = src.match(/<section class="side back">[\s\S]*?<\/section>/)[0];

// Página con las caras recortadas a 85 × 55 mm (sin sangrado) dentro de .cell
const cellCss = `<style>
  .cell { position: absolute; width: 85mm; height: 55mm; overflow: hidden; }
  .cell .side { position: absolute; left: -3mm; top: -3mm; break-after: auto; }
</style>`;
const doc = (body, extraHead = '') =>
  `<!doctype html><html lang="es"><head><meta charset="utf-8">${style}${cellCss}${extraHead}</head><body>${body}</body></html>`;

// ---- Pliego A4: 2 columnas × 5 filas, tarjetas a tope, marcas de corte fuera de la rejilla
const A4W = 210, A4H = 297, CW = 85, CH = 55, COLS = 2, ROWS = 5;
const MX = (A4W - COLS * CW) / 2;   // 20 mm
const MY = (A4H - ROWS * CH) / 2;   // 11 mm
function cropMarks() {
  const xs = [...Array(COLS + 1)].map((_, i) => MX + i * CW);
  const ys = [...Array(ROWS + 1)].map((_, i) => MY + i * CH);
  const gap = 2, len = 6; // mm: separación desde la rejilla y largo de la marca
  let l = '';
  for (const x of xs) {
    l += `<line x1="${x}" y1="${MY - gap - len}" x2="${x}" y2="${MY - gap}"/>`;
    l += `<line x1="${x}" y1="${A4H - MY + gap}" x2="${x}" y2="${A4H - MY + gap + len}"/>`;
  }
  for (const y of ys) {
    l += `<line x1="${MX - gap - len}" y1="${y}" x2="${MX - gap}" y2="${y}"/>`;
    l += `<line x1="${A4W - MX + gap}" y1="${y}" x2="${A4W - MX + gap + len}" y2="${y}"/>`;
  }
  return `<svg style="position:absolute;inset:0" width="${A4W}mm" height="${A4H}mm" viewBox="0 0 ${A4W} ${A4H}">
    <g stroke="#000" stroke-width="0.2">${l}</g></svg>`;
}
function sheet(side, mirror) {
  let cells = '';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    // Dúplex por borde largo: el reverso se voltea en horizontal, así que la columna se espeja.
    const col = mirror ? COLS - 1 - c : c;
    cells += `<div class="cell" style="left:${MX + col * CW}mm;top:${MY + r * CH}mm">${side}</div>`;
  }
  return `<div class="sheet" style="position:relative;width:${A4W}mm;height:${A4H}mm;overflow:hidden;break-after:page">${cells}${cropMarks()}</div>`;
}

// ---- Mockup
const mockHead = `<style>
  html,body{background:#DCDFDA;}
  .stage{position:relative;width:1600px;height:1000px;background:#DCDFDA;overflow:hidden}
  .card{position:absolute;transform-origin:top left}
  .card .cell{position:relative;box-shadow:0 0.6mm 1.2mm rgba(5,20,31,.14),0 3mm 7mm rgba(5,20,31,.16)}
</style>`;
const mockBody = `<div class="stage">
  <div class="card" style="left:120px;top:330px;transform:scale(2.05) rotate(-3deg)"><div class="cell">${back}</div></div>
  <div class="card" style="left:830px;top:350px;transform:scale(2.05) rotate(2deg)"><div class="cell">${front}</div></div>
</div>`;

(async () => {
  const browser = await chromium.launch();
  const tmp = out('_build.html');
  const render = async (html, opts = {}) => {
    fs.writeFileSync(tmp, html);
    const page = await browser.newPage(opts);
    await page.goto('file://' + tmp);
    await page.evaluate(() => document.fonts.ready);
    return page;
  };

  // PDF de imprenta: 91 × 61 mm, 2 páginas
  let page = await render(src);
  await page.pdf({ path: out('tarjeta-imprenta.pdf'), width: '91mm', height: '61mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.close();

  // Previews (tamaño final, sin sangrado)
  for (const [side, file] of [[front, 'preview-frente.png'], [back, 'preview-reverso.png']]) {
    page = await render(doc(`<div class="cell" style="left:0;top:0">${side}</div>`), { deviceScaleFactor: 4 });
    const w = await page.evaluate(() => document.querySelector('.cell').getBoundingClientRect());
    await page.screenshot({ path: out(file), clip: { x: 0, y: 0, width: w.width, height: w.height } });
    await page.close();
  }

  // A4 imposición
  page = await render(doc(sheet(front, false) + sheet(back, true), '<style>@page{size:A4;margin:0}</style>'));
  await page.pdf({ path: out('tarjetas-a4.pdf'), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.close();

  // Mockup
  page = await render(doc(mockBody, mockHead), { viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  await page.locator('.stage').screenshot({ path: out('preview-mockup.png') });
  await page.close();

  await browser.close();
  fs.unlinkSync(tmp);
  console.log('Listo: tarjeta-imprenta.pdf, tarjetas-a4.pdf, preview-frente.png, preview-reverso.png, preview-mockup.png');
})();
