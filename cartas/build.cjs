/* Cartas de presentación en PDF (A4, una página), con el mismo estilo del CV.
   Uso:   NODE_PATH=$(npm root -g) node cartas/build.cjs
   Para personalizar una postulación:  EMPRESA="Acme" PUESTO="Desarrollador full stack" NODE_PATH=$(npm root -g) node cartas/build.cjs
   Salida: cartas/pdf/*.pdf y cartas/texto/*.md (texto plano para pegar en un correo o formulario). */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const si = require('simple-icons');

const root = path.resolve(__dirname, '..');
const font = (p) => 'file://' + path.join(root, 'node_modules', p);
const avatar = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, 'src/assets/avatar.jpg')).toString('base64');

const empresa = process.env.EMPRESA || '';
const puesto = process.env.PUESTO || '';
const now = new Date();
const fecha = {
  es: now.toLocaleDateString('es-VE', { day: 'numeric', month: 'long', year: 'numeric' }),
  en: now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
};

const contact = { email: 'mrsoto.dev@gmail.com', phone: '+58 414-217-6980', github: 'github.com/MrSot0', studio: 'marfil-labs.com' };

// ── Textos ───────────────────────────────────────────────────────────────
const letters = [
  {
    file: 'carta-empleo-es',
    lang: 'es',
    role: 'Desarrollador full stack · SEO · Software con IA',
    to: empresa ? `Equipo de selección de ${empresa}` : 'Equipo de selección',
    subject: `Postulación: ${puesto || 'Desarrollador full stack'}`,
    greeting: empresa ? `Estimado equipo de ${empresa}:` : 'Estimado equipo de selección:',
    body: [
      `Me llamo Jesús Soto. Soy desarrollador full stack y estudiante de último año de Ingeniería Informática en la Universidad Rafael Belloso Chacín (URBE). Les escribo porque me interesa sumarme a ${empresa ? `${empresa}` : 'su equipo'}${puesto ? ` como ${puesto.toLowerCase()}` : ''} para construir productos web rápidos, accesibles y fáciles de encontrar en Google.`,
      'Desde 2025 trabajo como freelance y a través de Marfil Labs, mi estudio de desarrollo web. He diseñado y desarrollado sitios para empresas e instituciones del Zulia, como SHIWCA, Implanmed y la Facultad de Ciencias Veterinarias de LUZ. El sitio de SHIWCA, hecho con Astro y desplegado en Cloudflare Workers, obtiene en PageSpeed móvil 96 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO. También gestiono su campaña de Google Ads, que alcanzó un CTR de 9,35 %.',
      'Trabajo a diario con TypeScript, JavaScript, Astro, Tailwind CSS, Node.js y Supabase, y tengo experiencia con MySQL, PostgreSQL, Python y Kotlin con Jetpack Compose. Mi proyecto de tesis, BLUD, es una red de donación de sangre en tiempo real construida con Astro y Supabase.',
      'En paralelo trabajo a medio tiempo en soporte técnico en el laboratorio de computación de la URBE. Atender a estudiantes y docentes me enseñó a explicar problemas técnicos con claridad y a resolverlos con orden, algo que llevo a cada proyecto.',
      'Pueden ver mi portafolio en mrsoto.vercel.app y mi código en github.com/MrSot0. Me encantaría conversar sobre cómo puedo aportar a su equipo. Gracias por su tiempo.',
    ],
    closing: 'Atentamente,',
  },
  {
    file: 'cover-letter-en',
    lang: 'en',
    role: 'Full stack developer · SEO · AI software',
    to: empresa ? `Hiring team, ${empresa}` : 'Hiring team',
    subject: `Application: ${puesto || 'Full stack developer'}`,
    greeting: empresa ? `Dear ${empresa} hiring team,` : 'Dear hiring team,',
    body: [
      `My name is Jesús Soto. I am a full stack developer and a final-year Computer Engineering student at Rafael Belloso Chacín University (URBE) in Venezuela. I am writing because I would like to join ${empresa || 'your team'}${puesto ? ` as ${puesto}` : ''} to build web products that are fast, accessible and easy to find on Google.`,
      'Since 2025 I have worked as a freelancer and through Marfil Labs, my web development studio. I have designed and built websites for companies and institutions in Zulia, such as SHIWCA, Implanmed and the Faculty of Veterinary Sciences at the University of Zulia. The SHIWCA website, built with Astro and deployed on Cloudflare Workers, scores 96 for performance and 100 for accessibility, best practices and SEO on mobile PageSpeed. I also manage its Google Ads campaign, which reached a 9.35% CTR.',
      'I work daily with TypeScript, JavaScript, Astro, Tailwind CSS, Node.js and Supabase, and I have experience with MySQL, PostgreSQL, Python and Kotlin with Jetpack Compose. My thesis project, BLUD, is a real-time blood donation network built with Astro and Supabase.',
      'I also work part-time in IT support at the URBE computer lab. Helping students and faculty taught me to explain technical problems clearly and solve them methodically, and I bring that to every project. I speak Spanish natively and English at a C1 level.',
      'You can see my portfolio at mrsoto.vercel.app and my code at github.com/MrSot0. I would be glad to talk about how I can contribute to your team. Thank you for your time.',
    ],
    closing: 'Sincerely,',
  },
  {
    file: 'carta-servicios-es',
    lang: 'es',
    role: 'Desarrollo web · SEO · Google Ads',
    to: empresa || 'A quien corresponda',
    subject: 'Propuesta: sitio web, SEO y Google Ads para tu negocio',
    greeting: empresa ? `Hola, equipo de ${empresa}:` : 'Hola:',
    body: [
      'Soy Jesús Soto, desarrollador full stack freelance y fundador de Marfil Labs, un estudio de desarrollo web en el Zulia. Ayudo a negocios a tener un sitio que carga rápido, aparece en Google y convierte visitas en mensajes de clientes.',
      'Lo que puedo hacer por ti: diseñar tu sitio en Figma y desarrollarlo a medida, sea una landing, un sitio corporativo, un catálogo con cotización por WhatsApp o un portal de contenido; publicarlo en Cloudflare para que sea rápido y estable; hacer una auditoría SEO técnica y on-page con Semrush y Search Console; y crear y gestionar campañas de Google Ads medibles. También integro automatizaciones con IA cuando ahorran trabajo real.',
      'Un ejemplo: para SHIWCA, empresa de ingeniería hidráulica de San Francisco, desarrollé su sitio corporativo, que obtiene 96 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO en PageSpeed móvil. Su campaña de Google Ads alcanzó un CTR de 9,35 % con un costo medio de 0,03 US$ por clic. También he trabajado con Implanmed, la Facultad de Ciencias Veterinarias de LUZ y Holy Mochi.',
      'Si quieres, reviso tu sitio actual o tu idea sin compromiso y te digo qué mejoraría primero. Escríbeme por WhatsApp al 0414-217-6980 o a mrsoto.dev@gmail.com, y mira mis proyectos en mrsoto.vercel.app.',
    ],
    closing: 'Un saludo,',
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${si.siWhatsapp.path}"/></svg>`,
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${si.siGithub.path}"/></svg>`,
  web: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
  pin: ic('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
};

function html(l) {
  const loc = l.lang === 'es' ? 'Zulia, Venezuela' : 'Zulia, Venezuela';
  return `<!doctype html><html lang="${l.lang}"><head><meta charset="utf-8"><meta name="author" content="Jesús Soto"><title>${esc(l.subject)} — Jesús Soto</title>
<style>
${[400, 500, 700].map((w) => `@font-face { font-family: 'SG'; src: url('${font(`@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
${[400, 500].map((w) => `@font-face { font-family: 'JBM'; src: url('${font(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
@page { size: A4; margin: 0; }
:root { --ink: #05141f; --muted: #43525c; --navy: #003b5c; --accent: #0f6b99; --sky: #5cc8f0; --line: #c9dae7; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'SG', system-ui, sans-serif; color: var(--ink); font-size: 10.2pt; line-height: 1.6; width: 210mm; height: 297mm; overflow: hidden; display: flex; flex-direction: column; }
a { color: inherit; text-decoration: none; }
svg { display: block; }
header { flex: none; background: var(--navy) radial-gradient(circle at 100% 0, transparent 30mm, rgb(92 200 240 / .22) 30.2mm, transparent 30.6mm, transparent 39mm, rgb(92 200 240 / .06) 39mm, transparent 48mm); color: #f1f4ef; padding: 8.5mm 16mm 7.5mm; display: flex; gap: 6.5mm; align-items: center; }
.photo { width: 22mm; height: 22mm; border-radius: 50%; padding: 1mm; background: linear-gradient(140deg, #5cc8f0, #0f6b99); flex: none; }
.photo img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: 50% 15%; display: block; }
h1 { font-size: 23pt; line-height: 1; font-weight: 700; letter-spacing: -0.01em; }
.role { margin-top: 1.6mm; font-size: 10.2pt; color: var(--sky); font-weight: 600; }
.contact { margin-top: 2.8mm; display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 1.3mm 5mm; font-size: 8pt; color: #dbe6ec; }
.contact span, .contact a { display: inline-flex; align-items: center; gap: 1.5mm; }
.contact svg { width: 3.3mm; height: 3.3mm; color: var(--sky); flex: none; }
main { flex: 1; padding: 11mm 20mm 0; display: flex; flex-direction: column; }
.meta { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; }
.to { font-weight: 700; color: var(--navy); }
.date { font-family: 'JBM', monospace; font-size: 8.4pt; color: var(--accent); white-space: nowrap; }
.subject { margin-top: 5mm; display: inline-flex; align-self: flex-start; gap: 2mm; align-items: center; font-weight: 600; color: var(--navy); background: #e3eef7; border-left: 3px solid var(--accent); padding: 1.2mm 3mm; border-radius: 0 1.2mm 1.2mm 0; }
.greet { margin-top: 7mm; font-weight: 500; }
.body p { margin-top: 3.4mm; color: #1d2c36; text-wrap: pretty; hyphens: manual; }
.sign { margin-top: 7mm; }
.sign b { display: block; margin-top: 7mm; font-size: 13pt; color: var(--navy); }
.sign span { display: block; color: var(--accent); font-size: 9pt; font-weight: 500; }
footer { flex: none; margin: auto 20mm 0; padding: 4mm 0 9mm; border-top: 1px solid var(--line); font-family: 'JBM', monospace; font-size: 7.8pt; color: var(--muted); display: flex; justify-content: space-between; }
footer b { color: var(--navy); font-weight: 500; }
</style></head><body>
<header>
  <div class="photo"><img src="${avatar}" alt=""></div>
  <div>
    <h1>Jesús Soto</h1>
    <p class="role">${esc(l.role)}</p>
    <p class="contact">
      <span>${I.pin}${loc}</span>
      <a href="mailto:${contact.email}">${I.mail}${contact.email}</a>
      <a href="https://wa.me/584142176980">${I.phone}${contact.phone}</a>
      <a href="https://${contact.github}">${I.github}${contact.github}</a>
      <a href="https://${contact.studio}">${I.web}${contact.studio}</a>
    </p>
  </div>
</header>
<main>
  <div class="meta"><p class="to">${esc(l.to)}</p><p class="date">${esc(fecha[l.lang])}</p></div>
  <p class="subject">${esc(l.subject)}</p>
  <p class="greet">${esc(l.greeting)}</p>
  <div class="body">${l.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
  <div class="sign">${esc(l.closing)}<b>Jesús Soto</b><span>${l.lang === 'es' ? 'Fundador de Marfil Labs' : 'Founder, Marfil Labs'}</span></div>
</main>
<footer><span><b>jesus.soto_</b></span><span>marfil-labs.com · github.com/MrSot0</span></footer>
</body></html>`;
}

function text(l) {
  return [l.lang === 'es' ? `Asunto: ${l.subject}` : `Subject: ${l.subject}`, '', l.greeting, '', ...l.body.flatMap((p) => [p, '']), l.closing, 'Jesús Soto', `${contact.email} · ${contact.phone}`, `${contact.studio} · ${contact.github}`, ''].join('\n');
}

(async () => {
  const pdfDir = path.join(__dirname, 'pdf');
  const txtDir = path.join(__dirname, 'texto');
  fs.mkdirSync(pdfDir, { recursive: true });
  fs.mkdirSync(txtDir, { recursive: true });
  const browser = await chromium.launch();
  for (const l of letters) {
    const htmlFile = path.join(__dirname, `${l.file}.html`);
    fs.writeFileSync(htmlFile, html(l));
    fs.writeFileSync(path.join(txtDir, `${l.file}.md`), text(l));
    const page = await browser.newPage();
    await page.goto('file://' + htmlFile);
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => document.querySelector('footer').getBoundingClientRect().bottom - document.body.getBoundingClientRect().bottom);
    const gap = await page.evaluate(() => document.querySelector('footer').getBoundingClientRect().top - document.querySelector('.sign').getBoundingClientRect().bottom);
    await page.pdf({ path: path.join(pdfDir, `${l.file}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(`${l.file}: ${over > 1 ? 'SE PASA DE LA PÁGINA' : 'ok'} · espacio libre antes del pie: ${Math.round(gap)}px`);
    await page.close();
  }
  await browser.close();
})();
