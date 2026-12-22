/**
 * Erzeugt die Topografie-Standbilder aller Blogposts als Alpha-Masken nach
 * public/images/topo/ (nicht eingecheckt, siehe .gitignore).
 *
 * - Rechnet auf der CPU (src/lib/topo-field.mjs), kein WebGL: Chromium stürzt
 *   im Vercel-Build bei WebGL ab.
 * - Die Masken sind schwarz + Alpha; die Seite färbt sie per CSS-Maske ein
 *   (Linien --foreground, Gipfel-Linie --primary-ink, Gipfel-Fläche --primary),
 *   daher reicht ein Satz Dateien für Hell und Dunkel.
 * - Vorhandene Dateien derselben TOPO_VERSION werden übersprungen.
 */
import { readdir, readFile, mkdir, access } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import {
  TOPO_VARIANTS,
  TOPO_VERSION,
  renderTopoAlpha,
  topoHiLevel,
  topoLines,
  topoSeed,
} from "../src/lib/topo-field.mjs"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const blogDir = join(root, "src/content/blog")
const outDir = join(root, "public/images/topo")

/**
 * Flächen ohne Blogpost: Slug + Tags wie im Frontmatter. „jetzt“ füllt die
 * Jetzt-Kachel der Startseite, bis der 3D-Tag fertig ist. „404“ ist die
 * Fläche der Fehlerseite.
 */
const EXTRA = [
  { slug: "jetzt", tags: [] },
  { slug: "404", tags: [] },
]

/** Minimaler Frontmatter-Leser: draft und tags (Inline- oder Listenform). */
function readFrontmatter(src) {
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ""
  const draft = /^draft:\s*true\s*$/m.test(fm)
  let tags = []
  const inline = fm.match(/^tags:\s*(\[.*\])\s*$/m)
  if (inline) {
    try {
      tags = JSON.parse(inline[1])
    } catch {
      tags = inline[1]
        .slice(1, -1)
        .split(",")
        .map((t) => t.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean)
    }
  } else {
    const block = fm.match(/^tags:\s*\r?\n((?:\s+-\s+.*\r?\n?)+)/m)
    if (block)
      tags = block[1]
        .split(/\r?\n/)
        .map((l) =>
          l
            .replace(/^\s+-\s+/, "")
            .trim()
            .replace(/^["']|["']$/g, "")
        )
        .filter(Boolean)
  }
  return { draft, tags }
}

const exists = (p) =>
  access(p).then(
    () => true,
    () => false
  )

export function topoFileName(slug, variant, layer = "") {
  return `${slug}-${variant}${layer ? `-${layer}` : ""}.v${TOPO_VERSION}.webp`
}

async function writeMask(alpha, w, h, out) {
  const rgba = Buffer.alloc(w * h * 4)
  for (let i = 0; i < w * h; i++) rgba[i * 4 + 3] = alpha[i]
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 82, alphaQuality: 80, effort: 5 })
    .toFile(out)
}

async function main() {
  await mkdir(outDir, { recursive: true })
  const files = (await readdir(blogDir)).filter((f) => /\.mdx?$/.test(f))
  const entries = [...EXTRA]
  for (const file of files) {
    const { draft, tags } = readFrontmatter(
      await readFile(join(blogDir, file), "utf8")
    )
    if (!draft) entries.push({ slug: file.replace(/\.mdx?$/, ""), tags })
  }
  let made = 0
  const start = Date.now()
  for (const { slug, tags } of entries) {
    for (const [variant, cfg] of Object.entries(TOPO_VARIANTS)) {
      const out = join(outDir, topoFileName(slug, variant))
      if (await exists(out)) continue
      const [w, h] = cfg.still
      const scale = h / cfg.nominalH
      const seed = topoSeed(slug)
      const lines = topoLines(variant, tags)
      const masks = renderTopoAlpha(w, h, {
        seed,
        lines,
        lw: cfg.lw[0] * scale,
        lwMajor: cfg.lw[1] * scale,
        hiLevel: topoHiLevel(variant, seed, lines),
      })
      // Gipfel-Ebenen zuerst, die Linien-Datei zuletzt: sie ist das Signal
      // „fertig“ für den Überspringen-Check oben
      await writeMask(
        masks.hiLine,
        w,
        h,
        join(outDir, topoFileName(slug, variant, "hi"))
      )
      await writeMask(
        masks.hiFill,
        w,
        h,
        join(outDir, topoFileName(slug, variant, "fill"))
      )
      await writeMask(masks.lines, w, h, out)
      made++
    }
  }
  console.log(
    `[topo] ${made} Standbild(er) erzeugt in ${((Date.now() - start) / 1000).toFixed(1)} s → public/images/topo/`
  )
}

main().catch((err) => {
  console.error("[topo] Fehler beim Erzeugen der Standbilder:")
  console.error(err?.stack ?? err)
  process.exitCode = 1
})
