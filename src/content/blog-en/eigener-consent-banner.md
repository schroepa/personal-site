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

## The code behind it

The whole thing fits into one 32-line file, `ConsentScript.astro`. It loads first thing, so it's there before anything else asks whether it's allowed to measure. At its core it's three functions: check, remember, reopen the banner.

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

There are only three options: yes, no or not asked yet. Only that one answer gets stored, in your browser. That doesn't need consent itself, because the site has to remember what you said. PostHog only starts once the answer is yes. The "Cookie settings" link at the bottom of every page brings the banner back if you change your mind.

## No jump

The banner is already part of the page, just invisible. If you haven't answered yet, it shows up right away. It floats bottom right on top of the content instead of pushing it aside. Nothing jumps, and nothing has to load from someone else's server first.

## What I learned

A consent banner is interface design, not a legal appendix. It's often the first thing anyone reads on a site. If it feels like a government form, the first impression is gone. One sentence in plain language and two fair buttons cost nothing, except the nerve to collect a few fewer yeses.

<!-- PATRICK: What share of visitors say yes? Number from PostHog, if you want to share it. -->

And: off-the-shelf consent tools solve a problem you don't have if you only use one analytics tool. If you only measure one thing, you only need one question.
