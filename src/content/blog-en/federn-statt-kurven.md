---
title: "Springs, not curves: how Teller moves"
description: "Five springs, two curves, no fixed timings in the code: why everything in my app moves like real objects do, and how I built it."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: false
social: "In my app Teller, everything moves as if it were on a spring. Five of them cover the whole app. Why that works better than regular animation curves, and how to build it."
---

If you animate interfaces, you know the drill: give an animation a duration and a curve that says whether it starts fast or eases out. Try a few things, done.## When the finger has a say

For gestures, the pre-calculated version isn't enough. On a phone you can drag a panel down to close it. When you let go, the app decides: snap back or close. I borrowed the limits from a well-known library (Vaul): faster than 0.4 pixels per millisecond or further than a quarter of the height, and it closes.

After that the same spring runs, but calculated live and with the finger's speed as its starting push. The panel carries on exactly where your thumb stopped. No jolt. That's the moment a web app suddenly feels like a real app.

## Motion without thinking about every feature

The springs are just the material. The real work was making them apply everywhere, without me having to think about it for every new feature.

Teller redraws its screens from scratch every time. Afterwards the browser has no idea which block used to be which. So every block gets a little name tag. Before redrawing, the app remembers where each block was. Afterwards it compares: if it's new, it grows in. If it's gone, it fades out as a "ghost". If it moved, it glides to its new spot. If its content changed, it crossfades.

That turns motion from a per-feature job into something the app just does. Build something new and the animation comes for free.

## The blob

One element in Teller is more than a spring: the light highlight behind the active tab or menu item. It doesn't just jump over. It flows to its new spot as a blob, pulling two little blobs behind it that briefly melt into it.

The usual trick for this is a filter made of blur and contrast. In Safari it looked frayed. I put both approaches side by side on a separate test page and went with the graphics card: it draws the shapes so they melt into each other softly, like two drops of water.

And if a device can't do that? Then there's no blob, just the highlight springing over. Better a clean simple version than half of a fancy one.

## And if you don't want motion?

If you've set "reduce motion" on your system, Teller only gives you crossfades. No paths, no blobs, no vibration. The information stays, the movement goes. The automated tests run in exactly this mode, so I also check the full motion by hand.

For the "I'm not seeing any animations" case there's a small check page. It shows whether motion is reduced, whether the browser can do the springs, whether the graphics card plays along and how fast the screen refreshes. Saves a lot of guesswork.

## What I'll do differently next time

Write things down sooner. All the motion in Teller is now described in one document: 13 principles, the springs, reusable patterns and a list of every single animation. But that only came once the app was already full of motion. Having it first would have saved me a few rounds of re-tuning.

And a tip: take your three most common animations, swap the curve for a spring with duration and bounce, and see if you want to go back. I didn't.
