/**
 * Animiert alle Topografie-Flächen (`[data-topo]`) einer Seite.
 *
 * - Ein einziger WebGL2-Kontext für alle Flächen: Jede sichtbare Fläche wird
 *   nacheinander in eine gemeinsame Offscreen-Canvas gerendert und von dort
 *   in ihre eigene 2D-Canvas kopiert. So bleibt es auch bei langen Listen bei
 *   einem Kontext (Browser erlauben nur ~16).
 * - Bis zum Start steht das vorgerenderte Standbild (CSS-Maske). Der Shader
 *   startet erst nach der ersten Interaktion oder nach 4 s, blendet dann ein
 *   und beginnt bei t = 0, also genau beim Standbild.
 * - Bei `prefers-reduced-motion` oder ohne WebGL2 bleibt es beim Standbild.
 * - Gezeichnet wird nur, was sichtbar ist, mit höchstens 30 fps.
 */
import { TOPO_FRAG, TOPO_VARIANTS, TOPO_VERT } from "@/lib/topo-field.mjs"
import type { TopoVariant } from "@/lib/topo-field.mjs"

const START_FALLBACK_MS = 4000
const FRAME_MS = 1000 / 30
const MAX_DPR = 2
const START_EVENTS = [
  "scroll",
  "pointermove",
  "pointerdown",
  "touchstart",
  "keydown",
] as const

interface Surface {
  el: HTMLElement
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  seed: number
  lines: number
  hi: number
  variant: TopoVariant
  live: boolean
}

type Uniforms = Record<
  | "uRes"
  | "uT"
  | "uSeed"
  | "uLines"
  | "uLw"
  | "uLwMajor"
  | "uColor"
  | "uHi"
  | "uInk"
  | "uHiLevel"
  | "uFillA",
  WebGLUniformLocation | null
>

let registered = false
let interacted = false

/** Einmal pro Dokument registrieren; läuft dann bei jedem Seitenwechsel. */
export function initTopo(): void {
  if (registered) return
  registered = true
  document.addEventListener("astro:page-load", setupPage)
  document.addEventListener("astro:before-swap", teardown)
  setupPage()
}

function setupPage(): void {
  teardown()
  if (!document.querySelector("[data-topo]")) return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (interacted) {
    start()
    return
  }
  let done = false
  const go = () => {
    if (done) return
    done = true
    interacted = true
    window.clearTimeout(timer)
    START_EVENTS.forEach((e) => window.removeEventListener(e, go))
    cancelGate = null
    start()
  }
  const timer = window.setTimeout(go, START_FALLBACK_MS)
  START_EVENTS.forEach((e) =>
    window.addEventListener(e, go, { passive: true, once: true })
  )
  cancelGate = () => {
    done = true
    window.clearTimeout(timer)
    START_EVENTS.forEach((e) => window.removeEventListener(e, go))
  }
}

let cancelGate: (() => void) | null = null
let stopPage: (() => void) | null = null

function teardown(): void {
  cancelGate?.()
  cancelGate = null
  stopPage?.()
  stopPage = null
}

// Ein Kontext für die ganze Sitzung, auch über Seitenwechsel hinweg
let shared:
  | { gl: WebGL2RenderingContext; canvas: HTMLCanvasElement; U: Uniforms }
  | null
  | undefined

function getShared() {
  if (shared !== undefined) return shared
  const canvas = document.createElement("canvas")
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  })
  const U = gl ? compile(gl) : null
  shared = gl && U ? { gl, canvas, U } : null
  return shared
}

function compile(gl: WebGL2RenderingContext): Uniforms | null {
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)
    if (!s) return null
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  const vs = shader(gl.VERTEX_SHADER, TOPO_VERT)
  const fs = shader(gl.FRAGMENT_SHADER, TOPO_FRAG)
  const prog = gl.createProgram()
  if (!vs || !fs || !prog) return null
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.bindAttribLocation(prog, 0, "p")
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const names = [
    "uRes",
    "uT",
    "uSeed",
    "uLines",
    "uLw",
    "uLwMajor",
    "uColor",
    "uHi",
    "uInk",
    "uHiLevel",
    "uFillA",
  ] as const
  return Object.fromEntries(
    names.map((n) => [n, gl.getUniformLocation(prog, n)])
  ) as Uniforms
}

/** Berechnete CSS-Farbe (auch oklch) → lineares 0…1-RGB über einen 1×1-Canvas. */
function cssColorToRgb(color: string): [number, number, number] {
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const ctx = c.getContext("2d")
  if (!ctx) return [0, 0, 0]
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

function start(): void {
  const ctx3 = getShared()
  if (!ctx3) return
  const { gl, canvas: glCanvas, U } = ctx3

  const surfaces: Surface[] = []
  const visible = new Set<Surface>()
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const s = surfaces.find((x) => x.el === e.target)
        if (!s) continue
        if (e.isIntersecting) visible.add(s)
        else visible.delete(s)
      }
    },
    { rootMargin: "50px" }
  )

  document.querySelectorAll<HTMLElement>("[data-topo]").forEach((el) => {
    const canvas = document.createElement("canvas")
    canvas.className = "topo-canvas"
    canvas.setAttribute("aria-hidden", "true")
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    el.appendChild(canvas)
    const variant = (
      el.dataset.topo && el.dataset.topo in TOPO_VARIANTS
        ? el.dataset.topo
        : "header"
    ) as TopoVariant
    const s: Surface = {
      el,
      canvas,
      ctx,
      seed: Number(el.dataset.seed) || 0,
      lines: Number(el.dataset.lines) || TOPO_VARIANTS[variant].lines,
      hi: el.dataset.hi ? Number(el.dataset.hi) : Infinity,
      variant,
      live: false,
    }
    surfaces.push(s)
    io.observe(el)
  })

  if (surfaces.length === 0) return
  // Farben aus dem Theme: Linien (color), Gipfel-Fläche (--primary),
  // Gipfel-Linie (--primary-ink) und Deckkraft der Fläche (--topo-fill)
  const readTheme = () => {
    const cs = getComputedStyle(surfaces[0].el)
    return {
      color: cssColorToRgb(cs.color),
      hi: cssColorToRgb(cs.getPropertyValue("--primary").trim()),
      ink: cssColorToRgb(cs.getPropertyValue("--primary-ink").trim()),
      fill: Number(cs.getPropertyValue("--topo-fill")) || 0,
    }
  }
  let theme = readTheme()
  const themeObserver = new MutationObserver(() => {
    theme = readTheme()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })

  const t0 = performance.now()
  let last = 0

  let raf = 0
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    if (visible.size === 0 || now - last < FRAME_MS) return
    last = now
    const t = (now - t0) / 1000
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)

    for (const s of visible) {
      const w = Math.max(1, Math.round(s.el.clientWidth * dpr))
      const h = Math.max(1, Math.round(s.el.clientHeight * dpr))
      if (s.canvas.width !== w || s.canvas.height !== h) {
        s.canvas.width = w
        s.canvas.height = h
      }
      // Gemeinsame Canvas wächst nur, damit sie nicht pro Fläche neu alloziert
      if (glCanvas.width < w || glCanvas.height < h) {
        glCanvas.width = Math.max(glCanvas.width, w)
        glCanvas.height = Math.max(glCanvas.height, h)
      }
      const [lw, lwMajor] = TOPO_VARIANTS[s.variant].lw
      gl.viewport(0, 0, w, h)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(U.uRes, w, h)
      gl.uniform1f(U.uT, t)
      gl.uniform1f(U.uSeed, s.seed)
      gl.uniform1f(U.uLines, s.lines)
      gl.uniform1f(U.uLw, lw * dpr)
      gl.uniform1f(U.uLwMajor, lwMajor * dpr)
      gl.uniform3f(U.uColor, ...theme.color)
      gl.uniform3f(U.uHi, ...theme.hi)
      gl.uniform3f(U.uInk, ...theme.ink)
      // Infinity kann WebGL nicht: ohne Gipfel einfach eine unerreichbare Linie
      gl.uniform1f(U.uHiLevel, Number.isFinite(s.hi) ? s.hi : 1e6)
      gl.uniform1f(U.uFillA, theme.fill)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      s.ctx.clearRect(0, 0, w, h)
      // WebGL zählt von unten: der gerenderte Bereich liegt am unteren Rand
      s.ctx.drawImage(glCanvas, 0, glCanvas.height - h, w, h, 0, 0, w, h)
      if (!s.live) {
        s.live = true
        s.el.dataset.topoLive = ""
      }
    }
  }
  raf = requestAnimationFrame(frame)

  stopPage = () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    themeObserver.disconnect()
  }
}
