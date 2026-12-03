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
      'Estudiante de Ingeniería Informática en la URBE (trimestre 11 de 12), desarrollador web freelance y fundador de Marfil Labs. Diseño y desarrollo sitios con Astro, TypeScript y Tailwind que cargan rápido, aparecen en Google y resuelven un problema concreto del negocio. Complemento el desarrollo con auditorías SEO, campañas de Google Ads y software apoyado en IA.',
    jobs: [
      {
        role: 'Fundador · Desarrollador frontend y SEO', org: 'Marfil Labs', type: 'Freelance', period: '2025 — actualidad',
        bullets: [
          'Sitios para empresas e instituciones del Zulia: SHIWCA, Implanmed, FCV-LUZ y BLUD.',
          'SHIWCA: sitio corporativo en Astro desplegado en Cloudflare Workers, con PageSpeed móvil de 96 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO. El sitio sumó 5,39 mil impresiones en Google en 28 días.',
          'Campaña de búsqueda en Google Ads para SHIWCA: 412 clics, CTR de 9,35 % y CPC medio de 0,03 US$ (23 nov – 1 dic 2026).',
          'Auditorías SEO técnicas y on-page con Semrush y Google Search Console.',
        ],
      },
      {
        role: 'Desarrollador web freelance', org: 'Proyectos independientes', type: 'Freelance', period: '2025 — actualidad',
        bullets: [
          'Sitios web a medida para clientes particulares y pequeños negocios, del diseño en Figma al despliegue en Cloudflare.',
          'Landings, catálogos, portales de contenido y sitios institucionales.',
        ],
      },
      {
        role: 'Soporte técnico', org: 'Laboratorio de computación, URBE', type: 'Medio tiempo', period: '2025 — actualidad',
        bullets: [
          'Mantenimiento de equipos y software del laboratorio; instalación y configuración de sistemas para las clases.',
          'Atención de incidencias de estudiantes y docentes.',
        ],
      },
    ],
    projects: [
      { name: 'BLUD', text: 'Red de donación de sangre en tiempo real: solicitudes urgentes, test de elegibilidad y mapa de centros.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Sitio multipágina de la Facultad de Ciencias Veterinarias de la Universidad del Zulia, con mapas interactivos.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Catálogo de implantes médicos y quirúrgicos con formulario de cotización.', stack: 'Astro', url: 'mrsot0.github.io/implanmed' },
      { name: 'Holy Mochi', text: 'Landing de marca con ruleta interactiva y sistema de diseño documentado.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
      { name: 'Staker', text: 'App Android para YouTube con descargas y letras sincronizadas en español e inglés.', stack: 'Kotlin · Jetpack Compose · libVLC · ML Kit', url: '' },
    ],
    edu: { degree: 'Ingeniería Informática', school: 'Universidad Rafael Belloso Chacín (URBE)', status: 'En curso · trimestre 11 de 12' },
    skills: [
      ['Lenguajes', 'TypeScript, JavaScript, Python, Kotlin, HTML, CSS'],
      ['Frontend y móvil', 'Astro, Tailwind CSS, Node.js, Android (Jetpack Compose)'],
      ['Bases de datos', 'MySQL, PostgreSQL, Supabase'],
      ['SEO y marketing', 'SEO técnico y on-page, Google Ads, Semrush, Search Console, Google Analytics'],
      ['Herramientas', 'Figma, Git, GitHub, Cloudflare'],
      ['IA', 'Integración de modelos de lenguaje, automatizaciones, desarrollo asistido por IA'],
    ],
  },
  en: {
    lang: 'en',
    title: 'Jesus Soto — Résumé',
    role: 'Frontend developer · SEO · AI software',
    location: 'Zulia, Venezuela',
    h: { profile: 'Profile', exp: 'Experience', projects: 'Selected projects', edu: 'Education', skills: 'Skills' },
    profile:
      'Computer Engineering student at URBE (term 11 of 12), freelance web developer and founder of Marfil Labs. I design and build websites with Astro, TypeScript and Tailwind that load fast, show up on Google and solve a real business problem. I complement development with SEO audits, Google Ads campaigns and AI-powered software.',
    jobs: [
      {
        role: 'Founder · Frontend & SEO developer', org: 'Marfil Labs', type: 'Freelance', period: '2025 — present',
        bullets: [
          'Websites for companies and institutions in Zulia: SHIWCA, Implanmed, FCV-LUZ and BLUD.',
          'SHIWCA: corporate website in Astro deployed on Cloudflare Workers, with a mobile PageSpeed score of 96 for performance and 100 for accessibility, best practices and SEO. The site earned 5.39K Google impressions in 28 days.',
          'Google Ads search campaign for SHIWCA: 412 clicks, 9.35% CTR and $0.03 average CPC (Nov 23 – Dec 1, 2026).',
          'Technical and on-page SEO audits with Semrush and Google Search Console.',
        ],
      },
      {
        role: 'Freelance web developer', org: 'Independent projects', type: 'Freelance', period: '2025 — present',
        bullets: [
          'Custom websites for individual clients and small businesses, from Figma design to deployment on Cloudflare.',
          'Landing pages, catalogs, content portals and institutional sites.',
        ],
      },
      {
        role: 'IT support', org: 'Computer lab, URBE', type: 'Part-time', period: '2025 — present',
        bullets: [
          'Maintenance of the lab’s computers and software; installing and configuring systems for classes.',
          'Solving issues for students and faculty.',
        ],
      },
    ],
    projects: [
      { name: 'BLUD', text: 'Real-time blood donation network: urgent requests, eligibility quiz and donation center map.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Multi-page website for the Faculty of Veterinary Sciences, University of Zulia, with interactive maps.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Catalog of medical and surgical implants with a quote request form.', stack: 'Astro', url: 'mrsot0.github.io/implanmed' },
      { name: 'Holy Mochi', text: 'Brand landing page with an interactive challenge wheel and a documented design system.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
      { name: 'Staker', text: 'Android app for YouTube with downloads and synced lyrics in Spanish and English.', stack: 'Kotlin · Jetpack Compose · libVLC · ML Kit', url: '' },
    ],
    edu: { degree: 'B.Sc. in Computer Engineering', school: 'Rafael Belloso Chacín University (URBE)', status: 'In progress · term 11 of 12' },
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, Kotlin, HTML, CSS'],
      ['Frontend & mobile', 'Astro, Tailwind CSS, Node.js, Android (Jetpack Compose)'],
      ['Databases', 'MySQL, PostgreSQL, Supabase'],
      ['SEO & marketing', 'Technical and on-page SEO, Google Ads, Semrush, Search Console, Google Analytics'],
      ['Tools', 'Figma, Git, GitHub, Cloudflare'],
      ['AI', 'LLM integration, automations, AI-assisted development'],
    ],
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function html(d) {
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${esc(d.title)}</title>
<style>
@font-face { font-family: 'SG'; src: url('${font('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')}') format('woff2'); font-weight: 300 700; }
@font-face { font-family: 'SG'; src: url('${font('@fontsource-variable/space-grotesk/files/space-grotesk-latin-ext-wght-normal.woff2')}') format('woff2'); font-weight: 300 700; unicode-range: U+0100-024F, U+1E00-1EFF, U+20A0-20CF; }
@font-face { font-family: 'JBM'; src: url('${font('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}') format('woff2'); font-weight: 100 800; }
@page { size: A4; margin: 0; }
:root { --ink: #05141f; --muted: #43525c; --navy: #003b5c; --accent: #0f6b99; --line: #c9dae7; --tint: #e6f0f8; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'SG', system-ui, sans-serif; color: var(--ink); font-size: 9pt; line-height: 1.38; width: 210mm; height: 297mm; overflow: hidden; }
a { color: inherit; text-decoration: none; }
header { background: var(--navy); color: #f1f4ef; padding: 9mm 14mm 7.5mm; display: flex; gap: 7mm; align-items: center; }
header img { width: 23mm; height: 23mm; border-radius: 50%; object-fit: cover; object-position: top; border: 2px solid #5cc8f0; flex: none; }
h1 { font-size: 24pt; line-height: 1; letter-spacing: -0.03em; font-weight: 700; }
.role { margin-top: 2mm; font-size: 11pt; color: #5cc8f0; font-weight: 600; }
.contact { margin-top: 3mm; font-family: 'JBM', monospace; font-size: 7.9pt; color: #d6e2e8; display: flex; flex-wrap: wrap; gap: 1mm 4.5mm; }
main { padding: 6mm 14mm 0; }
section + section { margin-top: 3.8mm; }
h2 { font-size: 8.4pt; text-transform: uppercase; letter-spacing: .12em; color: var(--accent); font-weight: 700; padding-bottom: 1.2mm; border-bottom: 1px solid var(--line); margin-bottom: 2.4mm; }
.profile { color: var(--muted); }
.job + .job { margin-top: 2.4mm; }
.row { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; }
.job h3, .proj b, .edu b { font-weight: 700; font-size: 10pt; color: var(--navy); }
.org { color: var(--muted); font-weight: 500; }
.period { font-family: 'JBM', monospace; font-size: 7.8pt; color: var(--accent); white-space: nowrap; }
ul { margin-top: 1.2mm; padding-left: 4mm; }
li { margin-top: .4mm; }
li::marker { color: var(--accent); }
.projects { display: grid; grid-template-columns: 1fr 1fr; gap: 2.2mm 7mm; }
.proj p { color: var(--muted); }
.meta { font-family: 'JBM', monospace; font-size: 7.4pt; color: var(--accent); margin-top: .5mm; }
.skills { display: grid; grid-template-columns: 34mm 1fr; gap: .9mm 4mm; }
.skills dt { font-weight: 700; color: var(--navy); }
.skills dd { color: var(--muted); }
</style></head><body>
<header>
  <img src="${avatar}" alt="">
  <div>
    <h1>Jesus Soto</h1>
    <p class="role">${esc(d.role)}</p>
    <p class="contact">
      <span>${esc(d.location)}</span>
      <a href="mailto:${contact.email}">${contact.email}</a>
      <a href="https://wa.me/584142176980">${contact.phone}</a>
      <a href="https://${contact.github}">${contact.github}</a>
      <a href="https://${contact.studio}">${contact.studio}</a>
    </p>
  </div>
</header>
<main>
  <section><h2>${d.h.profile}</h2><p class="profile">${esc(d.profile)}</p></section>
  <section><h2>${d.h.exp}</h2>
    ${d.jobs.map((j) => `<div class="job">
      <div class="row"><h3>${esc(j.role)} <span class="org">· ${esc(j.org)} · ${esc(j.type)}</span></h3><span class="period">${esc(j.period)}</span></div>
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>`).join('')}
  </section>
  <section><h2>${d.h.projects}</h2>
    <div class="projects">${d.projects.map((p) => `<div class="proj">
      <b>${esc(p.name)}</b><p>${esc(p.text)}</p>
      <p class="meta">${esc(p.stack)}${p.url ? ` · <a href="https://${p.url}">${esc(p.url)}</a>` : ''}</p>
    </div>`).join('')}</div>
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
