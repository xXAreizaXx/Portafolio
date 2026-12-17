import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Requiere haber ejecutado `npm run build` antes (lo hace CI y `npm run verify`).
const read = (p: string) => readFileSync(`dist/${p}`, 'utf8');

describe('smoke test del build', () => {
  it('genera las páginas ES y EN, sitemap y robots', () => {
    for (const f of [
      'index.html',
      'en/index.html',
      'robots.txt',
      'cv-es.pdf',
      'cv-en.pdf',
      'sitemap-index.xml',
      'favicon.svg',
      'og-image.png',
    ]) {
      expect(existsSync(`dist/${f}`), f).toBe(true);
    }
  });
  it.each([
    ['index.html', 'es'],
    ['en/index.html', 'en'],
  ])('%s: lang, SEO y secciones', (file, lang) => {
    const html = read(file);
    expect(html).toContain(`<html lang="${lang}"`);
    for (const needle of [
      'rel="canonical"',
      'hreflang="es"',
      'hreflang="en"',
      'og:image',
      'twitter:card',
      'application/ld+json',
      '"@type":"Person"',
    ]) {
      expect(html, needle).toContain(needle);
    }
    for (const id of [
      'about',
      'stack',
      'experience',
      'projects',
      'leadership',
      'credentials',
      'contact',
    ]) {
      expect(html, `#${id}`).toContain(`id="${id}"`);
    }
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    // Semántica: landmarks, fechas legibles por máquina, contacto en <address>.
    for (const tag of [
      '<header',
      '<main',
      '<footer',
      '<address',
      '<hgroup',
      '<time datetime="2026-07"',
    ]) {
      expect(html, tag).toContain(tag);
    }
    expect(html.match(/<nav /g)?.length).toBeGreaterThanOrEqual(2);
    expect(html).toContain('<dialog');
    // Toda imagen decorativa/SVG de íconos va oculta a lectores de pantalla.
    expect(html).not.toMatch(/<img(?![^>]*alt=)/);
    expect(html).toContain(`cv-${lang}.pdf`);
    expect(html).not.toContain('{{');
  });
});
