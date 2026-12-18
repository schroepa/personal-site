---
title: "One hash, two renderers, the same contour lines"
description: "How every post on this site gets its own terrain of contour lines: computed from the slug, rendered with WebGL in the browser and on the CPU at build time."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "Every post on my site has its own terrain of contour lines. Computed from the slug, live as a shader, on the CPU at build time. Two renderers, one image, 1.4 out of 255 apart."
---

Scroll back to the top for a second. Nobody drew those contour lines above this text. They don't exist as an image in the repo either. They're generated from this post's file name, `topografie-header-aus-dem-slug`, and its first tag. Every post on this site gets its own terrain that way, and it looks exactly the same on every build.

Before this, posts had halftone covers made from photos. Pretty, but every cover was work: find an image, crop it, commit it. And they often had little to do with the text. I wanted something that generates itself, fits the site and still feels unique to each post.

<!-- PATRICK: Why contour lines? Any personal connection (maps, hiking, graffiti lines …)? -->

## From slug to number

Step one is boring, which is exactly why it matters: the slug becomes a number between 0 and 1. An FNV-1a hash does the job, a few lines in `src/lib/topo-field.mjs`:

```js
export function topoSeed(slug) {
  let h = 2166136261
  for (const c of slug) {
    h ^= c.codePointAt(0)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967296
}
```

No randomness, no `Math.random()`. The same slug always gives the same seed, on my machine, on Vercel and in your browser. The seed shifts the terrain that gets computed next. Add one letter to the file name and you get a completely different mountain.

## From noise to contour lines

The terrain itself is a classic of generative graphics: value noise, layered five times (fbm, "fractal Brownian motion"), then distorted by itself once more. That domain warping turns polite hills into the flowing, slightly twisted shapes you see up there.

Getting contour lines out of it takes one trick: multiply the height by the number of lines and only look at the fractional part. Wherever it's close to a whole number, there's a line. To keep the line the same width no matter how steep the terrain is at that point, the shader divides the distance by `fwidth()`, the change to the neighbouring pixel. Every fifth line is a bit heavier, like on a real hiking map.

And the tag? A post's first tag is its content pillar, and that sets the density. Design Systems gets 1.3 times the base number of lines, UX & Language (the German tag is "UX & Sprache") only 0.8 times. Systems topics look denser, language topics calmer. You won't notice it consciously, but it gives the blog list a rhythm.

<!-- PATRICK: This is where the live demo would go: type a slug, pick a pillar, watch the terrain appear. Needs a small component, Markdown alone can't do it. -->

## The problem: WebGL at build time

In the browser this runs as a slowly animated WebGL2 shader. But a site also needs still images: thumbnails in the blog list, the image that shows up on Bluesky or LinkedIn, and a version for everyone who doesn't want motion.

The obvious route would be to spin up a headless browser during the build and screenshot the shader. Tried it. Chromium crashes on WebGL in the Vercel build. So `scripts/generate-topo-images.mjs` renders the images without a GPU, in plain JavaScript.

Which means the same math exists twice. Once as GLSL in `TOPO_FRAG`, once as the JavaScript function `renderTopoAlpha()`. Both live in the same file, right below each other, with a comment on top: whoever changes the field changes both versions and bumps `TOPO_VERSION`.

## Two renderers, one image

That sounds easier than it is. GPUs compute with 32-bit floats, JavaScript with 64-bit. The usual shader hash, `fract(sin(...) * 43758.5453)`, already gives different results on different graphics cards, never mind the CPU.

The fix is an integer hash. The shader works with `uvec2` and 32-bit integer multiplication, and JavaScript does exactly the same with `Math.imul()` and `>>> 0`. Integers don't drift apart. What's left comes from the floating-point steps afterwards, and it's small: in a comparison, the GPU and CPU images were on average 1.4 out of 255 brightness levels apart. No human can see that.

And that's precisely the moment the shader takes over: it starts at `t = 0`, exactly at the still image, and only then fades in. If the two renderers disagreed, the header would visibly jump right there.

## Less is more battery

An animated header that greets every visit with fan noise isn't a feature. So the animation is careful:

- First there's the still image, as a CSS mask, coloured with the text colour. One file covers light and dark mode.
- The shader only starts after the first interaction (scroll, mouse, touch, key) or after four seconds. The first impression costs zero GPU.
- All surfaces on a page share a single WebGL context. Browsers only allow around 16, and the blog list has more thumbnails than that.
- Only what's visible gets rendered, at 30 frames per second max.
- If you've set "reduce motion" in your system settings or don't have WebGL2, you get the still image. Nothing's missing, it just doesn't move.

## What I'm taking away

Generative graphics are good when they're deterministic. A header that looks different on every load is a gimmick. One that belongs to exactly this post is identity.

And: if you render images two ways, you need one source and a comparison. Without checking GPU against CPU, I'd never have known whether they really draw the same thing. With it, it's a number.

<!-- PATRICK: Closing line or outlook, e.g. whether you'd use the same idea for projects or clients. -->
