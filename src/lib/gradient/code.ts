// Code-Export: SVG, CSS (statisch und animiert), Tailwind, Embed.
// Die Geometrie folgt dem Shader; CSS kann keinen Flow, deshalb fehlt der dort.

import { rgbToHex } from "./color"
import { orbOffsets, resolveFrame, type ResolvedOrb } from "./motion"
import { encodeState, hasMotion, type GradientState } from "./state"

const r2 = (n: number) => Math.round(n * 100) / 100
const r1 = (n: number) => Math.round(n * 10) / 10

function rgba(o: ResolvedOrb, a: number) {
  const [r, g, b] = o.color.map((v) => Math.round(v * 255))
  return `rgba(${r},${g},${b},${r2(a)})`
}

interface OrbBox {
  o: ResolvedOrb
  /** äußere Halbachsen in px */
  ox: number
  oy: number
  sigma: number
  peak: number
  t0: number
  mid: number
  alpha: number
}

function boxes(s: GradientState, W: number, H: number): OrbBox[] {
  const f = resolveFrame(s, 0)
  return f.orbs.map((o) => {
    const sigma = o.soft * Math.max(W, H)
    const rm = (o.rx * W + o.ry * H) / 2
    const peak = 1 - Math.exp(-(rm * rm) / (2 * sigma * sigma))
    const e = 2.2 * sigma
    return {
      o,
      ox: o.rx * W + e,
      oy: o.ry * H + e,
      sigma,
      peak,
      t0: Math.max(0, (rm - e) / (rm + e)),
      mid: rm / (rm + e),
      alpha: o.op * peak,
    }
  })
}

function stops(b: OrbBox) {
  const p = (t: number) => `${r1(t * 100)}%`
  const t0 = b.t0,
    mid = b.mid
  return [
    `${rgba(b.o, b.alpha)} ${p(t0)}`,
    `${rgba(b.o, b.alpha * 0.84)} ${p((t0 + mid) / 2)}`,
    `${rgba(b.o, b.alpha * 0.5)} ${p(mid)}`,
    `${rgba(b.o, b.alpha * 0.16)} ${p((mid + 1) / 2)}`,
    `${rgba(b.o, 0)} 100%`,
  ].join(", ")
}

export function grainDataUri(s: GradientState) {
  const freq = r2(0.9 / s.grainSize)
  const matrix = s.grainColor
    ? ""
    : "%3CfeColorMatrix type='saturate' values='0'/%3E"
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/%3E${matrix}%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")`
}

// ─── CSS statisch ────────────────────────────────────────────────────────────

function gradientLayers(s: GradientState, W: number, H: number) {
  const bx = boxes(s, W, H)
  // CSS: erste Ebene liegt oben → umdrehen
  const layers = [...bx].reverse().map((b) => {
    const w = r1(((b.ox * 2) / W) * 100),
      h = r1(((b.oy * 2) / H) * 100)
    return `radial-gradient(${r1(w / 2)}% ${r1(h / 2)}% at ${r1(b.o.cx * 100)}% ${r1(b.o.cy * 100)}%, ${stops(b)})`
  })
  const blends = [...bx].reverse().map((b) => b.o.blend)
  return { layers, blends }
}

export function cssStatic(s: GradientState, W: number, H: number): string {
  const { layers, blends } = gradientLayers(s, W, H)
  const grain = s.grain > 0
  return `.gradient {
  position: relative;
  isolation: isolate;
  aspect-ratio: ${W} / ${H};
  background-color: ${s.bg};
  background-image:
    ${layers.join(",\n    ")};
  background-blend-mode: ${blends.join(", ")};
}${
    grain
      ? `
.gradient::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: ${grainDataUri(s)};
  background-size: 240px;
  opacity: ${r2((s.grain / 100) * 1.6)};
  mix-blend-mode: overlay;
}`
      : ""
  }`
}

export function tailwindClass(s: GradientState, W: number, H: number): string {
  const { layers, blends } = gradientLayers(s, W, H)
  const tw = (v: string) => v.replace(/, /g, ",").replace(/ /g, "_")
  return [
    `bg-[${s.bg}]`,
    `bg-[${tw(layers.join(","))}]`,
    `[background-blend-mode:${blends.join(",")}]`,
    `aspect-[${W}/${H}]`,
  ].join(" ")
}

// ─── CSS animiert (HTML + CSS) ───────────────────────────────────────────────

export function cssAnimated(
  s: GradientState,
  W: number,
  H: number
): { html: string; css: string } {
  const bx = boxes(s, W, H)
  const STEPS = 24
  const d = s.motion.duration
  const orbCss = bx
    .map((b, i) => {
      const left = r2(((b.o.cx * W - b.ox) / W) * 100)
      const top = r2(((b.o.cy * H - b.oy) / H) * 100)
      const w = r2(((b.ox * 2) / W) * 100)
      const h = r2(((b.oy * 2) / H) * 100)
      const kf = Array.from({ length: STEPS + 1 }, (_, k) => {
        const t = k / STEPS
        const m = orbOffsets(s, i, t % 1)
        const parts = [
          `transform: translate(${r2(m.dx * 100)}cqw, ${r2(m.dy * 100)}cqh) scale(${r2(m.scale)})`,
          `opacity: ${r2(Math.min(1, m.opk))}`,
        ]
        if (s.motion.hue) parts.push(`filter: hue-rotate(${r1(m.hue)}deg)`)
        return `  ${r1(t * 100)}% { ${parts.join("; ")}; }`
      }).join("\n")
      return `.gs-orb:nth-child(${i + 1}) {
  left: ${left}%; top: ${top}%; width: ${w}%; height: ${h}%;
  background: radial-gradient(closest-side, ${stops({ ...b, t0: b.t0, mid: b.mid })});
  mix-blend-mode: ${b.o.blend};
  animation: gs-orb-${i + 1} ${d}s linear infinite;
}
@keyframes gs-orb-${i + 1} {
${kf}
}`
    })
    .join("\n")
  const bgKf = s.motion.hue
    ? `
@keyframes gs-bg {
${Array.from({ length: STEPS + 1 }, (_, k) => {
  const t = k / STEPS
  const f = resolveFrame(s, t % 1)
  return `  ${r1(t * 100)}% { background-color: ${rgbToHex(f.bg)}; }`
}).join("\n")}
}`
    : ""
  const grain = s.grain > 0
  const css = `.gs {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  container-type: size;
  aspect-ratio: ${W} / ${H};
  background-color: ${s.bg};${s.motion.hue ? `\n  animation: gs-bg ${d}s linear infinite;` : ""}
}
.gs-orb {
  position: absolute;
  pointer-events: none;
  will-change: transform;
}
${orbCss}${bgKf}${
    grain
      ? `
.gs::after {
  content: "";
  position: absolute;
  inset: -50%;
  pointer-events: none;
  background-image: ${grainDataUri(s)};
  background-size: 240px;
  opacity: ${r2((s.grain / 100) * 1.6)};
  mix-blend-mode: overlay;${s.motion.grainFlicker ? "\n  animation: gs-grain 0.6s steps(1) infinite;" : ""}
}${
          s.motion.grainFlicker
            ? `
@keyframes gs-grain {
  0% { transform: translate(0, 0); }
  20% { transform: translate(-7%, 4%); }
  40% { transform: translate(5%, -9%); }
  60% { transform: translate(-3%, 8%); }
  80% { transform: translate(9%, 2%); }
}`
            : ""
        }`
      : ""
  }
@media (prefers-reduced-motion: reduce) {
  .gs, .gs-orb, .gs::after { animation: none; }
}`
  const html = `<div class="gs" aria-hidden="true">\n${bx.map(() => `  <span class="gs-orb"></span>`).join("\n")}\n</div>`
  return { html, css }
}

// ─── SVG ─────────────────────────────────────────────────────────────────────

export function svgMarkup(s: GradientState, W: number, H: number): string {
  const bx = boxes(s, W, H)
  const defs = bx
    .map(
      (b, i) =>
        `<filter id="b${i}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="${r1(b.sigma)}"/></filter>`
    )
    .join("")
  const grainFilter =
    s.grain > 0
      ? `<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${r2(0.9 / s.grainSize)}" numOctaves="3" stitchTiles="stitch"/>${s.grainColor ? "" : '<feColorMatrix type="saturate" values="0"/>'}</filter>`
      : ""
  const ellipses = bx
    .map((b, i) => {
      const hex = rgbToHex(b.o.color)
      return `<ellipse cx="${r1(b.o.cx * W)}" cy="${r1(b.o.cy * H)}" rx="${r1(b.o.rx * W)}" ry="${r1(b.o.ry * H)}" fill="${hex}" fill-opacity="${r2(b.o.op)}" filter="url(#b${i})"${b.o.blend !== "normal" ? ` style="mix-blend-mode:${b.o.blend}"` : ""}/>`
    })
    .join("\n  ")
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${defs}${grainFilter}<clipPath id="c"><rect width="${W}" height="${H}"/></clipPath></defs>
  <g clip-path="url(#c)" style="isolation:isolate">
  <rect width="${W}" height="${H}" fill="${s.bg}"/>
  ${ellipses}
  ${s.grain > 0 ? `<rect width="${W}" height="${H}" filter="url(#g)" opacity="${r2((s.grain / 100) * 1.6)}" style="mix-blend-mode:overlay"/>` : ""}
  </g>
</svg>`
}

// ─── Embed ───────────────────────────────────────────────────────────────────

export const EMBED_URL = "https://www.ptrckschrdtr.de/embed/gradient-studio.js"

export function embedSnippet(s: GradientState, interactive: boolean): string {
  return `<script src="${EMBED_URL}" defer></script>
<gradient-studio
  state="${encodeState(s)}"${hasMotion(s) ? "" : "\n  static"}${interactive ? "\n  interactive" : ""}
  style="display:block; width:100%; height:480px"
></gradient-studio>`
}

/** Hintergrund für kleine Vorschaubilder (Preset-Kacheln, Favoriten) */
export function thumbStyle(s: GradientState): {
  backgroundImage: string
  backgroundColor: string
  backgroundBlendMode: string
} {
  const { layers, blends } = gradientLayers(s, 160, 100)
  return {
    backgroundColor: s.bg,
    backgroundImage: layers.join(", "),
    backgroundBlendMode: blends.join(", "),
  }
}
