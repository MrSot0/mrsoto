export interface Project {
  title: string;
  description: string;
  tags: string[];
  url?: string;
  repo?: string;
}

export const profile = {
  name: 'Mr Soto',
  role: 'Desarrollador Web',
  tagline: 'Construyo experiencias web rápidas, accesibles y bien diseñadas.',
  about:
    'Soy desarrollador apasionado por crear productos útiles. Trabajo con TypeScript, Astro y herramientas modernas del ecosistema web. Edita este texto con tu historia.',
  email: 'tucorreo@ejemplo.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/MrSot0' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
  ],
};

export const skills: string[] = [
  'TypeScript', 'JavaScript', 'Astro', 'Tailwind CSS', 'Node.js', 'Git',
];

export const projects: Project[] = [
  {
    title: 'Proyecto uno',
    description: 'Describe aquí qué problema resuelve y tu rol.',
    tags: ['Astro', 'TypeScript'],
    url: '#',
  },
  {
    title: 'Proyecto dos',
    description: 'Otra descripción breve de un proyecto destacado.',
    tags: ['Tailwind', 'JavaScript'],
    repo: '#',
  },
  {
    title: 'Proyecto tres',
    description: 'Un tercer proyecto para completar la cuadrícula.',
    tags: ['Node.js', 'TypeScript'],
    url: '#',
  },
];
