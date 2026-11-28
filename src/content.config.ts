import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    category: z.string(),
    title: z.string(),
    summary: z.string(),
    repository: z.url().optional(),
    technologies: z.array(z.string()).min(1),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects };
