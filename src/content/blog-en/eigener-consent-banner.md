---
title: "GA out, PostHog in: my consent banner has a 32-line API"
description: "Why I threw out Cookiebot, Google Analytics and Tag Manager and built a tiny consent banner myself instead. With code, and two buttons of equal size."
date: 2026-12-18
tags: ["Design Engineering"]
draft: true
social: "Cookiebot, GA and Tag Manager are gone. Instead of three third-party scripts there's now my own banner: two equal buttons, one question, no layout shift. Why and how."
---

Until recently this site ran the usual trio: Google Tag Manager loads Google Analytics, and Cookiebot asks beforehand whether that's okay. Three third-party scripts, just so I know how many people read a blog post. When I ran the site through Lighthouse, those three were the biggest brakes.

<!-- PATRICK: Add Lighthouse scores before/after if you want to show them. -->

So all of it went. PostHog now does the measuring instead of Google Analytics, in its EU cloud. And instead of Cookiebot there's a banner I built myself.

## The question

The banner asks exactly one question. In German it's "Darf ich mitzählen?", roughly "Mind if I count you?". Below it, two sentences on what PostHog measures and that an identifier gets stored in the browser. A link to the details. And two buttons: "Decline" and "Allow".

Both buttons are the same size, the same colour, the same distance from your thumb. No bright "Accept all" next to a grey "Settings" link. Saying no should be exactly as easy as saying yes. Anything else is a dark pattern, and the web has plenty of those already.

## The API

The whole consent logic fits into one 32-line component, `ConsentScript.astro`. It runs synchronously in the `<head>`, before anything else asks about consent:

```js
window.siteConsent = {
  get: () => localStorage.getItem("consent.analytics.v1"),
  set: (value) => {
    localStorage.setItem("consent.analytics.v1", value)
    window.dispatchEvent(new CustomEvent("site:consent", { detail: value }))
  },
  open: () => window.dispatchEvent(new Event("site:consent-open")),
}
```

(The real thing wraps this in `try/catch`, because local storage sometimes refuses to play along in private mode.)

Three states: `"granted"`, `"denied"` or nothing yet. Only the decision itself gets stored. That's technically necessary, so under German law it doesn't need consent of its own. PostHog only loads once `get()` says "granted", or as soon as the event fires. The "Cookie settings" link in the footer calls `open()`, and the banner is back, this time with focus on the first button.

## No jump

The banner is rendered on the server, hidden. A tiny inline script shows it immediately if there's no decision yet. It floats bottom right on top of the content instead of pushing it around. So there's no late layout shift and no waiting for a script from someone else's server.

## What I learned

A consent banner is interface design, not a legal appendix. It's often the first thing anyone reads on a site. If it feels like a government form, the first impression is gone. One sentence in plain language and two fair buttons cost nothing, except the nerve to collect a few fewer yeses.

<!-- PATRICK: What share of visitors say yes? Number from PostHog, if you want to share it. -->

And: off-the-shelf consent tools solve a problem you don't have if you only use one analytics tool. If you only measure one thing, you only need one question.
