// TypeScript: header al hacer scroll, sección activa en el menú, modales de proyectos y "Descargar CV".
const header = document.getElementById('site-header');
const onScroll = () => header?.toggleAttribute('data-scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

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

// Proyectos: abrir/cerrar modal (Esc, botón "Cerrar" o clic fuera).
document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((btn) => {
  const dialog = document.getElementById(`dlg-${btn.dataset.open}`) as HTMLDialogElement | null;
  if (!dialog) return;
  btn.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
});

// Cerrar menú móvil al elegir una opción.
document.querySelectorAll<HTMLAnchorElement>('details nav a').forEach((a) =>
  a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
);

document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((btn) =>
  btn.addEventListener('click', () => window.print()),
);
