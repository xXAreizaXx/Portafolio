import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Archivo del CV por idioma: `public/cv-es.pdf`, `public/cv-en.pdf`. */
export function cvFileName(locale: string): string {
  return `cv-${locale}.pdf`;
}

/** El botón "Descargar CV" solo aparece si existe el PDF de ese idioma (nunca un enlace roto). */
export function cvAvailable(locale: string, root: string = process.cwd()): boolean {
  return existsSync(join(root, 'public', cvFileName(locale)));
}
