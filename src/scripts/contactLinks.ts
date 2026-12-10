// Footer-Kontakt: Social-Link-Tracking und E-Mail-Button.
// Der mailto-Link wird erst beim Klick zusammengesetzt.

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
    .querySelectorAll<HTMLElement>("[data-user][data-domain]")
    .forEach((el) => {
      if (el.dataset.emailInit) return
      el.dataset.emailInit = "1"
      el.addEventListener("click", () => {
        const addr = `${el.dataset.user}@${el.dataset.domain}`
        window.posthog?.capture("contact_email_clicked", { email: addr })
        window.location.href = `mailto:${addr}`
      })
    })
}
