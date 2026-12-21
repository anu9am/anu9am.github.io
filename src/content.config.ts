import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { CONFIG } from "./data/config";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: CONFIG.blog.enabled
    ? glob({ pattern: "*.mdx", base: "./src/content/blog" })
    : async () => [],
  schema: z.object({
    title: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    author: z.string().optional(),
    summary: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { blog };
