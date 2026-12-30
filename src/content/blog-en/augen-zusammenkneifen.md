---
title: "Squint at it"
description: "Only one element per screen gets to be loud. How to check that in ten seconds, and where my own homepage failed the test in dark mode."
date: 2026-12-30
tags: ["Design Systems"]
draft: true
social: "Squint at your screen: what can you still see? That's the loudest thing on your page. I tried it on my own homepage. Light mode passed, dark mode not so much."
---

The cheapest design test in the world needs no tool. Look at your screen and squint until the text goes blurry. Whatever you can still see is what's actually loud on that page.

Ideally it's one thing. And the right one.

## One thing gets to shout

In [Teller](/projects/teller), my food app, this is a fixed rule in the design system. Every screen has exactly one anchor. It's the main button or the next open meal, and only that anchor gets the full, strong colour.

Everything below it gets quieter, step by step:

- **Selection:** a soft tint of the same colour, plus a border or a tick.
- **Content:** the normal text colour.
- **Explanations:** two muted text colours, no more.
- **Lines:** barely there.

Including the anchor, that's five levels. It sounds like paperwork, but it saves a lot of discussions. "Can we make this stand out a bit more?" now means: which level should it be on, and what moves down in return? The top spot is already taken.

And colour doesn't automatically mean important. Protein, carbs and fat each have their own colour in Teller. Those tell you what belongs together, so they have to be quieter than the anchor.

## The lazy version

Squinting works well, but everyone squints differently. The browser is more precise. Open the console and type this:

```js
document.body.style.filter = "blur(8px)"
```

The whole page goes blurry. Reload and everything is back to normal. The Nielsen Norman Group uses 5 and 10 pixels in its [example](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), so 8 sits nicely in between.

## My homepage, out of focus

Right then, let's try [my own homepage](/).

In light mode it looks good. What's left is the big line on the left, "Ich entwerfe Systeme. Ich baue sie auch." (I design systems. I build them too.) After that comes the colourful gradient at the bottom right. Fine by me.

Dark mode is another story. There, the preview image of Teller is the loudest thing. It has an almost white background, and on a black page it glows like an open fridge at night. The big line is still there, but it has to work for it.

It's easy to miss when you look at the page normally. When everything is sharp you read, and when you read, the text wins. Out of focus, the brightest area wins.

The annoying part: every colour on the page has a dark version. The image doesn't. My system thought of everything that's made of tokens, and an image isn't made of tokens. Maybe it needs a dark version, maybe it's enough to dim the image a little in dark mode.

<!-- PATRICK: Should this be fixed? If so, you could say here how you solved it. -->

## When the test is useless

It tells you what's loud. Whether the loud thing is also the right thing is up to you. A page with one huge, gorgeous newsletter button passes without any trouble.

There are also pages where nothing should stand out. For a long article or a table, an even grey is exactly right.

For everything else: take your glasses off or squint, then say out loud what you see. If you start with "well, there's this, and then there's also …", you have your answer.
