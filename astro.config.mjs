// @ts-check

import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { readdirSync, readFileSync } from "node:fs"

// Gibt es schon veröffentlichte englische Fassungen? Sonst ist /en/blog eine
// leere noindex-Seite und gehört nicht in die Sitemap.
const enDir = new URL("./src/content/blog-en/", import.meta.url)
const hasEnglishPosts = readdirSync(enDir)
  .filter((f) => /\.mdx?$/.test(f))
  .some((f) => !/^draft:\s*true\s*$/m.test(readFileSync(new URL(f, enDir), "utf8")))

export default defineConfig({
  site: 'https://www.ptrckschrdtr.de',
  output: 'static',
  // Eine URL-Form ohne Schrägstrich am Ende: Canonical, Sitemap und interne
  // Links stimmen überein (Vercel leitet /pfad/ → /pfad um, siehe vercel.json)
  trailingSlash: 'never',
  // CSS direkt ins HTML: spart render-blockierende Requests (Lighthouse FCP/LCP)
  build: { inlineStylesheets: 'always' },
  integrations: [
    react(),
    sitemap({
      // Rein interne Rendering-Hilfsseiten (noindex) — gehören nicht in die Sitemap
      filter: (page) =>
        !page.includes('/og-render/') &&
        !page.includes('/prototypes/') &&
        !page.includes('/archiv/') &&
        (hasEnglishPosts || !/\/en\/blog\/?$/.test(new URL(page).pathname)) &&
        !/\/cv\/?$/.test(new URL(page).pathname),
    }),
  ],
})
