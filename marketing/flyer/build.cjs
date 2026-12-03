// Regenera todo el flyer con un solo comando:
//   cd marketing/flyer && NODE_PATH=$(npm root -g) node build.cjs
// 1) QR (qr.py)  2) iconos del stack (simple-icons)  3) PDFs y PNGs (Playwright)  4) verifica el QR (verify_qr.py)
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const out = (f) => path.join(dir, f);
const url = (f, q = '') => 'file://' + path.join(dir, f) + q;
const only = process.argv[2]; // opcional: "a4", "a5", "ig", "story"

// 1) QR
execSync('python3 qr.py', { cwd: dir, stdio: 'inherit' });

// 2) Iconos monocromos del stack
const si = require(path.join(dir, '../../node_modules/simple-icons'));
const stack = ['siFigma', 'siAstro', 'siTypescript', 'siTailwindcss', 'siSupabase', 'siCloudflare', 'siGoogleads', 'siGooglesearchconsole'];
const icons = stack.map((k) => ({ title: si[k].title, path: si[k].path }));
fs.writeFileSync(out('assets/tech.js'),
  '// Generado por build.cjs desde simple-icons\n' +
  `const ICONS=${JSON.stringify(icons)};\n` +
  `document.querySelectorAll('.tech').forEach(el=>{const c=el.dataset.color||'#C9DAE7';ICONS.forEach(i=>{const img=new Image();img.alt=i.title;img.title=i.title;` +
  `img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="'+c+'" d="'+i.path+'"/></svg>');el.appendChild(img);});});\n`);

(async () => {
  const browser = await chromium.launch();
  const ready = async (page) => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
  };

  async function pdf(html, q, file, wmm, hmm) {
    const page = await browser.newPage();
    await page.goto(url(html, q));
    await ready(page);
    await page.pdf({ path: out(file), width: wmm + 'mm', height: hmm + 'mm', printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
    await page.close();
    console.log('ok', file);
  }

  async function png(html, w, h, scale, file) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.goto(url(html));
    await ready(page);
    await page.screenshot({ path: out(file), clip: { x: 0, y: 0, width: w, height: h } });
    await page.close();
    console.log('ok', file);
  }

  if (!only || only === 'a4') {
    await pdf('flyer-a4.html', '', 'flyer-a4.pdf', 210, 297);
    await pdf('flyer-a4.html', '?bleed', 'flyer-a4-imprenta.pdf', 216, 303);
  }
  if (!only || only === 'a5') await pdf('flyer-a5.html', '', 'flyer-a5.pdf', 148, 210);
  if (!only || only === 'ig') {
    await png('flyer-instagram.html', 1080, 1350, 1, 'flyer-instagram.png');
    await png('flyer-instagram.html', 1080, 1350, 2, 'flyer-instagram@2x.png');
  }
  if (!only || only === 'story') await png('flyer-story.html', 1080, 1920, 1, 'flyer-story.png');
  await browser.close();

  // 3) Vistas previas de los PDF y verificación del QR
  for (const f of ['flyer-a4', 'flyer-a4-imprenta', 'flyer-a5']) {
    if (fs.existsSync(out(f + '.pdf'))) execSync(`pdftoppm -r 150 -png -singlefile ${f}.pdf preview-${f.replace('flyer-', '')}`, { cwd: dir });
  }
  execSync('python3 verify_qr.py', { cwd: dir, stdio: 'inherit' });
})();
