// Bewegung als reine Funktion der Loop-Phase t ∈ [0, 1).
// Alle Frequenzen sind ganzzahlig, deshalb passt das letzte Bild exakt an das
// erste. Bei t = 0 entspricht jedes Orb genau seinen Reglerwerten: Das
// Standbild ändert sich nicht, egal wie die Bewegung eingestellt ist.

import { hexToRgb, rotateHue, type RGB } from "./color"
import type { BlendMode, GradientState } from "./state"

export interface ResolvedOrb {
  /** Mittelpunkt 0–1 relativ zu Breite / Höhe */
  cx: number
  cy: number
  /** Radius 0–1 relativ zu Breite / Höhe */
  rx: number
  ry: number
  /** Weichheit σ relativ zur längeren Kante */
  soft: number
  op: number
  color: RGB
  blend: BlendMode
}

export interface Frame {
  bg: RGB
  orbs: ResolvedOrb[]
  /** Phase für die Flow-Verwirbelung */
  t: number
  /** Korn-Seed: ändert sich pro Bild, wenn Filmkorn flackert */
  grainSeed: number
}

/** deterministische Pseudo-Zufallszahl 0–1 */
export function hash(seed: number, i: number, k: number): number {
  let h = (seed * 374761393 + i * 668265263 + k * 2147483647) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967295
}

const TAU = Math.PI * 2
const wave = (t: number, f: number, p: number) =>
  Math.sin(TAU * (f * t + p)) - Math.sin(TAU * p)

export function orbOffsets(s: GradientState, i: number, t: number) {
  const o = s.orbs[i]
  const k = o.motion / 100
  const drift = (s.motion.drift / 100) * 0.12 * k
  const fx = 1 + Math.floor(hash(s.seed, i, 1) * 2)
  const fy = 1 + Math.floor(hash(s.seed, i, 2) * 2)
  const sx = hash(s.seed, i, 7) > 0.5 ? 1 : -1
  const dx = drift * sx * wave(t, fx, hash(s.seed, i, 3))
  const dy = drift * wave(t, fy, hash(s.seed, i, 4))
  const breathe = (s.motion.breathe / 100) * 0.12 * k
  const scale = 1 + breathe * wave(t, 1, hash(s.seed, i, 5))
  const opk = 1 + breathe * 0.6 * wave(t, 1, hash(s.seed, i, 6) + 0.25)
  const hue = s.motion.hue * k * wave(t, 1, i * 0.13)
  return { dx, dy, scale, opk, hue }
}

export function resolveFrame(
  s: GradientState,
  t: number,
  frameIndex = 0
): Frame {
  const orbs = s.orbs.map((o, i) => {
    const m = orbOffsets(s, i, t)
    const rx = (o.w / 200) * m.scale
    const ry = (o.h / 200) * m.scale
    return {
      cx: (o.x + o.w / 2) / 100 + m.dx,
      cy: (o.y + o.h / 2) / 100 + m.dy,
      rx,
      ry,
      soft: Math.max(0.001, o.blur / 1100),
      op: Math.min(1, Math.max(0, (o.op / 100) * m.opk)),
      color: hexToRgb(m.hue ? rotateHue(o.color, m.hue) : o.color),
      blend: o.blend,
    }
  })
  const bgHue = s.motion.hue * 0.4 * wave(t, 1, 0.5)
  return {
    bg: hexToRgb(bgHue ? rotateHue(s.bg, bgHue) : s.bg),
    orbs,
    t,
    grainSeed: s.motion.grainFlicker ? (frameIndex % 997) + 1 : 0,
  }
}
