/* English translations of the portfolio content.
   Only text lives here; links, images and stack come from cv.ts. */
import type { Job, Project } from './cv';

export const profileEn = {
  role: 'Full stack developer · SEO · AI software',
  typed: [
    'build websites with Astro and TypeScript.',
    'audit and improve your site’s SEO.',
    'build custom websites as a freelancer.',
    'build online stores for your business.',
    'run Google Ads campaigns.',
    'build AI-powered software.',
  ],
  intro: 'Computer Engineering student (term 11 of 12), freelance full stack developer and founder of Marfil Labs.',
  statement:
    'I design and build websites that load fast, show up on Google and solve a real business problem. I do it through my studio, Marfil Labs, while I finish my Computer Engineering degree.',
  location: 'Zulia, Venezuela',
  whatsappText: 'Hi Jesús, I saw your portfolio and would like to talk about a project.',
};

export const servicesEn = [
  { title: 'Full stack', text: 'Websites and apps with Astro, TypeScript, Node.js and Supabase, from Figma to production.' },
  { title: 'SEO', text: 'Technical and on-page audits with a prioritized action plan.' },
  { title: 'Google Ads', text: 'Measurable search campaigns focused on conversions.' },
  { title: 'AI', text: 'Software and automations that integrate language models.' },
  { title: 'E-commerce', text: 'Online stores with catalog, cart and orders.' },
];

export const experienceEn: Pick<Job, 'role' | 'org' | 'type' | 'period' | 'bullets' | 'tags'>[] = [
  {
    role: 'Founder · Full stack & SEO developer',
    org: 'Marfil Labs',
    type: 'Freelance',
    period: '2025 — now',
    tags: ['Marfil Labs', 'SHIWCA', 'Implanmed', 'Dr. Rocío Añez', 'Colegio Aplicación'],
    bullets: [
      'Clients: SHIWCA (corporate website and Google Ads), Implanmed (landing page, now being expanded), Dr. Rocío Añez (digital card; landing page in progress) and Colegio Aplicación (school newspaper).',
      'Technical and on-page SEO audits with Semrush and Search Console.',
      'Google Ads campaigns and AI-assisted software development.',
    ],
  },
  {
    role: 'Full stack developer',
    org: 'Personal and university projects',
    type: 'Freelance',
    period: '2025 — now',
    tags: ['BLUD', 'FCV-LUZ', 'Holy Mochi', 'DropGames', 'Astro', 'Figma'],
    bullets: [
      'BLUD (thesis), a website proposal for FCV-LUZ (in progress), Holy Mochi (university project) and DropGames.',
      'From Figma design to deployment on Cloudflare.',
      'Landing pages, catalogs, online stores, content portals and institutional sites.',
    ],
  },
  {
    role: 'IT support',
    org: 'Computer lab · URBE',
    type: 'Part-time',
    period: '2025 — now',
    tags: ['Hardware', 'Operating systems', 'Networking', 'User support'],
    bullets: [
      'Maintenance of the lab’s computers and software.',
      'Installing and configuring systems for classes.',
      'Solving issues for students and faculty.',
    ],
  },
];

export const educationEn = {
  degree: 'Computer Engineering',
  school: 'Rafael Belloso Chacín University (URBE)',
  status: 'In progress · final year',
  thesis: 'Thesis: BLUD, a real-time blood donation network.',
};

export const projectsEn: Record<string, Pick<Project, 'kind' | 'summary' | 'details' | 'highlights'> & { title?: string; badge?: string }> = {
  'marfil-labs': {
    kind: 'My studio',
    summary: 'Engineering and web development studio.',
    details: 'My studio’s website: services, workflow and FAQ. It generates its own social media images at build time.',
    highlights: ['Open Graph images generated with Satori', 'Sitemap and technical SEO', 'Own brand and design'],
  },
  shiwca: {
    kind: 'Client · Corporate website',
    summary: 'Industrial, oil and marine hydraulic engineering.',
    details: 'Corporate website for Sistemas Hidráulicos Wilko, C.A., a hydraulic engineering company based in San Francisco, Zulia.',
    highlights: ['Deployed on Cloudflare Workers', 'In-browser PDF generation', 'Location with technical coordinates'],
  },
  blud: {
    kind: 'Thesis project',
    summary: 'Real-time blood donation network.',
    details: 'Connects volunteer donors with patients, blood banks and health centers in Maracaibo and San Francisco.',
    highlights: ['Real-time urgent requests', '20-question eligibility test', 'Donation center map and QR codes'],
  },
  'fcv-luz': {
    kind: 'Personal project', badge: 'In progress',
    summary: 'Website proposal for the Faculty of Veterinary Sciences at LUZ.',
    details: 'Personal, unofficial project still in progress: a multi-page website proposal for the Faculty of Veterinary Sciences at LUZ, with information for students, research and location.',
    highlights: ['Multi-page architecture', 'Interactive maps with Leaflet', 'TypeScript across the site'],
  },
  implanmed: {
    kind: 'Client · Medical catalog', badge: 'Being expanded',
    summary: 'Medical and surgical implants in Maracaibo.',
    details: 'Landing page with a catalog of spine, trauma and maxillofacial implants, services and a quote request form. Now being expanded.',
    highlights: ['Catalog by specialty', 'Quote request form', 'Direct contact via WhatsApp'],
  },
  'holy-mochi': {
    kind: 'University project',
    summary: 'Mochis that sting, mochis that dare.',
    details: 'University project: landing page for a brand of sweet and spicy mochis with challenges, with its own design system.',
    highlights: ['Interactive challenge wheel', 'Mobile payment section', 'Documented design system'],
  },
  alcamunero: {
    kind: 'Client · Digital newspaper',
    summary: 'Newspaper of Colegio Aplicación, Táchira.',
    details: 'Digital newspaper of U.E. Colegio Aplicación (Palo Gordo, Táchira), with news sections and an editorial front page.',
    highlights: ['Editorial front page by section', 'Institutional site in progress', 'SEO with sitemap'],
  },
  dropgames: {
    kind: 'Personal project · Content portal',
    summary: 'PC games, emulators and tutorials.',
    details: 'Download portal with categories, requirements and tutorials, monetized with ads.',
    highlights: ['Catalog by category', 'Light and dark mode', 'Ad monetization'],
  },
  'test-empanadas': {
    title: 'Which empanada are you?',
    kind: 'Interactive quiz',
    summary: '10 questions, 19 Venezuelan empanadas.',
    details: 'A quick personality quiz that tells you which of 19 Venezuelan empanadas you are.',
    highlights: ['10 questions, about 90 seconds', 'No frameworks', 'Built to be shared'],
  },
  staker: {
    kind: 'Android app',
    badge: 'Website coming soon',
    summary: 'YouTube, downloads and synced lyrics.',
    details: 'Android app to browse YouTube with your account, download music (MP3) and video, and play them with synced lyrics in Spanish and English.',
    highlights: ['Jetpack Compose and Material 3', 'Playback with libVLC', 'Lyrics translated with ML Kit'],
  },
};
