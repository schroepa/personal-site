import { getCollection, type CollectionEntry } from "astro:content"

export type BlogPost = CollectionEntry<"blog">
export type BlogPostEn = CollectionEntry<"blog-en">
export type Lang = "de" | "en"
export type Project = CollectionEntry<"projects">
export type ContentKind = "blog" | "projects"

/** Kompakte Darstellung eines Eintrags für Prev/Next-Navigation. */
export interface PrevNextPost {
  slug: string
  /** Sprache des Ziels; "en" verlinkt auf /en/blog/<slug> */
  lang?: Lang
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

/**
 * Alle veröffentlichten englischen Fassungen, neueste zuerst. Jede braucht ein
 * veröffentlichtes deutsches Original mit gleichem Slug (Header, OG-Bild,
 * hreflang hängen daran); sonst bricht der Build mit klarer Meldung ab.
 */
export async function getPublishedPostsEn(): Promise<BlogPostEn[]> {
  const [posts, de] = await Promise.all([
    getCollection("blog-en", ({ data }) => !data.draft),
    getPublishedPosts(),
  ])
  const deSlugs = new Set(de.map(entrySlug))
  for (const post of posts) {
    if (!deSlugs.has(entrySlug(post))) {
      throw new Error(
        `blog-en/${post.id}: kein veröffentlichtes deutsches Original unter src/content/blog/${entrySlug(post)}.md`
      )
    }
  }
  return [...posts].sort(byDateDesc)
}

/** Slugs der Posts, die (veröffentlicht) auch auf Englisch existieren. */
export async function getEnglishSlugs(): Promise<Set<string>> {
  const posts = await getCollection("blog-en", ({ data }) => !data.draft)
  return new Set(posts.map(entrySlug))
}

/** Slugs der angepinnten Posts, nach Platz (`pinned: 1…3`) sortiert. */
export async function getPinnedSlugs(): Promise<string[]> {
  const posts = await getPublishedPosts()
  return posts
    .filter((post) => post.data.pinned !== undefined)
    .sort((a, b) => (a.data.pinned ?? 0) - (b.data.pinned ?? 0))
    .map(entrySlug)
}

/** Alle Projekte, neueste zuerst. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects")
  return [...projects].sort(byDateDesc)
}

/**
 * Projekttitel in Name und Unterzeile teilen: „Teller — ausgewogen essen“
 * wird zu „Teller“ und „Ausgewogen essen“. Ohne „ — “ gibt es keine Unterzeile.
 */
export function splitTitle(title: string): { name: string; sub?: string } {
  const [name, ...rest] = title.split(" — ")
  const sub = rest.join(" — ")
  if (!sub) return { name }
  return { name, sub: sub.charAt(0).toUpperCase() + sub.slice(1) }
}

/** Wandelt einen Eintrag in das Prev/Next-Format um. */
export function toPrevNext(
  entry: BlogPost | BlogPostEn | Project | undefined,
  kind: ContentKind,
  lang: Lang = "de"
): PrevNextPost | undefined {
  if (!entry) return undefined
  return {
    slug: entrySlug(entry),
    lang,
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
