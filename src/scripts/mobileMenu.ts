// Mobiles Overlay-Menü (Hamburger). Wird bei jedem astro:page-load neu
// initialisiert; der AbortController entfernt die Listener der vorherigen
// Seite, damit sie sich über View Transitions hinweg nicht ansammeln.

let controller: AbortController | null = null

export function initMobileMenu(): void {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  const toggle = document.getElementById("nav-toggle")
  const overlay = document.getElementById("nav-overlay")
  if (!toggle || !overlay) return

  // Falls die vorige Seite mit offenem Menü verlassen wurde
  document.body.style.overflow = ""

  const isOpen = () => toggle.classList.contains("is-open")

  const focusables = () =>
    Array.from(overlay.querySelectorAll<HTMLElement>("a[href], button"))

  function open() {
    toggle!.classList.add("is-open")
    overlay!.classList.add("is-open")
    toggle!.setAttribute("aria-expanded", "true")
    toggle!.setAttribute("aria-label", "Menü schließen")
    overlay!.setAttribute("aria-hidden", "false")
    overlay!.removeAttribute("inert")
    document.body.style.overflow = "hidden"
    focusables()[0]?.focus()
  }

  function close({ restoreFocus = true } = {}) {
    toggle!.classList.remove("is-open")
    overlay!.classList.remove("is-open")
    toggle!.setAttribute("aria-expanded", "false")
    toggle!.setAttribute("aria-label", "Menü öffnen")
    overlay!.setAttribute("aria-hidden", "true")
    overlay!.setAttribute("inert", "")
    document.body.style.overflow = ""
    if (restoreFocus) toggle!.focus()
  }

  toggle.addEventListener("click", () => (isOpen() ? close() : open()), {
    signal,
  })

  overlay.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => close({ restoreFocus: false }), {
      signal,
    })
  })

  document.addEventListener(
    "keydown",
    (e) => {
      if (!isOpen()) return
      if (e.key === "Escape") {
        close()
        return
      }
      // Fokus im geöffneten Menü halten (Toggle-Button + Overlay-Inhalte)
      if (e.key === "Tab") {
        const items = [toggle, ...focusables()]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    { signal }
  )
}
