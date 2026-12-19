---
title: "Colour scales where step 600 means the same thing everywhere"
description: "Why teal 600 and orange 600 aren't equally readable in most colour scales, and how Tintfield fixes it by spreading out contrast instead of lightness."
date: 2026-12-19
tags: ["Werkstatt"]
draft: true
social: "Text on white from step 600 up. One rule for the whole palette. Sounds simple, but most colour scales can't do it. Here's why, and how I solved it in Tintfield."
---

If you've ever turned a brand colour into a design system, you know the drill. You drop the colour into a generator and get eleven steps back, from almost white to almost black. Looks great. And then the clean-up starts.

Steps 400 and 500 are barely different. The actual brand colour sits somewhere between two steps. And with teal, text on white is readable from step 600, but with orange only from 700. So you write separate rules for every colour. And then forget them.

That clean-up is exactly what I wanted to get rid of. The result is [Tintfield](/projects/tintfield), a small tool that turns one colour into a complete scale.

## Yellow is brighter than blue. Even if your computer disagrees

The core problem has to do with our eyes. Most generators work in a colour model called HSL. In it, every colour has a value for lightness. Pure yellow and pure blue can have exactly the same lightness value there.

Nobody sees it that way, though. Yellow looks much brighter than blue. Our eyes react more strongly to some colours than to others. HSL knows nothing about that.

So when a generator spreads lightness evenly across eleven steps, it does it with maths that doesn't match our eyes. For some hues the steps end up bunched together, for others far apart. And step 600 means something slightly different for every colour.

<!-- PATRICK: Put the demo here. Suggestion: two scales side by side (teal and orange), top row "lightness spread evenly", bottom row "contrast spread evenly". Under each step a small "Aa" on white that turns green once it's readable. You see straight away where the line jumps. Could be reused as a React island from Tintfield. -->

## Tintfield spreads contrast, not lightness

Tintfield works in a different colour model, OKLCH. The name is clunky, the idea isn't: it's a colour model where "lighter" roughly means what your eye sees as lighter. Yellow and blue with the same value actually look about equally bright.

That alone isn't enough, though. The real trick is what the steps get spread across. Tintfield doesn't spread lightness evenly, it spreads contrast. Each step is picked so it hits a fixed contrast against white. Whatever the hue.

<!-- PATRICK: Please check whether "fixed contrast against white per step" correctly describes Tintfield's logic (or whether it works against black, or both). -->

Three things follow from that, and they're what help me most in practice.

- **Every step is clearly different.** No two shades that blur into one.
- **Your colour lands on its natural step.** A dark teal sits at 700, a light orange at 600. Not both forced onto 500 just because 500 is the middle.
- **Same step, same contrast.** Teal 600 and orange 600 pass the same checks.

The third point is the one that matters. It means you can write a single rule for the whole palette. "Text on white from step 600 up." Done. For every colour. Including the one that gets added next year.

## The scale speaks your language

A second annoyance with a lot of generators: they use their own step names. You get a scale from 1 to 10 and have to bend it onto whatever steps your project uses.

So Tintfield ships with presets for the common systems: Tailwind's 50 to 950, Radix's 1 to 12, the tones from Material 3, plus Ant Design, Carbon and Open Color. Pick your system and the scale comes out with the names you already use.

You can export it as code for Tailwind 4 and 3, as CSS variables or as design tokens, each for light and dark. It all runs in the browser, no sign-up, no limits.

## What it looks like in a real project

The scales aren't just a toy. In [ProMan](/projects/proman), my project management tool, the twelve-step grey and brand scales can be swapped directly for Tintfield presets. The theming there rests on exactly this rule: same step, same contrast.

<!-- PATRICK: Have you used Tintfield in a client project yet? If so, one sentence on how much clean-up it saved. -->

The colour maths itself lives in a small library called culori. And because small mistakes in colour have big consequences, it's covered by automated tests. A step that suddenly comes out two percent darker gets caught there before it lands in anyone's design system.

## What's still missing

Next up is a Figma plugin. It'll create the scales directly as Figma variables, with light and dark mode. Change the starting colour and every variable follows.

For me that's the real point. A good colour scale isn't the one that looks prettiest. It's the one you never have to think about again. One rule that works for every colour beats ten exceptions you have to remember.
