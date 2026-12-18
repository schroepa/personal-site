---
title: "Every post gets its own map"
description: "Nobody draws the contour lines above my blog posts. They come from the file name, move in the browser and still look exactly the same every time."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "Above every post on my site there's a little map of contour lines. Nobody drew it, it comes from the file name. How that works and why there are two versions of it."
---

Scroll back up for a second. Nobody drew those contour lines above this text. They don't exist as a finished image either. They're made from this post's file name and its topic. Every post on my site gets its own little map that way. And the best part: it looks exactly the same every single time.

Before this, my posts had cover images made from photos with a halftone dot effect. Looked good, but every one was work: find a photo, crop it, upload it. And the image often didn't have much to do with the text. I wanted something that makes itself, fits the site and still looks different for every post.

<!-- PATRICK: Why contour lines? Any personal connection (maps, hiking, graffiti lines …)? -->

## The name becomes a number

Every post has a file name, like `topografie-header-aus-dem-slug`. The site turns that name into a number. Always the same number for the same name. Change one letter and you get a completely different number.

That number is the starting point for the landscape. Think of it like a world seed in a video game: same seed, same world. Different seed, different mountains. So I don't have to store anything. The map gets recalculated on every visit and still comes out exactly the same.

## The number becomes a landscape

Then a terrain gets built. Very roughly: first a few big, soft hills, then smaller ones on top, then even smaller ones. Five layers stacked. Then the whole thing gets twisted a little, so it doesn't look like an egg carton but flows like a real landscape.

Then come the lines. Imagine slicing the terrain at even heights, like a loaf of bread. Wherever a slice hits the mountain, you get a line. That's exactly how contour lines on a hiking map work. Every fifth line is a bit thicker, also just like on a hiking map.

The post's topic decides how many lines there are. Posts about design systems get more lines and look denser. Posts about UX and language get fewer and look calmer. You won't notice it consciously, but it gives the blog list a rhythm.

<!-- PATRICK: This is where the live demo would go: type a name, pick a topic, watch the map appear. Needs a small component, plain text can't do it. -->

## The problem: two versions

In the browser, the map moves very slowly. That's the graphics card at work. But the site also needs still images: for the small thumbnails in the blog list, for the image that shows up on Bluesky or LinkedIn, and for anyone who doesn't want motion.

My first idea was to start a browser while building the site and take a picture of the map. Didn't work. On Vercel, where my site gets built, the browser crashes doing that. So a separate script draws the images instead, no graphics card needed.

Which means the map exists twice. Once for the graphics card in the browser, once for the regular processor during the build. Both live in the same file, right below each other. On top, a note to myself: change one, change the other.

## Both have to draw exactly the same

This is where it gets tricky. A graphics card does maths a little less precisely than a regular processor. With the usual tricks for random-looking patterns, you quickly end up with two different images. Even two different graphics cards sometimes don't draw the same thing.

The fix was to stick to whole numbers wherever it matters. Every computer does whole-number maths the same way. What's left over is tiny: I compared both images, and on average they're 1.4 out of 255 brightness levels apart. Nobody can see that.

Why does it matter so much? When you open the page, you first see the still image. Only then does the moving version take over, right in the same spot. If the two didn't match, the header would jump at that exact moment.

## Motion that doesn't get on your nerves

A header that spins up your laptop fan on the first visit isn't a feature. So the motion holds back on purpose:

- First there's the still image. It's tinted in the text colour, so one file works for light and dark mode.
- Motion only starts once you do something (scroll, mouse, tap, key) or after four seconds.
- All maps on a page share the graphics card instead of each knocking on its own. Browsers only allow about 16 at once, and the blog list has more images than that.
- Only what's on screen gets drawn, at 30 frames per second max.
- If you've set "reduce motion" on your system, you only see the still image. Nothing's missing, it just doesn't move.

## What I'm taking away

An image that looks different on every load is a gimmick. One that always looks the same and belongs to exactly this post is a signature.

And: if you make the same image two ways, you have to compare them. Without that comparison I'd only have hoped they match. With it, I know.

<!-- PATRICK: Closing line or outlook, e.g. whether you'd use the same idea for projects or clients. -->
