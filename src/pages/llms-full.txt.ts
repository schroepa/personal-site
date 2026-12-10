import type { APIRoute } from "astro"
import {
  byFeaturedThenDate,
  entrySlug,
  getProjects,
  getPublishedPosts,
} from "@/lib/content"
import { formatDate } from "@/lib/format"

const SITE = "https://www.ptrckschrdtr.de"

export const GET: APIRoute = async () => {
  const sortedPosts = await getPublishedPosts()
  const sortedProjects = (await getProjects()).sort(byFeaturedThenDate)

  const separator = `\n${"─".repeat(72)}\n`

  const lines: string[] = [
    `# Patrick Schrödter — Design Engineer`,
    `# Vollständige Inhalte (llms-full.txt)`,
    `# ${SITE}`,
    ``,
    `> Patrick Schrödter ist Design Engineer: er gestaltet Interfaces und Design Systems und setzt sie im Frontend selbst um.`,
    `> Interface Design, Frontend-Entwicklung und Design Systems.`,
    ``,
    separator,
    `# BLOG`,
    separator,
  ]

  for (const post of sortedPosts) {
    const slug = entrySlug(post)
    const tags = post.data.tags?.join(", ") ?? ""

    lines.push(
      ``,
      `## ${post.data.title}`,
      `URL: ${SITE}/blog/${slug}`,
      `Datum: ${formatDate(post.data.date)}`,
      ...(tags ? [`Tags: ${tags}`] : []),
      ``,
      post.body ?? "",
      ``
    )
  }

  lines.push(separator, `# PROJEKTE`, separator)

  for (const project of sortedProjects) {
    const slug = entrySlug(project)
    const tags = project.data.tags.join(", ")
    const extras = [
      project.data.url ? `Website: ${project.data.url}` : "",
      project.data.repo ? `Repository: ${project.data.repo}` : "",
    ].filter(Boolean)

    lines.push(
      ``,
      `## ${project.data.title}`,
      `URL: ${SITE}/projects/${slug}`,
      `Tags: ${tags}`,
      ...(project.data.featured ? [`Featured: ja`] : []),
      ...extras,
      ``,
      project.body ?? "",
      ``
    )
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
