import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Every entry carries a `reviewStatus`. Content defaults to `draft` so nothing
 * is presented to trainees as settled teaching material until a faculty member
 * has signed off. The UI surfaces this on every page.
 */
const base = z.object({
  title: z.string(),
  summary: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  updated: z.coerce.date(),
  reviewStatus: z.enum(['draft', 'in-review', 'approved']).default('draft'),
  reviewers: z.array(z.string()).default([]),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: base.extend({
    difficulty: z.enum(['introductory', 'intermediate', 'advanced']).default('intermediate'),
    presentation: z.string(),
  }),
});

const atlas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/atlas' }),
  schema: base.extend({
    image: z.string(),
    stain: z.string(),
    magnification: z.string(),
    structure: z.string(),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: base.extend({
    readingTime: z.string().default('10 min'),
  }),
});

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: base.extend({
    /** Optional: the curriculum objective this page expands on. */
    objective: z.string().optional(),
  }),
});

export const collections = { cases, atlas, reviews, topics };
