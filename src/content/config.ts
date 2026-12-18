import { defineCollection, z } from "astro:content"

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Datum der letzten inhaltlichen Überarbeitung (für dateModified) */
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
    coverImage: z.string().optional(),
  }),
})

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverImage: z.string().optional(),
    date: z.coerce.date(),
    /** Datum der letzten inhaltlichen Überarbeitung (für dateModified) */
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
})

export const collections = { blog, projects }
