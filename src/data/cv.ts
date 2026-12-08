/* ─────────────────────────────────────────────────────────────
   Contenido del portafolio/CV. Edita aquí, no en los componentes.
   Las capturas viven en src/assets/shots/<nombre>-<n>.jpg
   ───────────────────────────────────────────────────────────── */
import type { SimpleIcon } from 'simple-icons';
import {
  siKotlin, siJavascript, siTypescript, siPython, siHtml5, siCss,
  siAstro, siTailwindcss, siNodedotjs, siAndroid, siMysql, siPostgresql, siSupabase,
  siFigma, siCloudflare, siGoogleads, siSemrush, siGooglesearchconsole, siGoogleanalytics, siGit, siGithub,
} from 'simple-icons';

export type SocialKind = 'github' | 'linkedin' | 'instagram' | 'whatsapp' | 'email';
export interface Social { kind: SocialKind; label: string; href: string }

export interface Job { role: string; org: string; type: string; period: string; icon: 'code' | 'web' | 'support'; bullets: string[]; tags: string[] }
export interface Tech { name: string; icon: SimpleIcon }

export interface Project {
  slug: string;
  title: string;
  kind: string;          // tipo de proyecto, se muestra sobre el título
  shot?: string;         // nombre de la captura (sin extensión). Sin captura → tarjeta tipográfica
  summary: string;       // una línea en la tarjeta
  details: string;       // párrafo en el modal
  highlights: string[];
  stack: string[];
  url?: string;
  repo?: string;
  badge?: string;
}

export const profile = {
  name: 'Jesús Soto',
  role: 'Desarrollador full stack · SEO · Software con IA',
  // Frases que se escriben en el hero, una tras otra
  typed: [
    'desarrollo sitios con Astro y TypeScript.',
    'audito y mejoro el SEO de tu web.',
    'hago webs a medida como freelance.',
    'creo tiendas en línea para tu negocio.',
    'gestiono campañas en Google Ads.',
    'construyo software con IA.',
  ],
  intro: 'Ingeniero informático en formación (trimestre 11 de 12), desarrollador full stack freelance y fundador de Marfil Labs.',
  statement:
    'Diseño y desarrollo sitios que cargan rápido, aparecen en Google y resuelven un problema concreto del negocio. Lo hago desde mi estudio, Marfil Labs, mientras termino Ingeniería Informática.',
  studio: { name: 'Marfil Labs', href: 'https://marfil-labs.com' },
  location: 'Zulia, Venezuela',
  email: 'mrsoto.dev@gmail.com',
  phone: '0414-217-6981',
  phoneIntl: '+584142176981',
  whatsapp: 'https://wa.me/584142176981?text=' + encodeURIComponent('Hola Jesús, vi tu portafolio y quiero hablar de un proyecto.'),
};

// Puntuaciones reales de este portafolio (Lighthouse 12, escritorio de pruebas, 2026-11-30).
// Vuelve a medir tras cambios grandes: npx lighthouse <url> --only-categories=performance,accessibility,best-practices,seo
export const lighthouse = { performance: 97, accessibility: 100, bestPractices: 100, seo: 100 };

export const socials: Social[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/MrSot0' },
  { kind: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
  { kind: 'instagram', label: 'Instagram', href: 'https://instagram.com/tu-usuario' },
  { kind: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/584142176981' },
  { kind: 'email', label: 'Correo', href: `mailto:${profile.email}` },
];

export const services = [
  { title: 'Full stack', text: 'Sitios y apps con Astro, TypeScript, Node.js y Supabase, de Figma a producción.' },
  { title: 'SEO', text: 'Auditorías técnicas y on-page con un plan priorizado.' },
  { title: 'Google Ads', text: 'Campañas de búsqueda medibles, orientadas a conversiones.' },
  { title: 'IA', text: 'Software y automatizaciones que integran modelos de lenguaje.' },
  { title: 'E-commerce', text: 'Tiendas en línea con catálogo, carrito y pedidos.' },
];

export const experience: Job[] = [
  {
    role: 'Fundador · Desarrollador full stack y SEO',
    org: 'Marfil Labs',
    type: 'Freelance',
    period: '2025 — hoy',
    icon: 'code',
    tags: ['Marfil Labs', 'SHIWCA', 'Implanmed', 'Dra. Rocío Añez', 'Colegio Aplicación'],
    bullets: [
      'Clientes: SHIWCA (web corporativa y Google Ads), Implanmed (landing, hoy en ampliación), la Dra. Rocío Añez (E-Card; landing en desarrollo) y el Colegio Aplicación (periódico digital).',
      'Auditorías SEO técnicas y on-page con Semrush y Search Console.',
      'Campañas de Google Ads y desarrollo de software apoyado en IA.',
    ],
  },
  {
    role: 'Desarrollador full stack',
    org: 'Proyectos propios y universitarios',
    type: 'Freelance',
    period: '2025 — hoy',
    icon: 'web',
    tags: ['BLUD', 'FCV-LUZ', 'Holy Mochi', 'DropGames', 'Astro', 'Figma'],
    bullets: [
      'BLUD (tesis), propuesta de sitio para la FCV-LUZ (en desarrollo), Holy Mochi (proyecto universitario) y DropGames.',
      'Del diseño en Figma al despliegue en Cloudflare.',
      'Landings, catálogos, tiendas en línea, portales de contenido y sitios institucionales.',
    ],
  },
  {
    role: 'Soporte técnico',
    org: 'Laboratorio de computación · URBE',
    type: 'Medio tiempo',
    period: '2025 — hoy',
    icon: 'support',
    tags: ['Hardware', 'Sistemas operativos', 'Redes', 'Atención a usuarios'],
    bullets: [
      'Mantenimiento de equipos y software del laboratorio.',
      'Instalación y configuración de sistemas para las clases.',
      'Atención de incidencias de estudiantes y docentes.',
    ],
  },
];

export const education = {
  degree: 'Ingeniería Informática',
  school: 'Universidad Rafael Belloso Chacín (URBE)',
  current: 11,
  total: 12,
  status: 'En curso · último año',
  thesis: 'Tesis: BLUD, red de donación de sangre en tiempo real.',
};

// Cursos y certificaciones. Añade los tuyos; la lista solo se muestra si tiene elementos.
// Ejemplo: { title: 'Google Ads Search', org: 'Google Skillshop', year: '2025' }
export const courses: { title: string; org: string; year: string }[] = [];

const t = (name: string, icon: SimpleIcon): Tech => ({ name, icon });
export const stack: Tech[] = [
  t('TypeScript', siTypescript), t('JavaScript', siJavascript), t('Python', siPython), t('Kotlin', siKotlin),
  t('HTML', siHtml5), t('CSS', siCss), t('Astro', siAstro), t('Tailwind', siTailwindcss),
  t('Node.js', siNodedotjs), t('Android', siAndroid), t('MySQL', siMysql), t('PostgreSQL', siPostgresql),
  t('Supabase', siSupabase), t('Figma', siFigma), t('Semrush', siSemrush), t('Google Ads', siGoogleads),
  t('Search Console', siGooglesearchconsole), t('Analytics', siGoogleanalytics), t('Cloudflare', siCloudflare), t('Git', siGit), t('GitHub', siGithub),
];

export const projects: Project[] = [
  {
    slug: 'marfil-labs', title: 'Marfil Labs', kind: 'Mi estudio', shot: 'marfillabs-0',
    summary: 'Estudio de ingeniería y desarrollo web.',
    details: 'El sitio de mi estudio: presenta servicios, proceso de trabajo y preguntas frecuentes. Genera sus propias imágenes para redes sociales al compilar.',
    highlights: ['Imágenes Open Graph generadas con Satori', 'Sitemap y SEO técnico', 'Diseño y marca propios'],
    stack: ['Astro', 'Tailwind', 'Satori'], url: 'https://marfil-labs.com',
  },
  {
    slug: 'shiwca', title: 'SHIWCA', kind: 'Cliente · Sitio corporativo', shot: 'shiwca-0',
    summary: 'Ingeniería hidráulica industrial, petrolera y marina.',
    details: 'Sitio corporativo de Sistemas Hidráulicos Wilko, C.A., empresa de ingeniería hidráulica con sede en San Francisco, Zulia.',
    highlights: ['Desplegado en Cloudflare Workers', 'Generación de PDF en el navegador', 'Ubicación con coordenadas técnicas'],
    stack: ['Astro', 'Tailwind', 'Cloudflare', 'jsPDF'], url: 'https://shiwca.online',
  },
  {
    slug: 'blud', title: 'BLUD', kind: 'Proyecto de tesis', shot: 'blud-0',
    summary: 'Red de donación de sangre en tiempo real.',
    details: 'Conecta donantes voluntarios con pacientes, bancos de sangre y centros de salud de Maracaibo y San Francisco.',
    highlights: ['Solicitudes urgentes en tiempo real', 'Test de elegibilidad de 20 preguntas', 'Mapa de centros de donación y códigos QR'],
    stack: ['Astro', 'Tailwind', 'Supabase', 'Vercel'], url: 'https://blud-alpha.vercel.app', repo: 'https://github.com/MrSot0/blud',
  },
  {
    slug: 'fcv-luz', title: 'FCV-LUZ', kind: 'Proyecto propio', badge: 'En desarrollo', shot: 'fcvet-0',
    summary: 'Propuesta de sitio para la Facultad de Ciencias Veterinarias de LUZ.',
    details: 'Proyecto propio, no oficial y aún en desarrollo: propuesta de sitio multipágina para la Facultad de Ciencias Veterinarias de LUZ, con información para estudiantes, investigación y ubicación.',
    highlights: ['Arquitectura multipágina', 'Mapas interactivos con Leaflet', 'TypeScript en todo el sitio'],
    stack: ['Astro', 'Tailwind', 'TypeScript', 'Leaflet'], url: 'https://fcvet.vercel.app',
  },
  {
    slug: 'implanmed', title: 'Implanmed', kind: 'Cliente · Catálogo médico', badge: 'En ampliación', shot: 'implanmed-0',
    summary: 'Implantes médicos y quirúrgicos en Maracaibo.',
    details: 'Landing con catálogo de implantes de columna, traumatología y maxilofacial, con servicios y formulario de presupuesto. Hoy se está ampliando.',
    highlights: ['Catálogo por especialidad', 'Formulario de cotización', 'Contacto directo por WhatsApp'],
    stack: ['Astro'], url: 'https://mrsot0.github.io/implanmed/', repo: 'https://github.com/MrSot0/implanmed',
  },
  {
    slug: 'holy-mochi', title: 'Holy Mochi', kind: 'Proyecto universitario', shot: 'holy-mochi-0',
    summary: 'Mochis que pican, mochis que retan.',
    details: 'Proyecto universitario: landing para una marca de mochis dulces y picantes con retos, con su propio sistema de diseño.',
    highlights: ['Ruleta del reto interactiva', 'Sección de pago móvil', 'Sistema de diseño documentado'],
    stack: ['Astro', 'Tailwind', 'TypeScript'], url: 'https://holy-mochi.vercel.app', repo: 'https://github.com/MrSot0/holy-mochi',
  },
  {
    slug: 'alcamunero', title: 'Alcamunero', kind: 'Cliente · Periódico digital', shot: 'alcamunero-0',
    summary: 'Periódico del Colegio Aplicación, Táchira.',
    details: 'Periódico digital de la U.E. Colegio Aplicación (Palo Gordo, Táchira), con secciones de noticias y portada editorial.',
    highlights: ['Portada editorial por secciones', 'Sitio institucional en preparación', 'SEO con sitemap'],
    stack: ['Astro', 'Tailwind'], url: 'https://alcamunero.vercel.app', repo: 'https://github.com/MrSot0/alcamunero',
  },
  {
    slug: 'dropgames', title: 'DropGames', kind: 'Proyecto propio · Portal de contenido', shot: 'dropgames-0',
    summary: 'Juegos para PC, emuladores y tutoriales.',
    details: 'Portal de descargas con categorías, requisitos y tutoriales, monetizado con publicidad.',
    highlights: ['Catálogo por categorías', 'Modo claro y oscuro', 'Monetización con anuncios'],
    stack: ['Astro'], url: 'https://mrsot0.github.io/dropgames/', repo: 'https://github.com/MrSot0/dropgames',
  },
  {
    slug: 'test-empanadas', title: '¿Qué empanada eres?', kind: 'Test interactivo', shot: 'test-empanadas-0',
    summary: '10 preguntas, 19 empanadas venezolanas.',
    details: 'Test de personalidad rápido que te dice cuál de las 19 empanadas venezolanas eres.',
    highlights: ['10 preguntas, unos 90 segundos', 'Sin frameworks', 'Pensado para compartir'],
    stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://mrsot0.github.io/test-empanadas/', repo: 'https://github.com/MrSot0/test-empanadas',
  },
  {
    slug: 'staker', title: 'Staker', kind: 'App Android', badge: 'Web en camino',
    summary: 'YouTube, descargas y letras sincronizadas.',
    details: 'App Android para navegar YouTube con tu cuenta, descargar música (MP3) y video, y reproducirlos con letras sincronizadas en español e inglés.',
    highlights: ['Jetpack Compose y Material 3', 'Reproducción con libVLC', 'Letras traducidas con ML Kit'],
    stack: ['Kotlin', 'Jetpack Compose', 'libVLC'],
  },
];
