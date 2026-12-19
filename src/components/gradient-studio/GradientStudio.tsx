import { useCallback, useEffect, useMemo, useState } from "react"
import { Dice5, Pause, Play, Redo2, Undo2 } from "lucide-react"
import { measureTextContrast } from "@/lib/gradient/export"
import { FORMATS, MAX_EXPORT_SIDE } from "@/lib/gradient/formats"
import { randomize } from "@/lib/gradient/palette"
import { clonePreset } from "@/lib/gradient/presets"
import {
  decodeState,
  encodeState,
  hasMotion,
  normalize,
  type GradientState,
} from "@/lib/gradient/state"
import { TEXT_DARK } from "@/lib/gradient/color"
import type { TextColorChoice } from "@/lib/gradient/text"
import { cn } from "@/lib/utils"
import DesignTab from "./DesignTab"
import ExportTab, { type Favorite } from "./ExportTab"
import { MotionTab, TextTab } from "./MotionTextTabs"
import Stage from "./Stage"
import { DICTS, type Lang } from "./i18n"
import { useHistory } from "./useHistory"

type Tab = "design" | "motion" | "text" | "export"
const FAV_KEY = "gradient-studio:favorites"

function track(event: string, props?: Record<string, unknown>) {
  window.posthog?.capture(event, props)
}

export default function GradientStudio({ lang = "de" }: { lang?: Lang }) {
  const t = DICTS[lang]
  const h = useHistory<GradientState>(() => clonePreset(0))
  const { state, set } = h
  const [tab, setTab] = useState<Tab>("design")
  const [currentPreset, setCurrentPreset] = useState(0)
  const [phase, setPhase] = useState(0)
  const [selected, setSelected] = useState(0)
  const [locked, setLocked] = useState<boolean[]>([])
  const [newColors, setNewColors] = useState(true)
  const [showHandles, setShowHandles] = useState(true)
  const [fmtId, setFmtId] = useState("blog")
  const [custom, setCustom] = useState({ w: 1600, h: 900 })
  const [retina, setRetina] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [contrast, setContrast] = useState<TextColorChoice | null>(null)
  const [linkCopied, setLinkCopied] = useState(false)
  const [favorites, setFavorites] = useState<Favorite[]>([])

  const fmt = useMemo(() => {
    if (fmtId === "custom") {
      const c = (v: number) =>
        Math.round(Math.min(MAX_EXPORT_SIDE, Math.max(16, v || 16)))
      return { w: c(custom.w), h: c(custom.h) }
    }
    const f = FORMATS.find((x) => x.id === fmtId) ?? FORMATS[0]
    return { w: f.w, h: f.h }
  }, [fmtId, custom])

  const out = useMemo(() => {
    const k = retina ? Math.min(2, MAX_EXPORT_SIDE / Math.max(fmt.w, fmt.h)) : 1
    return { w: Math.round(fmt.w * k), h: Math.round(fmt.h * k) }
  }, [fmt, retina])

  // Start: Zustand aus dem Link, Favoriten, Bewegungswunsch des Systems
  const { reset } = h
  useEffect(() => {
    // nach dem ersten Frame: Hydration bleibt deckungsgleich mit dem Server-HTML
    const id = requestAnimationFrame(() => {
      const fromLink = decodeState(window.location.hash)
      if (fromLink) {
        reset(fromLink)
        setCurrentPreset(-1)
      }
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
      setReducedMotion(mq.matches)
      try {
        const raw = localStorage.getItem(FAV_KEY)
        if (raw)
          setFavorites(
            (JSON.parse(raw) as Favorite[])
              .filter((f) => f && typeof f.ts === "number")
              .map((f) => ({
                ...f,
                name: String(f.name).slice(0, 60),
                state: normalize(f.state),
              }))
          )
      } catch {
        /* privater Modus */
      }
    })
    return () => cancelAnimationFrame(id)
  }, [reset])

  // Zustand in die URL schreiben (ohne Verlaufseintrag)
  useEffect(() => {
    const id = setTimeout(() => {
      history.replaceState(null, "", `#g=${encodeState(state)}`)
    }, 400)
    return () => clearTimeout(id)
  }, [state])

  // Kontrast unter dem Text messen
  useEffect(() => {
    if (!state.text.enabled) return
    const id = setTimeout(() => {
      setContrast(measureTextContrast(state, out.w, out.h))
    }, 200)
    return () => clearTimeout(id)
  }, [state, out.w, out.h])

  const togglePlay = useCallback(
    () =>
      set((s) => ({
        ...s,
        motion: { ...s.motion, playing: !s.motion.playing },
      })),
    [set]
  )

  const shuffle = useCallback(() => {
    set((s) => randomize(s, locked, newColors))
    setCurrentPreset(-1)
    track("gradient_random", { newColors })
  }, [set, locked, newColors])

  // Tastatur: ⌘Z / ⇧⌘Z, Leertaste spielt ab
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      const typing =
        /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && !typing) {
        e.preventDefault()
        if (e.shiftKey) h.redo()
        else h.undo()
      } else if (e.key === " " && el === document.body) {
        e.preventDefault()
        togglePlay()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [h, togglePlay])

  const loadPreset = (i: number) => {
    const p = clonePreset(i)
    set((s) => ({
      ...p,
      motion: { ...p.motion, playing: s.motion.playing },
      text: s.text,
    }))
    setCurrentPreset(i)
    setLocked([])
    setSelected(0)
    setPhase(0)
    track("gradient_preset", { preset: p.name })
  }

  const copyLink = async () => {
    const url = `${location.origin}${location.pathname}#g=${encodeState(state)}`
    await navigator.clipboard.writeText(url)
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 1600)
    track("gradient_share")
  }

  const persist = (list: Favorite[]) => {
    setFavorites(list)
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(list))
    } catch {
      /* voll oder privat */
    }
  }

  const playing = state.motion.playing && hasMotion(state)
  const tabs: Tab[] = ["design", "motion", "text", "export"]

  return (
    <div className="flex h-full w-full flex-col overflow-hidden md:flex-row">
      {/* Vorschau */}
      <div className="flex h-[46%] min-h-0 flex-col md:h-auto md:flex-1">
        <Stage
          state={state}
          setState={set}
          fmt={fmt}
          phase={phase}
          setPhase={setPhase}
          selected={selected}
          setSelected={setSelected}
          showHandles={showHandles}
          textColor={contrast?.rgb ?? TEXT_DARK}
          t={t}
        />
        <div className="flex shrink-0 items-center gap-3 border-t border-border bg-background px-3 py-2">
          <button
            type="button"
            onClick={togglePlay}
            disabled={!hasMotion(state)}
            aria-label={playing ? t.pause : t.play}
            title={`${playing ? t.pause : t.play} (Space)`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-80 disabled:opacity-30"
          >
            {playing ? (
              <Pause size={14} />
            ) : (
              <Play size={14} className="translate-x-px" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(phase * 1000)}
            aria-label={t.phase}
            onChange={(e) => {
              setPhase(Number(e.target.value) / 1000)
              if (state.motion.playing) togglePlay()
            }}
            className="min-w-0 flex-1 accent-[var(--primary-ink)]"
          />
          <span className="t-mono w-20 shrink-0 text-right text-muted-foreground tabular-nums">
            {(phase * state.motion.duration).toFixed(1)} /{" "}
            {state.motion.duration}s
          </span>
          <label className="t-label hidden shrink-0 cursor-pointer items-center gap-1.5 text-muted-foreground sm:flex">
            <input
              type="checkbox"
              checked={showHandles}
              onChange={(e) => setShowHandles(e.target.checked)}
              className="accent-[var(--primary-ink)]"
            />
            {t.handles}
          </label>
        </div>
      </div>

      {/* Bedienfeld */}
      <aside className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-border bg-card md:w-[22rem] md:flex-none md:border-t-0 md:border-l">
        <div className="flex shrink-0 items-center gap-1.5 border-b border-border px-3 py-2">
          <input
            value={state.name}
            onChange={(e) =>
              set((s) => ({ ...s, name: e.target.value.slice(0, 60) }))
            }
            aria-label={t.name}
            className="t-small min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 font-medium text-foreground hover:border-border focus:border-border focus:outline-none"
          />
          <button
            type="button"
            onClick={h.undo}
            disabled={!h.canUndo}
            aria-label={t.undo}
            title={`${t.undo} (⌘Z)`}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            onClick={h.redo}
            disabled={!h.canRedo}
            aria-label={t.redo}
            title={`${t.redo} (⇧⌘Z)`}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
          >
            <Redo2 size={16} />
          </button>
          <button
            type="button"
            onClick={shuffle}
            aria-label={t.random}
            title={t.random}
            className="flex items-center gap-1 rounded-md bg-foreground px-2 py-1.5 text-background hover:opacity-80"
          >
            <Dice5 size={16} />
            <span className="t-label">{t.random}</span>
          </button>
        </div>
        <label className="t-label flex shrink-0 cursor-pointer items-center gap-1.5 border-b border-border px-4 py-1.5 text-muted-foreground">
          <input
            type="checkbox"
            checked={newColors}
            onChange={(e) => setNewColors(e.target.checked)}
            className="accent-[var(--primary-ink)]"
          />
          {t.random}: {t.randomColors}
        </label>

        <div
          role="tablist"
          aria-label={t.toolName}
          className="flex shrink-0 border-b border-border"
        >
          {tabs.map((k) => (
            <button
              key={k}
              id={`gs-tab-${k}`}
              type="button"
              role="tab"
              aria-selected={tab === k}
              aria-controls="gs-panel"
              onClick={() => setTab(k)}
              className={cn(
                "t-label relative flex-1 px-1 py-2.5 transition-colors duration-150",
                tab === k
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.tabs[k]}
              {tab === k && (
                <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[var(--primary-ink)]" />
              )}
            </button>
          ))}
        </div>

        <div
          id="gs-panel"
          role="tabpanel"
          aria-labelledby={`gs-tab-${tab}`}
          className="min-h-0 flex-1 overflow-y-auto"
        >
          {tab === "design" && (
            <DesignTab
              state={state}
              set={set}
              lang={lang}
              t={t}
              currentPreset={currentPreset}
              onPreset={loadPreset}
              selected={selected}
              setSelected={setSelected}
              locked={locked}
              setLocked={setLocked}
            />
          )}
          {tab === "motion" && (
            <MotionTab
              state={state}
              set={set}
              t={t}
              reducedMotion={reducedMotion}
            />
          )}
          {tab === "text" && (
            <TextTab
              state={state}
              set={set}
              t={t}
              contrast={state.text.enabled ? contrast : null}
            />
          )}
          {tab === "export" && (
            <ExportTab
              state={state}
              t={t}
              lang={lang}
              fmtId={fmtId}
              setFmtId={setFmtId}
              custom={custom}
              setCustom={setCustom}
              retina={retina}
              setRetina={setRetina}
              out={out}
              track={track}
              copyLink={copyLink}
              linkCopied={linkCopied}
              favorites={favorites}
              saveFavorite={() =>
                persist(
                  [
                    {
                      name: state.name,
                      state: structuredClone(state),
                      ts: Date.now(),
                    },
                    ...favorites,
                  ].slice(0, 24)
                )
              }
              loadFavorite={(f) => {
                set(() => structuredClone(f.state))
                setCurrentPreset(-1)
              }}
              removeFavorite={(ts) =>
                persist(favorites.filter((f) => f.ts !== ts))
              }
            />
          )}
        </div>
      </aside>
    </div>
  )
}
