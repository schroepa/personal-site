// Einstieg für den Pixel-Hover-Effekt der Hero-Überschriften. Prüft zuerst
// billig, ob der Effekt laufen kann, und lädt erst dann Three.js nach.
import type { PixelHeading } from "./pixelHeading"

const HOVER_MEDIA = "(hover: hover) and (pointer: fine)"

function canRun(): boolean {
  if (typeof window === "undefined") return false
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return false
  if (!window.matchMedia(HOVER_MEDIA).matches) return false
  try {
    const canvas = document.createElement("canvas")
    return !!(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

let instances: PixelHeading[] = []
let bootToken = 0

export function destroyPixelTextHover(): void {
  bootToken += 1
  for (const instance of instances) instance.destroy()
  instances = []
}

export async function initPixelTextHover(): Promise<void> {
  destroyPixelTextHover()
  if (!canRun()) return

  const token = bootToken
  const wrappers = document.querySelectorAll<HTMLElement>("[data-pixel-text]")
  if (!wrappers.length) return

  const { PixelHeading, getHeavyFontDataUrl } = await import("./pixelHeading")
  if (token !== bootToken) return

  try {
    await document.fonts.load('800 1em "Geist Variable"')
    await document.fonts.ready
    await getHeavyFontDataUrl()
  } catch {
    // Font may already be available via CSS; continue
  }

  if (token !== bootToken) return

  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  )
  if (token !== bootToken) return

  wrappers.forEach((wrapper) => {
    if (wrapper.dataset.pixelInit === "1") return
    const heading = wrapper.querySelector<HTMLElement>(
      ".intro-heading, .kontakt-heading, .t-hero"
    )
    if (!heading) return
    wrapper.dataset.pixelInit = "1"
    instances.push(new PixelHeading(wrapper, heading))
  })
}
