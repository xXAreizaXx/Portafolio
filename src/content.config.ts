import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Texto bilingüe: se edita en un solo lugar y se resuelve por idioma al renderizar. */
export const bilingual = z.object({ es: z.string().min(1), en: z.string().min(1) });

export const levelSchema = z.enum(['strength', 'growing', 'learning']);

const experience = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/experience' }),
  schema: z.object({
    order: z.number().int(),
    company: z.string(),
    url: z.url().optional(),
    role: bilingual,
    location: z.string(),
    start: z.union([z.string(), bilingual]),
    end: z.union([z.string(), bilingual]).nullable(),
    summary: bilingual,
    bullets: z.array(bilingual).min(1),
    stack: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    name: z.string(),
    tagline: bilingual,
    problem: bilingual,
    solution: bilingual,
    role: bilingual,
    result: bilingual,
    stack: z.array(z.string()).min(1),
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: 'profile.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    headline: bilingual,
    valueProp: bilingual,
    about: z.object({ es: z.array(z.string()).min(1), en: z.array(z.string()).min(1) }),
    links: z.object({
      github: z.string(),
      linkedin: z.string(),
      email: z.string(),
    }),
    languages: z.array(z.object({ name: bilingual, level: bilingual })),
    stack: z.array(
      z.object({
        id: z.enum(['frontend', 'backend', 'cloud', 'ai', 'leadership']),
        items: z
          .array(z.object({ name: z.union([z.string(), bilingual]), level: levelSchema }))
          .min(1),
      }),
    ),
    leadership: z.array(z.object({ title: bilingual, description: bilingual })),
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
