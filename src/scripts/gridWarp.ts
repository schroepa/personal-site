/**
 * Rahmenlinien im Topo-Feld (Kachelraster der neuen Startseite).
 *
 * Die 1-px-Linien des Rasters zeichnet hier WebGL statt CSS. Ein Vertex-Shader
 * verschiebt sie mit demselben Rauschen wie die Topografie-Header
 * (`TOPO_GLSL_NOISE` aus `src/lib/topo-field.mjs`). Nur die Linien bewegen
 * sich, Text und Flächen nie.
 *
 * - Maus mit Hover: Linse um den Cursor (Linien weichen aus) plus Gelände-Unruhe.
 * - Touch/kein Hover: einmal pro Sitzung ein Intro (Raster legt sich glatt),
 *   danach eine Welle beim Tippen.
 * - `data-grid-warp="lazy"` (Blog): kein Intro, WebGL startet erst mit der
 *   ersten Mausbewegung oder Berührung. Hält das Laden der Seite frei.
 * - Je stärker eine Stelle ausgelenkt ist, desto mehr geht die Linie von
 *   `--rule-strong` nach `--primary-ink`.
 * - Der WebGL-Kontext existiert nur, solange das Raster sichtbar ist, und die
 *   Schleife läuft nur, solange sich etwas bewegt.
 * - Ohne WebGL2 oder bei `prefers-reduced-motion` bleiben die CSS-Linien.
 */
import { TOPO_GLSL_NOISE, topoSeed } from "@/lib/topo-field.mjs"

/** Rand der Canvas um das Raster in CSS-Pixeln (Platz für die Auslenkung) */
const M = 40
/** Maximale Auslenkung in CSS-Pixeln */
const AMP = 10
/** Radius der Maus-Linse in CSS-Pixeln */
const RADIUS = 180
/** Unterteilung der Linien in CSS-Pixeln */
const STEP = 6
const INTRO_KEY = "sp-grid-intro"

const VERT = `#version 300 es
in vec2 aP; in vec2 aN; in float aS;
uniform vec2 uRes,uPtr,uOff;
uniform float uDpr,uT,uSeed,uAmp,uR,uPtrA,uGlob;
uniform vec4 uRip[4];
out float vS; out float vH;
${TOPO_GLSL_NOISE}
float field(vec2 uv,float t){
  vec2 s=vec2(uSeed*83.1,uSeed*29.7);
  vec2 w=vec2(fbm(uv*.9+s+t*.05),fbm(uv*.9+s.yx-t*.04));
  return fbm(uv*1.1+w*.9+s)+.15*sin(uv.x*1.3+uSeed*6.);
}
void main(){
  vec2 p=aP;
  vec2 uv=p/440.;
  // Topo-Feld als 2-D-Verschiebung: Ecken bleiben verbunden
  vec2 wob=(vec2(field(uv,uT),field(uv+vec2(5.2,1.3),uT))-.5)*3.2;
  vec2 d=p-uPtr; float g=exp(-dot(d,d)/(uR*uR));
  vec2 disp=uPtrA*(d/uR*g*1.5+wob*g*.7)+uGlob*wob;
  for(int i=0;i<4;i++){
    vec4 r=uRip[i]; if(r.w<=0.) continue;
    vec2 dr=p-r.xy; float rl=max(length(dr),1.);
    float x=(rl-r.z*620.)/80.;
    float ring=exp(-x*x)*exp(-r.z*2.2)*r.w;
    disp+=dr/rl*ring*.9+wob*ring*.6;
  }
  disp*=uAmp;
  vH=clamp(length(disp)/uAmp,0.,1.);
  float hw=.5+1./uDpr;
  vS=aS*hw;
  vec2 q=p+disp+aN*aS*hw+uOff;
  vec2 c=q/uRes*2.-1.;
  gl_Position=vec4(c.x,-c.y,0.,1.);
}`

const FRAG = `#version 300 es
precision highp float;
in float vS; in float vH;
uniform vec4 uLine,uHi; uniform float uDpr;
out vec4 o;
void main(){
  float a=clamp((.5-abs(vS))*uDpr+.5,0.,1.);
  vec4 c=mix(uLine,uHi,smoothstep(.15,.75,vH));
  o=vec4(c.rgb*c.a*a,c.a*a);
}`

type RGBA = [number, number, number, number]

/** Beliebige CSS-Farbe (auch color-mix/oklch) in RGBA 0…1 auflösen. */
function resolveColor(host: HTMLElement, value: string): RGBA {
  const probe = document.createElement("span")
  probe.style.color = value
  probe.style.display = "none"
  host.append(probe)
  const css = getComputedStyle(probe).color
  probe.remove()
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const x = c.getContext("2d", { willReadFrequently: true })
  if (!x) return [0, 0, 0, 0.25]
  x.fillStyle = css
  x.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = x.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255, a / 255]
}

let cleanup: (() => void) | undefined

export function initGridWarp(): void {
  cleanup?.()
  cleanup = undefined

  const tiles = document.querySelector<HTMLElement>("[data-grid-warp]")
  if (!tiles) return
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const hover = matchMedia("(hover: hover) and (pointer: fine)")
  const isTouch = () => !hover.matches
  const seed = topoSeed("startseite")

  // Zustand
  let ptr = [-9999, -9999]
  let ptrT = [-9999, -9999]
  let ptrA = 0
  let ptrIn = false
  let introT = -1
  let glob = 0
  let t = 0
  let rips: { x: number; y: number; age: number }[] = []
  let raf = 0
  let last = 0

  // WebGL (nur solange sichtbar)
  let canvas: HTMLCanvasElement | null = null
  let gl: WebGL2RenderingContext | null = null
  let U: Record<string, WebGLUniformLocation | null> = {}
  let count = 0
  let W = 0
  let H = 0
  let dpr = 1
  let colors: { line: RGBA; hi: RGBA } = {
    line: [0, 0, 0, 0.25],
    hi: [0, 0, 0, 1],
  }

  const readColors = () => {
    colors = {
      line: resolveColor(tiles, "var(--rule-strong)"),
      hi: resolveColor(tiles, "var(--primary-ink)"),
    }
  }

  function start(): boolean {
    canvas = document.createElement("canvas")
    canvas.className = "sp-warp-canvas"
    canvas.setAttribute("aria-hidden", "true")
    const ctx = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      antialias: false,
    })
    if (!ctx) {
      canvas = null
      return false
    }
    gl = ctx
    try {
      const sh = (type: number, src: string) => {
        const s = ctx.createShader(type)
        if (!s) throw new Error("shader")
        ctx.shaderSource(s, src)
        ctx.compileShader(s)
        if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS))
          throw new Error(ctx.getShaderInfoLog(s) ?? "compile")
        return s
      }
      const prog = ctx.createProgram()
      if (!prog) throw new Error("program")
      ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT))
      ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG))
      ctx.linkProgram(prog)
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS))
        throw new Error("link")
      ctx.useProgram(prog)
      U = {}
      for (const n of [
        "uRes",
        "uPtr",
        "uOff",
        "uDpr",
        "uT",
        "uSeed",
        "uAmp",
        "uR",
        "uPtrA",
        "uGlob",
        "uRip",
        "uLine",
        "uHi",
      ])
        U[n] = ctx.getUniformLocation(prog, n)
      ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer())
      const at = (n: string, size: number, off: number) => {
        const l = ctx.getAttribLocation(prog, n)
        ctx.enableVertexAttribArray(l)
        ctx.vertexAttribPointer(l, size, ctx.FLOAT, false, 20, off)
      }
      at("aP", 2, 0)
      at("aN", 2, 8)
      at("aS", 1, 16)
      ctx.enable(ctx.BLEND)
      // MAX: Kreuzungen decken nicht doppelt, wie bei den CSS-Linien
      ctx.blendEquation(ctx.MAX)
      ctx.blendFunc(ctx.ONE, ctx.ONE)
      ctx.uniform1f(U.uSeed, seed)
      ctx.uniform1f(U.uAmp, AMP)
      ctx.uniform1f(U.uR, RADIUS)
    } catch {
      ctx.getExtension("WEBGL_lose_context")?.loseContext()
      gl = null
      canvas = null
      return false
    }
    tiles!.append(canvas)
    tiles!.classList.add("is-warp")
    readColors()
    build()
    draw()
    return true
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
    gl = null
    canvas?.remove()
    canvas = null
    tiles!.classList.remove("is-warp")
  }

  /** Linien aus den Kachel-Kanten, zusammengefasst, damit nichts doppelt liegt. */
  function build() {
    if (!gl || !canvas) return
    const gr = tiles!.getBoundingClientRect()
    W = gr.width + 2 * M
    H = gr.height + 2 * M
    dpr = Math.min(devicePixelRatio || 1, 2)
    const off = -(M + tiles!.clientLeft) + "px"
    canvas.style.left = off
    canvas.style.top = -(M + tiles!.clientTop) + "px"
    canvas.style.width = W + "px"
    canvas.style.height = H + "px"
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)

    const hs = new Map<number, [number, number][]>()
    const vs = new Map<number, [number, number][]>()
    const add = (
      m: Map<number, [number, number][]>,
      k: number,
      a: number,
      b: number
    ) => {
      k = Math.round(k * 2) / 2
      const l = m.get(k) ?? []
      l.push([a, b])
      m.set(k, l)
    }
    // Kachelgruppen (data-warp-group) zählen mit ihren einzelnen Kacheln
    const cells = [...tiles!.children].flatMap((el) =>
      el.hasAttribute("data-warp-group") ? [...el.children] : [el]
    )
    for (const el of cells) {
      if (el === canvas) continue
      const r = el.getBoundingClientRect()
      // Kachel um 0,5 px erweitert = Mitte der 1-px-Fuge bzw. des Rands
      const x0 = r.left - gr.left - 0.5
      const x1 = r.right - gr.left + 0.5
      const y0 = r.top - gr.top - 0.5
      const y1 = r.bottom - gr.top + 0.5
      add(hs, y0, x0, x1)
      add(hs, y1, x0, x1)
      add(vs, x0, y0, y1)
      add(vs, x1, y0, y1)
    }
    const merge = (list: [number, number][]) => {
      list.sort((a, b) => a[0] - b[0])
      const out: [number, number][] = []
      for (const s of list) {
        const l = out[out.length - 1]
        if (l && s[0] <= l[1] + 1.5) l[1] = Math.max(l[1], s[1])
        else out.push([s[0], s[1]])
      }
      return out
    }
    const v: number[] = []
    const seg = (ax: number, ay: number, bx: number, by: number) => {
      const len = Math.hypot(bx - ax, by - ay)
      if (len < 1) return
      const tx = (bx - ax) / len
      const ty = (by - ay) / len
      // um 0,5 px verlängern, damit Ecken geschlossen sind
      ax -= tx * 0.5
      ay -= ty * 0.5
      bx += tx * 0.5
      by += ty * 0.5
      const nx = -ty
      const ny = tx
      const n = Math.max(1, Math.ceil(len / STEP))
      for (let i = 0; i < n; i++) {
        const a = i / n
        const b = (i + 1) / n
        const p0x = ax + (bx - ax) * a
        const p0y = ay + (by - ay) * a
        const p1x = ax + (bx - ax) * b
        const p1y = ay + (by - ay) * b
        v.push(p0x, p0y, nx, ny, -1, p0x, p0y, nx, ny, 1, p1x, p1y, nx, ny, -1)
        v.push(p0x, p0y, nx, ny, 1, p1x, p1y, nx, ny, 1, p1x, p1y, nx, ny, -1)
      }
    }
    for (const [y, l] of hs) for (const [a, b] of merge(l)) seg(a, y, b, y)
    for (const [x, l] of vs) for (const [a, b] of merge(l)) seg(x, a, x, b)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW)
    count = v.length / 5
  }

  function draw() {
    if (!gl || !canvas) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(U.uRes, W, H)
    gl.uniform2f(U.uOff, M, M)
    gl.uniform1f(U.uDpr, dpr)
    gl.uniform2f(U.uPtr, ptr[0], ptr[1])
    gl.uniform1f(U.uPtrA, ptrA)
    gl.uniform1f(U.uT, t)
    gl.uniform1f(U.uGlob, glob)
    const r = new Float32Array(16)
    rips.slice(-4).forEach((p, i) => r.set([p.x, p.y, p.age, 1], i * 4))
    gl.uniform4fv(U.uRip, r)
    gl.uniform4fv(U.uLine, colors.line)
    gl.uniform4fv(U.uHi, colors.hi)
    gl.drawArrays(gl.TRIANGLES, 0, count)
  }

  const kick = () => {
    if (raf || !gl) return
    last = performance.now()
    raf = requestAnimationFrame(step)
  }

  function step(now: number) {
    raf = 0
    if (!gl) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const k = (rate: number) => 1 - Math.exp(-dt * rate)
    const target = ptrIn && !isTouch() ? 1 : 0
    ptrA += (target - ptrA) * k(target ? 6 : 4)
    ptr = [
      ptr[0] + (ptrT[0] - ptr[0]) * k(14),
      ptr[1] + (ptrT[1] - ptr[1]) * k(14),
    ]
    // Intro: volle Auslenkung, in ~1,4 s glatt (Feder ohne Überschwingen)
    glob = 0
    if (introT >= 0) {
      glob = 1.6 * Math.exp(-((now - introT) / 1000) * 3.2)
      if (glob < 0.002) {
        introT = -1
        glob = 0
      }
    }
    rips.forEach((p) => (p.age += dt))
    rips = rips.filter((p) => p.age < 1.6)
    t += dt * 0.8
    const busy = ptrA > 0.002 || glob > 0 || rips.length > 0 || target > 0
    if (!busy) ptrA = 0
    draw()
    if (busy) raf = requestAnimationFrame(step)
  }

  const local = (x: number, y: number) => {
    const r = tiles.getBoundingClientRect()
    return { x: x - r.left, y: y - r.top, r }
  }
  let lastClient: [number, number] | null = null
  const lazy = tiles.dataset.gridWarp === "lazy"
  let armed = !lazy
  let inView = false
  const arm = () => {
    if (armed) return
    armed = true
    if (inView && !gl) start()
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return
    arm()
    if (!gl) return
    lastClient = [e.clientX, e.clientY]
    const { x, y, r } = local(e.clientX, e.clientY)
    const pad = RADIUS * 0.5
    const inside =
      x > -pad && y > -pad && x < r.width + pad && y < r.height + pad
    // nicht von der letzten Stelle hereinfliegen
    if (inside && !ptrIn && ptrA < 0.01) ptr = [x, y]
    ptrT = [x, y]
    ptrIn = inside
    if (inside) kick()
  }
  const onLeave = () => {
    ptrIn = false
    kick()
  }
  const onDown = (e: PointerEvent) => {
    if (!isTouch()) return
    arm()
    if (!gl) return
    const { x, y } = local(e.clientX, e.clientY)
    rips.push({ x, y, age: 0 })
    kick()
  }
  const onScroll = () => {
    if (!lastClient || isTouch()) return
    const { x, y } = local(...lastClient)
    ptrT = [x, y]
  }

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    if (inView) {
      if (!armed) return
      if (!gl && !start()) return
      if (lazy) return
      let played = false
      try {
        played = sessionStorage.getItem(INTRO_KEY) === "1"
        sessionStorage.setItem(INTRO_KEY, "1")
      } catch {
        /* ohne Storage: Intro bei jedem Besuch */
      }
      if (isTouch() && !played) {
        introT = performance.now()
        kick()
      }
    } else stop()
  })
  io.observe(tiles)

  const ro = new ResizeObserver(() => {
    build()
    draw()
  })
  ro.observe(tiles)

  // Theme-Wechsel (.dark an <html>) → Farben neu auflösen
  const mo = new MutationObserver(() => {
    if (!gl) return
    readColors()
    draw()
  })
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })

  addEventListener("pointermove", onMove, { passive: true })
  document.addEventListener("pointerleave", onLeave)
  tiles.addEventListener("pointerdown", onDown, { passive: true })
  addEventListener("scroll", onScroll, { passive: true })

  cleanup = () => {
    io.disconnect()
    ro.disconnect()
    mo.disconnect()
    removeEventListener("pointermove", onMove)
    document.removeEventListener("pointerleave", onLeave)
    tiles.removeEventListener("pointerdown", onDown)
    removeEventListener("scroll", onScroll)
    stop()
  }
  document.addEventListener("astro:before-swap", () => cleanup?.(), {
    once: true,
  })
}
