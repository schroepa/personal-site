import { getCollection, type CollectionEntry } from "astro:content"

export type BlogPost = CollectionEntry<"blog">
export type Project = CollectionEntry<"projects">
export type ContentKind = "blog" | "projects"

/** Kompakte Darstellung eines Eintrags für Prev/Next-Navigation. */
export interface PrevNextPost {
  slug: string
  kind?: ContentKind
  title: string
  description: string
  tags: string[]
  coverImage?: string
}

/** URL-Slug eines Eintrags: Dateiname ohne `.md`. */
export function entrySlug(entry: { id: string }): string {
  return entry.id.replace(/\.md$/, "")
}

/** Sortierfunktion: neueste Einträge zuerst. */
export function byDateDesc(
  a: { data: { date: Date } },
  b: { data: { date: Date } }
): number {
  return b.data.date.getTime() - a.data.date.getTime()
}

/** Alle veröffentlichten Blogposts (ohne Drafts), neueste zuerst. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection("blog", ({ data }) => !data.draft)
  return [...posts].sort(byDateDesc)
}

/** Alle Projekte, neueste zuerst. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects")
  return [...projects].sort(byDateDesc)
}

/** Wandelt einen Eintrag in das Prev/Next-Format um. */
export function toPrevNext(
  entry: BlogPost | Project | undefined,
  kind: ContentKind
): PrevNextPost | undefined {
  if (!entry) return undefined
  return {
    slug: entrySlug(entry),
    kind,
    title: entry.data.title,
    description: entry.data.description,
    tags: entry.data.tags ?? [],
    coverImage: entry.data.coverImage,
  }
}

/** Sortierfunktion für Projekte: Featured zuerst, dann neueste zuerst. */
export function byFeaturedThenDate(a: Project, b: Project): number {
  if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1
  return byDateDesc(a, b)
}
