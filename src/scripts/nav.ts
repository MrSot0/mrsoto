const EN = document.documentElement.lang === 'en';
const T = EN
  ? { open: 'Open menu', close: 'Close menu', pause: 'Pause background animation', resume: 'Resume background animation',
      sending: 'Sending…', ok: 'Thanks! Your message arrived. I’ll reply soon.', fail: 'Couldn’t send it. Message me on WhatsApp or by email.' }
  : { open: 'Abrir menú', close: 'Cerrar menú', pause: 'Pausar animación de fondo', resume: 'Reanudar animación de fondo',
      sending: 'Enviando…', ok: '¡Gracias! Tu mensaje llegó. Te respondo pronto.', fail: 'No se pudo enviar. Escríbeme por WhatsApp o a mi correo.' };

// Header al hacer scroll, sección activa, modales con View Transitions y "Descargar CV".
const header = document.getElementById('site-header');
const toTop = document.getElementById('to-top');
let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  const past = y > window.innerHeight * 0.85;
  header?.toggleAttribute('data-scrolled', past);
  // Se oculta al bajar y reaparece al subir (nunca con el menú abierto o con foco dentro)
  if (Math.abs(y - lastY) > 6) {
    const busy = !!header?.querySelector('details[open]') || !!header?.contains(document.activeElement);
    header?.toggleAttribute('data-hidden', y > lastY && y > 160 && !busy);
    lastY = y;
  }
  toTop?.toggleAttribute('data-hidden', !past);
  toTop?.setAttribute('tabindex', past ? '0' : '-1');
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
header?.addEventListener('focusin', () => header.removeAttribute('data-hidden'));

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

// Menú móvil: Esc, clic fuera y salida del foco lo cierran; la etiqueta refleja el estado.
const menu = document.querySelector<HTMLDetailsElement>('header details');
if (menu) {
  const summary = menu.querySelector('summary')!;
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); } });
  menu.addEventListener('focusout', (e) => { if (!menu.contains(e.relatedTarget as Node)) menu.open = false; });
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; });
  menu.addEventListener('toggle', () => summary.setAttribute('aria-label', menu.open ? T.close : T.open));
}

// Pausar/reanudar el collage del hero (WCAG 2.2.2).
const toggle = document.getElementById('collage-toggle');
toggle?.addEventListener('click', () => {
  const paused = toggle.getAttribute('aria-pressed') !== 'true';
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.setAttribute('aria-label', paused ? T.resume : T.pause);
  document.getElementById('inicio')?.classList.toggle('paused', paused);
});

document.querySelectorAll<HTMLAnchorElement>('details nav a').forEach((a) =>
  a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
);
document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

// Formulario de contacto: envío con fetch a FormSubmit; sin JS funciona como POST normal.
const form = document.getElementById('contact-form') as HTMLFormElement | null;
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const say = (msg: string, ok: boolean) => {
    status.textContent = msg;
    status.className = `min-h-6 text-sm font-medium ${ok ? 'text-accent' : 'text-red-600 dark:text-red-400'}`;
  };
  button.disabled = true;
  say(T.sending, true);
  try {
    const res = await fetch(form.dataset.endpoint!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Error');
    form.reset();
    say(T.ok, true);
  } catch {
    say(T.fail, false);
  } finally {
    button.disabled = false;
  }
});
