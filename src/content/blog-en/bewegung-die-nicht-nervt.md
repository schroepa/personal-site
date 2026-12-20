---
title: "Motion that doesn't annoy: the still image first, then the shader"
description: "A lot moves on my site: contour lines, the grid, the footer. Why every animation has to work as a calm image first, and when it doesn't start at all."
date: 2026-12-20
tags: ["Motion & Shader"]
draft: true
social: "On my site, contour lines flow, the tile grid dodges your cursor and the footer wordmark rises like an island. Every one of them is a calm image first. The motion just sits on top. My rules."
---

Quite a lot moves on my site. The contour lines above every blog post flow slowly. The tile grid on the home page moves out of your cursor's way. In the footer, my wordmark rises like an island out of the water. Plus small things: headlines that slide in word by word, nav links whose letters scramble for a moment.

That's fun. But it can also be annoying. When your fan kicks in, your battery drains or reading makes you dizzy, the prettiest animation becomes a nuisance.

So everything that moves on my site follows one simple rule: **it has to work as a calm image first. The motion comes on top.**

## The still image is the design

For every moving surface I asked myself: what does this look like when it stands still? And is it finished like that?

The contour lines above a post start as a fixed image, calculated when the site is built. The tile grid on the home page has plain CSS lines. The footer wordmark also exists as a finished, drawn image. And the headlines that slide in are otherwise just plain text.

So the moving version is never the only one. It's a layer that sits on top of a finished image, lined up exactly. When it takes over, nothing jumps.

## When it doesn't start at all

If you've turned on "Reduce motion" on your device, you get the calm image everywhere on my site. No exceptions. Every script that moves something checks that first and stops immediately if the answer is yes. The custom cursor disappears, headlines are simply there, the letters don't scramble, the grid stays straight.

The important bit: nothing is missing. It just doesn't move. No content depends on an animation.

Same goes for devices that can't handle the graphics. They stay on the still image too, no error message.

## And when it runs, it runs lean

For everyone else, the motion still doesn't start right away. A few rules that apply everywhere:

- **Only after the first sign of life.** The contour lines start flowing when you scroll, move the mouse or tap. After four seconds at the latest.
- **Only what you can see.** Only what's currently on screen gets drawn. The grid and the footer only grab the graphics card when they're visible and let go of it afterwards.
- **Only while something is happening.** The grid only calculates while it's actually moving. When the mouse stops, the loop stops.
- **No faster than needed.** The contour lines run at 30 frames per second at most and never at more than double screen sharpness. For slow flowing, that's plenty.
- **Once on mobile, not all the time.** Without a mouse, the grid smooths itself out once per visit, after that there's only a small ripple when you tap.

<!-- PATRICK: Have you looked at the site with "Reduce motion" turned on, or had feedback on it? One sentence would ground this section. -->

## The question I always ask now

I used to ask about an animation: how does it look in motion? Now I ask first: how does it look if it never starts? If the answer is "broken" or "empty", the animation isn't done yet.

A header that spins up your fan on the first visit isn't a feature. A header that looks good standing still and only moves when it makes sense is. How the contour lines themselves come about is in [Every post gets its own map](/en/blog/topografie-header-aus-dem-slug).
