import type { APIRoute } from "astro"
import {
  byFeaturedThenDate,
  entrySlug,
  getProjects,
  getPublishedPosts,
} from "@/lib/content"

const SITE = "https://www.ptrckschrdtr.de"

export const GET: APIRoute = async () => {
  const sortedPosts = await getPublishedPosts()
  const sortedProjects = (await getProjects()).sort(byFeaturedThenDate)

  const lines: string[] = [
    `# Patrick Schrödter — Design Engineer`,
    ``,
    `> Patrick Schrödter ist Design Engineer: er gestaltet Interfaces und Design Systems und setzt sie im Frontend selbst um.`,
    `> Diese Site zeigt ausgewählte Projekte und einen Blog zu den Themen`,
    `> Interface Design, Frontend-Entwicklung und Design Systems.`,
    `> Vollständige Inhalte: ${SITE}/llms-full.txt`,
    ``,
    `## Blog`,
    ``,
    ...sortedPosts.map((post) => {
      const slug = entrySlug(post)
      return `- [${post.data.title}](${SITE}/blog/${slug}): ${post.data.description}`
    }),
    ``,
    `## Projekte`,
    ``,
    ...sortedProjects.map((project) => {
      const slug = entrySlug(project)
      const featured = project.data.featured ? " ⭐" : ""
      return `- [${project.data.title}](${SITE}/projects/${slug})${featured}: ${project.data.description}`
    }),
    ``,
    `## Seiten`,
    ``,
    `- [Start](${SITE}/)`,
    `- [Über mich](${SITE}/about)`,
    `- [Blog](${SITE}/blog)`,
    `- [Projekte](${SITE}/projects)`,
    `- [Lebenslauf (PDF)](${SITE}/cv.pdf)`,
    `- [Impressum](${SITE}/impressum)`,
    `- [Datenschutz](${SITE}/datenschutz)`,
    ``,
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
