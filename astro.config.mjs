// @ts-check

import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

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
        !/\/cv\/?$/.test(new URL(page).pathname),
    }),
  ],
})
