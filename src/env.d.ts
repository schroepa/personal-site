/** Minimaler Typ für das per Inline-Snippet geladene PostHog (siehe posthog.astro). */
interface PostHogLike {
  capture(event: string, properties?: Record<string, unknown>): void
  opt_out_capturing(): void
}

interface Window {
  posthog?: PostHogLike
}
