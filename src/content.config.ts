import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Mỗi bài là 1 file .md trong src/content/posts.
// Bắt buộc: title, code, tags, summary. Còn lại tùy chọn.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    code: z.coerce.number().int().positive(),
    tags: z.array(z.string()).min(1).max(3),
    summary: z.string(),
    type: z.enum(['slide', 'video', 'web']).default('slide'),
    date: z.coerce.date().optional(),
    slug: z.string().optional(),
    slide: z.string().optional(),
    tiktok: z.string().optional(),
    key_points: z.array(z.string()).optional(),
    sources: z.array(z.string()).optional(),
    skills: z.array(z.string()).optional(),
    story: z.string().optional(),
    featured: z.boolean().optional(),
    hidden: z.boolean().optional(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { posts };
