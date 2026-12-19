// Zustandsmodell des Gradient Studio. Alles, was ein Verlauf ist, steckt in
// einem serialisierbaren Objekt: Vorschau, Export, Link, Favoriten und
// Embed lesen dasselbe Format.

export const STATE_VERSION = 2
export const MAX_ORBS = 8
export const MIN_ORBS = 1

export type BlendMode = "normal" | "screen" | "multiply" | "soft-light"
export const BLEND_MODES: BlendMode[] = [
  "normal",
  "screen",
  "multiply",
  "soft-light",
]

export interface Orb {
  color: string
  /** linke obere Ecke in % der Breite / Höhe (wie die alte Version) */
  x: number
  y: number
  /** Größe in % der Breite / Höhe */
  w: number
  h: number
  /** Weichheit 0–150 (Rand in % des Radius) */
  blur: number
  /** Deckkraft 0–100 */
  op: number
  blend: BlendMode
  /** Anteil an der globalen Bewegung 0–200 % */
  motion: number
}

export interface Motion {
  playing: boolean
  /** Loop-Dauer in Sekunden */
  duration: number
  /** Wandern 0–100 */
  drift: number
  /** Atmen 0–100 */
  breathe: number
  /** Farbwechsel in Grad Farbton 0–180 */
  hue: number
  /** Filmkorn flackert pro Bild */
  grainFlicker: boolean
}

export interface Flow {
  /** Verwirbelung 0–100, 0 = aus */
  amount: number
  /** Größe der Wirbel 0–100 */
  scale: number
}

export type TextPos = "top-left" | "center" | "bottom-left"
export interface TextLayer {
  enabled: boolean
  title: string
  subtitle: string
  pos: TextPos
  /** "auto" wählt Schwarz oder Weiß nach Kontrast */
  color: "auto" | "light" | "dark"
  /** Größe 0–100 */
  size: number
}

export interface GradientState {
  v: number
  name: string
  seed: number
  bg: string
  grain: number
  /** Korngröße 1–4 */
  grainSize: number
  /** farbiges statt neutrales Korn */
  grainColor: boolean
  orbs: Orb[]
  motion: Motion
  flow: Flow
  text: TextLayer
}

export const DEFAULT_MOTION: Motion = {
  playing: false,
  duration: 8,
  drift: 40,
  breathe: 20,
  hue: 0,
  grainFlicker: true,
}

export const DEFAULT_FLOW: Flow = { amount: 0, scale: 40 }

export const DEFAULT_TEXT: TextLayer = {
  enabled: false,
  title: "",
  subtitle: "",
  pos: "bottom-left",
  color: "auto",
  size: 50,
}

export function makeOrb(partial: Partial<Orb> = {}): Orb {
  return {
    color: "#C8906A",
    x: 30,
    y: 30,
    w: 50,
    h: 50,
    blur: 90,
    op: 70,
    blend: "normal",
    motion: 100,
    ...partial,
  }
}

const clamp = (v: unknown, min: number, max: number, fallback: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : fallback
  return Math.min(max, Math.max(min, n))
}

const HEX = /^#[0-9a-fA-F]{6}$/
const hex = (v: unknown, fallback: string) =>
  typeof v === "string" && HEX.test(v) ? v.toUpperCase() : fallback

/** Macht aus beliebigem (auch altem oder fremdem) Input einen gültigen Zustand. */
export function normalize(input: unknown): GradientState {
  const s = (input && typeof input === "object" ? input : {}) as Record<
    string,
    unknown
  >
  const rawOrbs = Array.isArray(s.orbs) ? s.orbs.slice(0, MAX_ORBS) : []
  const orbs = rawOrbs.map((o) => {
    const r = (o && typeof o === "object" ? o : {}) as Record<string, unknown>
    const d = makeOrb()
    return {
      color: hex(r.color, d.color),
      x: clamp(r.x, -30, 130, d.x),
      y: clamp(r.y, -30, 130, d.y),
      w: clamp(r.w, 10, 150, d.w),
      h: clamp(r.h, 10, 150, d.h),
      blur: clamp(r.blur, 0, 150, d.blur),
      op: clamp(r.op, 0, 100, d.op),
      blend: BLEND_MODES.includes(r.blend as BlendMode)
        ? (r.blend as BlendMode)
        : "normal",
      motion: clamp(r.motion, 0, 200, d.motion),
    }
  })
  if (orbs.length === 0) orbs.push(makeOrb())
  const m = (
    s.motion && typeof s.motion === "object" ? s.motion : {}
  ) as Record<string, unknown>
  const f = (s.flow && typeof s.flow === "object" ? s.flow : {}) as Record<
    string,
    unknown
  >
  const t = (s.text && typeof s.text === "object" ? s.text : {}) as Record<
    string,
    unknown
  >
  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.slice(0, max) : ""
  return {
    v: STATE_VERSION,
    name: str(s.name, 60) || "Eigener Verlauf",
    seed: Math.floor(clamp(s.seed, 0, 1e6, 1)),
    bg: hex(s.bg, "#F5EDE8"),
    grain: clamp(s.grain, 0, 25, 10),
    grainSize: Math.round(clamp(s.grainSize, 1, 4, 1)),
    grainColor: s.grainColor === true,
    orbs,
    motion: {
      playing: m.playing === true,
      duration: clamp(m.duration, 2, 20, DEFAULT_MOTION.duration),
      drift: clamp(m.drift, 0, 100, DEFAULT_MOTION.drift),
      breathe: clamp(m.breathe, 0, 100, DEFAULT_MOTION.breathe),
      hue: clamp(m.hue, 0, 180, DEFAULT_MOTION.hue),
      grainFlicker: m.grainFlicker !== false,
    },
    flow: {
      amount: clamp(f.amount, 0, 100, DEFAULT_FLOW.amount),
      scale: clamp(f.scale, 0, 100, DEFAULT_FLOW.scale),
    },
    text: {
      enabled: t.enabled === true,
      title: str(t.title, 120),
      subtitle: str(t.subtitle, 160),
      pos: (["top-left", "center", "bottom-left"] as TextPos[]).includes(
        t.pos as TextPos
      )
        ? (t.pos as TextPos)
        : DEFAULT_TEXT.pos,
      color: (["auto", "light", "dark"] as const).includes(
        t.color as "auto" | "light" | "dark"
      )
        ? (t.color as TextLayer["color"])
        : "auto",
      size: clamp(t.size, 0, 100, DEFAULT_TEXT.size),
    },
  }
}

export function hasMotion(s: GradientState): boolean {
  const m = s.motion
  return (
    m.drift > 0 ||
    m.breathe > 0 ||
    m.hue > 0 ||
    (m.grainFlicker && s.grain > 0) ||
    s.flow.amount > 0
  )
}

// ─── Link-Kodierung (URL-Hash) ───────────────────────────────────────────────

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let bin = ""
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function fromBase64Url(b64: string): string {
  const pad = b64.replace(/-/g, "+").replace(/_/g, "/")
  const bin = atob(pad + "===".slice((pad.length + 3) % 4))
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeState(s: GradientState): string {
  // "playing" gehört nicht in den Link: Empfänger entscheidet selbst.
  const { motion, ...rest } = s
  return toBase64Url(
    JSON.stringify({ ...rest, motion: { ...motion, playing: undefined } })
  )
}

export function decodeState(hash: string): GradientState | null {
  try {
    const raw = hash.replace(/^#/, "").replace(/^g=/, "")
    if (!raw) return null
    return normalize(JSON.parse(fromBase64Url(raw)))
  } catch {
    return null
  }
}

export function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "gradient"
  )
}
