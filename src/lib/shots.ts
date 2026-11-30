import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.jpg', { eager: true });

/** Devuelve la captura por nombre, p. ej. shot('blud-0'). */
export function shot(name: string): ImageMetadata {
  const entry = files[`../assets/shots/${name}.jpg`];
  if (!entry) throw new Error(`No existe la captura ${name}`);
  return entry.default;
}
