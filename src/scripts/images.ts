import { withBase } from './utils';

/**
 * Resuelve la ruta pública de una foto de auto.
 * Acepta tanto rutas completas (`/images/cars/foto.webp`) como nombres antiguos
 * (`foto.webp`) para mantener compatibilidad con el contenido histórico.
 */
export function carImageUrl(image: string, base: string): string {
  const value = image.trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return withBase(value, base);
  return withBase(`/images/cars/${value}`, base);
}
