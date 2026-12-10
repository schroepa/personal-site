// Kopieren-Buttons: jedes Element mit `data-copy="<text>"` kopiert den Text in
// die Zwischenablage und bestätigt das 2 s lang im Element mit
// `data-copy-label` (oder im Button selbst). Ein delegierter Listener auf
// `document` überlebt View Transitions.

let installed = false

export function initCopyButtons(): void {
  if (installed) return
  installed = true

  document.addEventListener("click", async (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const button = target.closest<HTMLElement>("[data-copy]")
    if (!button) return

    const text = button.dataset.copy ?? ""
    const label =
      button.querySelector<HTMLElement>("[data-copy-label]") ?? button
    const original = label.dataset.copyOriginal ?? label.textContent ?? ""
    label.dataset.copyOriginal = original

    let ok = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      ok = false
    }

    label.textContent = ok ? "Kopiert" : "Kopieren nicht möglich"
    button.setAttribute("aria-live", "polite")
    window.posthog?.capture("contact_email_copied", {
      page_path: window.location.pathname,
    })

    window.setTimeout(() => {
      label.textContent = original
    }, 2000)
  })
}
