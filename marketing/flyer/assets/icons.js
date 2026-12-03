// Iconos de servicios: trazo fino, dibujados a mano en una retícula de 24 (sin librerías de stock).
// Uso: <i class="ico" data-icon="web"></i>
const ICO = {
  web:   '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9h18"/><path d="M6 6.8h.01M8.2 6.8h.01"/><path d="M7 13h6M7 16h4"/>',
  store: '<path d="M4.5 8.5h15l-1.2 11H5.7z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/><path d="M9.5 13h5"/>',
  seo:   '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3 21 21"/><path d="M7.5 12.5l2-2.2 1.8 1.4 2.3-3"/>',
  ads:   '<path d="M9.5 9.5 20 13.6l-4.6 1.6-1.7 4.6z"/><path d="M4 4l2.2 2.2M9.5 2.5v3M2.5 9.5h3"/>',
  ai:    '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
document.querySelectorAll('.ico[data-icon]').forEach(el => {
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + ICO[el.dataset.icon] + '</svg>';
});
