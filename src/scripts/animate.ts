// Animaciones de texto y de entrada por partes.
// - [data-split]: el texto se divide en palabras que suben una tras otra.
// - [data-stagger]: los hijos aparecen en cascada ("pop" = con escala).
// Se activan al entrar en pantalla (IntersectionObserver). Sin JS o con movimiento reducido, todo se ve normal.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  let i = 0;
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const p of parts) {
          if (!p) continue;
          if (/^\s+$/.test(p)) { frag.append(p); continue; }
          const w = document.createElement('span');
          w.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = p;
          inner.style.setProperty('--i', String(i++));
          w.append(inner);
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
});

document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((el) => {
  [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)));
});

const targets = document.querySelectorAll<HTMLElement>('[data-split], [data-stagger]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  targets.forEach((t) => t.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
  );
  targets.forEach((t) => io.observe(t));
}
export {};
