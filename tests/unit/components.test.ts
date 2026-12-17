import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProjectCard from '../../src/components/ui/ProjectCard.astro';

const project = {
  order: 1,
  featured: true,
  icon: 'rocket' as const,
  name: 'Demo',
  kind: 'client' as const,
  company: 'Acme',
  period: { es: 'Ene 2024', en: 'Jan 2024' },
  description: { es: 'Una demo', en: 'A demo' },
  role: { es: 'Líder', en: 'Lead' },
  highlights: [{ es: 'Logro uno', en: 'Win one' }],
  metrics: [{ value: 10000, label: { es: 'usuarios', en: 'users' } }],
  stack: ['Astro'],
};

describe('ProjectCard', () => {
  it('renderiza ícono SVG, descripción y datos en el idioma pedido', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectCard, { props: { project, locale: 'en' } });
    expect(html).toContain('<svg');
    expect(html).toContain('A demo');
    expect(html).toContain('Jan 2024');
    expect(html).toContain('Win one');
    expect(html).toContain('10,000');
    expect(html).not.toContain('Una demo');
  });
  it('la variante compacta muestra ícono y descripción sin métricas', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectCard, {
      props: { project, locale: 'es', variant: 'compact' },
    });
    expect(html).toContain('<svg');
    expect(html).toContain('Una demo');
    expect(html).not.toContain('10.000');
    expect(html).not.toContain('10,000');
    expect(html).not.toContain('Logro uno');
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
