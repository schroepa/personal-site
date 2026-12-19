// Paletten: aus einer Farbe ableiten, aus einem Bild ziehen, Hex-Liste lesen,
// Zufall mit Schloss.

import { hexToRgb, oklchHex, rgbToHex, rgbToOklch, type RGB } from "./color"
import { hash } from "./motion"
import { makeOrb, MAX_ORBS, type GradientState } from "./state"

export type Harmony = "analog" | "complement" | "triad" | "mono"
export const HARMONIES: Harmony[] = ["analog", "complement", "triad", "mono"]

/** Liefert [Hintergrund, ...Orbfarben] */
export function harmonyPalette(
  base: string,
  kind: Harmony,
  count: number,
  dark: boolean
): string[] {
  const [L, C, H] = rgbToOklch(hexToRgb(base))
  const c = Math.max(0.06, C)
  const offsets: Record<Harmony, number[]> = {
    analog: [0, 28, -28, 56, -56, 14, -14, 42],
    complement: [0, 180, 20, 200, -20, 160, 10, 190],
    triad: [0, 120, 240, 20, 140, 260, -20, 100],
    mono: [0, 0, 0, 0, 0, 0, 0, 0],
  }
  const lights = dark
    ? [0.55, 0.45, 0.62, 0.38, 0.5, 0.68, 0.42, 0.58]
    : [0.68, 0.6, 0.76, 0.54, 0.72, 0.64, 0.8, 0.58]
  const colors = Array.from({ length: count }, (_, i) =>
    oklchHex(
      kind === "mono" ? lights[i] : (lights[i] + L) / 2,
      kind === "mono" ? c * (0.6 + 0.15 * i) : c,
      H + offsets[kind][i % 8]
    )
  )
  const bg = dark
    ? oklchHex(0.16, Math.min(0.03, c * 0.3), H)
    : oklchHex(0.96, Math.min(0.02, c * 0.2), H)
  return [bg, ...colors]
}

export function parseHexList(text: string): string[] {
  const out: string[] = []
  for (const m of text.matchAll(/#?\b([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
    let h = m[1]
    if (h.length === 3)
      h = h
        .split("")
        .map((c) => c + c)
        .join("")
    out.push(`#${h.toUpperCase()}`)
  }
  return out.slice(0, MAX_ORBS + 1)
}

/** k-means auf einem verkleinerten Bild, sortiert nach Häufigkeit */
export async function paletteFromImage(
  file: File,
  k: number
): Promise<string[]> {
  const bmp = await createImageBitmap(file)
  const S = 80
  const scale = Math.min(1, S / Math.max(bmp.width, bmp.height))
  const w = Math.max(1, Math.round(bmp.width * scale))
  const h = Math.max(1, Math.round(bmp.height * scale))
  const cnv = document.createElement("canvas")
  cnv.width = w
  cnv.height = h
  const ctx = cnv.getContext("2d")!
  ctx.drawImage(bmp, 0, 0, w, h)
  bmp.close()
  const d = ctx.getImageData(0, 0, w, h).data
  const px: RGB[] = []
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) continue
    px.push([d[i] / 255, d[i + 1] / 255, d[i + 2] / 255])
  }
  if (px.length === 0) return []
  let centers: RGB[] = Array.from(
    { length: k },
    (_, i) => px[Math.floor(((i + 0.5) / k) * px.length)]
  )
  let counts = new Array(k).fill(0)
  for (let iter = 0; iter < 12; iter++) {
    const sums = centers.map(() => [0, 0, 0])
    counts = new Array(k).fill(0)
    for (const p of px) {
      let best = 0,
        bd = Infinity
      centers.forEach((c, j) => {
        const dd = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2
        if (dd < bd) {
          bd = dd
          best = j
        }
      })
      sums[best][0] += p[0]
      sums[best][1] += p[1]
      sums[best][2] += p[2]
      counts[best]++
    }
    centers = centers.map((c, j) =>
      counts[j]
        ? ([
            sums[j][0] / counts[j],
            sums[j][1] / counts[j],
            sums[j][2] / counts[j],
          ] as RGB)
        : c
    )
  }
  return centers
    .map((c, j) => ({ hex: rgbToHex(c), n: counts[j] }))
    .sort((a, b) => b.n - a.n)
    .map((c) => c.hex)
}

/** Palette auf den Zustand legen: hellste (oder häufigste) Farbe wird Hintergrund */
export function applyPalette(
  s: GradientState,
  colors: string[],
  bgFirst = true
): GradientState {
  if (colors.length === 0) return s
  let bg = colors[0]
  let rest = colors.slice(1)
  if (!bgFirst) {
    const sorted = [...colors].sort(
      (a, b) => rgbToOklch(hexToRgb(b))[0] - rgbToOklch(hexToRgb(a))[0]
    )
    bg = sorted[0]
    rest = colors.filter((c) => c !== bg)
  }
  if (rest.length === 0) rest = [bg]
  return {
    ...s,
    bg,
    orbs: s.orbs.map((o, i) => ({ ...o, color: rest[i % rest.length] })),
  }
}

/** Zufall: ungesperrte Orbs bekommen neue Lage, Größe und (optional) Farbe */
export function randomize(
  s: GradientState,
  locked: boolean[],
  newColors: boolean
): GradientState {
  const seed = Math.floor(Math.random() * 1e6)
  const r = (i: number, k: number) => hash(seed, i, k)
  let palette: string[] | null = null
  if (newColors) {
    const dark = rgbToOklch(hexToRgb(s.bg))[0] < 0.5
    const kinds: ("analog" | "complement" | "triad")[] = [
      "analog",
      "complement",
      "triad",
    ]
    const base = oklchHex(0.65, 0.12, r(99, 1) * 360)
    palette = harmonyPalette(
      base,
      kinds[Math.floor(r(99, 2) * 3)],
      s.orbs.length,
      dark
    )
  }
  return {
    ...s,
    seed,
    bg: palette && !locked.every(Boolean) ? palette[0] : s.bg,
    orbs: s.orbs.map((o, i) =>
      locked[i]
        ? o
        : {
            ...o,
            x: Math.round(-15 + r(i, 1) * 95),
            y: Math.round(-15 + r(i, 2) * 95),
            w: Math.round(35 + r(i, 3) * 55),
            h: Math.round(35 + r(i, 4) * 55),
            blur: Math.round(70 + r(i, 5) * 50),
            op: Math.round(45 + r(i, 6) * 40),
            color: palette ? palette[1 + i] : o.color,
          }
    ),
  }
}

export function addOrb(s: GradientState): GradientState {
  if (s.orbs.length >= MAX_ORBS) return s
  const i = s.orbs.length
  const src = s.orbs[i % s.orbs.length]
  return {
    ...s,
    orbs: [
      ...s.orbs,
      makeOrb({
        color: src?.color ?? "#C8906A",
        x: Math.round(hash(s.seed, i, 11) * 70),
        y: Math.round(hash(s.seed, i, 12) * 70),
        w: 45,
        h: 45,
        blur: 90,
        op: 55,
      }),
    ],
  }
}
