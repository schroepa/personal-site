---
title: "Mouse or finger?"
description: "On the desktop my app looked clunky, on the iPad it was just right. Both screens are wide. Why Teller asks what you're using to control it first."
date: 2026-12-25
tags: ["Design Systems"]
draft: true
social: "Turn an iPad sideways and it's as wide as a small laptop. You still use it with your finger. Why width alone no longer decides how big a button is in my app."
---

On the iPhone, [Teller](/projects/teller) felt good. On the desktop, the same app looked as if someone had zoomed in too far. Huge buttons, big type, everything a bit clunky.

No surprise there. The buttons were 44 pixels tall because a finger needs room. A mouse can hit something much smaller.

## Wide doesn't mean mouse

The usual approach would be: above a certain width, everything gets more compact. Narrow is a phone, wide is a computer.

Then you take an iPad and turn it sideways. Now it's as wide as a small laptop, but it's lying on the kitchen table and you're using your thumb. There may be hummus on it. Small buttons would be the worst thing you could do right there.

Width tells me how much room I have. It doesn't tell me how precisely someone can aim. Those are two questions, and one number can only answer one of them.

## Luckily, you can ask

The browser knows what a device is mainly controlled with. In CSS, a precise pointer is called `fine`, which means a mouse or trackpad. A finger is `coarse`. Teller asks about both, room and pointer:

```css
@media (min-width: 1024px) and (pointer: fine) {
  /* compact density */
}
```

It only gets compact when both are true. The iPad in landscape gets the wide layout with the sidebar but keeps its big buttons.

## A second density, not a second app

What changes then is manageable:

| | Finger | Mouse |
| --- | --- | --- |
| Height of controls | 44 px | 36 px |
| Body text | 17 px | 15 px |

Corners also get a little less round to match the smaller buttons, and page titles sit at 30 pixels.

The building blocks are the same, and so are the colours and the words. Think of a book that comes as a large edition and as a paperback. Same story inside, it just sits differently in your hand.

It helps if components don't know their own size. A button says "as tall as a control", and how tall that is gets written down in exactly one place.

## What the rule doesn't know

The world isn't perfectly tidy, sadly. There are laptops with screens you can tap. The query only looks at the main input device. If the laptop reports the mouse, you get the compact version, and if you tap with your finger after all, you have 36 pixels instead of 44.

I can live with that. 36 pixels is still well above the 24 that the accessibility guidelines (WCAG 2.2, level AA) give as a minimum. If you need to be more exact, `any-pointer` lets you ask whether any coarse pointer is connected.

<!-- PATRICK: Have you ever tried Teller on a laptop with a touchscreen or on an iPad with a trackpad? If so, a sentence about it would fit here. -->

What matters to me is that the big version wins when in doubt. Buttons that are too big look a bit chunky at a desk. Buttons that are too small at the kitchen table mean you miss.

## The better question

We say "mobile" and "desktop" and mostly mean width. But there's a whole situation in those words: am I sitting or standing? Do I have both hands free? A browser can't ask about that.

It can ask about mouse or finger, though. That costs half a line of CSS. In return, nobody has to take aim on their iPad.
