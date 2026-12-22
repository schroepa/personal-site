/**
 * Verkleinert die Projekt-Cover für die Übersicht (/projects) nach
 * public/images/thumbs/<slug>-<breite>.webp (nicht eingecheckt, siehe
 * .gitignore). Die Originale sind bis zu 220 KB groß, die Vorschau in der
 * Liste ist nur 120 px breit.
 */
import { mkdir, readdir, readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const projectsDir = join(root, "src/content/projects")
const outDir = join(root, "public/images/thumbs")
/** 320 für die Liste, 960 für die angepinnten Kacheln */
const WIDTHS = [320, 960]

await mkdir(outDir, { recursive: true })

const files = (await readdir(projectsDir)).filter((f) => f.endsWith(".md"))
const counts = await Promise.all(
  files.map(async (file) => {
    const src = await readFile(join(projectsDir, file), "utf8")
    const cover = src.match(/^coverImage:\s*["']?([^"'\r\n]+)["']?\s*$/m)?.[1]
    if (!cover) return 0
    const slug = file.replace(/\.md$/, "")
    await Promise.all(
      WIDTHS.map((width) =>
        sharp(join(root, "public", cover))
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78 })
          .toFile(join(outDir, `${slug}-${width}.webp`))
      )
    )
    return WIDTHS.length
  })
)
console.log(
  `project-thumbs: ${counts.reduce((a, b) => a + b, 0)} Bilder erzeugt`
)
