// Collage de fondo con capturas reales de todos los proyectos (assets/collage, 700 px, JPEG q70).
// Uso: <div class="collage" data-rows="4" data-per="6"></div>
const SHOTS = ['marfillabs-0','shiwca-1','blud-0','fcvet-0','implanmed-0','holy-mochi-0','alcamunero-0','dropgames-0','test-empanadas-0',
               'blud-1','fcvet-1','implanmed-1','holy-mochi-2','alcamunero-1','dropgames-1','marfillabs-2','shiwca-0'];
document.querySelectorAll('.collage').forEach(el => {
  const rows = +el.dataset.rows || 4, per = +el.dataset.per || 6;
  let k = +el.dataset.start || 0;
  for (let r = 0; r < rows; r++) {
    const row = document.createElement('div'); row.className = 'crow';
    for (let i = 0; i < per; i++) {
      const img = new Image(); img.src = 'assets/collage/' + SHOTS[k++ % SHOTS.length] + '.jpg'; img.alt = '';
      row.appendChild(img);
    }
    el.appendChild(row);
  }
});
