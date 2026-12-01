import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  subcategory: z.string().optional(),
  tags: z.array(z.string()).default([]),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('Clash 教程网编辑部'),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  keywords: z.array(z.string()).default([]),
  quickAnswer: z.string().optional(),
  platforms: z.array(z.string()).default([]),
  clientVersion: z.string().optional(),
  relatedLinks: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  sources: z
    .array(
      z.object({
        name: z.string(),
        url: z.string().optional(),
      })
    )
    .default([]),
  order: z.number().default(100),
  schemaType: z
    .enum(['Article', 'TechArticle', 'HowTo', 'DefinedTerm'])
    .default('TechArticle'),
});

const reviewSchema = articleSchema.extend({
  brandSlug: z.string(),
  rank: z.number(),
});

export const collections = {
  guides: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
    schema: articleSchema,
  }),
  subscription: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/subscription' }),
    schema: articleSchema,
  }),
  config: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/config' }),
    schema: articleSchema,
  }),
  troubleshooting: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
    schema: articleSchema,
  }),
  wiki: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
    schema: articleSchema,
  }),
  recommend: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/recommend' }),
    schema: articleSchema,
  }),
  reviews: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
    schema: reviewSchema,
  }),
};
