// Header al hacer scroll, sección activa, modales con View Transitions y "Descargar CV".
const header = document.getElementById('site-header');
const onScroll = () => header?.toggleAttribute('data-scrolled', window.scrollY > window.innerHeight * 0.85);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const byId = new Map<string, HTMLAnchorElement>();
links.forEach((a) => byId.set(a.hash.slice(1), a));
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(e.target.id)?.setAttribute('aria-current', 'true');
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
document.querySelectorAll<HTMLElement>('section[id]').forEach((s) => observer.observe(s));

// ── Proyectos: la imagen "viaja" de la tarjeta al modal (View Transitions API) ──
type VTDocument = Document & { startViewTransition?: (cb: () => void) => unknown };
const vt = (cb: () => void) => {
  const d = document as VTDocument;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (d.startViewTransition && !reduce) d.startViewTransition(cb);
  else cb();
};
const NAME = 'project-media';

document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((btn) => {
  const dialog = document.getElementById(`dlg-${btn.dataset.open}`) as HTMLDialogElement | null;
  if (!dialog) return;
  const from = btn.querySelector<HTMLElement>('[data-media]');
  const to = dialog.querySelector<HTMLElement>('[data-media]');

  btn.addEventListener('click', () => {
    if (from) from.style.viewTransitionName = NAME;
    vt(() => {
      if (from) from.style.viewTransitionName = '';
      if (to) to.style.viewTransitionName = NAME;
      dialog.showModal();
    });
  });

  const close = () =>
    vt(() => {
      if (to) to.style.viewTransitionName = '';
      dialog.close();
      if (from) from.style.viewTransitionName = NAME;
    });
  dialog.addEventListener('close', () => { if (from) setTimeout(() => (from.style.viewTransitionName = ''), 500); });
  dialog.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
});

document.querySelectorAll<HTMLAnchorElement>('details nav a').forEach((a) =>
  a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
);
document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));
