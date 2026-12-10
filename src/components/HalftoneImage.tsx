import { useState, useEffect } from "react"
import { HalftoneCmyk } from "@paper-design/shaders-react"
import { useIsDark } from "@/lib/theme"

export interface HalftoneConfig {
  colorBack: string
  colorC: string
  colorM: string
  colorY: string
  colorK: string
  size: number
  gridNoise: number
  type: "dots" | "ink" | "sharp"
  softness: number
  contrast: number
  floodC: number
  floodM: number
  floodY: number
  floodK: number
  gainC: number
  gainM: number
  gainY: number
  gainK: number
  grainSize: number
  grainMixer: number
  grainOverlay: number
  fit: "cover" | "contain"
  scale: number
  rotation: number
  offsetX: number
  offsetY: number
}

// Gemeinsame Basis für beide Themes — nur Hintergrund, Kontrast und Korngröße
// unterscheiden sich zwischen Hell und Dunkel.
const BASE_CONFIG: Omit<
  HalftoneConfig,
  "colorBack" | "contrast" | "grainSize"
> = {
  colorC: "#b3b3b3", // light gray
  colorM: "#8c8c8c", // mid gray
  colorY: "#363636", // dark gray
  colorK: "#000000", // black
  size: 0.12,
  gridNoise: 0.05,
  type: "ink",
  softness: 0.9,
  floodC: 0.05,
  floodM: 0.05,
  floodY: 0.05,
  floodK: 0.0,
  gainC: 0.25,
  gainM: 0.25,
  gainY: 0.25,
  gainK: 0.1,
  grainMixer: 0.1,
  grainOverlay: 0.06,
  fit: "cover",
  scale: 1.0,
  rotation: 15,
  offsetX: 0.0,
  offsetY: 0.0,
}

const LIGHT_DEFAULT_CONFIG: HalftoneConfig = {
  ...BASE_CONFIG,
  colorBack: "#ffffff",
  contrast: 1.15,
  grainSize: 0.8,
}

const DARK_DEFAULT_CONFIG: HalftoneConfig = {
  ...BASE_CONFIG,
  colorBack: "#1a1817", // Warm near-black background
  contrast: 1.2,
  grainSize: 0.4,
}

// Gemeinsame visuelle Parameter für alle Halftone-Einsatzstellen (Cover, Blog-
// Übersicht, Prev/Next-Karten) — nur die Farben unterscheiden sich per Theme.
export const DEFAULT_HALFTONE_PARAMS: Partial<HalftoneConfig> = {
  size: 0.12,
  gridNoise: 0.05,
  softness: 0.9,
  contrast: 1.15,
  grainOverlay: 0.06,
  rotation: 0,
  type: "ink",
}

export interface ScrollEffectConfig {
  sizeFactor?: number
  softnessFactor?: number
  gridNoiseFactor?: number
}

interface HalftoneImageProps {
  src: string
  alt?: string
  className?: string
  config?: Partial<HalftoneConfig>
  scrollEffect?: ScrollEffectConfig
  /**
   * Shader erst nach der ersten Interaktion (Scroll, Zeiger, Taste) oder nach
   * einer Wartezeit starten. Für Einsatz im ersten Viewport: Das statische Bild
   * darunter bleibt LCP, die WebGL-Initialisierung blockiert das Laden nicht.
   */
  deferUntilInteraction?: boolean
}

const DEFER_FALLBACK_MS = 4000
const INTERACTION_EVENTS = [
  "scroll",
  "pointermove",
  "pointerdown",
  "touchstart",
  "keydown",
] as const

function useStartGate(defer: boolean) {
  const [started, setStarted] = useState(!defer)

  useEffect(() => {
    if (started) return
    let done = false
    const start = () => {
      if (done) return
      done = true
      cleanup()
      setStarted(true)
    }
    const timer = window.setTimeout(start, DEFER_FALLBACK_MS)
    const cleanup = () => {
      window.clearTimeout(timer)
      INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, start))
    }
    INTERACTION_EVENTS.forEach((e) =>
      window.addEventListener(e, start, { passive: true, once: true })
    )
    return cleanup
  }, [started])

  return started
}

export default function HalftoneImage({
  src,
  alt = "",
  className = "",
  config = {},
  scrollEffect,
  deferUntilInteraction = false,
}: HalftoneImageProps) {
  const isDark = useIsDark()
  const started = useStartGate(deferUntilInteraction)
  const [loaded, setLoaded] = useState<{
    src: string
    img: HTMLImageElement | null
  } | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const hasScrollEffect = scrollEffect !== undefined

  // Scroll-Listener nur wenn Scroll-Effekt konfiguriert ist; höchstens ein
  // State-Update pro Frame statt pro Scroll-Event.
  useEffect(() => {
    if (!hasScrollEffect) return

    let frame = 0
    const handleScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setScrollProgress(window.scrollY)
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [hasScrollEffect])

  // Bild vorladen; Ergebnis wird an die src gebunden, damit ein veraltetes
  // onload nach src-Wechsel ignoriert wird.
  useEffect(() => {
    if (!src || !started) return
    let cancelled = false

    const img = new Image()
    img.onload = () => {
      if (!cancelled) setLoaded({ src, img })
    }
    img.onerror = () => {
      console.error(`Failed to load image: ${src}`)
      if (!cancelled) setLoaded({ src, img: null })
    }
    img.src = src

    return () => {
      cancelled = true
      img.onload = null
      img.onerror = null
    }
  }, [src, started])

  const current = loaded?.src === src ? loaded : null
  const imageObj = current?.img ?? null
  const hasError = current !== null && current.img === null

  // Combine configurations based on active theme
  const activeBaseConfig = isDark ? DARK_DEFAULT_CONFIG : LIGHT_DEFAULT_CONFIG
  const mergedConfig: HalftoneConfig = {
    ...activeBaseConfig,
    ...config,
  }

  // Compute scroll-animated values (animating halftone properties only, keeping image static)
  const scrollSize = scrollProgress * (scrollEffect?.sizeFactor ?? 0.0)
  const scrollSoftness = scrollProgress * (scrollEffect?.softnessFactor ?? 0.0)
  const scrollGridNoise =
    scrollProgress * (scrollEffect?.gridNoiseFactor ?? 0.0)

  const finalSize = Math.max(
    0.01,
    Math.min(1.0, mergedConfig.size + scrollSize)
  )
  const finalSoftness = Math.max(
    0.0,
    Math.min(1.0, mergedConfig.softness + scrollSoftness)
  )
  const finalGridNoise = Math.max(
    0.0,
    Math.min(1.0, mergedConfig.gridNoise + scrollGridNoise)
  )

  // Fallback if loading failed or source is missing
  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-muted text-muted-foreground ${className}`}
        style={{ width: "100%", height: "100%" }}
      >
        <span className="text-xs">Bild konnte nicht geladen werden</span>
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden transition-opacity duration-700 ease-in-out ${className} ${
        imageObj ? "opacity-100" : "opacity-0"
      }`}
      style={{ width: "100%", height: "100%" }}
      role="img"
      aria-label={alt}
    >
      {imageObj && (
        <HalftoneCmyk
          width="100%"
          height="100%"
          image={imageObj}
          colorBack={mergedConfig.colorBack}
          colorC={mergedConfig.colorC}
          colorM={mergedConfig.colorM}
          colorY={mergedConfig.colorY}
          colorK={mergedConfig.colorK}
          size={finalSize}
          gridNoise={finalGridNoise}
          type={mergedConfig.type}
          softness={finalSoftness}
          contrast={mergedConfig.contrast}
          floodC={mergedConfig.floodC}
          floodM={mergedConfig.floodM}
          floodY={mergedConfig.floodY}
          floodK={mergedConfig.floodK}
          gainC={mergedConfig.gainC}
          gainM={mergedConfig.gainM}
          gainY={mergedConfig.gainY}
          gainK={mergedConfig.gainK}
          grainSize={mergedConfig.grainSize}
          grainMixer={mergedConfig.grainMixer}
          grainOverlay={mergedConfig.grainOverlay}
          fit={mergedConfig.fit}
          scale={mergedConfig.scale}
          rotation={mergedConfig.rotation}
          offsetX={mergedConfig.offsetX}
          offsetY={mergedConfig.offsetY}
        />
      )}
    </div>
  )
}
