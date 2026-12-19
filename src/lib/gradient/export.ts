// Export: Bild, Video, GIF, PNG-Sequenz. Alles rendert mit demselben Shader
// wie die Vorschau. Schwere Bibliotheken werden erst beim Klick geladen.

import { resolveFrame } from "./motion"
import {
  createRenderer,
  renderOptions,
  type GradientRenderer,
} from "./renderer"
import { slugify, type GradientState } from "./state"
import {
  averageColor,
  chooseTextColor,
  drawText,
  ensureFont,
  textBox,
  type TextColorChoice,
} from "./text"

export type ImageType = "png" | "jpeg" | "webp"
export type VideoType = "mp4" | "webm"

export interface Progress {
  (done: number): void
}

/** Zeichenfläche mit Shader + Text-Layer in Zielgröße */
class Compositor {
  gl: HTMLCanvasElement
  out: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  r: GradientRenderer
  textColor: TextColorChoice | null = null
  constructor(
    public s: GradientState,
    public W: number,
    public H: number
  ) {
    this.gl = document.createElement("canvas")
    this.r = createRenderer(this.gl, { preserve: true })
    this.r.setSize(W, H)
    this.out = document.createElement("canvas")
    this.out.width = W
    this.out.height = H
    this.ctx = this.out.getContext("2d")!
  }
  frame(t: number, i: number) {
    this.r.render(resolveFrame(this.s, t, i), renderOptions(this.s))
    this.ctx.drawImage(this.gl, 0, 0)
    const tx = this.s.text
    if (tx.enabled && (tx.title || tx.subtitle)) {
      if (!this.textColor) {
        this.textColor = chooseTextColor(
          tx,
          averageColor(this.out, this.W, this.H, textBox(tx))
        )
      }
      drawText(this.ctx, tx, this.W, this.H, this.textColor.rgb)
    }
    return this.out
  }
  dispose() {
    this.r.dispose()
  }
}

export function fileName(s: GradientState, W: number, H: number, ext: string) {
  return `gradient-${slugify(s.name)}-${W}x${H}.${ext}`
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

const toBlob = (c: HTMLCanvasElement, type: string, q?: number) =>
  new Promise<Blob>((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), type, q)
  )

export async function exportImage(
  s: GradientState,
  W: number,
  H: number,
  type: ImageType,
  t = 0
): Promise<Blob> {
  await ensureFont()
  const c = new Compositor(s, W, H)
  try {
    const out = c.frame(t, 0)
    return await toBlob(out, `image/${type}`, type === "png" ? undefined : 0.92)
  } finally {
    c.dispose()
  }
}

/** Kleines Standbild für Kontrastmessung und Vorschaubilder */
export function measureTextContrast(s: GradientState, W: number, H: number) {
  const scale = 240 / Math.max(W, H)
  const w = Math.max(8, Math.round(W * scale)),
    h = Math.max(8, Math.round(H * scale))
  const c = new Compositor({ ...s, text: { ...s.text, enabled: false } }, w, h)
  try {
    const out = c.frame(0, 0)
    return chooseTextColor(s.text, averageColor(out, w, h, textBox(s.text)))
  } finally {
    c.dispose()
  }
}

// ─── Video ───────────────────────────────────────────────────────────────────

export function supportsWebCodecs() {
  return typeof window !== "undefined" && "VideoEncoder" in window
}

export async function exportVideo(
  s: GradientState,
  W0: number,
  H0: number,
  type: VideoType,
  opts: {
    fps?: number
    loops?: number
    onProgress?: Progress
    signal?: AbortSignal
  } = {}
): Promise<Blob> {
  const fps = opts.fps ?? 30
  const loops = opts.loops ?? 1
  // Encoder wollen gerade Kantenlängen
  const W = W0 - (W0 % 2),
    H = H0 - (H0 % 2)
  await ensureFont()
  const total = Math.round(s.motion.duration * fps)
  const comp = new Compositor(s, W, H)

  try {
    if (!supportsWebCodecs()) {
      if (type !== "webm") throw new Error("NO_WEBCODECS")
      return await recordRealtime(comp, total, fps, loops, opts)
    }
    const mb = await import("mediabunny")
    const format =
      type === "mp4" ? new mb.Mp4OutputFormat() : new mb.WebMOutputFormat()
    const codec = await mb.getFirstEncodableVideoCodec(
      format.getSupportedVideoCodecs(),
      {
        width: W,
        height: H,
      }
    )
    if (!codec) throw new Error("NO_CODEC")
    const target = new mb.BufferTarget()
    const output = new mb.Output({ format, target })
    const source = new mb.CanvasSource(comp.out, {
      codec,
      bitrate: mb.QUALITY_HIGH,
      keyFrameInterval: 2,
    })
    output.addVideoTrack(source, { frameRate: fps })
    await output.start()
    const frames = total * loops
    for (let i = 0; i < frames; i++) {
      if (opts.signal?.aborted) {
        await output.cancel()
        throw new DOMException("aborted", "AbortError")
      }
      const k = i % total
      comp.frame(k / total, k)
      await source.add(i / fps, 1 / fps)
      opts.onProgress?.((i + 1) / frames)
    }
    await output.finalize()
    return new Blob([target.buffer!], {
      type: type === "mp4" ? "video/mp4" : "video/webm",
    })
  } finally {
    comp.dispose()
  }
}

/** Fallback ohne WebCodecs: MediaRecorder in Echtzeit (nur WebM) */
async function recordRealtime(
  comp: Compositor,
  total: number,
  fps: number,
  loops: number,
  opts: { onProgress?: Progress; signal?: AbortSignal }
): Promise<Blob> {
  const stream = comp.out.captureStream(fps)
  const mime = [
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ].find((m) => MediaRecorder.isTypeSupported(m))
  const rec = new MediaRecorder(stream, {
    mimeType: mime,
    videoBitsPerSecond: 12_000_000,
  })
  const chunks: Blob[] = []
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data)
  const done = new Promise<void>((res) => (rec.onstop = () => res()))
  rec.start()
  const frames = total * loops
  const start = performance.now()
  await new Promise<void>((res) => {
    const tick = () => {
      const i = Math.floor(((performance.now() - start) / 1000) * fps)
      if (i >= frames || opts.signal?.aborted) return res()
      const k = i % total
      comp.frame(k / total, k)
      opts.onProgress?.(i / frames)
      requestAnimationFrame(tick)
    }
    tick()
  })
  rec.stop()
  await done
  if (opts.signal?.aborted) throw new DOMException("aborted", "AbortError")
  return new Blob(chunks, { type: "video/webm" })
}

// ─── GIF ─────────────────────────────────────────────────────────────────────

export async function exportGif(
  s: GradientState,
  W: number,
  H: number,
  opts: { fps?: number; onProgress?: Progress; signal?: AbortSignal } = {}
): Promise<Blob> {
  const fps = opts.fps ?? 15
  await ensureFont()
  const { GIFEncoder, quantize, applyPalette } = await import("gifenc")
  const total = Math.round(s.motion.duration * fps)
  // Rauschen lässt sich in GIFs kaum komprimieren: ohne Korn bleibt die Datei klein
  const gs: GradientState = {
    ...s,
    grain: 0,
    motion: { ...s.motion, grainFlicker: false },
  }
  const comp = new Compositor(gs, W, H)
  try {
    const gif = GIFEncoder()
    const delay = Math.round(1000 / fps)
    for (let i = 0; i < total; i++) {
      if (opts.signal?.aborted) throw new DOMException("aborted", "AbortError")
      const out = comp.frame(i / total, i)
      const data = comp.ctx.getImageData(0, 0, out.width, out.height).data
      const palette = quantize(data, 256)
      const index = applyPalette(data, palette)
      gif.writeFrame(index, W, H, { palette, delay })
      opts.onProgress?.((i + 1) / total)
      if (i % 4 === 0) await new Promise((r) => setTimeout(r))
    }
    gif.finish()
    return new Blob([gif.bytes() as BlobPart], { type: "image/gif" })
  } finally {
    comp.dispose()
  }
}

// ─── PNG-Sequenz (ZIP) ───────────────────────────────────────────────────────

export async function exportFrames(
  s: GradientState,
  W: number,
  H: number,
  opts: { fps?: number; onProgress?: Progress; signal?: AbortSignal } = {}
): Promise<Blob> {
  const fps = opts.fps ?? 30
  await ensureFont()
  const { zipSync } = await import("fflate")
  const total = Math.round(s.motion.duration * fps)
  const comp = new Compositor(s, W, H)
  const files: Record<string, [Uint8Array, { level: 0 }]> = {}
  try {
    for (let i = 0; i < total; i++) {
      if (opts.signal?.aborted) throw new DOMException("aborted", "AbortError")
      const out = comp.frame(i / total, i)
      const blob = await toBlob(out, "image/png")
      files[`frame-${String(i).padStart(4, "0")}.png`] = [
        new Uint8Array(await blob.arrayBuffer()),
        { level: 0 },
      ]
      opts.onProgress?.((i + 1) / total)
    }
    const zip = zipSync(files)
    return new Blob([zip as BlobPart], { type: "application/zip" })
  } finally {
    comp.dispose()
  }
}
