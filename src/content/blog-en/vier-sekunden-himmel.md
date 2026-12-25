---
title: "Four seconds of sky"
description: "At the top of my app Teller is a sky that moves for a moment and then stands still. Why stopping is the most important part of the animation for me."
date: 2026-12-25
tags: ["Motion & Shader"]
draft: true
social: "There's a sky in my app. It moves for four seconds, then it stands still. Technically it could run forever. Here's why I stop it anyway."
---

When you open [Teller](/projects/teller), my nutrition app, there's a sky at the top. It looks different in the morning than in the evening, and in dark mode it has its own night colours. It moves for four seconds. Then it stops.

That's not a bug, it's meant to do that. The sky is a shader, a small program that lets the graphics card do the drawing. It could easily run all day. I just don't let it.

## Looking out of the window

In the morning you glance out of the window, see what's going on and make coffee. Nobody stands there for ten minutes checking whether the clouds are still moving.

The sky in the app shouldn't do more than that either. It says one thing, once: it's morning, you're in the right place. After that, it's about breakfast. Right below it are numbers and buttons, and if something keeps wobbling above them, your eye keeps jumping up. You can't blame it, eyes react to movement.

## Why it doesn't just keep going

The second reason is the battery. An animation that's running has to be redrawn over and over, even when nobody is looking. A still image costs next to nothing once it's there.

On this website I do it differently. The contour lines above every blog post keep flowing as long as you can see them. That feels right to me, because you open an article once, scroll down, and they're gone. You open a meal app several times a day, often for just a few seconds. What's lovely the first time is in the way the tenth time.

So the question is less whether something may move. I want to know when it's done moving.

<!-- PATRICK: Does the sky move every time you open the app, or only the first time each day? Add a sentence here. -->

## The ending has to look good

Once you stop an animation, you have a new problem: it has to land on an image you like looking at. For a long time, too, because you see the still image far more often than the movement.

That's why it pays to start from the end. First pick the image that stays. Then work out how to get there. Four seconds of movement are the way home, the still image is where you live.

The stopping needs designing as well. If everything halts at once, it feels like a stutter. It's nicer when the movement runs out, like a swing nobody is pushing any more.

## And if it doesn't work at all?

The sky needs WebGPU, a fairly new browser technology. If it's missing, the app shows a calm gradient made of the same colours. You can still tell whether it's morning or evening. Only the movement is missing, and you don't miss what you've never seen.

If you've turned on "Reduce motion" on your phone, you don't get the moving sky either. Why every animation of mine has to work as a calm image first is in [Motion that doesn't annoy](/en/blog/bewegung-die-nicht-nervt).

## Plan for the end

With animations, we talk a lot about the beginning. When does it start, how fast, with how much bounce? Hardly anyone talks about the end, least of all with backgrounds. They just run because they can.

These days I ask one question about every loop: what do you get from the fifth round that you didn't get from the first? For the sky, the answer was: nothing. So it gets four seconds, and then it's breakfast.
