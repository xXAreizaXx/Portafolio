import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Validación ligera de que cada JSON de contenido es bilingüe y parseable.
// (El esquema Zod completo se valida en `astro build` / `astro check`.)
function loadAll(dir: string) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ f, data: JSON.parse(readFileSync(join(dir, f), 'utf8')) }));
}

describe('contenido', () => {
  it.each(['experience', 'projects'])('%s: textos con es y en', (collection) => {
    for (const { f, data } of loadAll(join('src/content', collection))) {
      const walk = (v: unknown, path: string) => {
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          const o = v as Record<string, unknown>;
          if ('es' in o || 'en' in o) {
            expect(typeof o.es, `${f}:${path}.es`).toBe('string');
            expect(typeof o.en, `${f}:${path}.en`).toBe('string');
          } else Object.entries(o).forEach(([k, x]) => walk(x, `${path}.${k}`));
        } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      };
      walk(data, f);
    }
  });
});

describe('proyectos', () => {
  it('todos tienen ícono válido y descripción', async () => {
    const { projectIcons } = await import('../../src/lib/icons');
    for (const { f, data } of loadAll('src/content/projects')) {
      expect(Object.keys(projectIcons), `${f}: icon`).toContain(data.icon);
      expect(data.description.es.length, `${f}: description`).toBeGreaterThan(10);
    }
  });
});
