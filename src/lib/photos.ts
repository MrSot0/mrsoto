import type { ImageMetadata } from 'astro';

// Fotos opcionales: si el archivo existe se usa; si no, el componente muestra su visual de respaldo.
// Ver src/assets/about/LEEME.md y src/assets/trayectoria/LEEME.md para los nombres esperados.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/{about,trayectoria}/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

/** photo('about', 'seo') → ImageMetadata de src/assets/about/seo.(jpg|png|webp), o undefined. */
export function photo(dir: 'about' | 'trayectoria', name: string): ImageMetadata | undefined {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    const f = files[`../assets/${dir}/${name}.${ext}`];
    if (f) return f.default;
  }
  return undefined;
}
