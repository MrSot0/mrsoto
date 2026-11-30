/* ─────────────────────────────────────────────────────────────
   Todo el contenido del portafolio/CV vive aquí.
   Edita textos, fechas y enlaces sin tocar los componentes.
   ───────────────────────────────────────────────────────────── */

export interface Link { label: string; href: string }

export interface Service {
  code: string;
  title: string;
  description: string;
  tools: string[];
}

export interface Job {
  role: string;
  company: string;
  type: 'Freelance' | 'Part-time' | 'Full-time';
  period: string;
  current: boolean;
  bullets: string[];
}

export interface SkillGroup { label: string; items: string[] }

export interface Project {
  title: string;
  category: 'Frontend' | 'SEO' | 'IA' | 'Mobile';
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
}

export const profile = {
  name: 'Mr Soto',
  initials: 'MS',
  role: 'Desarrollador Frontend · SEO · Software con IA',
  headline: 'Ingeniero Informático en formación que construye sitios rápidos, los posiciona en buscadores y los potencia con IA.',
  summary:
    'Estudiante de Ingeniería Informática en el último año de la carrera (trimestre 11 de 12). Desde hace un año trabajo como desarrollador frontend freelance, creando sitios con Astro, TypeScript y Tailwind, realizando auditorías SEO y gestionando campañas en Google Ads. En paralelo, doy soporte técnico part-time en el laboratorio de computación de mi universidad.',
  location: 'Tu ciudad, País',
  email: 'tucorreo@ejemplo.com',
  available: true,
  links: [
    { label: 'GitHub', href: 'https://github.com/MrSot0' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
  ] satisfies Link[],
};

export const stats = [
  { value: '11/12', label: 'Trimestres cursados' },
  { value: '1+', label: 'Año freelance' },
  { value: '1', label: 'Año en soporte técnico' },
];

export const services: Service[] = [
  {
    code: 'FE',
    title: 'Desarrollo Frontend',
    description: 'Sitios y landing pages rápidas, accesibles y responsive, desde el diseño en Figma hasta producción.',
    tools: ['Astro', 'TypeScript', 'Tailwind'],
  },
  {
    code: 'AI',
    title: 'Software con IA',
    description: 'Aplicaciones y automatizaciones que integran modelos de lenguaje para resolver problemas reales.',
    tools: ['Python', 'APIs de LLM', 'TypeScript'],
  },
  {
    code: 'SEO',
    title: 'Auditoría SEO',
    description: 'Auditorías técnicas y on-page: rendimiento, indexación, estructura y contenido, con un plan de acción priorizado.',
    tools: ['Semrush', 'Search Console', 'Lighthouse'],
  },
  {
    code: 'ADS',
    title: 'Google Ads / SEM',
    description: 'Configuración, optimización y medición de campañas de búsqueda orientadas a conversiones.',
    tools: ['Google Ads', 'GA4', 'Tag Manager'],
  },
];

export const experience: Job[] = [
  {
    role: 'Desarrollador Frontend & Consultor SEO',
    company: 'Independiente',
    type: 'Freelance',
    period: '2025 — Actual',
    current: true,
    bullets: [
      'Desarrollo de sitios web con Astro, TypeScript y Tailwind CSS a partir de diseños en Figma.',
      'Auditorías SEO técnicas y on-page con Semrush, con informes y recomendaciones priorizadas.',
      'Gestión y optimización de campañas de Google Ads.',
      'Desarrollo de software y automatizaciones apoyadas en inteligencia artificial.',
    ],
  },
  {
    role: 'Soporte Técnico',
    company: 'Laboratorio de Computación · Universidad',
    type: 'Part-time',
    period: '2025 — Actual',
    current: true,
    bullets: [
      'Mantenimiento preventivo y correctivo de equipos y software del laboratorio.',
      'Instalación y configuración de sistemas operativos y herramientas para las clases.',
      'Atención y resolución de incidencias de estudiantes y docentes.',
    ],
  },
];

export const education = {
  degree: 'Ingeniería Informática',
  school: 'Nombre de tu Universidad',
  period: 'En curso',
  current: 11,
  total: 12,
};

export const skills: SkillGroup[] = [
  { label: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'Kotlin', 'HTML', 'CSS'] },
  { label: 'Frontend', items: ['Astro', 'Tailwind CSS', 'Diseño responsive', 'Accesibilidad'] },
  { label: 'Bases de datos', items: ['MySQL', 'PostgreSQL', 'SQL'] },
  { label: 'Diseño', items: ['Figma', 'UI / UX', 'Prototipado'] },
  { label: 'SEO & Marketing', items: ['Semrush', 'Google Ads', 'Search Console', 'Google Analytics 4', 'Lighthouse'] },
  { label: 'IA', items: ['Integración de LLMs', 'Prompt engineering', 'Desarrollo asistido por IA'] },
  { label: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Soporte de hardware y redes'] },
];

export const projects: Project[] = [
  {
    title: 'Sitio web para cliente',
    category: 'Frontend',
    description: 'Describe el problema, tu solución y un resultado medible (p. ej. "Lighthouse 98").',
    stack: ['Astro', 'Tailwind', 'TypeScript'],
    url: '#',
  },
  {
    title: 'Auditoría SEO',
    category: 'SEO',
    description: 'Resumen de una auditoría: qué encontraste y qué mejoró tras aplicar los cambios.',
    stack: ['Semrush', 'Search Console'],
  },
  {
    title: 'Herramienta con IA',
    category: 'IA',
    description: 'Una app o automatización que usa modelos de lenguaje. Qué hace y para quién.',
    stack: ['Python', 'LLM API'],
    repo: '#',
  },
  {
    title: 'App Android',
    category: 'Mobile',
    description: 'Proyecto de la carrera o personal hecho con Kotlin.',
    stack: ['Kotlin', 'Android'],
    repo: '#',
  },
];
