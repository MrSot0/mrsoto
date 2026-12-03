// Genera los flyers a partir de flyer.html.
// Uso: cd marketing/flyer && python3 qr.py && NODE_PATH=$(npm root -g) node build.cjs
const { chromium } = require('playwright');
const path = require('path');

const src = 'file://' + path.join(__dirname, 'flyer.html');
const out = (f) => path.join(__dirname, f);

(async () => {
  const browser = await chromium.launch();

  async function png(format, w, h, scale, file) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.goto(`${src}?f=${format}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out(file), clip: { x: 0, y: 0, width: w, height: h } });
    await page.close();
    console.log('ok', file);
  }

  await png('ig', 1080, 1350, 1, 'flyer-instagram.png');
  await png('ig', 1080, 1350, 2, 'flyer-instagram@2x.png');
  await png('story', 1080, 1920, 1, 'flyer-story.png');
  await png('a4', 1080, 1527, 1, 'preview-a4.png');

  // A4: lienzo de 1080x1527 px reducido a 210x297 mm (794x1123 px CSS)
  const page = await browser.newPage();
  await page.goto(`${src}?f=a4`);
  await page.addStyleTag({ content: '@page{size:A4;margin:0} html{zoom:' + (794 / 1080) + '} .page{page-break-after:avoid}' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out('flyer-a4.pdf'), format: 'A4', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
  console.log('ok flyer-a4.pdf');

  await browser.close();
})();
