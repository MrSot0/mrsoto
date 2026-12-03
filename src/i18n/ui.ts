// Textos de la interfaz por idioma + función para obtener el contenido traducido.
import * as es from '../data/cv';
import { profileEn, servicesEn, experienceEn, educationEn, projectsEn } from '../data/cv.en';

export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];
export const toLang = (l?: string): Lang => (l === 'en' ? 'en' : 'es');
export const homePath = (l: Lang) => (l === 'en' ? '/en/' : '/');

export const ui = {
  es: {
    nav: { about: 'Sobre mí', trajectory: 'Trayectoria', studies: 'Estudios', stack: 'Stack', projects: 'Proyectos', contact: 'Contacto' },
    navMain: 'Principal', navMobile: 'Menú móvil', openMenu: 'Abrir menú',
    themeDark: 'Tema oscuro', downloadCv: 'Descargar CV', skip: 'Saltar al contenido',
    switchTo: 'English', switchLabel: 'Ver el sitio en inglés',
    hello: 'Hola, soy', seeProjects: 'Ver proyectos',
    pauseBg: 'Pausar animación de fondo', bgNote: '// de fondo, proyectos reales:',
    aboutTitle: 'Sobre mí', published: (n: number) => `${n} sitios publicados · 1 año en soporte técnico universitario`, whatIDo: 'Qué hago',
    trajTitle: 'Trayectoria', trajLead: 'Dónde he trabajado y hacia dónde voy.', related: 'Relacionado',
    gradRole: 'Graduación', gradType: 'Próximo paso', term: 'Trimestre',
    gradText: (c: number, t: number) => `Voy por el trimestre ${c} de ${t}. El siguiente cierra la carrera.`,
    supportLog: ['revisar equipos del laboratorio', 'instalar software de la clase', 'atender incidencia: aula 3'], termsDone: 'trimestres cursados',
    studiesTitle: 'Estudios', now: 'hoy', completed: 'de la carrera completado', courses: 'Cursos y certificaciones',
    termOf: (c: number, t: number) => `Trimestre ${c} de ${t}`,
    projTitle: 'Proyectos', projLead: 'Sitios y apps que he diseñado y desarrollado para empresas, instituciones y marcas del Zulia.',
    details: 'Ver detalles', close: 'Cerrar', shotOf: 'Captura de', visit: 'Visitar', code: 'Código', newTab: '(se abre en una pestaña nueva)', newTabShort: '(pestaña nueva)',
    contactTitle: 'Contacto', contactLead: '¿Un sitio, una auditoría SEO, una campaña o software con IA? Cuéntame qué necesitas y te respondo pronto.',
    email: 'Correo', phone: 'Teléfono', name: 'Nombre', namePh: 'Tu nombre', emailPh: 'tu@correo.com',
    need: '¿Qué necesitas?', other: 'Otro', message: 'Mensaje', messagePh: 'Cuéntame sobre tu proyecto, plazos y presupuesto aproximado.',
    send: 'Enviar mensaje', subject: 'Nuevo mensaje desde el portafolio',
    bento: {
      seoAlt: 'Search Console de shiwca.online: 50 clics, 5,39 mil impresiones y posición media 22,5 en 28 días',
      adsProof: 'Campaña de SHIWCA · 23 nov – 1 dic 2026 · CTR 9,35 %',
      adsAlt: 'Google Ads de SHIWCA: 412 clics, 4,41 mil impresiones y CPC medio de 0,03 $',
      adAlt: 'Anuncio de búsqueda de Sistemas Hidráulicos Wilko C.A',
      psAlt: 'PageSpeed Insights móvil de shiwca.online: rendimiento 96, accesibilidad 100, recomendaciones 100 y SEO 100',
      seoProof: 'shiwca.online · Search Console (28 días) y PageSpeed móvil',
      flowTitle: 'Flujo de ejemplo en n8n: calificar leads con IA',
      flowNote: 'Flujo de ejemplo · n8n',
      flowNodes: { hook: 'Webhook', hookSub: 'formulario web', agent: 'AI Agent', agentSub: 'califica el lead', model: 'Modelo', memory: 'Memoria', tool: 'Sheets', ifn: 'If', ifSub: '¿calificado?', yes: 'WhatsApp', yesSub: 'avisar al equipo', no: 'Gmail', noSub: 'respuesta automática' },
      facts: (n: number) => [
        { n: `${n}`, l: 'sitios publicados' },
        { n: '11/12', l: 'trimestres de carrera' },
        { n: '1 año', l: 'en soporte técnico' },
      ],
    },
    quick: 'Accesos rápidos', toTop: 'Ir arriba', waLabel: 'Escríbeme por WhatsApp (pestaña nueva)', waTip: '¿Hablamos?',
  },
  en: {
    nav: { about: 'About', trajectory: 'Experience', studies: 'Education', stack: 'Stack', projects: 'Projects', contact: 'Contact' },
    navMain: 'Main', navMobile: 'Mobile menu', openMenu: 'Open menu',
    themeDark: 'Dark theme', downloadCv: 'Download CV', skip: 'Skip to content',
    switchTo: 'Español', switchLabel: 'Ver el sitio en español',
    hello: 'Hi, I’m', seeProjects: 'See projects',
    pauseBg: 'Pause background animation', bgNote: '// in the background, real projects:',
    aboutTitle: 'About me', published: (n: number) => `${n} live websites · 1 year in university IT support`, whatIDo: 'What I do',
    trajTitle: 'Experience', trajLead: 'Where I’ve worked and where I’m headed.', related: 'Related',
    gradRole: 'Graduation', gradType: 'Next step', term: 'Term',
    gradText: (c: number, t: number) => `I’m in term ${c} of ${t}. The next one completes the degree.`,
    supportLog: ['check lab computers', 'install software for class', 'handle ticket: room 3'], termsDone: 'terms completed',
    studiesTitle: 'Education', now: 'now', completed: 'of the degree completed', courses: 'Courses and certifications',
    termOf: (c: number, t: number) => `Term ${c} of ${t}`,
    projTitle: 'Projects', projLead: 'Websites and apps I’ve designed and built for companies, institutions and brands in Zulia, Venezuela.',
    details: 'View details', close: 'Close', shotOf: 'Screenshot of', visit: 'Visit', code: 'Code', newTab: '(opens in a new tab)', newTabShort: '(new tab)',
    contactTitle: 'Contact', contactLead: 'A website, an SEO audit, an ad campaign or AI software? Tell me what you need and I’ll get back to you soon.',
    email: 'Email', phone: 'Phone', name: 'Name', namePh: 'Your name', emailPh: 'you@email.com',
    need: 'What do you need?', other: 'Other', message: 'Message', messagePh: 'Tell me about your project, timeline and approximate budget.',
    send: 'Send message', subject: 'New message from the portfolio',
    bento: {
      seoAlt: 'Search Console for shiwca.online: 50 clicks, 5.39K impressions and average position 22.5 in 28 days',
      adsProof: 'SHIWCA campaign · Nov 23 – Dec 1, 2026 · 9.35% CTR',
      adsAlt: 'Google Ads for SHIWCA: 412 clicks, 4.41K impressions and $0.03 average CPC',
      adAlt: 'Search ad for Sistemas Hidráulicos Wilko C.A',
      psAlt: 'PageSpeed Insights mobile for shiwca.online: performance 96, accessibility 100, best practices 100 and SEO 100',
      seoProof: 'shiwca.online · Search Console (28 days) and mobile PageSpeed',
      flowTitle: 'Example n8n workflow: qualifying leads with AI',
      flowNote: 'Example workflow · n8n',
      flowNodes: { hook: 'Webhook', hookSub: 'web form', agent: 'AI Agent', agentSub: 'qualifies the lead', model: 'Model', memory: 'Memory', tool: 'Sheets', ifn: 'If', ifSub: 'qualified?', yes: 'WhatsApp', yesSub: 'notify the team', no: 'Gmail', noSub: 'auto-reply' },
      facts: (n: number) => [
        { n: `${n}`, l: 'live websites' },
        { n: '11/12', l: 'terms completed' },
        { n: '1 year', l: 'in IT support' },
      ],
    },
    quick: 'Quick actions', toTop: 'Back to top', waLabel: 'Message me on WhatsApp (new tab)', waTip: 'Let’s talk?',
  },
} as const;

/** Contenido del CV en el idioma pedido (inglés = textos de cv.en.ts sobre los datos de cv.ts). */
export function getCV(lang: Lang) {
  if (lang === 'es') return { ...es };
  const profile = {
    ...es.profile,
    ...profileEn,
    whatsapp: 'https://wa.me/584142176980?text=' + encodeURIComponent(profileEn.whatsappText),
  };
  return {
    ...es,
    profile,
    socials: es.socials.map((s) => (s.kind === 'email' ? { ...s, label: 'Email' } : s)),
    services: servicesEn,
    experience: es.experience.map((j, i) => ({ ...j, ...experienceEn[i] })),
    education: { ...es.education, ...educationEn },
    projects: es.projects.map((p) => ({ ...p, ...projectsEn[p.slug] })),
  };
}

export function useI18n(locale: string | undefined) {
  const lang = toLang(locale);
  return { lang, t: ui[lang], cv: getCV(lang) };
}
