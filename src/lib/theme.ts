import { useSyncExternalStore } from "react"

/**
 * Zentrale Theme-Logik für React-Inseln.
 *
 * Quelle der Wahrheit ist die `.dark`-Klasse auf <html> (gesetzt vom
 * FOUC-Script in BaseLayout und über View Transitions hinweg erhalten) plus
 * `localStorage("theme")` für die Persistenz.
 */

const STORAGE_KEY = "theme"

export function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark")
}

export function setDarkTheme(dark: boolean): void {
  document.documentElement.classList.toggle("dark", dark)
  try {
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light")
  } catch {
    // Privater Modus o. Ä.: Theme gilt dann nur für diese Sitzung
  }
}

function subscribeTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  return () => observer.disconnect()
}

/** Reaktiver Dark-Mode-Status; auf dem Server immer `false`. */
export function useIsDark(): boolean {
  return useSyncExternalStore(subscribeTheme, isDarkTheme, () => false)
}

const noopSubscribe = () => () => {}

/** `true` erst nach der Hydration im Browser (für Portale o. Ä.). */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  )
}
