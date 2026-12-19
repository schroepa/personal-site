// Ein Renderer für alles: Vorschau, Bild-, Video- und Embed-Export zeichnen
// mit demselben Shader. Was man sieht, wird exportiert.

import type { Frame } from "./motion"
import { MAX_ORBS, type BlendMode, type GradientState } from "./state"

const BLEND_ID: Record<BlendMode, number> = {
  normal: 0,
  screen: 1,
  multiply: 2,
  "soft-light": 3,
}

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define MAX_ORBS ${MAX_ORBS}
uniform vec2 uRes;
uniform vec3 uBg;
uniform int uCount;
uniform vec4 uGeo[MAX_ORBS];   // cx, cy, rx, ry (0–1)
uniform vec4 uLook[MAX_ORBS];  // sigma, opacity, blend, -
uniform vec3 uCol[MAX_ORBS];
uniform vec4 uGrain;           // amount, cell px, seed, colored
uniform vec3 uFlow;            // amount, frequency, t

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}
vec3 softLight(vec3 b, vec3 s) {
  return mix(2.0 * b * s + b * b * (1.0 - 2.0 * s),
             sqrt(b) * (2.0 * s - 1.0) + 2.0 * b * (1.0 - s),
             step(0.5, s));
}
vec3 overlay(vec3 b, vec3 s) {
  return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = px / uRes;                       // 0–1, y nach unten
  float gm = sqrt(uRes.x * uRes.y);
  vec2 asp = uRes / gm;                     // Seitenverhältnis-Korrektur

  if (uFlow.x > 0.0) {
    float a = 6.2831853 * uFlow.z;
    vec2 loopv = vec2(cos(a), sin(a)) * 0.9;
    vec2 q = p * asp * uFlow.y;
    vec2 w = vec2(fbm(q + loopv), fbm(q - loopv.yx + 5.2)) - 0.5;
    vec2 w2 = vec2(fbm(q + w * 2.0 + loopv.yx + 1.7), fbm(q + w * 2.0 - loopv + 9.2)) - 0.5;
    p += (w + w2) * uFlow.x * 0.35 / asp;
  }

  vec3 c = uBg;
  for (int i = 0; i < MAX_ORBS; i++) {
    if (i >= uCount) break;
    vec4 g = uGeo[i];
    vec4 l = uLook[i];
    vec2 R = g.zw * asp;
    vec2 u = (p - g.xy) * asp;
    float d = length(u / max(R, vec2(1e-4)));
    float rm = 0.5 * (R.x + R.y);
    float sd = (d - 1.0) * rm;
    float sig = l.x;
    float edge = 1.0 - smoothstep(-2.2 * sig, 2.2 * sig, sd);
    float peak = 1.0 - exp(-(rm * rm) / (2.0 * sig * sig));
    float a = clamp(edge * peak * l.y, 0.0, 1.0);
    vec3 o = uCol[i];
    vec3 t = o;
    if (l.z > 2.5) t = softLight(c, o);
    else if (l.z > 1.5) t = c * o;
    else if (l.z > 0.5) t = 1.0 - (1.0 - c) * (1.0 - o);
    c = mix(c, t, a);
  }

  vec2 cell = floor(px / uGrain.y);
  float s = uGrain.z;
  float n = hash21(cell + s * 7.13);
  vec3 nn = vec3(n);
  if (uGrain.w > 0.5) nn = vec3(n, hash21(cell * 1.31 + s + 3.7), hash21(cell * 0.77 + s + 9.1));
  c = mix(c, overlay(c, nn), uGrain.x);
  c += (hash21(px + 0.5) - 0.5) / 255.0;    // gegen Banding
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`

export interface RenderOptions {
  grain: number // 0–25
  grainSize: number // 1–4
  grainColor: boolean
  flowAmount: number // 0–100
  flowScale: number // 0–100
}

export function renderOptions(s: GradientState): RenderOptions {
  return {
    grain: s.grain,
    grainSize: s.grainSize,
    grainColor: s.grainColor,
    flowAmount: s.flow.amount,
    flowScale: s.flow.scale,
  }
}

export interface GradientRenderer {
  readonly canvas: HTMLCanvasElement | OffscreenCanvas
  readonly kind: "webgl" | "2d"
  setSize(w: number, h: number): void
  render(frame: Frame, opts: RenderOptions): void
  dispose(): void
}

/** Korngröße in Pixeln, mitwachsend mit der Ausgabegröße (Basis 1080 px) */
export function grainCell(w: number, h: number, size: number) {
  return Math.max(1, size * Math.max(1, Math.min(w, h) / 1080))
}

export function createRenderer(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  { preserve = false } = {}
): GradientRenderer {
  const gl = canvas.getContext("webgl", {
    preserveDrawingBuffer: preserve,
    antialias: false,
    premultipliedAlpha: false,
    alpha: false,
  }) as WebGLRenderingContext | null
  if (!gl) return create2dRenderer(canvas)

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(sh) ?? "shader")
    }
    return sh
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    return create2dRenderer(canvas)
  }
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  const loc = gl.getAttribLocation(prog, "aPos")
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const u = (n: string) => gl.getUniformLocation(prog, n)
  const U = {
    res: u("uRes"),
    bg: u("uBg"),
    count: u("uCount"),
    geo: u("uGeo"),
    look: u("uLook"),
    col: u("uCol"),
    grain: u("uGrain"),
    flow: u("uFlow"),
  }
  const geo = new Float32Array(MAX_ORBS * 4)
  const look = new Float32Array(MAX_ORBS * 4)
  const col = new Float32Array(MAX_ORBS * 3)

  return {
    canvas,
    kind: "webgl",
    setSize(w, h) {
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
    },
    render(frame, o) {
      const W = canvas.width,
        H = canvas.height
      gl.viewport(0, 0, W, H)
      gl.uniform2f(U.res, W, H)
      gl.uniform3f(U.bg, ...frame.bg)
      const n = Math.min(MAX_ORBS, frame.orbs.length)
      gl.uniform1i(U.count, n)
      geo.fill(0)
      look.fill(0)
      col.fill(0)
      // σ kommt relativ zur längeren Kante, der Shader rechnet in Einheiten
      // der geometrischen Mitte
      const sigK = Math.max(W, H) / Math.sqrt(W * H)
      frame.orbs.slice(0, n).forEach((b, i) => {
        geo.set([b.cx, b.cy, b.rx, b.ry], i * 4)
        look.set([b.soft * sigK, b.op, BLEND_ID[b.blend], 0], i * 4)
        col.set(b.color, i * 3)
      })
      gl.uniform4fv(U.geo, geo)
      gl.uniform4fv(U.look, look)
      gl.uniform3fv(U.col, col)
      gl.uniform4f(
        U.grain,
        (o.grain / 100) * 1.4,
        grainCell(W, H, o.grainSize),
        frame.grainSeed,
        o.grainColor ? 1 : 0
      )
      gl.uniform3f(
        U.flow,
        o.flowAmount / 100,
        4.5 - (o.flowScale / 100) * 3.7,
        frame.t
      )
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteProgram(prog)
      gl.deleteBuffer(buf)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    },
  }
}

// Fallback ohne WebGL: Canvas 2D mit Radialverläufen. Kein Flow, Korn simpel.
function create2dRenderer(
  canvas: HTMLCanvasElement | OffscreenCanvas
): GradientRenderer {
  const ctx = canvas.getContext("2d") as
    | CanvasRenderingContext2D
    | OffscreenCanvasRenderingContext2D
  const rgb = (c: [number, number, number], a = 1) =>
    `rgba(${c.map((v) => Math.round(v * 255)).join(",")},${a})`
  return {
    canvas,
    kind: "2d",
    setSize(w, h) {
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
    },
    render(frame, o) {
      const W = canvas.width,
        H = canvas.height
      const ref = Math.max(W, H)
      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = rgb(frame.bg)
      ctx.fillRect(0, 0, W, H)
      const ops: Record<BlendMode, GlobalCompositeOperation> = {
        normal: "source-over",
        screen: "screen",
        multiply: "multiply",
        "soft-light": "soft-light",
      }
      for (const b of frame.orbs) {
        ctx.save()
        ctx.globalCompositeOperation = ops[b.blend]
        ctx.globalAlpha = b.op
        ctx.filter = `blur(${b.soft * ref}px)`
        ctx.fillStyle = rgb(b.color)
        ctx.beginPath()
        ctx.ellipse(b.cx * W, b.cy * H, b.rx * W, b.ry * H, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      if (o.grain > 0) {
        const img = ctx.getImageData(0, 0, W, H)
        const d = img.data
        const amp = o.grain * 2.8
        for (let i = 0; i < d.length; i += 4) {
          const n = (Math.random() - 0.5) * amp
          d[i] += n
          d[i + 1] += n
          d[i + 2] += n
        }
        ctx.putImageData(img, 0, 0)
      }
    },
    dispose() {},
  }
}
