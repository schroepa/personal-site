// Seitenweites Klick-Tracking für PostHog.
//
// Ein einziger delegierter Listener auf `document` (überlebt View Transitions,
// erfasst auch nachträglich gerenderte Links). Ohne Consent ist
// `window.posthog` nicht geladen, dann passiert nichts.
//
// Events:
// - cv_downloaded          Klick auf den CV (PDF oder /cv)
// - contact_clicked        jede Kontaktaufnahme (method: email | linkedin | …)
// - contact_email_clicked  Klick auf einen mailto-Link
// - social_link_clicked    Klick auf ein Social-Profil
// - project_clicked        Klick auf eine Case Study (/projects/<slug>)
// - project_external_clicked  Live-Site oder Repo aus einer Case Study

const SOCIAL_HOSTS: Record<string, string> = {
  "linkedin.com": "linkedin",
  "github.com": "github",
  "instagram.com": "instagram",
  "x.com": "x",
  "twitter.com": "x",
  "bsky.app": "bluesky",
  "xing.com": "xing",
  "dribbble.com": "dribbble",
  "behance.net": "behance",
}

/** Plattformen, deren Klick als Kontaktaufnahme zählt (Funnel-Ziel). */
const CONTACT_PLATFORMS = new Set(["linkedin", "xing"])

function capture(event: string, props: Record<string, unknown> = {}): void {
  window.posthog?.capture(event, props)
}

function socialPlatform(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "")
  for (const [domain, platform] of Object.entries(SOCIAL_HOSTS)) {
    if (host === domain || host.endsWith(`.${domain}`)) return platform
  }
  return null
}

/** Grobe Position des Links, damit sich Header, Footer und Inhalt trennen lassen. */
function linkLocation(el: Element): string {
  if (el.closest("footer")) return "footer"
  if (el.closest("header, nav")) return "navigation"
  if (el.closest("[data-mobile-menu], .mobile-menu")) return "mobile_menu"
  if (el.closest("article")) return "article"
  return "content"
}

function handleClick(event: MouseEvent): void {
  if (!window.posthog) return
  const target = event.target
  if (!(target instanceof Element)) return
  const link = target.closest<HTMLAnchorElement>("a[href]")
  if (!link) return

  const href = link.getAttribute("href") ?? ""
  const base = {
    location: linkLocation(link),
    page_path: window.location.pathname,
  }

  if (href.startsWith("mailto:")) {
    capture("contact_email_clicked", base)
    capture("contact_clicked", { ...base, method: "email" })
    return
  }

  let url: URL
  try {
    url = new URL(link.href, window.location.href)
  } catch {
    return
  }
  const internal = url.origin === window.location.origin

  if (internal && /^\/cv(\.pdf)?\/?$/.test(url.pathname)) {
    capture("cv_downloaded", {
      ...base,
      format: url.pathname.endsWith(".pdf") ? "pdf" : "page",
    })
    return
  }

  if (internal) {
    const match = url.pathname.match(/^\/projects\/([^/]+)\/?$/)
    if (match) {
      capture("project_clicked", {
        ...base,
        project_slug: match[1],
        project_title:
          link.querySelector(".home-list-title")?.textContent?.trim() ??
          link.textContent?.trim().slice(0, 80) ??
          "",
      })
    }
    return
  }

  const projectLink = link.closest<HTMLElement>("[data-project-link]")
  if (projectLink) {
    capture("project_external_clicked", {
      ...base,
      link_type: projectLink.dataset.projectLink,
      url: url.href,
    })
    return
  }

  const platform = socialPlatform(url)
  if (platform) {
    capture("social_link_clicked", { ...base, platform, url: url.href })
    if (CONTACT_PLATFORMS.has(platform)) {
      capture("contact_clicked", { ...base, method: platform })
    }
  }
}

let installed = false

/** Installiert das Klick-Tracking einmalig (mehrfacher Aufruf ist harmlos). */
export function initEmailLinks(): void {
  if (installed) return
  installed = true
  document.addEventListener("click", handleClick, { capture: true })
}

/** Alias aus der Zeit vor dem delegierten Tracking; ruft dasselbe auf. */
export function initSocialLinks(): void {
  initEmailLinks()
}
