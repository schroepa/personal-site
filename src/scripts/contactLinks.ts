// Kontakt-Tracking: Klicks auf Social-Links und mailto-Links für PostHog.

export function initSocialLinks(): void {
  document
    .querySelectorAll<HTMLAnchorElement>("a[data-social]")
    .forEach((el) => {
      if (el.dataset.phSocialInit) return
      el.dataset.phSocialInit = "1"
      el.addEventListener("click", () => {
        window.posthog?.capture("social_link_clicked", {
          platform: el.dataset.social,
          url: el.href,
        })
      })
    })
}

export function initEmailLinks(): void {
  document
    .querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
    .forEach((el) => {
      if (el.dataset.emailInit) return
      el.dataset.emailInit = "1"
      el.addEventListener("click", () => {
        window.posthog?.capture("contact_email_clicked", {
          email: el.href.replace(/^mailto:/, ""),
        })
      })
    })
}
