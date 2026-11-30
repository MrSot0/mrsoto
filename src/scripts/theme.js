// JavaScript puro: alterna modo oscuro/claro, lo recuerda y expone el estado.
const root = document.documentElement;
const btn = document.getElementById('theme-toggle');
btn?.setAttribute('aria-pressed', String(root.classList.contains('dark')));

btn?.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  btn.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});
