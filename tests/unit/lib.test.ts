import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { isPending, splitPending } from '../../src/lib/pending';
import { cvAvailable, cvFileName } from '../../src/lib/cv';
import { buildPersonJsonLd } from '../../src/lib/jsonld';

describe('pending', () => {
  it('detecta marcadores {{...}}', () => {
    expect(isPending('{{email}}')).toBe(true);
    expect(isPending('Con {{métrica}} medible')).toBe(true);
    expect(isPending('texto normal')).toBe(false);
    expect(isPending(undefined)).toBe(false);
  });
  it('splitPending separa fragmentos', () => {
    expect(splitPending('a {{b}} c')).toEqual([
      { text: 'a ', pending: false },
      { text: '{{b}}', pending: true },
      { text: ' c', pending: false },
    ]);
  });
});

describe('cv por idioma', () => {
  it('cvFileName usa el código de idioma', () => {
    expect(cvFileName('es')).toBe('cv-es.pdf');
    expect(cvFileName('en')).toBe('cv-en.pdf');
  });
  it('cvAvailable depende de que exista el PDF de ese idioma', () => {
    const root = mkdtempSync(join(tmpdir(), 'cv-'));
    expect(cvAvailable('es', root)).toBe(false);
    mkdirSync(join(root, 'public'));
    writeFileSync(join(root, 'public', 'cv-es.pdf'), '%PDF');
    expect(cvAvailable('es', root)).toBe(true);
    expect(cvAvailable('en', root)).toBe(false);
  });
});

describe('buildPersonJsonLd', () => {
  const base = {
    name: 'Jorge Areiza',
    jobTitle: 'Tech Lead',
    description: 'd',
    url: 'https://x.test/',
    location: 'Medellín, Colombia',
    github: 'https://github.com/x',
    linkedin: '{{url de LinkedIn}}',
    email: '{{email}}',
    employer: 'Riwi',
  };
  it('omite email y enlaces pendientes', () => {
    const ld = buildPersonJsonLd(base);
    expect(ld['@type']).toBe('Person');
    expect(ld.sameAs).toEqual(['https://github.com/x']);
    expect(ld).not.toHaveProperty('email');
    expect(ld.address).toMatchObject({ addressLocality: 'Medellín', addressCountry: 'Colombia' });
  });
  it('incluye email y LinkedIn cuando están completos', () => {
    const ld = buildPersonJsonLd({
      ...base,
      linkedin: 'https://linkedin.com/in/x',
      email: 'a@b.c',
    });
    expect(ld.sameAs).toHaveLength(2);
    expect(ld.email).toBe('a@b.c');
  });
});
