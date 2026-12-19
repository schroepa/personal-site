// <gradient-studio> – Web Component zum Einbetten auf fremden Seiten.
// Wird beim Build zu /embed/gradient-studio.js gebündelt (IIFE, ohne Abhängigkeiten).
//
//   <script src="https://www.ptrckschrdtr.de/embed/gradient-studio.js" defer></script>
//   <gradient-studio state="…" interactive style="display:block;height:480px"></gradient-studio>
//
// Attribute: state (Link-Kodierung aus dem Studio), interactive (Orbs folgen
// der Maus), static (keine Animation). Respektiert prefers-reduced-motion und
// pausiert außerhalb des Sichtbereichs.

import { resolveFrame } from "./motion"
import {
  createRenderer,
  renderOptions,
  type GradientRenderer,
} from "./renderer"
import { decodeState, hasMotion, type GradientState } from "./state"

class GradientStudioElement extends HTMLElement {
  static observedAttributes = ["state", "interactive", "static"]
  private canvas = document.createElement("canvas")
  private r: GradientRenderer | null = null
  private s: GradientState | null = null
  private raf = 0
  private visible = true
  private start = performance.now()
  private pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  private ro?: ResizeObserver
  private io?: IntersectionObserver
  private mq = window.matchMedia("(prefers-reduced-motion: reduce)")

  connectedCallback() {
    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" })
    root.innerHTML = `<style>:host{display:block;position:relative;overflow:hidden;contain:strict}canvas{position:absolute;inset:0;width:100%;height:100%;display:block}</style>`
    root.appendChild(this.canvas)
    this.r = createRenderer(this.canvas)
    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(this)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      this.loop()
    })
    this.io.observe(this)
    this.addEventListener("pointermove", this.onPointer)
    this.addEventListener("pointerleave", this.onLeave)
    this.parse()
    this.resize()
  }

  disconnectedCallback() {
    cancelAnimationFrame(this.raf)
    this.ro?.disconnect()
    this.io?.disconnect()
    this.removeEventListener("pointermove", this.onPointer)
    this.removeEventListener("pointerleave", this.onLeave)
    this.r?.dispose()
    this.r = null
  }

  attributeChangedCallback() {
    this.parse()
    this.draw()
    this.loop()
  }

  private onPointer = (e: PointerEvent) => {
    const b = this.getBoundingClientRect()
    this.pointer.tx = (e.clientX - b.left) / b.width - 0.5
    this.pointer.ty = (e.clientY - b.top) / b.height - 0.5
    this.loop()
  }
  private onLeave = () => {
    this.pointer.tx = 0
    this.pointer.ty = 0
  }

  private parse() {
    this.s = decodeState(this.getAttribute("state") ?? "")
  }

  private animated() {
    return (
      !!this.s &&
      !this.hasAttribute("static") &&
      !this.mq.matches &&
      hasMotion(this.s)
    )
  }

  private resize() {
    if (!this.r) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = Math.max(1, Math.round(this.clientWidth * dpr))
    const h = Math.max(1, Math.round(this.clientHeight * dpr))
    // sehr große Flächen begrenzen, der Verlauf ist ohnehin weich
    const k = Math.min(1, 2400 / Math.max(w, h))
    this.r.setSize(Math.round(w * k), Math.round(h * k))
    this.draw()
  }

  private draw() {
    if (!this.r || !this.s) return
    const s = this.s
    const elapsed = (performance.now() - this.start) / 1000
    const t = this.animated() ? (elapsed / s.motion.duration) % 1 : 0
    const frameIndex = Math.floor(elapsed * 24)
    const f = resolveFrame(s, t, this.animated() ? frameIndex : 0)
    if (this.hasAttribute("interactive")) {
      const p = this.pointer
      p.x += (p.tx - p.x) * 0.08
      p.y += (p.ty - p.y) * 0.08
      f.orbs.forEach((o, i) => {
        const depth = 0.04 + (i % 3) * 0.03
        o.cx += p.x * depth
        o.cy += p.y * depth
      })
    }
    this.r.render(f, renderOptions(s))
  }

  private loop = () => {
    cancelAnimationFrame(this.raf)
    const p = this.pointer
    const settling =
      Math.abs(p.tx - p.x) > 0.001 || Math.abs(p.ty - p.y) > 0.001
    if (
      !this.visible ||
      (!this.animated() && !(this.hasAttribute("interactive") && settling))
    )
      return
    this.raf = requestAnimationFrame(() => {
      this.draw()
      this.loop()
    })
  }
}

if (!customElements.get("gradient-studio")) {
  customElements.define("gradient-studio", GradientStudioElement)
}
