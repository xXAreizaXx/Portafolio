// Lista los marcadores {{...}} pendientes en src/content y src/i18n.
// Uso: npm run check:placeholders            -> informa (exit 0)
//      npm run check:placeholders -- --strict -> falla si queda alguno (úsalo antes de publicar)
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src/content', 'src/i18n'];
const pattern = /\{\{[^}]*\}\}/g;
const found = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(json|md|mdx)$/.test(name)) {
      readFileSync(path, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          for (const match of line.matchAll(pattern)) found.push(`${path}:${i + 1}  ${match[0]}`);
        });
    }
  }
}

roots.filter(existsSync).forEach(walk);
for (const lang of ['es', 'en']) {
  if (!existsSync(`public/cv-${lang}.pdf`)) {
    found.push(`public/cv-${lang}.pdf  (falta el CV: el botón "Descargar CV" está oculto)`);
  }
}

if (found.length === 0) {
  console.log('✔ Sin marcadores pendientes.');
} else {
  console.log(`Pendientes (${found.length}):\n` + found.map((f) => `  - ${f}`).join('\n'));
  if (process.argv.includes('--strict')) process.exit(1);
}
