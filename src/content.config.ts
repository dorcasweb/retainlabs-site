import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(), subtitle: z.string(), category: z.string(),
    date: z.coerce.date(), readMinutes: z.number(), author: z.string().default('Dorcas Oni'),
    hero: z.string().optional(), heroAlt: z.string().default(''), draft: z.boolean().default(false),
  }),
});
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(), subtitle: z.string(), category: z.string().default('Guide'), order: z.number().default(9),
    date: z.coerce.date(), readMinutes: z.number(), author: z.string().default('Dorcas Oni'),
    hero: z.string().optional(), heroAlt: z.string().default(''), draft: z.boolean().default(false),
  }),
});
export const collections = { blog, guides };
