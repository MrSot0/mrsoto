/* Imágenes Open Graph (1200×630) del portafolio, en español e inglés.
   Uso: NODE_PATH=$(npm root -g) node marketing/og/build.cjs
   Salida: public/og/og-es.jpg y public/og/og-en.jpg */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '../..');
const font = (p) => 'file://' + path.join(root, 'node_modules', p);
const img = (p) => 'file://' + path.join(root, p);
const shots = ['shiwca-0', 'holy-mochi-0', 'fcvet-0', 'blud-0', 'implanmed-0', 'marfillabs-0', 'alcamunero-0', 'dropgames-0', 'test-empanadas-0', 'shiwca-1', 'blud-1', 'holy-mochi-1', 'fcvet-1', 'implanmed-1', 'alcamunero-1', 'marfillabs-2', 'dropgames-1', 'holy-mochi-2'];
const rows = [shots.slice(0, 6), shots.slice(6, 12), shots.slice(12, 18)];

const T = {
  es: { role: 'Desarrollador full stack', services: ['Sitios web', 'Tiendas en línea', 'SEO', 'Google Ads', 'IA'], note: '9 proyectos reales · Zulia, Venezuela' },
  en: { role: 'Full stack developer', services: ['Websites', 'Online stores', 'SEO', 'Google Ads', 'AI'], note: '9 real projects · Zulia, Venezuela' },
};

const html = (lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
${[400, 500, 700].map((w) => `@font-face{font-family:SG;src:url('${font(`@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`)}');font-weight:${w}}`).join('')}
${[400, 500].map((w) => `@font-face{font-family:JBM;src:url('${font(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff2`)}');font-weight:${w}}`).join('')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#05141f;font-family:SG,sans-serif;color:#f1f4ef;position:relative}
.bg{position:absolute;inset:-120px -200px;display:flex;flex-direction:column;gap:18px;transform:rotate(-7deg)}
.row{display:flex;gap:18px}
.row:nth-child(2){margin-left:-160px}
.row img{width:340px;height:212px;object-fit:cover;object-position:top;border-radius:8px;flex:none}
.veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,20,31,.97) 0%,rgba(5,20,31,.92) 48%,rgba(0,59,92,.62) 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(90deg,rgba(92,200,240,.07) 1px,transparent 1px);background-size:100px 100%}
.c{position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column}
.mark{font-family:JBM;font-size:30px;font-weight:500}.mark b{color:#5cc8f0;font-weight:500}
h1{margin-top:auto;font-size:96px;line-height:.95;font-weight:700;letter-spacing:-.02em}
.role{margin-top:18px;font-size:38px;font-weight:600;color:#5cc8f0}
ul{margin-top:28px;display:flex;flex-wrap:wrap;gap:10px;list-style:none;max-width:760px}
li{font-family:JBM;font-size:22px;padding:8px 14px;border:1px solid rgba(92,200,240,.45);border-radius:6px;background:rgba(5,20,31,.6)}
.foot{margin-top:34px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(201,218,231,.25);padding-top:22px;font-family:JBM;font-size:22px;color:#c9dae7}
.foot b{color:#5cc8f0;font-weight:500;font-size:26px}
.avatar{position:absolute;right:72px;top:64px;width:150px;height:150px;border-radius:50%;padding:5px;background:#5cc8f0}
.avatar img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 15%}
</style></head><body>
<div class="bg">${rows.map((r) => `<div class="row">${[...r, ...r].map((s) => `<img src="${img(`src/assets/shots/${s}.jpg`)}">`).join('')}</div>`).join('')}</div>
<div class="veil"></div><div class="grid"></div>
<div class="avatar"><img src="${img('src/assets/avatar.jpg')}"></div>
<div class="c">
  <p class="mark">jesus<b>.</b>soto<b>_</b></p>
  <h1>Jesús Soto</h1>
  <p class="role">${T[lang].role}</p>
  <ul>${T[lang].services.map((s) => `<li>${s}</li>`).join('')}</ul>
  <div class="foot"><b>mrsoto.vercel.app</b><span>${T[lang].note}</span></div>
</div></body></html>`;

(async () => {
  const out = path.join(root, 'public/og');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const lang of ['es', 'en']) {
    const f = path.join(__dirname, `og-${lang}.html`);
    fs.writeFileSync(f, html(lang));
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.goto('file://' + f);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(out, `og-${lang}.jpg`), type: 'jpeg', quality: 84 });
    await p.close();
    console.log('ok', lang);
  }
  await b.close();
})();
