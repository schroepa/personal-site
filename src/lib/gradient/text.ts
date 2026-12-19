// Text-Layer: Titel und Untertitel in Geist, auf Canvas gezeichnet, damit
// Vorschau, Bild und Video identisch sind.

import { contrastRatio, TEXT_DARK, TEXT_LIGHT, type RGB } from "./color"
import type { TextLayer } from "./state"

type Ctx2D = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D

export const FONT_FAMILY = '"Geist Variable", system-ui, sans-serif'

export async function ensureFont(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return
  try {
    await Promise.all([
      document.fonts.load(`600 64px ${FONT_FAMILY}`),
      document.fonts.load(`400 32px ${FONT_FAMILY}`),
    ])
  } catch {
    /* Systemschrift als Fallback */
  }
}

export interface TextMetrics {
  titlePx: number
  subPx: number
  pad: number
  maxW: number
}

export function textMetrics(t: TextLayer, W: number, H: number): TextMetrics {
  const m = Math.min(W, H)
  const titlePx = Math.round(m * (0.05 + (t.size / 100) * 0.11))
  return {
    titlePx,
    subPx: Math.max(10, Math.round(titlePx * 0.38)),
    pad: Math.round(m * 0.07),
    maxW: t.pos === "center" ? W * 0.84 : W * 0.78,
  }
}

function wrap(ctx: Ctx2D, text: string, maxW: number): string[] {
  const lines: string[] = []
  for (const para of text.split("\n")) {
    let line = ""
    for (const word of para.split(/\s+/)) {
      const test = line ? `${line} ${word}` : word
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line)
        line = word
      } else line = test
    }
    lines.push(line)
  }
  return lines.filter((l, i) => l || i === 0)
}

/** Box, die der Text einnimmt (für Kontrastmessung), relativ 0–1 */
export function textBox(t: TextLayer): [number, number, number, number] {
  if (t.pos === "center") return [0.15, 0.35, 0.7, 0.3]
  if (t.pos === "top-left") return [0.05, 0.05, 0.6, 0.35]
  return [0.05, 0.6, 0.6, 0.35]
}

/** Mittlere Farbe einer Region eines Canvas */
export function averageColor(
  src: CanvasImageSource,
  W: number,
  H: number,
  box: [number, number, number, number]
): RGB {
  const c = document.createElement("canvas")
  c.width = 16
  c.height = 16
  const ctx = c.getContext("2d", { willReadFrequently: true })!
  ctx.drawImage(
    src,
    box[0] * W,
    box[1] * H,
    box[2] * W,
    box[3] * H,
    0,
    0,
    16,
    16
  )
  const d = ctx.getImageData(0, 0, 16, 16).data
  let r = 0,
    g = 0,
    b = 0
  for (let i = 0; i < d.length; i += 4) {
    r += d[i]
    g += d[i + 1]
    b += d[i + 2]
  }
  const n = (d.length / 4) * 255
  return [r / n, g / n, b / n]
}

export interface TextColorChoice {
  rgb: RGB
  ratio: number
}

export function chooseTextColor(t: TextLayer, under: RGB): TextColorChoice {
  const dark = contrastRatio(TEXT_DARK, under)
  const light = contrastRatio(TEXT_LIGHT, under)
  if (t.color === "dark") return { rgb: TEXT_DARK, ratio: dark }
  if (t.color === "light") return { rgb: TEXT_LIGHT, ratio: light }
  return dark >= light
    ? { rgb: TEXT_DARK, ratio: dark }
    : { rgb: TEXT_LIGHT, ratio: light }
}

export function drawText(
  ctx: Ctx2D,
  t: TextLayer,
  W: number,
  H: number,
  color: RGB
) {
  if (!t.enabled || (!t.title && !t.subtitle)) return
  const m = textMetrics(t, W, H)
  const css = `rgb(${color.map((v) => Math.round(v * 255)).join(",")})`
  ctx.save()
  ctx.fillStyle = css
  ctx.textBaseline = "alphabetic"
  const center = t.pos === "center"
  ctx.textAlign = center ? "center" : "left"
  ctx.font = `600 ${m.titlePx}px ${FONT_FAMILY}`
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${-0.025 * m.titlePx}px`
  const titleLines = t.title ? wrap(ctx, t.title, m.maxW) : []
  const lhT = m.titlePx * 1.05
  ctx.font = `400 ${m.subPx}px ${FONT_FAMILY}`
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"
  const subLines = t.subtitle ? wrap(ctx, t.subtitle, m.maxW) : []
  const lhS = m.subPx * 1.4
  const gap = titleLines.length && subLines.length ? m.subPx * 0.9 : 0
  const blockH = titleLines.length * lhT + gap + subLines.length * lhS
  let y: number
  if (t.pos === "top-left") y = m.pad
  else if (center) y = (H - blockH) / 2
  else y = H - m.pad - blockH
  const x = center ? W / 2 : m.pad
  ctx.font = `600 ${m.titlePx}px ${FONT_FAMILY}`
  if ("letterSpacing" in ctx) ctx.letterSpacing = `${-0.025 * m.titlePx}px`
  for (const line of titleLines) {
    y += lhT
    ctx.fillText(line, x, y - lhT * 0.2)
  }
  y += gap
  ctx.font = `400 ${m.subPx}px ${FONT_FAMILY}`
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"
  ctx.globalAlpha = 0.82
  for (const line of subLines) {
    y += lhS
    ctx.fillText(line, x, y - lhS * 0.28)
  }
  ctx.restore()
}
