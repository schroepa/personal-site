// Farbhilfen: Hex ↔ RGB ↔ OKLCH, Kontrast nach WCAG.

export type RGB = [number, number, number] // 0–1, sRGB

export function hexToRgb(hex: string): RGB {
  return [
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  ]
}

export function rgbToHex([r, g, b]: RGB): string {
  const h = (v: number) =>
    Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, "0")
  return `#${h(r)}${h(g)}${h(b)}`.toUpperCase()
}

const toLinear = (c: number) =>
  c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
const toGamma = (c: number) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055

/** sRGB → OKLCH [L 0–1, C, H Grad] */
export function rgbToOklch([r, g, b]: RGB): [number, number, number] {
  const lr = toLinear(r),
    lg = toLinear(g),
    lb = toLinear(b)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.sqrt(A * A + B * B)
  let H = (Math.atan2(B, A) * 180) / Math.PI
  if (H < 0) H += 360
  return [L, C, H]
}

/** OKLCH → sRGB, mit einfacher Chroma-Reduktion bis die Farbe darstellbar ist */
export function oklchToRgb(L: number, C: number, H: number): RGB {
  let c = C
  for (let i = 0; i < 24; i++) {
    const rgb = oklchToRgbRaw(L, c, H)
    if (rgb.every((v) => v >= -0.001 && v <= 1.001)) return rgb
    c *= 0.88
  }
  return oklchToRgbRaw(L, 0, H)
}

function oklchToRgbRaw(L: number, C: number, H: number): RGB {
  const h = (H * Math.PI) / 180
  const A = C * Math.cos(h),
    B = C * Math.sin(h)
  const l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3)
  const m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3)
  const s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3)
  return [
    toGamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toGamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toGamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]
}

export function oklchHex(L: number, C: number, H: number): string {
  return rgbToHex(oklchToRgb(L, C, ((H % 360) + 360) % 360))
}

/** Farbton drehen, Helligkeit und Sättigung bleiben (OKLCH) */
export function rotateHue(hex: string, deg: number): string {
  if (!deg) return hex
  const [L, C, H] = rgbToOklch(hexToRgb(hex))
  return oklchHex(L, C, H + deg)
}

export function luminance([r, g, b]: RGB): number {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

export function contrastRatio(a: RGB, b: RGB): number {
  const la = luminance(a),
    lb = luminance(b)
  const [hi, lo] = la > lb ? [la, lb] : [lb, la]
  return (hi + 0.05) / (lo + 0.05)
}

export const TEXT_DARK: RGB = [0.08, 0.075, 0.07]
export const TEXT_LIGHT: RGB = [1, 1, 1]
