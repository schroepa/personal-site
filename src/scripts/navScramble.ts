// Text-Scramble: Nav-Links flimmern beim Hover kurz durch Zufallszeichen,
// die Buchstaben settlen von links nach rechts.

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
const FPS = 30
const DURATION_MS = 380

export function initNavScramble(selector = ".corner-nav-link"): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (!window.matchMedia("(hover: hover)").matches) return

  const totalFrames = Math.round((DURATION_MS / 1000) * FPS)

  document.querySelectorAll<HTMLElement>(selector).forEach((link) => {
    if (link.dataset.scrambleInit) return
    link.dataset.scrambleInit = "1"

    const original = link.textContent ?? ""
    let timer: ReturnType<typeof setInterval> | null = null
    let frame = 0

    const stop = () => {
      if (timer) clearInterval(timer)
      timer = null
      link.textContent = original
    }

    link.addEventListener("mouseenter", () => {
      stop()
      frame = 0
      timer = setInterval(() => {
        frame++
        const progress = frame / totalFrames
        link.textContent = original
          .split("")
          .map((char, i) =>
            char === " " || i / original.length < progress
              ? char
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join("")
        if (frame >= totalFrames) stop()
      }, 1000 / FPS)
    })

    link.addEventListener("mouseleave", stop)
  })
}
