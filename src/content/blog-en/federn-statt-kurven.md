---
title: "Springs, not curves: how Teller moves"
description: "Five springs, two curves, no fixed timings in the code: why everything in my app moves like real objects do, and how I built it."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "In my app Teller, everything moves as if it were on a spring. Five of them cover the whole app. Why that works better than regular animation curves, and how to build it."
---

If you animate interfaces, you know the drill: give an animation a duration and a curve that says whether it starts fast or eases out. Try a few things, done. <!-- PATRICK: one line on how you used to animate --> For Teller, a nutrition app for exactly one user, I set myself a rule that made that not good enough anymore: **every change is animated, and it feels natural.**

Natural, to me, means things move as if they had weight. They speed up, slow down, sometimes wobble a tiny bit at the end. And when I swipe a panel away with my finger, it keeps flying at exactly the speed I let go of it. A regular curve can't do that. A spring can.

## What bugs me about regular curves

An animation curve says: get from here to there in 300 milliseconds, like this. That's great for fading things in and out. For movement there are three problems.

First, a curve always starts from zero. If an element is already moving because my finger is dragging it, the curve slows it down first and then starts over. That causes a tiny jolt. You can't name it, but you feel it.

Second, a curve can barely wobble. Overshooting once is possible, but that's it. The typical back and forth, getting smaller until it stops, isn't something you can do with it. And that's exactly what makes things feel real.

And third, honestly the biggest one: curves are described with four numbers nobody can read. Is `0.32, 0.72, 0, 1` fast or soft? You have to try it to find out. That makes it hard to talk about as a team.

## Two numbers anyone gets

For Teller I borrowed Apple's model. A spring only has two values: **how long it feels** and **how much it wobbles** (bounce). Bounce 0 means it arrives calmly. Bounce 0.3 means it clearly bounces. Two numbers you can talk about without a physics degree.

## Five springs for the whole app

The surprise: you need very few. Teller gets by with five:

| Spring | Duration | Bounce | Used for |
| --- | --- | --- | --- |
| snappy | 250 ms | 0 | Presses, switches, chips |
| smooth | 400 ms | 0 | Panels, layout changes, blocks, calorie ring |
| lively | 450 ms | 0.15 | Selection highlight, progress |
| gooey | 550 ms | 0.25 | Blobs, notifications |
| liquid | 700 ms | 0.35 | Reserve for more blob effect |

On top of that there are exactly two regular curves: one for fading colour and opacity in (180 ms) and one for fading out (126 ms). Fading out is faster on purpose. Whatever's leaving shouldn't get in the way.

And one fixed rule: **large surfaces never wobble.** A panel that jiggles at the end doesn't feel playful, it feels shaky. Only small, lively things get to bounce: the highlight behind the active tab, a notification, a blob.

The names are on purpose too. When I build something, I don't ask "400 or 450 milliseconds?", I ask "should this feel calm or lively?". That's a design question, not a numbers question. And you can remember five springs. Not twenty-five.

## How the spring gets into CSS

For a long time CSS couldn't do springs. You needed JavaScript calculating every single frame. These days CSS can build a curve out of lots of individual points. That's enough to recreate a spring.

In Teller, a small script runs through each of the five springs once, puts 40 points on the curve and saves the result as a ready-made value. It also works out how long the spring really takes to come to rest. With bounce, that's longer than the felt duration, and the animation has to run that long or the end gets cut off.

So there's no fixed time anywhere in the code. There's just the name of the spring. A test makes sure it stays that way. If you build a new animation, you have to pick one of the five. That's exactly how I want it.

<!-- PATRICK: Drop in a code sample from the Teller repo if you want to show it. -->

## When the finger has a say

For gestures, the pre-calculated version isn't enough. On a phone you can drag a panel down to close it. When you let go, the app decides: snap back or close. I borrowed the limits from a well-known library (Vaul): faster than 0.4 pixels per millisecond or further than a quarter of the height, and it closes.

After that the same spring runs, but calculated live and with the finger's speed as its starting push. The panel carries on exactly where your thumb stopped. No jolt. That's the moment a web app suddenly feels like a real app.

## Motion without thinking about every feature

The springs are just the material. The real work was making them apply everywhere, without me having to think about it for every new feature.

Teller redraws its screens from scratch every time. Afterwards the browser has no idea which block used to be which. So every block gets a little name tag. Before redrawing, the app remembers where each block was. Afterwards it compares: if it's new, it grows in. If it's gone, it fades out as a "ghost". If it moved, it glides to its new spot. If its content changed, it crossfades.

That turns motion from a per-feature job into something the app just does. Build something new and the animation comes for free.

<!-- PATRICK: Comparison with an earlier project where each animation was built by hand, if you have an example. -->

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
