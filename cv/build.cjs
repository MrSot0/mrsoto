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
  phone: '+58 414-217-6981',
  github: 'github.com/MrSot0',
  studio: 'marfil-labs.com',
  portfolio: 'mrsoto.vercel.app',
};

const data = {
  es: {
    lang: 'es',
    title: 'Jesús Soto — CV',
    role: 'Desarrollador full stack · SEO · Software con IA',
    location: 'Zulia, Venezuela',
    h: { profile: 'Perfil', exp: 'Experiencia', projects: 'Proyectos seleccionados', edu: 'Educación', skills: 'Habilidades' },
    profile:
      'Estudiante de último año de Ingeniería Informática en la URBE, desarrollador full stack freelance y fundador de Marfil Labs. Diseño y desarrollo sitios con Astro, TypeScript y Tailwind que cargan rápido, aparecen en Google y resuelven problemas concretos del negocio. Complemento el desarrollo con auditorías SEO, campañas de Google Ads y software que integra IA.',
    jobs: [
      {
        role: 'Fundador · Desarrollador full stack y SEO', org: 'Marfil Labs', type: '', period: '2025–actualidad',
        bullets: [
          'Clientes: SHIWCA (web corporativa y Google Ads), Implanmed (landing, hoy en ampliación), Dra. Rocío Añez (E-Card; landing en desarrollo) y el Colegio Aplicación (periódico digital).',
          'SHIWCA: sitio corporativo en Astro desplegado en Cloudflare Workers, con PageSpeed móvil de 96 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO; Search Console: 5,39 mil impresiones en los últimos 28 días.',
          'Campaña de Google Ads para SHIWCA (23\u00a0nov\u00a0–\u00a01\u00a0dic\u00a02026): 412 clics y CTR de 9,35 % con 11,15 US$ de inversión (CPC medio de 0,03 US$).',
          'Auditorías SEO técnicas y on-page con Semrush y Google Search Console.',
        ],
      },
      {
        role: 'Desarrollador full stack', org: 'Proyectos propios y universitarios', type: '', period: '2025–actualidad',
        bullets: [
          'Proyectos propios y universitarios: BLUD (tesis), propuesta de sitio para la FCV-LUZ (en desarrollo), Holy Mochi (proyecto universitario) y DropGames, del diseño en Figma al despliegue en Cloudflare.',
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
      { name: 'SHIWCA', text: 'Cliente. Sitio corporativo de Sistemas Hidráulicos Wilko, C.A., empresa de ingeniería hidráulica del Zulia.', stack: 'Astro · Tailwind · Cloudflare', url: 'shiwca.online' },
      { name: 'BLUD', text: 'Proyecto de tesis. Red de donación de sangre en tiempo real: solicitudes urgentes, test de elegibilidad y mapa de centros.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Proyecto propio, en desarrollo. Propuesta de sitio multipágina para la Facultad de Ciencias Veterinarias de LUZ, con mapas interactivos.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Cliente. Landing con catálogo de implantes médicos y cotización; hoy en ampliación.', stack: 'Astro', url: 'mrsot0.github.io/implanmed/' },
      { name: 'Holy Mochi', text: 'Proyecto universitario. Landing de una marca de mochis, con ruleta interactiva y sistema de diseño documentado.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
    ],
    edu: { degree: 'Ingeniería Informática', school: 'URBE — Universidad Rafael Belloso Chacín', status: 'En curso · trimestre 11 de 12' },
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
    title: 'Jesús Soto — Résumé',
    role: 'Full stack developer · SEO · AI software',
    location: 'Zulia, Venezuela',
    h: { profile: 'Profile', exp: 'Experience', projects: 'Selected projects', edu: 'Education', skills: 'Skills' },
    profile:
      'Final-year Computer Engineering student at URBE, freelance full stack developer and founder of Marfil Labs. I design and build websites with Astro, TypeScript and Tailwind that load fast, show up on Google and solve concrete business problems. I also run SEO audits and Google Ads campaigns and build AI-powered software.',
    jobs: [
      {
        role: 'Founder · Full stack & SEO developer', org: 'Marfil Labs', type: '', period: '2025–present',
        bullets: [
          'Clients: SHIWCA (corporate website and Google Ads), Implanmed (landing page, now being expanded), Dr. Rocío Añez (digital card; landing page in progress) and Colegio Aplicación (school newspaper).',
          'SHIWCA: corporate website in Astro deployed on Cloudflare Workers, with a mobile PageSpeed score of 96 for performance and 100 for accessibility, best practices and SEO; Search Console: 5.39K impressions in the last 28 days.',
          'Google Ads campaign for SHIWCA (Nov\u00a023\u00a0–\u00a0Dec\u00a01,\u00a02026): 412 clicks and 9.35% CTR with US$11.15 spent (US$0.03 average CPC).',
          'Technical and on-page SEO audits with Semrush and Google Search Console.',
        ],
      },
      {
        role: 'Full stack developer', org: 'Personal and university projects', type: '', period: '2025–present',
        bullets: [
          'Personal and university projects: BLUD (thesis), a website proposal for FCV-LUZ (in progress), Holy Mochi (university project) and DropGames, from Figma design to deployment on Cloudflare.',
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
      { name: 'SHIWCA', text: 'Client. Corporate website for Sistemas Hidráulicos Wilko, C.A., a hydraulic engineering company in Zulia.', stack: 'Astro · Tailwind · Cloudflare', url: 'shiwca.online' },
      { name: 'BLUD', text: 'Thesis project. Real-time blood donation network: urgent requests, eligibility quiz and donation center map.', stack: 'Astro · Supabase', url: 'blud-alpha.vercel.app' },
      { name: 'FCV-LUZ', text: 'Personal project, in progress. Multi-page website proposal for the Faculty of Veterinary Sciences at LUZ, with interactive maps.', stack: 'Astro · TypeScript · Leaflet', url: 'fcvet.vercel.app' },
      { name: 'Implanmed', text: 'Client. Landing page with a medical implant catalog and quote requests; now being expanded.', stack: 'Astro', url: 'mrsot0.github.io/implanmed/' },
      { name: 'Holy Mochi', text: 'University project. Landing page for a mochi brand, with an interactive wheel and a documented design system.', stack: 'Astro · Tailwind · TypeScript', url: 'holy-mochi.vercel.app' },
    ],
    edu: { degree: 'Computer Engineering', school: 'URBE — Rafael Belloso Chacín University', status: 'In progress · term 11 of 12' },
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

const si = require('simple-icons');
const ic = (paths, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${paths}</svg>`;
const I = {
  mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${si.siWhatsapp.path}"/></svg>`,
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${si.siGithub.path}"/></svg>`,
  web: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
  pin: ic('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  brief: ic('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
  code: ic('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
  cap: ic('<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>'),
  layers: ic('<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>'),
  lang: ic('<path d="M4 5h9M8.5 3v2M6 5c1 4 4 7 7 8M11 5c-1 4-4 7-7 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>'),
  spark: ic('<path d="M12 3l2 5.5L19.5 10.5 14 12.5 12 18l-2-5.5L4.5 10.5 10 8.5z"/>'),
  chart: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  link: ic('<path d="M7 17 17 7M9 7h8v8"/>'),
};
const logo = (icon) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${icon.path}"/></svg>`;
const skillGroups = (lang) => [
  { label: { es: 'Lenguajes de programación', en: 'Programming languages' }, items: [['TypeScript', si.siTypescript], ['JavaScript', si.siJavascript], ['Python', si.siPython], ['Kotlin', si.siKotlin], ['HTML', si.siHtml5], ['CSS', si.siCss]] },
  { label: { es: 'Frontend, backend y móvil', en: 'Frontend, backend & mobile' }, items: [['Astro', si.siAstro], ['Tailwind CSS', si.siTailwindcss], ['Node.js', si.siNodedotjs], ['Jetpack Compose', si.siJetpackcompose || si.siAndroid]] },
  { label: { es: 'Bases de datos', en: 'Databases' }, items: [['MySQL', si.siMysql], ['PostgreSQL', si.siPostgresql], ['Supabase', si.siSupabase]] },
  { label: { es: 'SEO y marketing', en: 'SEO & marketing' }, items: [[lang === 'es' ? 'SEO técnico' : 'Technical SEO', null, I.chart], ['Google Ads', si.siGoogleads], ['Semrush', si.siSemrush], ['Search Console', si.siGooglesearchconsole], ['Analytics', si.siGoogleanalytics]] },
  { label: { es: 'Herramientas', en: 'Tools' }, items: [['Figma', si.siFigma], ['Git', si.siGit], ['GitHub', si.siGithub], ['Cloudflare', si.siCloudflare]] },
  { label: { es: 'IA', en: 'AI' }, items: [[lang === 'es' ? 'Integración de LLM' : 'LLM integration', null, I.spark], [lang === 'es' ? 'Automatizaciones' : 'Automations', null, I.spark]] },
].map((g) => ({ label: g.label[lang], items: g.items }));

const languages = {
  es: [['Español', 'Nativo', 5], ['Inglés', 'C1 · Avanzado', 4]],
  en: [['Spanish', 'Native', 5], ['English', 'C1 · Advanced', 4]],
};
const H = {
  es: { langs: 'Idiomas', progress: (c, t) => `Trimestre ${c} de ${t}` },
  en: { langs: 'Languages', progress: (c, t) => `Term ${c} of ${t}` },
};

function html(d) {
  const h2 = (icon, text) => `<h2><span class="hi">${icon}</span>${esc(text)}</h2>`;
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><meta name="author" content="Jesús Soto"><title>${esc(d.title)}</title>
<style>
${[400, 500, 700].map((w) => `@font-face { font-family: 'SG'; src: url('${font(`@fontsource/space-grotesk/files/space-grotesk-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
${[400, 500].map((w) => `@font-face { font-family: 'JBM'; src: url('${font(`@fontsource/jetbrains-mono/files/jetbrains-mono-latin-${w}-normal.woff2`)}') format('woff2'); font-weight: ${w}; }`).join('\n')}
@page { size: A4; margin: 0; }
:root { --ink: #05141f; --muted: #43525c; --navy: #003b5c; --accent: #0f6b99; --sky: #5cc8f0; --line: #c9dae7; --side: #eaf2f8; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'SG', system-ui, sans-serif; color: var(--ink); font-size: 8.8pt; line-height: 1.42; width: 210mm; height: 297mm; overflow: hidden; display: flex; flex-direction: column; }
a { color: inherit; text-decoration: none; }
svg { display: block; }

header { flex: none; background: var(--navy) radial-gradient(circle at 100% 0, transparent 30mm, rgb(92 200 240 / .22) 30.2mm, transparent 30.6mm, transparent 39mm, rgb(92 200 240 / .06) 39mm, transparent 48mm); color: #f1f4ef; padding: 8.5mm 12mm 7.5mm; display: flex; gap: 6.5mm; align-items: center; overflow: hidden; }
.photo { width: 25mm; height: 25mm; border-radius: 50%; padding: 1mm; background: linear-gradient(140deg, #5cc8f0, #0f6b99); flex: none; }
.photo img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: 50% 15%; display: block; }
h1 { font-size: 25pt; line-height: 1; letter-spacing: -0.01em; font-weight: 700; }
.role { margin-top: 1.8mm; font-size: 10.6pt; color: var(--sky); font-weight: 600; }
.contact { margin-top: 3mm; display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 1.4mm 5mm; font-size: 8pt; color: #dbe6ec; }
.contact span, .contact a { display: inline-flex; align-items: center; gap: 1.5mm; }
.contact svg { width: 3.4mm; height: 3.4mm; color: var(--sky); flex: none; }

.cols { flex: 1; display: grid; grid-template-columns: 1fr 64mm; min-height: 0; }
aside { background: var(--side); padding: 6.5mm 9mm 8mm 6mm; border-left: 1px solid var(--line); }
main { padding: 6.5mm 7mm 8mm 12mm; }
section + section { margin-top: 5mm; }
h2 { display: flex; align-items: center; gap: 2mm; font-size: 9pt; text-transform: uppercase; letter-spacing: .07em; color: var(--navy); font-weight: 700; margin-bottom: 2.6mm; }
h2::after { content: ''; flex: 1; height: 1px; background: var(--line); margin-left: 1mm; }
.hi { width: 5.6mm; height: 5.6mm; border-radius: 1.4mm; background: var(--navy); color: var(--sky); display: grid; place-items: center; flex: none; }
.hi svg { width: 3.4mm; height: 3.4mm; }

.profile { color: var(--muted); }

.timeline { background: linear-gradient(var(--accent), var(--line)) 1.1mm 2mm / 1.5px calc(100% - 3mm) no-repeat; }
.job { padding-left: 5mm; background: radial-gradient(circle, #fff 0 .7mm, var(--accent) .75mm 1.2mm, transparent 1.25mm) 0 .9mm / 2.6mm 2.6mm no-repeat; }
.job:first-child { background-image: radial-gradient(circle, var(--accent) 0 1.2mm, transparent 1.25mm); }
.job + .job { margin-top: 3mm; }
.job h3 { display: flex; justify-content: space-between; gap: 3mm; align-items: baseline; font-size: 9.8pt; color: var(--navy); font-weight: 700; }
.org { display: block; color: var(--accent); font-weight: 500; font-size: 8.6pt; }
.period { font-family: 'JBM', monospace; font-size: 7.8pt; font-weight: 500; color: var(--navy); background: #e3eef7; border-radius: 1mm; padding: .3mm 1.6mm; white-space: nowrap; }
ul { margin-top: 1mm; padding-left: 3.6mm; }
li { margin-top: .5mm; }
li::marker { color: var(--accent); }
b.k { color: var(--navy); }

.projects { list-style: none; padding: 0; display: grid; gap: 2mm; }
.proj { color: var(--muted); padding-left: 2.6mm; border-left: 2px solid var(--line); }
.proj b { color: var(--navy); font-size: 9.2pt; }
.meta { display: flex; flex-wrap: wrap; align-items: center; gap: 0 2.4mm; font-family: 'JBM', monospace; font-size: 7.6pt; color: var(--accent); margin-top: .3mm; }
.meta a { display: inline-flex; align-items: center; gap: .6mm; text-decoration: underline; text-underline-offset: 1.5px; }
.meta a svg { width: 2.6mm; height: 2.6mm; }

.group + .group { margin-top: 2.6mm; }
.group h3 { font-size: 7.6pt; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); font-weight: 700; margin-bottom: 1.2mm; }
.chips { display: flex; flex-wrap: wrap; gap: 1.2mm; list-style: none; padding: 0; margin: 0; }
.chips li { margin: 0; display: inline-flex; align-items: center; gap: 1.2mm; background: #fff; border: 1px solid var(--line); border-radius: 1.2mm; padding: .7mm 1.8mm; font-size: 8pt; color: var(--ink); }
.chips svg { width: 3.3mm; height: 3.3mm; color: var(--navy); flex: none; }

.langs { list-style: none; padding: 0; display: grid; gap: 1.8mm; }
.langs li { margin: 0; }
.langs .top { display: flex; justify-content: space-between; }
.langs b { color: var(--navy); }
.langs small { font-size: 7.8pt; color: var(--navy); }
.dots { display: flex; gap: 1mm; margin-top: .8mm; }
.dots i { flex: 1; height: 1.4mm; border-radius: 1mm; background: var(--line); }
.dots i.on { background: var(--accent); }

.edu b { color: var(--navy); font-size: 9.4pt; display: block; line-height: 1.25; }
.edu p { color: var(--muted); margin-top: .6mm; }
.edu .thesis b { display: inline; font-size: inherit; }
.bar { margin-top: 2mm; height: 1.6mm; border-radius: 1mm; background: var(--line); overflow: hidden; }
.bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--accent), var(--sky)); }
.edu small { display: block; margin-top: 1mm; font-family: 'JBM', monospace; font-size: 7.6pt; color: var(--accent); }
</style></head><body>
<header>
  <div class="photo"><img src="${avatar}" alt=""></div>
  <div>
    <h1>Jesús Soto</h1>
    <p class="role">${esc(d.role)}</p>
    <p class="contact">
      <span>${I.pin}${esc(d.location)}</span>
      <a href="mailto:${contact.email}">${I.mail}${contact.email}</a>
      <a href="https://wa.me/584142176981">${I.phone}${contact.phone}</a>
      <a href="https://${contact.portfolio}">${I.web}${contact.portfolio}</a>
      <a href="https://${contact.github}">${I.github}${contact.github}</a>
      <a href="https://${contact.studio}">${I.web}${contact.studio}</a>
    </p>
  </div>
</header>
<div class="cols">
<main>
  <section>${h2(I.user, d.h.profile)}<p class="profile">${esc(d.profile)}</p></section>
  <section>${h2(I.brief, d.h.exp)}
    <div class="timeline">${d.jobs.map((j) => `<div class="job">
      <h3><span>${esc(j.role)}<span class="org">${esc(j.org)}${j.type ? ` · ${esc(j.type)}` : ''}</span></span><span class="period">${esc(j.period)}</span></h3>
      <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>`).join('')}</div>
  </section>
  <section>${h2(I.code, d.h.projects)}
    <ul class="projects">${d.projects.map((p) => `<li class="proj">
      <b>${esc(p.name)}</b> — ${esc(p.text)}
      <span class="meta"><span>${esc(p.stack)}</span>${p.url ? `<a href="https://${p.url}">${esc(p.url.replace(/\/$/, ''))}${I.link}</a>` : ''}</span>
    </li>`).join('')}</ul>
  </section>
</main>
<aside>
  <section>${h2(I.layers, d.h.skills)}
    ${skillGroups(d.lang).map((g) => `<div class="group"><h3>${esc(g.label)}</h3><ul class="chips">${g.items.map(([n, icon, svg]) => `<li>${icon ? logo(icon) : svg}${esc(n)}</li>`).join('')}</ul></div>`).join('')}
  </section>
  <section>${h2(I.lang, H[d.lang].langs)}
    <ul class="langs">${languages[d.lang].map(([n, lvl, v]) => `<li><div class="top"><b>${n}</b><small>${lvl}</small></div><div class="dots" aria-hidden="true">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= v ? 'on' : ''}"></i>`).join('')}</div></li>`).join('')}</ul>
  </section>
  <section class="edu">${h2(I.cap, d.h.edu)}
    <b>${esc(d.edu.degree)}</b>
    <p>${esc(d.edu.school)}</p>
    <p class="thesis">${d.lang === 'es' ? 'Tesis' : 'Thesis'}: <b class="k">BLUD</b> — ${d.lang === 'es' ? 'red de donación de sangre en tiempo real' : 'real-time blood donation network'}</p>
    <div class="bar" aria-hidden="true"><i style="width:${(11 / 12) * 100}%"></i></div>
    <small>${esc(H[d.lang].progress(11, 12))} · ${d.lang === 'es' ? 'en curso' : 'in progress'}</small>
  </section>
</aside>
</div>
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
      const els = [...document.querySelectorAll('main > section:last-child, aside > section:last-child')];
      return Math.max(...els.map((e) => e.getBoundingClientRect().bottom)) - (document.body.getBoundingClientRect().bottom - 30);
    });
    if (overflow > -8) console.warn(`[${lang}] el contenido roza o pasa el final de la página (${overflow.toFixed(1)}px)`);
    await page.pdf({ path: path.join(out, `jesus-soto-cv-${lang}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(`[${lang}] ok · margen inferior libre: ${(-overflow).toFixed(0)}px`);
    await page.close();
  }
  await browser.close();
})();
