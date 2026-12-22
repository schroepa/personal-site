import { defineCollection, z } from "astro:content"

/**
 * Die fünf Themen-Säulen des Blogs (docs/content-plan/README.md).
 * Jeder Blogpost trägt genau diese Tags; der erste steuert die Dichte des
 * Topografie-Headers.
 */
export const PILLARS = [
  "Design Systems",
  "Design Engineering",
  "Motion & Shader",
  "UX & Sprache",
  "Werkstatt",
] as const

/**
 * Bereiche der Projekt-Übersicht, in dieser Reihenfolge. Jedes Projekt gehört
 * zu genau einem; die Tags bleiben frei.
 */
export const AREAS = [
  "Für Unternehmen",
  "Eigene Produkte",
  "Graffiti & Lettering",
] as const

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  /** Datum der letzten inhaltlichen Überarbeitung (für dateModified) */
  updated: z.coerce.date().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.enum(PILLARS)).min(1).optional(),
  coverImage: z.string().optional(),
  /**
   * Oben in der Blog-Übersicht anpinnen: 1 = große Kachel, 2 und 3 = kleine.
   * Nur im deutschen Original setzen, die englische Fassung zieht mit.
   */
  pinned: z.number().int().min(1).max(3).optional(),
  /**
   * Kurztext fürs automatische Posten auf Bluesky und Mastodon
   * (.github/workflows/social-post.yml). Ohne ihn: Titel + Beschreibung.
   */
  social: z.string().max(240).optional(),
})

/** Deutsche Blogposts (Original), src/content/blog/<slug>.md → /blog/<slug> */
const blog = defineCollection({ type: "content", schema: blogSchema })

/**
 * Englische Fassungen, src/content/blog-en/<slug>.md → /en/blog/<slug>.
 * Gleicher Dateiname wie das deutsche Original, damit beide Fassungen
 * sich per hreflang finden und denselben Topografie-Header teilen.
 */
const blogEn = defineCollection({ type: "content", schema: blogSchema })

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverImage: z.string().optional(),
    date: z.coerce.date(),
    /** Datum der letzten inhaltlichen Überarbeitung (für dateModified) */
    updated: z.coerce.date().optional(),
    /** Bereich in der Projekt-Übersicht (/projects) */
    area: z.enum(AREAS),
    /** In der Übersicht anpinnen: 1 = große Kachel, 2 und 3 = kleine */
    pinned: z.number().int().min(1).max(3).optional(),
    tags: z.array(z.string()),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
})

export const collections = { blog, "blog-en": blogEn, projects }
