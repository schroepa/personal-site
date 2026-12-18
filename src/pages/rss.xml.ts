import rss from "@astrojs/rss"
import type { APIRoute } from "astro"
import { entrySlug, getPublishedPosts } from "@/lib/content"

// RSS-Feed aller veröffentlichten Blogposts (ohne Drafts), neueste zuerst.
// Verlinkt im <head> (rel="alternate") und im Footer.
export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts()
  const site = context.site!

  return rss({
    title: "Patrick Schrödter — Blog",
    description:
      "Design Systems, Frontend, UX Design und UX Writing aus der Sicht eines Design Engineers.",
    site,
    trailingSlash: false,
    customData: "<language>de-de</language>",
    items: posts.map((post) => {
      const slug = entrySlug(post)
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: `/blog/${slug}`,
        categories: post.data.tags ?? [],
        author: "kontakt@ptrckschrdtr.de (Patrick Schrödter)",
      }
    }),
  })
}
