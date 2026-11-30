// Máquina de escribir del hero: "Hola, soy Jesus Soto" y luego frases que se escriben y borran.
// El texto completo ya está en el HTML (para SEO y lectores de pantalla); esto solo lo anima.
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function type(el: HTMLElement, text: string, base = 65) {
  for (let i = 1; i <= text.length; i++) {
    el.textContent = text.slice(0, i);
    await sleep(base + Math.random() * 45);
  }
}
async function erase(el: HTMLElement, speed = 28) {
  while (el.textContent) {
    el.textContent = el.textContent.slice(0, -1);
    await sleep(speed);
  }
}

async function run() {
  const segs = [...document.querySelectorAll<HTMLElement>('[data-seg]')];
  const rotate = document.querySelector<HTMLElement>('[data-rotate]');
  const caretH1 = document.querySelector<HTMLElement>('[data-caret="h1"]');
  const caretSub = document.querySelector<HTMLElement>('[data-caret="sub"]');
  if (!segs.length || !rotate) return;
  const phrases: string[] = JSON.parse(rotate.dataset.rotate ?? '[]');

  if (reduce) {
    segs.forEach((s) => (s.textContent = s.dataset.seg ?? ''));
    rotate.textContent = phrases[0] ?? '';
    return;
  }

  await sleep(400);
  for (const s of segs) await type(s, s.dataset.seg ?? '');
  await sleep(500);
  caretH1?.classList.add('invisible');
  caretSub?.classList.remove('hidden');

  for (let i = 0; ; i = (i + 1) % phrases.length) {
    await type(rotate, phrases[i], 45);
    await sleep(2200);
    await erase(rotate);
    await sleep(350);
  }
}
run();
