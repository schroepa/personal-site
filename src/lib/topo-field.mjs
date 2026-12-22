// Topografie-Feld für Blog-Header und -Vorschaubilder.
//
// Eine Quelle für zwei Renderer:
//   - TOPO_FRAG: WebGL2-Shader für die animierte Fassung im Browser
//   - renderTopoAlpha(): dieselbe Rechnung auf der CPU für die Standbilder,
//     die der Build ohne WebGL erzeugt (WebGL stürzt im Vercel-Build ab)
// Wer das Feld ändert, ändert beide Fassungen und erhöht TOPO_VERSION.
// Plain JS (.mjs), damit Node-Skripte es ohne Build-Schritt importieren können.

/** Erhöhen, sobald sich das Bild ändert: Standbilder werden neu erzeugt. */
export const TOPO_VERSION = 3

/**
 * Varianten. lines = Höhenlinien über den Wertebereich, lw = Linienstärke in
 * CSS-Pixeln (normal, jede fünfte), still = Standbild in Pixeln (~2–3×).
 */
export const TOPO_VARIANTS = {
  header: { lines: 18, lw: [0.6, 1.1], still: [2400, 840], nominalH: 420 },
  thumb: { lines: 9, lw: [0.5, 0.9], still: [480, 320], nominalH: 107 },
  // Angepinnte Kacheln in der Blog-Übersicht
  card: { lines: 14, lw: [0.6, 1.1], still: [840, 560], nominalH: 270 },
  // Nur Standbild: OG-Bild 1200×630 (Linien kräftiger für kleine Vorschauen)
  og: { lines: 14, lw: [1.1, 2], still: [1200, 630], nominalH: 630 },
}

/** Die Themen-Säule (erster Tag) verändert die Dichte: Systemthemen dichter, UX-Themen ruhiger. */
const DENSITY = {
  "Design Systems": 1.3,
  "Design Engineering": 1.2,
  "Motion & Shader": 1.1,
  Werkstatt: 1,
  "UX & Sprache": 0.8,
}

/** Deterministischer Startwert 0…1 aus dem Slug (FNV-1a). */
export function topoSeed(slug) {
  let h = 2166136261
  for (const c of slug) {
    h ^= c.codePointAt(0)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967296
}

export function topoDensity(tags = []) {
  return DENSITY[tags[0]] ?? 1
}

/** Linienanzahl für Variante und Tags. */
export function topoLines(variant, tags) {
  return TOPO_VARIANTS[variant].lines * topoDensity(tags)
}

/**
 * Highlight: eine einzige „Gipfel“-Höhenlinie pro Fläche in der Primärfarbe,
 * die Fläche darüber leicht gelb gefüllt. Die Linie liegt so, dass nur die
 * obersten ~4 % des Feldes (bei t = 0) darüber liegen. Gerechnet auf einem
 * groben Gitter mit dem Seitenverhältnis der Variante, damit Build (Standbild)
 * und Browser (Shader) dieselbe Linie markieren.
 */
const HI_QUANTILE = 0.96

/** Ganzzahlige Höhenlinie (in Linien-Einheiten), die als Gipfel markiert wird. */
export function topoHiLevel(variant, seed, lines) {
  const [sw, sh] = TOPO_VARIANTS[variant].still
  const h = 40
  const w = Math.max(1, Math.round((sw / sh) * h))
  const vals = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      vals[y * w + x] = field(
        (x + 0.5 - 0.5 * w) / h,
        (y + 0.5 - 0.5 * h) / h,
        seed,
        0
      )
    }
  }
  vals.sort()
  return Math.round(vals[Math.floor(HI_QUANTILE * (vals.length - 1))] * lines)
}

/**
 * GLSL-Bausteine des Feldes (hash, noise, fbm), auch für andere Shader, die
 * dasselbe Gelände nutzen (z. B. die Rahmenlinien der Startseite).
 */
export const TOPO_GLSL_NOISE = `float hash(vec2 p){
  uvec2 q=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);
  uint n=(q.x^q.y)*1597334673u;
  return float(n)*(1./4294967295.);
}
float noise(vec2 p){
  vec2 i=floor(p),f=p-i;vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<5;i++){v+=a*noise(p);p=vec2(1.6*p.x-1.2*p.y,1.2*p.x+1.6*p.y)+7.;a*=.5;}
  return v;
}`

export const TOPO_VERT = `#version 300 es
in vec2 p;
void main(){gl_Position=vec4(p,0.,1.);}`

export const TOPO_FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uT,uSeed,uLines,uLw,uLwMajor,uHiLevel,uFillA;
uniform vec3 uColor,uHi,uInk;
out vec4 o;
${TOPO_GLSL_NOISE}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec2 s=vec2(uSeed*83.1,uSeed*29.7);
  vec2 w=vec2(fbm(uv*.9+s+uT*.05),fbm(uv*.9+s.yx-uT*.04));
  float e=fbm(uv*1.1+w*.9+s)+.15*sin(uv.x*1.3+uSeed*6.);
  float v=e*uLines;
  float fw=max(fwidth(v),1e-4);
  float d=abs(fract(v-.5)-.5)/fw;
  float k=floor(v+.5);
  bool hi=k==uHiLevel;
  bool major=mod(k,5.)<.5;
  float lw=major?uLwMajor:uLw;
  float a=hi?0.:(1.-smoothstep(lw-.5,lw+.5,d))*(major?1.:.55);
  float h=hi?1.-smoothstep(uLwMajor-.5,uLwMajor+.5,d):0.;
  float f=clamp((v-uHiLevel)/fw+.5,0.,1.)*uFillA;
  // Gipfel-Füllung unten, Linien darüber, Gipfel-Linie oben (premultiplied)
  vec3 c=uHi*f;float al=f;
  c=uColor*a+c*(1.-a);al=a+al*(1.-a);
  c=uInk*h+c*(1.-h);al=h+al*(1.-h);
  o=vec4(c,al);
}`

// ── CPU-Fassung (identische Rechnung) ──────────────────────────────────────

function hash(x, y) {
  const qx = Math.imul(Math.trunc(x), 1597334673) >>> 0
  const qy = Math.imul(Math.trunc(y), 3812015801) >>> 0
  const n = Math.imul((qx ^ qy) >>> 0, 1597334673) >>> 0
  return n / 4294967295
}

function noise(x, y) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy)
  const b = hash(ix + 1, iy)
  const c = hash(ix, iy + 1)
  const d = hash(ix + 1, iy + 1)
  return a + (b - a) * ux + (c - a + (a - b + d - c) * ux) * uy
}

function fbm(x, y) {
  let v = 0
  let a = 0.5
  for (let i = 0; i < 5; i++) {
    v += a * noise(x, y)
    const nx = 1.6 * x - 1.2 * y + 7
    const ny = 1.2 * x + 1.6 * y + 7
    x = nx
    y = ny
    a *= 0.5
  }
  return v
}

function field(u, v, seed, t) {
  const sx = seed * 83.1
  const sy = seed * 29.7
  const wx = fbm(u * 0.9 + sx + t * 0.05, v * 0.9 + sy + t * 0.05)
  const wy = fbm(u * 0.9 + sy - t * 0.04, v * 0.9 + sx - t * 0.04)
  return (
    fbm(u * 1.1 + wx * 0.9 + sx, v * 1.1 + wy * 0.9 + sy) +
    0.15 * Math.sin(u * 1.3 + seed * 6)
  )
}

function smoothstep(e0, e1, x) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)
}

/**
 * Rendert das Feld als drei Alpha-Masken (0…255, Zeile für Zeile von oben):
 * lines (alle Höhenlinien außer der Gipfel-Linie), hiLine (Gipfel-Linie) und
 * hiFill (Fläche über der Gipfel-Linie). lw/lwMajor in Bildpixeln.
 */
export function renderTopoAlpha(
  w,
  h,
  { seed, lines, lw, lwMajor, hiLevel = Infinity, t = 0 }
) {
  // Feldwerte auf einem (w+1)×(h+1)-Gitter, damit fwidth aus Nachbarn kommt.
  const gw = w + 1
  const vals = new Float32Array(gw * (h + 1))
  for (let y = 0; y <= h; y++) {
    // gl_FragCoord.y zählt von unten
    const fy = h - y - 0.5
    for (let x = 0; x <= w; x++) {
      const u = (x + 0.5 - 0.5 * w) / h
      const v = (fy - 0.5 * h) / h
      vals[y * gw + x] = field(u, v, seed, t) * lines
    }
  }
  const out = new Uint8Array(w * h)
  const hiLine = new Uint8Array(w * h)
  const hiFill = new Uint8Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = vals[y * gw + x]
      const fw =
        Math.abs(vals[y * gw + x + 1] - v) +
        Math.abs(vals[(y + 1) * gw + x] - v)
      const f = v - 0.5 - Math.floor(v - 0.5)
      const d = Math.abs(f - 0.5) / Math.max(fw, 1e-4)
      const k = Math.floor(v + 0.5)
      const hi = k === hiLevel
      const major = ((k % 5) + 5) % 5 < 0.5
      const l = major ? lwMajor : lw
      const a = hi
        ? 0
        : (1 - smoothstep(l - 0.5, l + 0.5, d)) * (major ? 1 : 0.55)
      const hl = hi ? 1 - smoothstep(lwMajor - 0.5, lwMajor + 0.5, d) : 0
      const fill = Math.min(
        1,
        Math.max(0, (v - hiLevel) / Math.max(fw, 1e-4) + 0.5)
      )
      out[y * w + x] = Math.round(a * 255)
      hiLine[y * w + x] = Math.round(hl * 255)
      hiFill[y * w + x] = Math.round(fill * 255)
    }
  }
  return { lines: out, hiLine, hiFill }
}
