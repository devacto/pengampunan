import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every doctrinal claim on the site is backed by an entry here (R15-R17).
// `text` is the Bahasa Indonesia rendering; `translated_from` names the
// original document the translation was made from — never a copyrighted
// Indonesian edition. `url` links the original online when one exists.
const quotes = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/quotes' }),
  schema: z.object({
    text: z.string().min(1),
    source: z.string().min(1),
    ref: z.string().min(1),
    url: z.string().url().optional(),
    translated_from: z.string().optional(),
  }),
});

export const collections = { quotes };
