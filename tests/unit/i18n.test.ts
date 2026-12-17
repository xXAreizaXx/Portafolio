import { describe, expect, it } from 'vitest';
import es from '../../src/i18n/es.json';
import en from '../../src/i18n/en.json';
import { localePath, otherLocale, pick, withBase, isLocale } from '../../src/i18n/utils';

function keys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null
      ? keys(v as Record<string, unknown>, `${prefix}${k}.`)
      : [`${prefix}${k}`],
  );
}

describe('diccionarios', () => {
  it('ES y EN tienen exactamente las mismas claves', () => {
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
});

describe('utils de i18n', () => {
  it('withBase une base y ruta sin duplicar barras', () => {
    expect(withBase('cv.pdf', '/Portafolio')).toBe('/Portafolio/cv.pdf');
    expect(withBase('/cv.pdf', '/Portafolio/')).toBe('/Portafolio/cv.pdf');
    expect(withBase('cv.pdf', '/')).toBe('/cv.pdf');
  });
  it('localePath: español en la raíz, inglés en /en/', () => {
    expect(localePath('es', '/Portafolio')).toBe('/Portafolio/');
    expect(localePath('en', '/Portafolio')).toBe('/Portafolio/en/');
  });
  it('otherLocale e isLocale', () => {
    expect(otherLocale('es')).toBe('en');
    expect(otherLocale('en')).toBe('es');
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
  });
  it('pick resuelve strings y textos bilingües', () => {
    expect(pick('React', 'en')).toBe('React');
    expect(pick({ es: 'Hola', en: 'Hi' }, 'en')).toBe('Hi');
  });
});
