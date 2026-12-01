import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * 内容集合 schema（docs/SPEC.md §5.1）
 * 规则：字段名、类型、默认值以本文件为准；修改需同步 SPEC §5.2。
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      description: z.string().min(10).max(200),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string().default('随笔'),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      pinned: z.boolean().default(false),
      lang: z.enum(['zh-CN', 'en']).default('zh-CN'),
      minutes: z.number().int().positive().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string().min(1).max(100),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    topic: z.enum(['editing','ai','three-d','printing','photography','programming','reporting']),
    subtopic: z.string().optional(),
    images: z.array(z.object({src:z.string(),alt:z.string()})).default([]),
    portfolio: z.enum(['three-d','editing','photography']).optional(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts, pages, journal };
