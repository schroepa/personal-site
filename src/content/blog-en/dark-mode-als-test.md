---
title: "Dark mode is a stress test for your design system"
description: "Dark mode isn't a filter that flips colours. It shows mercilessly whether your tokens describe roles or just colours. Examples from this site and from Teller."
date: 2026-12-21
tags: ["Design Systems"]
draft: true
social: "Dark mode isn't a filter that flips colours. It's the most honest test your design system can take: do your tokens describe roles or just colours? What I learned on my own site and in Teller."
---

There's a quick way to find out whether a design system really is one. Build a dark mode. Not as an extra feature, but as a test. If it takes an afternoon, the system was well built. If it takes three weeks and ends with `if dark` all over the code, it was more of a colour collection with nice names.

I'm not saying that from a high horse. I walked into this trap myself. This piece is the list of places where dark mode showed me my system had been lying.

## A token is a job, not a colour

The most important idea first. A token shouldn't say what something looks like, but what it's for. `--background` instead of `--white`. `--foreground` instead of `--black`. Sounds trivial. But it's exactly the difference that counts in the dark.

A token called `--white` can only do two things in dark mode: stay white, which is wrong. Or turn black, which makes the name a lie. A token called `--background` can simply change its value, and nobody has to rename anything.

On this site it works like this: a `.dark` class on the top element swaps the values of all colour tokens at once. Background, text, surfaces, lines. The components don't notice. They just ask for `--background` and get whatever applies right now. That's how it should be. A component that knows by itself whether it's light or dark is a component you maintain twice.

## Where it broke for me: yellow

This site's primary colour is neon yellow. On the dark background it's great. Yellow on near-black gets about 17.9 : 1 contrast. It glows, it grabs attention, it does exactly what a signal colour should.

On white, the same yellow is a disaster. Around 1.1 : 1. You basically can't see it. A yellow focus ring on white isn't a focus ring, it's a rumour.

The obvious way out would be a darker yellow on light. The problem: a dark yellow isn't neon any more, it's mustard. The colour loses exactly what I picked it for.

The fix was to split one colour into two roles. There's now `--primary` for surfaces, so yellow buttons and text selection. And there's `--primary-ink` for anything drawn as a line or dot: focus rings, underlines, small markers. On dark, both point to yellow. On light, `--primary-ink` points to the text colour, so near-black. The yellow surface also gets a dark edge there, so it stands out from the white.

That's what dark mode taught me, or really light mode: one colour can have two jobs that fit together in one theme and not in the other. Then you need two tokens. Not two colours, two roles.

## Glow only exists in the dark

A smaller example in the same direction. On dark, yellow lines and the primary button on hover have a slight glow. A soft yellow shine. On light, there's none. Yellow on white doesn't glow, it just smudges.

Instead of checking this in every component, there are two tokens: `--glow-sm` and `--glow-md`. In light mode they're set to `none`, in dark mode to a yellow shadow. The component just says: "I'd like a small glow here." Whether there is one is up to the theme.

For me that's the core: it's not just colours that are tokens. Effects that only make sense in one theme belong in the token layer too. Otherwise the decision ends up back in the component.

## Lines that follow along on their own

Most dividers on this site don't have their own colour. They're simply the text colour at 12 percent opacity. In code: `color-mix(in oklch, var(--foreground) 12%, transparent)`. On light that's a faint grey on white. On dark a faint light grey on black.

I don't have to define a single line colour for dark mode. When the text colour changes, the lines change with it. That's my favourite kind of token: one that doesn't have to think, because it's derived from another.

## Dark isn't flipped light

In [Teller](/projects/teller), my nutrition app for exactly one user, I made the mistake everyone probably makes once. The first dark mode came straight from the design system I'd adopted: a blue-grey background with saturated green cards on top. Technically correct. Visually wrong. It looked like a screen someone had set up badly.

The second version I derived separately. Surfaces are neutral with a slight mint tint. Depth comes from brightness: the background is darkest, cards one step lighter, floating elements another step. The strong colour, mint, is now only used for accent and selection.

That's the second lesson. In light themes, depth often comes from shadows. In the dark you barely see shadows. An element doesn't get "lifted" by casting a shadow there, it gets lifted by getting lighter. Forget to plan for that and your dark mode is one flat surface where everything feels equally far away.

In Figma, Teller's colours live in their own variable collection with one mode per colour scheme. Every page is bound to it. One click on the mode and the whole file is dark. That's a test too: if a surface stays light somewhere, it isn't bound to a variable but has a hard-coded colour. Dark mode finds those spots faster than any review.

## Why dark at all?

Before this sounds like pure tech: dark mode isn't just taste. Sometimes it's simply the better working environment.

In [Fusca](/projects/fusca), my scouting app for grassroots football, the app remembers dark mode per device. The reason is in the case study: a glaring white screen at dusk by the pitch is unpleasant and distracts from the game. People standing there want to watch the pitch, not stare into a torch.

That changes how you think about dark mode. It's not a costume for people who think black looks cool. It's an answer to a real situation: little light, tired eyes, a screen that shouldn't be the centre of attention. And if that's the case, it has to work just as well as the light theme. Not "looks roughly okay", but readable, with a clear order, with focus rings you can see.

That's exactly why it's such a good test. A theme built just for looks can be a bit sloppy. A theme people need in a real situation can't.

## Early beats retrofitted

If I could pass on one thing, it'd be this: plan dark mode from day one, even if you only switch it on much later. Not because it's so important, but because it forces you to name your tokens properly while that's still cheap.

Retrofitting gets expensive. By then there are components with fixed colours, images with white backgrounds, shadows that disappear in the dark, and a signal colour that doesn't work on one of the two backgrounds. Each of those spots is small on its own. Together they're the three weeks from the start.

The yellow question on this site was a good example. Because the colour landed in a system with clean roles, it only took two new tokens. In a system with `--yellow` everywhere, it would have meant searching through every file.

## You measure contrast twice

Dark mode doubles the contrast work. Every colour pair has to work in both themes. In Teller, an automated test checks every colour pair in the app, light and dark, before it appears in the interface. On this site, an automated accessibility check ran over all core pages in early December, both themes, desktop and phone. No findings. When the yellow arrived later, every yellow line had to meet the same bar: at least 3 : 1, light and dark. A darker yellow would only have managed that as mustard.

The point: you don't measure "the contrast of the site". You measure it twice. A colour pair that reaches 7 : 1 in light can land at 2 : 1 in dark if the tokens aren't cleanly separated. And vice versa, see yellow.

<!-- PATRICK: Is there a client project where dark mode was requested later and the system hit its limits? No names, just what happened. -->

## The small things around it

Dark mode is more than colour. A few details that belong to it on this site and are easy to forget:

- On the first visit, the site follows the operating system setting. If you switch yourself, your choice is remembered.
- A small script right at the top sets the theme before the page is drawn. Otherwise the light theme flashes briefly before it goes dark. That looks like a bug because it is one.
- The browser bar colour on phones changes too: white in light, near-black in dark.
- The generated topography headers above blog posts exist only once as an image. The site tints them with CSS in the current text colour instead of rendering separate files per theme.

## The test you can run today

If you want to know how good your system is, try this: search the code for hard-coded colour values. Hex codes, `rgb()`, `white`, `black`, directly in components. Every hit is a place where dark mode will hurt later. Then search for checks like "is it dark right now?" inside components. Every hit is a decision that really belongs in the theme.

You don't have to build a dark mode afterwards. But you'll know whether you could. And a system that can handle dark mode can also handle a second brand, a redesign, or a client who suddenly wants a different main colour. That's why dark mode isn't a feature to me. It's the most honest test a design system can take.
