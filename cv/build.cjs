/* Genera el CV en PDF (A4, una página) en español e inglés.
   Uso:  NODE_PATH=$(npm root -g) node cv/build.cjs
   Salida: public/cv/jesus-soto-cv-es.pdf y public/cv/jesus-soto-cv-en.pdf
   Los datos salen del portafolio (src/data/cv.ts, cv.en.ts) y de las capturas reales
   de Google Ads, Search Console y PageSpeed. Si cambian, actualiza este archivo. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const font = (p) => 'file://' + path.join(root, 'node_modules', p);
const avatar = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, 'src/assets/avatar.jpg')).toString('base64');

const contact = {
  email: 'mrsoto.dev@gmail.com',
  phone: '+58 414-217-6980',
  github: 'github.com/MrSot0',
  studio: 'marfil-labs.com',
};

const data = {
  es: {
    lang: 'es',
    title: 'Jesus Soto — CV',
    role: 'Desarrollador frontend · SEO · Software con IA',
    location: 'Zulia, Venezuela',
    h: { profile: 'Perfil', exp: 'Experiencia', projects: 'Proyectos seleccionados', edu: 'Educación', skills: 'Habilidades' },
    profile:
      'Estudiante de último año de Ingeniería Informática en la URBE, desarrollador web freelance y fundador de Marfil Labs. Diseño y desarrollo sitios con Astro, TypeScript y Tailwind que cargan rápido, aparecen en Google y resuelven problemas concretos del negocio. Complemento el desarrollo con auditorías SEO, campañas de Google Ads y software que integra IA.',
    jobs: [
      {
        role: 'Fundador · Desarrollador frontend y SEO', org: 'Marfil Labs', type: '', period: '2025–actualidad',
        bullets: [
          'Sitios para empresas e instituciones del Zulia: SHIWCA, Implanmed, FCV-LUZ y BLUD.',
          'SHIWCA: sitio corporativo en Astro desplegado en Cloudflare Workers, con PageSpeed móvil de 96 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO; Search Console: 5,39 mil impresiones en los últimos 28 días.',
          'Campaña de Google Ads para SHIWCA (23\u00a0nov\u00a0–\u00a01\u00a0dic\u00a02026): 412 clics y CTR de 9,35 % con 11,15 US$ de inversión (CPC medio de 0,03 US$).',
          'Auditorías SEO técnicas y on-page con Semrush y Google Search Console.',
        ],
      },
      {
        role: 'Desarrollador web freelance', org: 'Proyectos independientes', type: '', period: '2025–actualidad',
        bullets: [
          'Landings, catálogos, portales de contenido y sitios institucionales a medida para clientes particulares y pequeños negocios, del diseño en Figma al despliegue en Cloudflare.',
        ],
      },
      {
        role: 'Soporte técnico', org: 'Laboratorio de computación, URBE', type: 'Medio tiempo', period: '2025–actualidad',
        bullets: [
          'Mantengo los equipos y el software del laboratorio; instalo y configuro sistemas para las clases.',
          'Resuelvo incidencias técnicas de estudiantes y docentes.',
        ],
      },
    ],
    projects: [
      { name: 'SHIWCA', text: 'Sitio corporativo de Sistemas Hidráulicos Wilko, C.A., empresa de ingeniería hidráulica del Zulia.', stack: 'Astro · Tailwind · Cloudflare', url: 'shiwca.online' },
      { name: 'BLUD', text: 'Red de donación de sangre en tiempo real: solicitudes urgentes, test de elegibilidad y mapa de centros.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Sitio multipágina de la Facultad de Ciencias Veterinarias de la Universidad del Zulia, con mapas interactivos.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Catálogo de implantes médicos y quirúrgicos con formulario de cotización.', stack: 'Astro', url: 'mrsot0.github.io/implanmed/' },
      { name: 'Holy Mochi', text: 'Landing de marca con ruleta interactiva y sistema de diseño documentado.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
    ],
    edu: { degree: 'Ingeniería Informática', school: 'Universidad Rafael Belloso Chacín (URBE)', status: 'En curso · trimestre 11 de 12' },
    skills: [
      ['Lenguajes', 'TypeScript, JavaScript, Python, Kotlin, HTML, CSS'],
      ['Frontend y móvil', 'Astro, Tailwind CSS, Node.js, Android (Jetpack Compose)'],
      ['Bases de datos', 'MySQL, PostgreSQL, Supabase'],
      ['SEO y marketing', 'SEO técnico y on-page, Google Ads, Semrush, Search Console, Google Analytics'],
      ['Herramientas', 'Figma, Git, GitHub, Cloudflare'],
      ['IA', 'Integración de modelos de lenguaje, automatizaciones'],
    ],
  },
  en: {
    lang: 'en',
    title: 'Jesus Soto — Résumé',
    role: 'Frontend developer · SEO · AI software',
    location: 'Zulia, Venezuela',
    h: { profile: 'Profile', exp: 'Experience', projects: 'Selected projects', edu: 'Education', skills: 'Skills' },
    profile:
      'Final-year Computer Engineering student at URBE, freelance web developer and founder of Marfil Labs. I design and build websites with Astro, TypeScript and Tailwind that load fast, show up on Google and solve concrete business problems. I complement development with SEO audits, Google Ads campaigns and AI-powered software.',
    jobs: [
      {
        role: 'Founder · Frontend & SEO developer', org: 'Marfil Labs', type: '', period: '2025–present',
        bullets: [
          'Websites for companies and institutions in Zulia: SHIWCA, Implanmed, FCV-LUZ and BLUD.',
          'SHIWCA: corporate website in Astro deployed on Cloudflare Workers, with a mobile PageSpeed score of 96 for performance and 100 for accessibility, best practices and SEO; Search Console: 5.39K impressions in 28 days.',
          'Google Ads campaign for SHIWCA (Nov\u00a023\u00a0–\u00a0Dec\u00a01,\u00a02026): 412 clicks and 9.35% CTR on a US$11.15 budget ($0.03 average CPC).',
          'Technical and on-page SEO audits with Semrush and Google Search Console.',
        ],
      },
      {
        role: 'Freelance web developer', org: 'Independent projects', type: '', period: '2025–present',
        bullets: [
          'Custom landing pages, catalogs, content portals and institutional sites for individual clients and small businesses, from Figma design to deployment on Cloudflare.',
        ],
      },
      {
        role: 'IT support', org: 'Computer lab, URBE', type: 'Part-time', period: '2025–present',
        bullets: [
          'Maintain the lab’s computers and software; install and configure systems for classes.',
          'Resolve technical issues for students and faculty.',
        ],
      },
    ],
    projects: [
      { name: 'SHIWCA', text: 'Corporate website for Sistemas Hidráulicos Wilko, C.A., a hydraulic engineering company in Zulia.', stack: 'Astro · Tailwind · Cloudflare', url: 'shiwca.online' },
      { name: 'BLUD', text: 'Real-time blood donation network: urgent requests, eligibility quiz and donation center map.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Multi-page website for the Faculty of Veterinary Sciences, University of Zulia, with interactive maps.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Catalog of medical and surgical implants with a quote request form.', stack: 'Astro', url: 'mrsot0.github.io/implanmed/' },
      { name: 'Holy Mochi', text: 'Brand landing page with an interactive challenge wheel and a documented design system.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
    ],
    edu: { degree: 'Computer Engineering', school: 'Rafael Belloso Chacín University (URBE)', status: 'In progress · term 11 of 12' },
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, Kotlin, HTML, CSS'],
      ['Frontend & mobile', 'Astro, Tailwind CSS, Node.js, Android (Jetpack Compose)'],
      ['Databases', 'MySQL, PostgreSQL, Supabase'],
      ['SEO & marketing', 'Technical and on-page SEO, Google Ads, Semrush, Search Console, Google Analytics'],
      ['Tools', 'Figma, Git, GitHub, Cloudflare'],
      ['AI', 'LLM integration, automations'],
    ],
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function html(d) {
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><meta name="author" content="Jesus Soto"><title>${esc(d.title)}</title>
<style>
${[400, 500, 700].map((w) => `@font-face { font-family: 'SG'; src: url('${font(`@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
${[400, 500].map((w) => `@font-face { font-family: 'JBM'; src: url('${font(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
@page { size: A4; margin: 0; }
:root { --ink: #05141f; --muted: #43525c; --navy: #003b5c; --accent: #0f6b99; --line: #c9dae7; --tint: #e6f0f8; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'SG', system-ui, sans-serif; color: var(--ink); font-size: 9pt; line-height: 1.44; width: 210mm; height: 297mm; overflow: hidden; }
a { color: inherit; text-decoration: none; }
header { background: var(--navy); color: #f1f4ef; padding: 9mm 14mm 7.5mm; display: flex; gap: 7mm; align-items: center; }
header img { width: 23mm; height: 23mm; border-radius: 50%; object-fit: cover; object-position: 50% 15%; flex: none; }
h1 { font-size: 24pt; line-height: 1; letter-spacing: -0.01em; font-weight: 700; }
.role { margin-top: 2mm; font-size: 11pt; color: #5cc8f0; font-weight: 600; }
.contact { margin-top: 2.6mm; font-size: 8.6pt; color: #d6e2e8; }
.contact .sep { color: #5cc8f0; padding: 0 1.6mm; }
main { padding: 6mm 14mm 12mm; }
section + section { margin-top: 4.6mm; }
h2 { font-size: 8.4pt; text-transform: uppercase; letter-spacing: .06em; color: var(--accent); font-weight: 700; padding-bottom: 1.2mm; border-bottom: 1px solid var(--line); margin-bottom: 2.4mm; }
.profile { color: var(--muted); }
.job + .job { margin-top: 2.4mm; }
.row { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; }
.row .period { margin-left: auto; }
.job h3, .proj b, .edu b { font-weight: 700; font-size: 10pt; color: var(--navy); }
.org { color: var(--muted); font-weight: 500; }
.period { font-family: 'JBM', monospace; font-size: 8pt; font-weight: 400; color: var(--accent); white-space: nowrap; }
ul { margin-top: 1.2mm; padding-left: 4mm; }
li { margin-top: .4mm; }
li::marker { color: var(--accent); }
.projects { list-style: none; padding: 0; margin: 0; }
.projects li + li { margin-top: 1.8mm; }
.proj { color: var(--muted); }
.proj b { font-size: 9.4pt; }
.meta { font-family: 'JBM', monospace; font-size: 7.8pt; color: var(--accent); white-space: nowrap; }
.meta a { text-decoration: underline; text-underline-offset: 1.5px; }
.skills { display: grid; grid-template-columns: 34mm 1fr; gap: .9mm 4mm; }
.skills dt { font-weight: 700; color: var(--navy); }
.skills dd { color: var(--muted); }
</style></head><body>
<header>
  <img src="${avatar}" alt="">
  <div>
    <h1>Jesus Soto</h1>
    <p class="role">${esc(d.role)} · ${esc(d.location)}</p>
    <p class="contact"><a href="mailto:${contact.email}">${contact.email}</a><span class="sep">·</span><a href="https://wa.me/584142176980">${contact.phone}</a><span class="sep">·</span><a href="https://${contact.github}">${contact.github}</a><span class="sep">·</span><a href="https://${contact.studio}">${contact.studio}</a></p>
  </div>
</header>
<main>
  <section><h2>${d.h.profile}</h2><p class="profile">${esc(d.profile)}</p></section>
  <section><h2>${d.h.exp}</h2>
    ${d.jobs.map((j) => `<div class="job">
      <h3 class="row"><span>${esc(j.role)} <span class="org">· ${esc(j.org)}${j.type ? ` · ${esc(j.type)}` : ''}</span></span><span class="period">${esc(j.period)}</span></h3>
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>`).join('')}
  </section>
  <section><h2>${d.h.projects}</h2>
    <ul class="projects">${d.projects.map((p) => `<li class="proj">
      <b>${esc(p.name)}</b> — ${esc(p.text)} <span class="meta">${esc(p.stack)}${p.url ? ` · <a href="https://${p.url}">${esc(p.url.replace(/\/$/, ''))}</a>` : ''}</span>
    </li>`).join('')}</ul>
  </section>
  <section><h2>${d.h.edu}</h2>
    <div class="row edu"><span><b>${esc(d.edu.degree)}</b> <span class="org">· ${esc(d.edu.school)}</span></span><span class="period">${esc(d.edu.status)}</span></div>
  </section>
  <section><h2>${d.h.skills}</h2>
    <dl class="skills">${d.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
  </section>
</main>
</body></html>`;
}

(async () => {
  const out = path.join(root, 'public/cv');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const lang of ['es', 'en']) {
    const file = path.join(__dirname, `cv-${lang}.html`);
    fs.writeFileSync(file, html(data[lang]));
    const page = await browser.newPage();
    await page.goto('file://' + file);
    await page.evaluate(() => document.fonts.ready);
    // Comprueba que el contenido cabe en una página
    const overflow = await page.evaluate(() => {
      const m = document.querySelector('main');
      return m.getBoundingClientRect().bottom - document.body.getBoundingClientRect().bottom;
    });
    if (overflow > -8) console.warn(`[${lang}] el contenido roza o pasa el final de la página (${overflow.toFixed(1)}px)`);
    await page.pdf({ path: path.join(out, `jesus-soto-cv-${lang}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(`[${lang}] ok · margen inferior libre: ${(-overflow).toFixed(0)}px`);
    await page.close();
  }
  await browser.close();
})();
