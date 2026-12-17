import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectIconNames } from './lib/icons';

/** Texto bilingüe: se edita en un solo lugar y se resuelve por idioma al renderizar. */
export const bilingual = z.object({ es: z.string().min(1), en: z.string().min(1) });

export const levelSchema = z.enum([
  'strength',
  'advanced',
  'intermediate',
  'basic',
  'growing',
  'learning',
]);

/** Métrica numérica: se formatea por idioma y se anima con un contador. */
const metricValue = {
  value: z.number(),
  prefix: z.string().optional(),
  suffix: z.string().optional(),
};

const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/experience' }),
  schema: z.object({
    order: z.number().int(),
    company: z.string(),
    role: bilingual,
    start: bilingual,
    end: bilingual.nullable(),
    startDate: z.string().regex(/^\d{4}-\d{2}$/),
    endDate: z
      .string()
      .regex(/^\d{4}-\d{2}$/)
      .nullable(),
    summary: bilingual,
    bullets: z.array(bilingual).default([]),
    projects: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

/** Proyecto: siempre con ícono y descripción (no requiere URL ni imagen). */
const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    featured: z.boolean().default(false),
    icon: z.enum(projectIconNames),
    name: z.string(),
    kind: z.enum(['client', 'personal']).default('client'),
    company: z.string().optional(),
    period: bilingual.optional(),
    description: bilingual,
    role: bilingual.optional(),
    highlights: z.array(bilingual).default([]),
    metrics: z.array(z.object({ ...metricValue, label: bilingual })).default([]),
    stack: z.array(z.string()).default([]),
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: 'profile.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    fullName: z.string(),
    location: z.string(),
    headline: bilingual,
    valueProp: bilingual,
    stats: z.array(z.object({ ...metricValue, label: bilingual })),
    strengths: z.array(bilingual),
    about: z.object({ es: z.array(z.string()).min(1), en: z.array(z.string()).min(1) }),
    links: z.object({
      github: z.string(),
      linkedin: z.string(),
      email: z.string(),
    }),
    languages: z.array(z.object({ code: z.string(), name: bilingual, level: bilingual })),
    stack: z.array(
      z.object({
        id: z.enum(['languages', 'frontend', 'ui', 'backend', 'tooling', 'ai', 'leadership']),
        items: z
          .array(
            z.object({ name: z.union([z.string(), bilingual]), level: levelSchema.optional() }),
          )
          .min(1),
      }),
    ),
    leadership: z.array(
      z.object({
        metric: z.object(metricValue).optional(),
        title: bilingual,
        description: bilingual,
      }),
    ),
    credentials: z.array(
      z.object({
        title: bilingual,
        issuer: z.union([z.string(), bilingual]),
        status: z.enum(['done', 'in-progress']),
        detail: bilingual.optional(),
      }),
    ),
  }),
});

export const collections = { experience, projects, profile };
