---
title: "Springs, not curves: how Teller moves"
description: "Five springs, two curves, zero hard-coded timings: why my app describes motion with duration and bounce instead of cubic-bezier, and how that ends up in CSS."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "My app Teller knows five springs and two curves. That's all the motion tokens it needs. Why duration + bounce beats cubic-bezier, and how a spring gets into plain CSS."
---

If you animate interfaces, you know `cubic-bezier()`. Four numbers, a bit of dragging handles around in a curve editor, done. <!-- PATRICK: one line on how you used to work with easing --> Then I built Teller, a nutrition app for exactly one user, and set myself a rule that cubic-bezier couldn't keep up with: **every change is animated, and it feels natural.**

"Natural" is a fuzzy word. To me it means things move as if they had mass. They accelerate, ease out, sometimes overshoot a tiny bit. And when I flick a sheet away with my finger, it keeps going at exactly the speed I let go of it. A curve with a fixed duration can't do that. A spring can.

## The trouble with curves

An easing curve describes how a value gets from A to B in a fixed amount of time. That's great for fades. For movement it has two catches.

First, a curve has no initial momentum. If an element is already moving, say because a finger is dragging it, the curve still starts at zero velocity. The result is a tiny jolt you can't name but can definitely feel.

You can get a bit of overshoot out of cubic-bezier, by the way: drag a handle past 1 and the motion shoots past its target briefly. But only once. A real settle, where the element swings around its target two or three times, smaller each time, until it rests, is something a single Bézier curve can't express. And that's exactly what our eyes read as "this has weight".

Second, the four numbers of a cubic-bezier are barely readable by humans. `cubic-bezier(0.32, 0.72, 0, 1)` – is that fast? Soft? Does it bounce? You have to watch it to know. That makes it hard to talk about motion, and even harder to put it into a design system as a token.

## Two numbers designers understand

Physically, a spring is described by mass, stiffness and damping. Precise, but just as unreadable. Stiffness 170, damping 26 – meaning what?

Apple came up with a nicer model, and I adopted it for Teller: a spring has **a perceived duration and a bounce**. Duration says how long the movement feels. Bounce says how much it overshoots: 0 means none, 0.3 means clearly lively. Two numbers a team can actually discuss.

Under the hood you can convert back. With a mass of 1, stiffness follows from duration, and damping from duration and bounce, roughly like this:

```js
const stiffness = (2 * Math.PI / duration) ** 2
const damping = (4 * Math.PI * (1 - bounce)) / duration
```

Now you've got a real spring you can simulate again. But you think in duration and bounce.

## Five springs for an entire app

The surprise was how few you need. Teller gets by with five springs:

| Spring | Duration | Bounce | Used for |
| --- | --- | --- | --- |
| snappy | 250 ms | 0 | Press feedback, toggles, chips |
| smooth | 400 ms | 0 | Sheet, layout changes, blocks, calorie ring |
| lively | 450 ms | 0.15 | Selection indicator, progress |
| gooey | 550 ms | 0.25 | Blobs, toast |
| liquid | 700 ms | 0.35 | Reserve for stronger gooey |

Plus exactly two curves without a spring: one for opacity and colour fades at 180 ms and one for exits at 126 ms. Exits are deliberately shorter than entrances. Whatever's leaving shouldn't get in the way.

And one rule runs through everything: **large surfaces never overshoot.** A sheet that wobbles at the end doesn't feel playful, it feels unstable. Bounce is reserved for small, lively things: the indicator behind the active tab, a toast, a blob.

## How the spring gets into CSS

For a long time this was the catch: CSS didn't do springs. You needed JavaScript computing every frame. These days there's `linear()`, a timing function that takes as many points as you like. With it you can approximate any curve, including a spring that overshoots.

In Teller, a script runs each of the five springs once, places 40 points along the curve and writes it into the tokens as `linear(...)`. At the same time it works out the real settling time, i.e. when the spring has practically come to rest. For springs with bounce that's longer than the perceived duration, and the CSS transition has to run exactly that long, otherwise it chops off the end.

The result: there's no `cubic-bezier` and no millisecond value in the stylesheets. There's `var(--spring-smooth)` and the matching duration as a token. A test checks that no style hard-codes a duration or a `scale`. Anyone building a new animation has to pick one of the five springs. That's the point.

<!-- PATRICK: Drop in a code sample from the Teller repo (spring script or generated token) if you want to show it. -->

## When the finger has a say

For gestures, precomputed CSS isn't enough, because momentum comes into play. On a phone you can drag a sheet down to dismiss it. When you let go, the app decides: snap back or close. I borrowed the thresholds from the Vaul library: 0.4 pixels per millisecond of velocity, or a quarter of the height.

After that the same spring runs, but computed at runtime and seeded with the finger's velocity. The sheet carries on exactly where your thumb left off. No jolt, no restart. That's the moment a web app suddenly feels native, and it's the moment a curve just can't deliver.

## Motion as a property of the app

The springs are just the material. The real work was making them apply everywhere. Teller redraws its views without a UI framework, via `innerHTML`. Afterwards the browser has no idea which block was which.

The answer is FLIP (First, Last, Invert, Play) with a scaffold of keys. Every block carries a `data-m` attribute. Before a redraw, the motion layer remembers each key's position and content, then compares afterwards: new means grow in, gone means fade out as a "ghost", moved means glide, different content means crossfade. All with the right springs.

That turns animation from a per-feature task into a property of the app. Build a new feature and the motion comes for free. For me that's the biggest difference from earlier projects, where every animation was built individually, tuned individually and, eventually, forgotten individually.

<!-- PATRICK: Comparison with an earlier project where motion was built per feature, if you want to name a concrete example. -->

## When one spring isn't enough: gooey

One element in Teller is more than a spring: the light surface behind the active segment, the active tab or the active sidebar row. It doesn't just slide to its new position. It flows over as a blob, dragging two smaller blobs behind it that briefly merge with it.

The classic way to do this is an SVG filter made of blur and contrast. In Safari it frayed. After a side-by-side comparison on a separate lab page, I replaced it with a WebGL shader: rounded rectangles as signed distance fields, joined with "smooth min", a function that lets two shapes melt into each other. All in one shared context.

Again, the craft is in the details. Softness grows with the distance between shapes, because smooth min otherwise puffs up shapes that sit close together. The canvas extends 16 pixels beyond its layer so nothing gets clipped. And without WebGL there's no gooey, only the head springs. Better a clean simple version than half of a fancy one.

## Naming springs

A small detail that matters more than you'd think: the springs are named after their character, not their values. "snappy", "smooth", "lively", "gooey", "liquid". When you build an animation you don't ask "400 or 450 milliseconds?", you ask "should this feel calm or lively?". That's a design question, and you can answer it without knowing the numbers.

The short list also keeps a zoo of almost-identical values from piling up over time. You can remember five springs. Not twenty-five. And when a spring needs tweaking, the behaviour changes everywhere it's used at once. That's what tokens are for.

## And if you don't want motion?

If you've turned on "reduce motion" in your system settings, Teller only gives you crossfades. No paths, no gooey, no haptics. The information stays, the movement goes. The end-to-end tests run in exactly this mode. Because you can't see the ghosts and springs there, I also check the full motion by hand.

For the "I'm not seeing any animations" case there's also a small diagnostics page. It shows the motion setting, whether the browser supports `linear()`, whether WebGL works, the refresh rate and the browser. Saves a lot of guesswork.

## What I'd do differently starting over

Nothing fundamental. But I'd write things down sooner. Teller's whole motion layer is now documented in one place: 13 principles, tokens, reusable patterns and an inventory of every single animation. That document came after the app was already full of motion. Had I had it first, I'd have saved myself a few rounds of re-tuning.

And I'd tell anyone to give it a shot: take your three most common animations, swap the curves for a spring with duration and bounce, and see if you want to go back. I didn't.
