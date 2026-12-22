---
title: "What you see is what comes out: preview equals export"
description: "My gradient tool used to draw everything twice: once for the screen, once for the file. Why the two never quite matched, and what I changed."
date: 2026-12-22
tags: ["Werkstatt"]
draft: false
social: "Perfect in the preview, somehow different in the exported file. My gradient tool drew everything twice, in two different ways. Now there's only one."
---

You spend ten minutes nudging a gradient until it's just right. Then you hit export, open the file and think: hm. Wasn't that softer?

That's how it was with the first version of my [Gradient Studio](/en/tools/gradient-generator), back when it was still called Gradient Generator. No drama, the images looked good. Just not exactly like the preview. And for a tool that only exists to make images, that's the one flaw it can't have.

## Two cooks, one recipe

The reason was simple. The tool drew everything twice.

For the preview, four coloured circles sat on top of each other and the browser blurred them. That's fast and looks nice, but you can't save it as an image. So the export painted everything again, using a different technique, at the target size.

The grain, that fine noise on top of the gradient, existed twice as well. In the preview it was a pattern laid over the image. In the file, every single pixel was made a little lighter or darker.

It's like two cooks with the same recipe. Both do a decent job. It still doesn't taste the same.

You can start adjusting the seasoning at that point. A bit more blur here, a bit less grain there. It doesn't help. As soon as you fix one spot, the next one is off. And you have to build every new feature twice.

## One cook

So the big rebuild in December had one ground rule: preview and export draw with the same code. The graphics card does it now. It gets the colours, positions and sliders and paints the image from those. Small for the screen, large for the file. Nothing else is different.

Video works the same way. The tool doesn't film the screen, it draws every frame of the video one by one at full size. So the finished video doesn't stutter, even if your computer was sweating while you watched.

One small thing belongs here too: the preview now has the shape you're exporting. Pick portrait and you see portrait. Before, you only found out about the crop once you opened the file.

## Where it isn't quite true

There are still two exceptions.

A GIF comes out without grain. Fine noise barely compresses in that old format, and the file would have been huge. In testing it was 21 MB.

And if you take the gradient with you as CSS or SVG, so as code for your own site, you get a replica. The graphics card's tricks don't exist there, so the liquid swirls are missing, for example. That's a second cook again after all.

## What I'm taking away

This rule isn't only about gradients. Whenever a preview promises something that gets built elsewhere, you get a gap like this. The print view. The email in the editor. The design in Figma and the finished page.

Sometimes you can't close the gap completely. Then you should at least say where it is. But if you can close it, don't do it by adjusting the seasoning. Send one of the two cooks home.
