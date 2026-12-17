import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * El botón "Descargar CV" solo aparece si existe `public/cv.pdf`.
 * Así nunca se publica un enlace roto: copia tu PDF a esa ruta y listo.
 */
export function cvAvailable(root: string = process.cwd()): boolean {
  return existsSync(join(root, 'public', 'cv.pdf'));
}
