import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Social/preview image: a path under public/ (e.g. "/blog/my-post.png") or a full URL. 1200×630 PNG/JPG works best. */
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
