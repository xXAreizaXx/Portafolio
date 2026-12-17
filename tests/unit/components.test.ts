import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProjectCard from '../../src/components/ui/ProjectCard.astro';

const project = {
  order: 1,
  name: 'Demo',
  tagline: { es: 'Una demo', en: 'A demo' },
  problem: { es: 'Problema {{x}}', en: 'Problem {{x}}' },
  solution: { es: 'Solución', en: 'Solution' },
  role: { es: 'Mi rol', en: 'My role' },
  result: { es: 'Resultado', en: 'Result' },
  stack: ['Astro'],
};

describe('ProjectCard', () => {
  it('renderiza en el idioma pedido y resalta pendientes', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectCard, {
      props: { project, locale: 'en' },
    });
    expect(html).toContain('A demo');
    expect(html).toContain('Problem');
    expect(html).toContain('class="pending"');
  });
  it('oculta los enlaces ausentes y muestra los presentes', async () => {
    const container = await AstroContainer.create();
    const without = await container.renderToString(ProjectCard, {
      props: { project, locale: 'es' },
    });
    expect(without).not.toContain('target="_blank"');
    const withLinks = await container.renderToString(ProjectCard, {
      props: { project: { ...project, repo: 'https://github.com/x/y' }, locale: 'es' },
    });
    expect(withLinks).toContain('https://github.com/x/y');
    expect(withLinks).toContain('noopener');
  });
});
