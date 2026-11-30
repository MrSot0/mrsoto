// TypeScript: resalta en el menú la sección visible y gestiona el botón "Descargar CV".
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const byId = new Map<string, HTMLAnchorElement>();
links.forEach((a) => byId.set(a.hash.slice(1), a));

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll<HTMLElement>('section[id]').forEach((s) => observer.observe(s));

document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((btn) =>
  btn.addEventListener('click', () => window.print()),
);
