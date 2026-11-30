// JavaScript puro: alterna modo oscuro/claro y lo recuerda.
const root = document.documentElement;
const btn = document.getElementById('theme-toggle');

btn?.addEventListener('click', () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});
