/* ─────────────────────────────────────────────────────────────
   Todo el contenido del portafolio/CV vive aquí.
   Edita textos, fechas, enlaces e imágenes sin tocar componentes.
   Imágenes: colócalas en /public y referencia su ruta.
   ───────────────────────────────────────────────────────────── */
import type { SimpleIcon } from 'simple-icons';
import {
  siKotlin, siJavascript, siTypescript, siPython, siHtml5, siCss,
  siAstro, siTailwindcss, siNodedotjs, siAndroid,
  siMysql, siPostgresql,
  siFigma,
  siGoogleads, siSemrush, siGooglesearchconsole, siGoogleanalytics, siGoogletagmanager, siLighthouse,
  siGit, siGithub, siClaude,
} from 'simple-icons';

export type SocialKind = 'github' | 'linkedin' | 'instagram' | 'whatsapp' | 'email';
export interface Social { kind: SocialKind; label: string; href: string }

export interface Job {
  role: string;
  company: string;
  type: 'Freelance' | 'Part-time' | 'Full-time';
  period: string;
  bullets: string[];
}

export interface Tech { name: string; icon: SimpleIcon }
export interface SkillGroup { label: string; items: Tech[] }

export interface Project {
  slug: string;
  title: string;
  category: 'Frontend' | 'SEO' | 'IA' | 'Mobile';
  image: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  url?: string;
  repo?: string;
}

export const profile = {
  name: 'Mr Soto',
  firstName: 'Mr',
  lastName: 'Soto',
  initials: 'MS',
  avatar: '/avatar.svg', // ← reemplaza por /avatar.jpg con tu foto
  role: 'Desarrollador Frontend · SEO · Software con IA',
  headline: 'Ingeniero Informático en formación que construye sitios rápidos, los posiciona en buscadores y los potencia con IA.',
  summary:
    'Estudiante de Ingeniería Informática en el último año de la carrera (trimestre 11 de 12). Desde hace un año trabajo como desarrollador frontend freelance, creando sitios con Astro, TypeScript y Tailwind, realizando auditorías SEO y gestionando campañas en Google Ads. En paralelo, doy soporte técnico part-time en el laboratorio de computación de mi universidad.',
  location: 'Tu ciudad, País',
  email: 'tucorreo@ejemplo.com',
  available: true,
};

export const socials: Social[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/MrSot0' },
  { kind: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
  { kind: 'instagram', label: 'Instagram', href: 'https://instagram.com/tu-usuario' },
  { kind: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/00000000000' },
  { kind: 'email', label: 'Email', href: `mailto:${profile.email}` },
];

export const stats = [
  { value: '11/12', label: 'Trimestres cursados' },
  { value: '1+', label: 'Año freelance' },
  { value: '1', label: 'Año en soporte técnico' },
];

export const services = [
  { title: 'Desarrollo Frontend', description: 'Sitios rápidos, accesibles y responsive, de Figma a producción.' },
  { title: 'Software con IA', description: 'Apps y automatizaciones que integran modelos de lenguaje.' },
  { title: 'Auditoría SEO', description: 'Auditorías técnicas y on-page con un plan de acción priorizado.' },
  { title: 'Google Ads / SEM', description: 'Campañas de búsqueda medibles y orientadas a conversiones.' },
];

export const experience: Job[] = [
  {
    role: 'Desarrollador Frontend & Consultor SEO',
    company: 'Independiente',
    type: 'Freelance',
    period: '2025 — Actual',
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
  current: 11,
  total: 12,
};

const t = (name: string, icon: SimpleIcon): Tech => ({ name, icon });

export const skills: SkillGroup[] = [
  { label: 'Lenguajes', items: [t('TypeScript', siTypescript), t('JavaScript', siJavascript), t('Python', siPython), t('Kotlin', siKotlin), t('HTML', siHtml5), t('CSS', siCss)] },
  { label: 'Frontend & Mobile', items: [t('Astro', siAstro), t('Tailwind CSS', siTailwindcss), t('Node.js', siNodedotjs), t('Android', siAndroid)] },
  { label: 'Bases de datos', items: [t('MySQL', siMysql), t('PostgreSQL', siPostgresql)] },
  { label: 'Diseño', items: [t('Figma', siFigma)] },
  { label: 'SEO & Marketing', items: [t('Semrush', siSemrush), t('Google Ads', siGoogleads), t('Search Console', siGooglesearchconsole), t('Analytics 4', siGoogleanalytics), t('Tag Manager', siGoogletagmanager), t('Lighthouse', siLighthouse)] },
  { label: 'IA & Herramientas', items: [t('IA / LLMs', siClaude), t('Git', siGit), t('GitHub', siGithub)] },
];

export const projects: Project[] = [
  {
    slug: 'sitio-cliente',
    title: 'Sitio web para cliente',
    category: 'Frontend',
    image: '/projects/frontend.svg',
    summary: 'Sitio corporativo rápido y optimizado para buscadores, construido desde un diseño en Figma.',
    details: 'Describe aquí el contexto del cliente, el problema que tenía y cómo lo resolviste. Añade decisiones técnicas importantes y el resultado final.',
    highlights: ['Lighthouse 95+ en todas las categorías', 'Diseño responsive desde Figma', 'SEO técnico desde el primer día'],
    stack: ['Astro', 'TypeScript', 'Tailwind'],
    url: '#',
  },
  {
    slug: 'auditoria-seo',
    title: 'Auditoría SEO',
    category: 'SEO',
    image: '/projects/seo.svg',
    summary: 'Auditoría técnica y on-page con un plan de mejoras priorizado por impacto.',
    details: 'Explica el estado inicial del sitio, los problemas encontrados (indexación, rendimiento, contenido) y las mejoras obtenidas tras aplicar los cambios.',
    highlights: ['Diagnóstico de indexación y rastreo', 'Optimización de Core Web Vitals', 'Informe con acciones priorizadas'],
    stack: ['Semrush', 'Search Console', 'Lighthouse'],
  },
  {
    slug: 'herramienta-ia',
    title: 'Herramienta con IA',
    category: 'IA',
    image: '/projects/ia.svg',
    summary: 'Aplicación que usa modelos de lenguaje para automatizar una tarea repetitiva.',
    details: 'Cuenta qué hace la herramienta, para quién es y cómo integra la IA. Menciona cuánto tiempo ahorra o qué mejora aporta.',
    highlights: ['Integración con API de LLM', 'Automatización de flujo de trabajo', 'Interfaz simple para usuarios no técnicos'],
    stack: ['Python', 'LLM API', 'PostgreSQL'],
    repo: '#',
  },
  {
    slug: 'app-android',
    title: 'App Android',
    category: 'Mobile',
    image: '/projects/mobile.svg',
    summary: 'Aplicación móvil nativa desarrollada en Kotlin como proyecto de la carrera.',
    details: 'Describe el objetivo de la app, sus pantallas principales y lo que aprendiste construyéndola.',
    highlights: ['Kotlin nativo', 'Persistencia de datos local', 'Interfaz con Material Design'],
    stack: ['Kotlin', 'Android', 'MySQL'],
    repo: '#',
  },
];
