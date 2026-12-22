/**
 * Footer-Wortmarke „Auftauchen wie Gelände“ (SiteFooter.astro, alle Seiten).
 *
 * Die Buchstaben sind ein Höhenfeld unter einem Feld aus Höhenlinien. Je
 * weiter der sticky Footer unter dem Inhalt freigelegt ist, desto tiefer sinkt
 * der Pegel: Erst ziehen Linien, dann tauchen die Buchstaben als Land auf, die
 * Küste leuchtet kurz gelb, am Ende steht die saubere Wortmarke.
 *
 * - Gerendert wird nur, solange der Footer sichtbar ist.
 * - Ohne WebGL2 oder bei `prefers-reduced-motion` steht die fertige
 *   Wortmarke als 2D-Canvas.
 */

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uP,uT,uSeed;uniform sampler2D uSharp,uSoft;
uniform vec3 uLine,uHi,uInk;out vec4 o;
float hash(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;return float(n)*(1./4294967295.);}
float noise(vec2 p){vec2 i=floor(p),f=p-i;vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=vec2(1.6*p.x-1.2*p.y,1.2*p.x+1.6*p.y)+7.;a*=.5;}return v;}
void main(){
  vec2 st=gl_FragCoord.xy/uRes; vec2 tc=vec2(st.x,1.-st.y);
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y*1.2;
  vec2 s=vec2(uSeed*83.1,uSeed*29.7);
  vec2 w=vec2(fbm(uv*.9+s+uT*.05),fbm(uv*.9+s.yx-uT*.04));
  float e=fbm(uv*1.1+w*.9+s)+.15*sin(uv.x*1.3+uSeed*6.);
  float p=uP; float ep=p*p*(3.-2.*p);
  float D=1.-smoothstep(.35,.97,p);vec2 tw=tc+D*((w-.5)*vec2(.14,.6)+vec2(.04*(fbm(uv*4.+s.yx)-.5),.25*(fbm(uv*3.+s)-.5)));
  float sharp=texture(uSharp,tw).r, soft=texture(uSoft,tw).r;
  float m=mix(soft,sharp,smoothstep(.55,1.,p));
  float H=m*.85+e*.55*(1.-ep);
  float L=mix(1.12,.425,ep);
  float fw=max(fwidth(H),1e-4);
  float land=smoothstep(L-fw,L+fw,H);
  float v=H*11.; float fv=max(fwidth(v),1e-4);
  float d=abs(fract(v-.5)-.5)/fv; float k=floor(v+.5); bool major=mod(k,5.)<.5;
  float lw=major?1.1:.6;
  float line=(1.-smoothstep(lw-.5,lw+.5,d))*(major?.9:.5)*(1.-land)*(1.-smoothstep(.75,1.,p));
  float coast=(1.-smoothstep(.6,1.6,abs(H-L)/fw))*(1.-smoothstep(.85,1.,p))*step(.02,p);
  vec3 c=uLine*line; float a=line;
  c=uInk*land+c*(1.-land); a=land+a*(1.-land);
  c=uHi*coast+c*(1.-coast); a=coast+a*(1.-coast);
  o=vec4(c,a);
}`

const VERT = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const TEXT = "PTRCKSCHRDTR"
const W = 1440
const H = 300
const SIZE = 207
/** Überstand links und rechts in Maskenpixeln (bei 1440 Breite) */
const OVER = 73
/** Anteil der Versalhöhe, der unten abgeschnitten wird */
const CROP_BOTTOM = 0.22
const FONT = `800 ${SIZE}px "Geist Variable"`

const INK: [number, number, number] = [0.98, 0.98, 0.976]
const LINE: [number, number, number] = [0.34, 0.33, 0.31]
const HI: [number, number, number] = [0.914, 1, 0.345]

/** Wortmarke als Graustufenmaske (weiß auf schwarz) oder als Bild (Tinte auf transparent). */
function drawMask(blur: number, asImage = false): HTMLCanvasElement {
  const c = document.createElement("canvas")
  c.width = W
  c.height = H
  const x = c.getContext("2d")
  if (!x) return c
  if (!asImage) {
    x.fillStyle = "#000"
    x.fillRect(0, 0, W, H)
  }
  x.filter = blur ? `blur(${blur}px)` : "none"
  x.fillStyle = asImage
    ? `rgb(${INK.map((v) => Math.round(v * 255)).join(",")})`
    : "#fff"
  x.font = FONT
  ;(x as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
    "-0.04em"
  x.textBaseline = "alphabetic"
  const mt = x.measureText(TEXT)
  const gw = mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight
  const sc = (W + 2 * OVER) / gw
  x.save()
  x.translate(-OVER, H + mt.actualBoundingBoxAscent * sc * CROP_BOTTOM)
  x.scale(sc, sc)
  x.fillText(TEXT, mt.actualBoundingBoxLeft, 0)
  x.restore()
  return c
}

let cleanup: (() => void) | undefined

export function initFooterWordmark(): void {
  cleanup?.()
  cleanup = undefined

  const wrap = document.querySelector<HTMLElement>("[data-wordmark]")
  const footer = document.querySelector<HTMLElement>("[data-site-footer]")
  const page = footer?.previousElementSibling as HTMLElement | null
  const canvas = wrap?.querySelector("canvas")
  if (!wrap || !footer || !page || !canvas) return

  let disposed = false
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches

  const showStatic = () => {
    const img = drawMask(0, true)
    img.setAttribute("aria-hidden", "true")
    img.style.width = "100%"
    img.style.height = "100%"
    img.style.display = "block"
    wrap.querySelector("canvas")?.replaceWith(img)
  }

  // WebGL erst kurz bevor der Footer freigelegt wird: So läuft oben auf der
  // Seite nur der Kontext der Rahmenlinien (gridWarp.ts), nie beide.
  const near = () => page.getBoundingClientRect().bottom < innerHeight * 1.5
  const boot = () => {
    removeEventListener("scroll", onApproach)
    removeEventListener("resize", onApproach)
    load()
  }
  const onApproach = () => near() && boot()
  addEventListener("scroll", onApproach, { passive: true })
  addEventListener("resize", onApproach, { passive: true })

  const load = () =>
    document.fonts
      .load(FONT)
      .then(() => {
        if (disposed) return
        if (reduce) return showStatic()
        const gl = canvas.getContext("webgl2", { premultipliedAlpha: true })
        if (!gl) return showStatic()
        try {
          start(gl, canvas)
        } catch {
          showStatic()
        }
      })
      .catch(() => !disposed && showStatic())

  function start(gl: WebGL2RenderingContext, cv: HTMLCanvasElement) {
    const dpr = Math.min(2, devicePixelRatio || 1)
    cv.width = W * dpr
    cv.height = H * dpr

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)
      if (!s) throw new Error("shader")
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(s) ?? "compile")
      return s
    }
    const prog = gl.createProgram()
    if (!prog) throw new Error("program")
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link")
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    )
    const loc = gl.getAttribLocation(prog, "p")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uRes = u("uRes")
    const uP = u("uP")
    const uT = u("uT")

    const texture = (img: HTMLCanvasElement, unit: number) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    }
    texture(drawMask(0), 0)
    texture(drawMask(18), 1)
    gl.uniform1i(u("uSharp"), 0)
    gl.uniform1i(u("uSoft"), 1)
    gl.uniform3f(u("uLine"), ...LINE)
    gl.uniform3f(u("uHi"), ...HI)
    gl.uniform3f(u("uInk"), ...INK)
    gl.uniform1f(u("uSeed"), 0.37)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    // Fortschritt = wie weit der Footer unter dem Inhalt freigelegt ist.
    // Der sticky Footer liegt immer unten im Viewport, nur verdeckt.
    const progress = () => {
      const fh = footer!.offsetHeight
      const revealed = innerHeight - page!.getBoundingClientRect().bottom
      return Math.min(1, Math.max(0, (revealed - 0.35 * fh) / (0.6 * fh)))
    }

    let shown = progress()
    let raf = 0
    let visible = false

    const frame = (t: number) => {
      raf = 0
      if (!visible || disposed) return
      shown += (progress() - shown) * 0.12
      gl.viewport(0, 0, cv.width, cv.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uRes, cv.width, cv.height)
      gl.uniform1f(uP, shown)
      gl.uniform1f(uT, t * 0.001 * (1 - shown * 0.8))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(frame)
    }

    // Der Footer liegt immer im Viewport (sticky), sichtbar ist er aber erst,
    // wenn die Seite darüber ihn freigibt. Nur dann zeichnen.
    const check = () => {
      visible = page!.getBoundingClientRect().bottom < innerHeight
      if (visible && !raf) raf = requestAnimationFrame(frame)
    }
    addEventListener("scroll", check, { passive: true })
    addEventListener("resize", check, { passive: true })
    check()

    cleanup = () => {
      disposed = true
      removeEventListener("scroll", check)
      removeEventListener("resize", check)
      if (raf) cancelAnimationFrame(raf)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }

  cleanup = () => {
    disposed = true
    removeEventListener("scroll", onApproach)
    removeEventListener("resize", onApproach)
  }
  if (near()) boot()
  document.addEventListener("astro:before-swap", () => cleanup?.(), {
    once: true,
  })
}
