import type { APIRoute } from "astro"
import { build } from "esbuild"
import { join } from "node:path"

// Bündelt die Web Component beim Build zu einer eigenständigen Datei mit
// stabiler URL: /embed/gradient-studio.js
export const GET: APIRoute = async () => {
  // Pfad über das Projektverzeichnis: Astro bündelt Endpunkte beim Build um
  const entry = join(process.cwd(), "src/lib/gradient/embed.ts")
  const out = await build({
    entryPoints: [entry],
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2020",
    write: false,
    legalComments: "none",
  })
  const banner =
    "/* gradient-studio · https://www.ptrckschrdtr.de/tools/gradient-generator */\n"
  return new Response(banner + out.outputFiles[0].text, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  })
}
