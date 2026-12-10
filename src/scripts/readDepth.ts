// Lesetiefe in Artikeln und Case Studies für PostHog.
//
// Sendet `article_read_depth` einmal pro Schwelle (25/50/75/100 %), gemessen
// daran, wie weit das Ende des Artikeltexts (.article-prose) im Viewport war.
// Bei 100 % zusätzlich `article_completed` (Auslöser der Mini-Umfrage).
// Ohne Consent ist `window.posthog` nicht geladen, dann passiert nichts.

const THRESHOLDS = [25, 50, 75, 100] as const

let cleanup: (() => void) | null = null

export function initReadDepth(): void {
  cleanup?.()
  cleanup = null

  const article = document.querySelector<HTMLElement>("[data-read-depth]")
  const body = article?.querySelector<HTMLElement>(".article-prose") ?? article
  if (!article || !body) return

  const props = {
    slug: article.dataset.slug ?? window.location.pathname,
    content_kind: article.dataset.kind ?? "blog",
  }
  const sent = new Set<number>()
  const startedAt = performance.now()
  let ticking = false

  const measure = (): void => {
    ticking = false
    // Erst zählen, wenn PostHog (nach Consent) geladen ist
    if (!window.posthog) return
    const rect = body.getBoundingClientRect()
    if (rect.height <= 0) return
    // Anteil des Texts, dessen Unterkante den unteren Viewport-Rand erreicht hat
    const seen = (window.innerHeight - rect.top) / rect.height
    const percent = Math.max(0, Math.min(100, Math.round(seen * 100)))

    for (const t of THRESHOLDS) {
      if (percent < t || sent.has(t)) continue
      sent.add(t)
      const seconds = Math.round((performance.now() - startedAt) / 1000)
      window.posthog?.capture("article_read_depth", {
        ...props,
        depth: t,
        seconds_on_page: seconds,
      })
      if (t === 100) {
        window.posthog?.capture("article_completed", {
          ...props,
          seconds_on_page: seconds,
        })
      }
    }

    if (sent.size === THRESHOLDS.length) cleanup?.()
  }

  const onScroll = (): void => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(measure)
  }

  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll, { passive: true })
  document.addEventListener("astro:before-swap", () => cleanup?.(), {
    once: true,
  })

  cleanup = () => {
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
  }
}
