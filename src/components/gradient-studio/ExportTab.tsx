import { useId, useMemo, useRef, useState } from "react"
import {
  cssAnimated,
  cssStatic,
  embedSnippet,
  svgMarkup,
  tailwindClass,
} from "@/lib/gradient/code"
import {
  download,
  exportFrames,
  exportGif,
  exportImage,
  exportVideo,
  fileName,
  supportsWebCodecs,
  type ImageType,
} from "@/lib/gradient/export"
import { FORMAT_GROUPS, FORMATS, MAX_EXPORT_SIDE } from "@/lib/gradient/formats"
import { thumbStyle } from "@/lib/gradient/code"
import { hasMotion, type GradientState } from "@/lib/gradient/state"
import { cn } from "@/lib/utils"
import { Btn, Section, Segmented, Toggle } from "./controls"
import type { Dict, Lang } from "./i18n"

export interface Favorite {
  name: string
  state: GradientState
  ts: number
}

interface Props {
  state: GradientState
  t: Dict
  lang: Lang
  fmtId: string
  setFmtId: (id: string) => void
  custom: { w: number; h: number }
  setCustom: (c: { w: number; h: number }) => void
  retina: boolean
  setRetina: (v: boolean) => void
  out: { w: number; h: number }
  track: (event: string, props?: Record<string, unknown>) => void
  copyLink: () => void
  linkCopied: boolean
  favorites: Favorite[]
  saveFavorite: () => void
  loadFavorite: (f: Favorite) => void
  removeFavorite: (ts: number) => void
}

type CodeKind = "css" | "cssAnim" | "tailwind" | "svg" | "embed"

export default function ExportTab(p: Props) {
  const { state, t, lang, out } = p
  const [busy, setBusy] = useState<{ label: string; progress: number } | null>(
    null
  )
  const [error, setError] = useState("")
  const [fps, setFps] = useState<"24" | "30" | "60">("30")
  const [code, setCode] = useState<CodeKind>("css")
  const [interactive, setInteractive] = useState(true)
  const [copied, setCopied] = useState(false)
  const abort = useRef<AbortController | null>(null)
  const fmtSelect = useId()
  const moving = hasMotion(state)

  const codeText = useMemo(() => {
    const { w, h } = out
    if (code === "css") return cssStatic(state, w, h)
    if (code === "tailwind") return tailwindClass(state, w, h)
    if (code === "svg") return svgMarkup(state, w, h)
    if (code === "embed") return embedSnippet(state, interactive)
    const a = cssAnimated(state, w, h)
    return `${a.html}\n\n<style>\n${a.css}\n</style>`
  }, [code, state, out, interactive])

  const run = async (
    label: string,
    kind: string,
    job: (
      signal: AbortSignal,
      onProgress: (n: number) => void
    ) => Promise<Blob>,
    ext: string,
    w = out.w,
    h = out.h
  ) => {
    setError("")
    const ac = new AbortController()
    abort.current = ac
    setBusy({ label, progress: 0 })
    try {
      const blob = await job(ac.signal, (n) => setBusy({ label, progress: n }))
      download(blob, fileName(state, w, h, ext))
      p.track("gradient_export", { kind, w, h, format: p.fmtId })
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        const msg = (e as Error).message
        setError(
          msg === "NO_WEBCODECS" || msg === "NO_CODEC"
            ? t.noWebCodecs
            : `${t.exportFailed}: ${msg}`
        )
      }
    } finally {
      setBusy(null)
      abort.current = null
    }
  }

  const image = (type: ImageType) =>
    run(
      type.toUpperCase(),
      type,
      () => exportImage(state, out.w, out.h, type),
      type === "jpeg" ? "jpg" : type
    )

  const svg = () => {
    download(
      new Blob([svgMarkup(state, out.w, out.h)], { type: "image/svg+xml" }),
      fileName(state, out.w, out.h, "svg")
    )
    p.track("gradient_export", {
      kind: "svg",
      w: out.w,
      h: out.h,
      format: p.fmtId,
    })
  }

  const gifSize = () => {
    const k = Math.min(1, 640 / Math.max(out.w, out.h))
    return { w: Math.round(out.w * k), h: Math.round(out.h * k) }
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(codeText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
    p.track("gradient_code_copied", { kind: code })
  }

  const numInput =
    "t-mono w-full rounded-md border border-border bg-muted px-2 py-1.5 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
  const groups = Object.keys(FORMAT_GROUPS) as (keyof typeof FORMAT_GROUPS)[]

  return (
    <>
      <Section title={t.format}>
        <label htmlFor={fmtSelect} className="sr-only">
          {t.format}
        </label>
        <select
          id={fmtSelect}
          value={p.fmtId}
          onChange={(e) => p.setFmtId(e.target.value)}
          className="t-small w-full rounded-md border border-border bg-muted px-2 py-2 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
        >
          {groups.map((g) => (
            <optgroup key={g} label={FORMAT_GROUPS[g][lang]}>
              {FORMATS.filter((f) => f.group === g).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label[lang]} · {f.w}×{f.h}
                </option>
              ))}
            </optgroup>
          ))}
          <option value="custom">{t.custom}</option>
        </select>
        {p.fmtId === "custom" && (
          <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <input
              type="number"
              min={16}
              max={MAX_EXPORT_SIDE}
              value={p.custom.w}
              aria-label={t.width}
              onChange={(e) =>
                p.setCustom({ ...p.custom, w: Number(e.target.value) })
              }
              className={numInput}
            />
            <span className="t-label text-muted-foreground">×</span>
            <input
              type="number"
              min={16}
              max={MAX_EXPORT_SIDE}
              value={p.custom.h}
              aria-label={t.height}
              onChange={(e) =>
                p.setCustom({ ...p.custom, h: Number(e.target.value) })
              }
              className={numInput}
            />
          </div>
        )}
        <Toggle label={t.retina} checked={p.retina} onChange={p.setRetina} />
        <p className="t-mono text-muted-foreground">
          {out.w} × {out.h} px
        </p>
      </Section>

      <Section title={t.image}>
        <div className="flex flex-wrap gap-2">
          <Btn primary disabled={!!busy} onClick={() => image("png")}>
            ↓ PNG
          </Btn>
          <Btn disabled={!!busy} onClick={() => image("jpeg")}>
            JPG
          </Btn>
          <Btn disabled={!!busy} onClick={() => image("webp")}>
            WebP
          </Btn>
          <Btn disabled={!!busy} onClick={svg}>
            SVG
          </Btn>
        </div>
      </Section>

      <Section title={t.animation}>
        {!moving && (
          <p className="t-small mb-2 text-muted-foreground">{t.noMotion}</p>
        )}
        <Segmented
          label={t.fps}
          value={fps}
          options={[
            { value: "24", label: "24" },
            { value: "30", label: "30" },
            { value: "60", label: "60" },
          ]}
          onChange={setFps}
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <Btn
            primary
            disabled={!moving || !!busy || !supportsWebCodecs()}
            onClick={() =>
              run(
                "MP4",
                "mp4",
                (signal, onProgress) =>
                  exportVideo(state, out.w, out.h, "mp4", {
                    fps: Number(fps),
                    signal,
                    onProgress,
                  }),
                "mp4",
                out.w - (out.w % 2),
                out.h - (out.h % 2)
              )
            }
          >
            ↓ MP4
          </Btn>
          <Btn
            disabled={!moving || !!busy}
            onClick={() =>
              run(
                "WebM",
                "webm",
                (signal, onProgress) =>
                  exportVideo(state, out.w, out.h, "webm", {
                    fps: Number(fps),
                    signal,
                    onProgress,
                  }),
                "webm",
                out.w - (out.w % 2),
                out.h - (out.h % 2)
              )
            }
          >
            WebM
          </Btn>
          <Btn
            disabled={!moving || !!busy}
            onClick={() => {
              const g = gifSize()
              run(
                "GIF",
                "gif",
                (signal, onProgress) =>
                  exportGif(state, g.w, g.h, { signal, onProgress }),
                "gif",
                g.w,
                g.h
              )
            }}
          >
            GIF
          </Btn>
          <Btn
            disabled={!moving || !!busy}
            onClick={() =>
              run(
                t.frames,
                "frames",
                (signal, onProgress) =>
                  exportFrames(state, out.w, out.h, {
                    fps: Number(fps),
                    signal,
                    onProgress,
                  }),
                "zip"
              )
            }
          >
            {t.frames}
          </Btn>
        </div>
        <p className="t-small mt-2 text-muted-foreground">{t.gifHint}</p>
        {!supportsWebCodecs() && (
          <p className="t-small mt-1 text-muted-foreground">{t.noWebCodecs}</p>
        )}
        {busy && (
          <div className="mt-3" role="status" aria-live="polite">
            <div className="mb-1 flex items-center justify-between">
              <span className="t-label text-muted-foreground">
                {busy.label} · {t.rendering} {Math.round(busy.progress * 100)}%
              </span>
              <button
                type="button"
                onClick={() => abort.current?.abort()}
                className="t-label text-foreground underline"
              >
                {t.cancel}
              </button>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-[var(--primary-ink)] transition-[width] duration-150"
                style={{ width: `${busy.progress * 100}%` }}
              />
            </div>
          </div>
        )}
        {error && (
          <p className="t-small mt-2 text-destructive" role="alert">
            {error}
          </p>
        )}
      </Section>

      <Section title={t.code}>
        <div
          role="tablist"
          aria-label={t.code}
          className="mb-2 flex flex-wrap gap-1"
        >
          {(
            [
              ["css", "CSS"],
              ["cssAnim", lang === "de" ? "CSS animiert" : "Animated CSS"],
              ["tailwind", "Tailwind"],
              ["svg", "SVG"],
              ["embed", "Embed"],
            ] as [CodeKind, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={code === k}
              onClick={() => setCode(k)}
              className={cn(
                "t-label rounded-md px-2 py-1 transition-colors duration-150",
                code === k
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {code === "cssAnim" && (
          <p className="t-small mb-2 text-muted-foreground">{t.cssAnimHint}</p>
        )}
        {code === "embed" && (
          <>
            <p className="t-small mb-1 text-muted-foreground">{t.embedHint}</p>
            <Toggle
              label={t.interactive}
              checked={interactive}
              onChange={setInteractive}
            />
          </>
        )}
        <textarea
          readOnly
          value={codeText}
          aria-label={t.code}
          rows={8}
          spellCheck={false}
          className="t-mono w-full resize-y rounded-md border border-border bg-muted p-2 text-[11px] leading-snug text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
        />
        <Btn className="mt-2" onClick={copyCode}>
          {copied ? t.copied : t.copy}
        </Btn>
      </Section>

      <Section title={t.share}>
        <div className="flex flex-wrap gap-2">
          <Btn onClick={p.copyLink}>{p.linkCopied ? t.copied : t.copyLink}</Btn>
          <Btn onClick={p.saveFavorite}>{t.saveFavorite}</Btn>
        </div>
        <p className="t-label mt-3 mb-1 text-muted-foreground">{t.favorites}</p>
        {p.favorites.length === 0 ? (
          <p className="t-small text-muted-foreground">{t.noFavorites}</p>
        ) : (
          <ul className="m-0 list-none space-y-1.5 p-0">
            {p.favorites.map((f) => (
              <li key={f.ts} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => p.loadFavorite(f)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  aria-label={`${t.load}: ${f.name}`}
                >
                  <span
                    className="block h-7 w-11 shrink-0 rounded ring-1 ring-border"
                    style={thumbStyle(f.state)}
                  />
                  <span className="t-small truncate text-foreground">
                    {f.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => p.removeFavorite(f.ts)}
                  className="t-label text-muted-foreground hover:text-foreground"
                  aria-label={`${t.remove}: ${f.name}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  )
}
