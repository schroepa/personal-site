---
title: "A sheet that closes as fast as you swipe"
description: "Dragging a panel down to close it sounds simple, until you have to work out what the finger wants. How Teller does it, from rubber band to keyboard."
date: 2026-12-26
tags: ["Motion & Shader"]
draft: true
social: "Finger down, drag, gone. For that to feel right, the app has to keep guessing what you mean: close it, scroll it, or just get rid of the keyboard?"
---

In [Teller](/projects/teller), my nutrition app, almost everything you log happens on a sheet that slides in from the bottom. On the phone, you can drag it back down with your finger. Everyone knows that move and nobody thinks about it, which is exactly why you notice straight away when it feels wrong.

## Far or fast

When should the sheet close? The obvious answer is: when you've dragged it far enough. In Teller, a quarter of its height will do.

On its own, though, that feels sluggish. Many people don't push a sheet away at all, they flick it, short and quick. It may only be a centimetre, but there's no doubt what they mean. So speed counts too. Anything faster than 0.4 pixels per millisecond closes the sheet, however short the distance. I took both values from Vaul, a popular library for sheets like this.

If you drag slowly and let go too early, the sheet comes back. On devices that support it, there's a small tick you can feel at the threshold, so you know what's about to happen before you let go.

## The momentum stays

When you let go, a spring takes over. It starts at exactly the speed your finger had. Flick the sheet and it flies off. Push it gently and it glides away gently.

Without that momentum, the sheet would brake for a moment and then set off again. Like a shopping trolley that stops dead when you let go and only then starts rolling. There's more about the springs in [Springs, not curves](/en/blog/federn-statt-kurven).

Upwards, there's a rubber band. You can pull a little and it gives, but it resists. That tells you the app has felt your finger and there's simply nothing more up there.

## What does the finger want?

The trickiest part has little to do with motion. Sheets often hold long lists, and you move those up and down with your finger as well. The same gesture can mean "close this" or "scroll back up".

Teller tells them apart by place. On the handle at the top, dragging always means close. Inside the content, it only does if the list is already at the very top. Otherwise it scrolls.

And then there's the keyboard. If it's open and you swipe down, you probably just want to get rid of it. The sheet with your half-filled fields should please stay. So the first swipe only closes the keyboard.

<!-- PATRICK: Did a sheet ever close on you by accident while testing? A moment like that would fit well here. -->

## No half open

Many apps have sheets that rest at half height. For a map with a list underneath, that's great. But Teller's sheets are forms and details, and the most important button sits at the bottom. A half-open sheet would hide that one of all things. So there's only open and closed.

## It works without swiping, too

You can't see a gesture. You have to know it, and you have to be able to do it. That's why the Escape key closes the sheet as well, and from iPad size up it becomes a window in the middle with a cross to close it.

If you've switched on "Reduce motion" on your device, you get a fade instead of the ride. The sheet is simply gone. Just without the momentum.
