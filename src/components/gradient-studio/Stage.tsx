import React, { useCallback, useEffect, useRef, useState } from "react"
import { resolveFrame } from "@/lib/gradient/motion"
import {
  createRenderer,
  renderOptions,
  type GradientRenderer,
} from "@/lib/gradient/renderer"
import { hasMotion, type GradientState } from "@/lib/gradient/state"
import { drawText, ensureFont } from "@/lib/gradient/text"
import type { RGB } from "@/lib/gradient/color"
import { cn } from "@/lib/utils"
import type { Dict } from "./i18n"

const MAX_PREVIEW_SIDE = 1600

interface Props {
  state: GradientState
  setState: (fn: (s: GradientState) => GradientState) => void
  fmt: { w: number; h: number }
  phase: number
  setPhase: (t: number) => void
  selected: number
  setSelected: (i: number) => void
  showHandles: boolean
  textColor: RGB
  t: Dict
}

export default function Stage({
  state,
  setState,
  fmt,
  phase,
  setPhase,
  selected,
  setSelected,
  showHandles,
  textColor,
  t,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textRef = useRef<HTMLCanvasElement>(null)
  const rRef = useRef<GradientRenderer | null>(null)
  const stateRef = useRef(state)
  const phaseRef = useRef(phase)
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [fontReady, setFontReady] = useState(false)

  useEffect(() => {
    stateRef.current = state
  }, [state])
  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  // Box im Exportformat in die verfügbare Fläche einpassen
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const pad = el.clientWidth < 640 ? 12 : 32
      const aw = Math.max(1, el.clientWidth - pad * 2)
      const ah = Math.max(1, el.clientHeight - pad * 2)
      const k = Math.min(aw / fmt.w, ah / fmt.h)
      setBox({ w: Math.floor(fmt.w * k), h: Math.floor(fmt.h * k) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [fmt.w, fmt.h])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    rRef.current = createRenderer(c)
    return () => {
      rRef.current?.dispose()
      rRef.current = null
    }
  }, [])

  useEffect(() => {
    ensureFont().then(() => setFontReady(true))
  }, [])

  const pixelSize = useCallback(() => {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    let w = Math.max(1, Math.round(box.w * dpr))
    let h = Math.max(1, Math.round(box.h * dpr))
    const k = Math.min(1, MAX_PREVIEW_SIDE / Math.max(w, h))
    w = Math.round(w * k)
    h = Math.round(h * k)
    return { w, h }
  }, [box.w, box.h])

  const draw = useCallback(
    (tt: number) => {
      const r = rRef.current
      if (!r || box.w === 0) return
      const s = stateRef.current
      const { w, h } = pixelSize()
      r.setSize(w, h)
      const total = Math.round(s.motion.duration * 30)
      r.render(resolveFrame(s, tt, Math.floor(tt * total)), renderOptions(s))
    },
    [box.w, pixelSize]
  )

  const animating = state.motion.playing && hasMotion(state)

  // Standbild: bei jeder Änderung neu zeichnen
  useEffect(() => {
    if (!animating) draw(phase)
  }, [state, phase, animating, draw])

  // Animation
  useEffect(() => {
    if (!animating) return
    let raf = 0
    const start = performance.now()
    const from = phaseRef.current
    let lastUi = 0
    const tick = (now: number) => {
      const d = stateRef.current.motion.duration
      const tt = (from + (now - start) / 1000 / d) % 1
      phaseRef.current = tt
      draw(tt)
      if (now - lastUi > 120) {
        lastUi = now
        setPhase(tt)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [animating, draw, setPhase])

  // Text-Layer
  useEffect(() => {
    const c = textRef.current
    if (!c || box.w === 0) return
    const { w, h } = pixelSize()
    c.width = w
    c.height = h
    const ctx = c.getContext("2d")!
    ctx.clearRect(0, 0, w, h)
    drawText(ctx, state.text, w, h, textColor)
  }, [state.text, textColor, box.w, pixelSize, fontReady])

  // Orbs ziehen
  const drag = useRef<{ i: number; id: number } | null>(null)
  const moveTo = (i: number, clientX: number, clientY: number) => {
    const el = canvasRef.current
    if (!el) return
    const b = el.getBoundingClientRect()
    const cx = ((clientX - b.left) / b.width) * 100
    const cy = ((clientY - b.top) / b.height) * 100
    setState((s) => ({
      ...s,
      orbs: s.orbs.map((o, k) =>
        k === i
          ? {
              ...o,
              x: Math.round(Math.min(130, Math.max(-30, cx - o.w / 2))),
              y: Math.round(Math.min(130, Math.max(-30, cy - o.h / 2))),
            }
          : o
      ),
    }))
  }

  const onKey = (i: number) => (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1
    const d: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const v = d[e.key]
    if (!v) return
    e.preventDefault()
    setState((s) => ({
      ...s,
      orbs: s.orbs.map((o, k) =>
        k === i
          ? {
              ...o,
              x: Math.min(130, Math.max(-30, o.x + v[0])),
              y: Math.min(130, Math.max(-30, o.y + v[1])),
            }
          : o
      ),
    }))
  }

  return (
    <div
      ref={wrapRef}
      className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-muted/40"
    >
      <div
        className="relative shadow-[0_1px_2px_rgba(0,0,0,.06),0_8px_32px_rgba(0,0,0,.08)]"
        style={{ width: box.w, height: box.h }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full"
          role="img"
          aria-label={`${state.name} – ${fmt.w}×${fmt.h}`}
        />
        <canvas
          ref={textRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />
        {showHandles &&
          state.orbs.map((o, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t.orb} ${i + 1}: ${t.dragHint}`}
              title={`${t.orb} ${i + 1}`}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { i, id: e.pointerId }
                setSelected(i)
              }}
              onPointerMove={(e) => {
                if (drag.current?.id === e.pointerId)
                  moveTo(drag.current.i, e.clientX, e.clientY)
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onKeyDown={onKey(i)}
              onFocus={() => setSelected(i)}
              className={cn(
                "absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35),0_2px_6px_rgba(0,0,0,.25)] transition-transform duration-150 active:cursor-grabbing",
                selected === i && "scale-125 ring-2 ring-[var(--primary)]"
              )}
              style={{
                left: `${Math.min(98, Math.max(2, o.x + o.w / 2))}%`,
                top: `${Math.min(98, Math.max(2, o.y + o.h / 2))}%`,
                background: o.color,
              }}
            />
          ))}
      </div>
    </div>
  )
}
