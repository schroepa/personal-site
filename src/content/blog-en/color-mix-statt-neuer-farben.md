---
title: "color-mix(): how I skip ten shades of grey"
description: "Instead of defining a separate colour for every line and surface, I mix them from the text colour. One CSS function that follows light and dark mode on its own."
date: 2026-12-22
tags: ["Design Engineering"]
draft: false
social: "My dividers don't have their own colour. They're the text colour at 12% opacity, mixed with color-mix() in CSS. Result: ten fewer shades of grey, and dark mode just follows along."
---

Lots of design systems have a corner full of greys. `gray-50` to `gray-950`, plus `border-light`, `border-subtle`, `divider`, `overlay`, `overlay-strong`. Each one once for light and once for dark. And nobody quite remembers which one was for what.

On this site I solved it differently. Most lines and semi-transparent surfaces don't have a colour of their own at all. They get mixed, right in the browser, from a colour that already exists.

## Water in the paint

The tool for this is `color-mix()`. A CSS function that mixes two colours in a given ratio. All current browsers have supported it since 2023.

Here's my divider:

```css
--rule: color-mix(in oklch, var(--foreground) 12%, transparent);
```

In plain words: take the text colour, use 12 percent of it, and the rest is see-through. Like a drop of ink in a glass of water. On white that gives a very faint grey. On the dark background a very faint light grey.

And that's the trick. I don't have to define a line colour for dark mode. The text colour changes anyway, and the line simply follows. A token that doesn't have to think, because it comes from another one.

## What I mix with it

Once you start, you find spots for it everywhere. On this site, among others:

- **Dividers** at 12 percent text colour, stronger lines and secondary button borders at 25 percent.
- **The navigation at the top**, floating as a semi-transparent pill over the content: background colour at 80 percent, with a light blur behind it.
- **Hover surfaces** in the search and the consent banner: just 4 percent text colour. You can only just see them.
- **The glow** around yellow elements in dark mode: the primary colour at 55 percent, as a soft shine.

That's four kinds of colour I'd otherwise have to maintain two values for each. In the end they hang off two tokens: text colour and background.

## Why oklch?

The `in oklch` at the start tells the browser which colour space to mix in. Sounds like a detail, but it makes a visible difference.

The colour space is like the map the browser uses to find its way between two colours. On the old map, sRGB, the route between two strong colours often goes through a muddy grey. OKLCH is a map built around how we actually perceive brightness. Mixes look more even and stay cleaner. With grey on white you barely notice. With the yellow glow you do.

## Where it hurts

It's not without catches. Two things worth knowing.

First: transparent colours depend on the background. A line at 12 percent text colour looks different on white than on a grey card. On a photo it can vanish completely. For dividers that's fine, they're decoration. For anything you need to recognise to use it, like input fields or focus rings, I'd rather use a fixed colour whose contrast I can measure. I learned how much that matters from [a border at 1.25 : 1](/en/blog/rahmen-1-25-zu-1).

Second: you no longer see the final value in the code. If you want to know which grey is really there, you have to check DevTools. That's why the style guide for this site notes what each mixed token is meant for.

## The rule behind it

The style guide has one line that sums it all up: no hard-coded colours in the UI, always tokens or `color-mix()` with the text colour or primary colour. That keeps the palette small. New greys no longer appear because someone "just quickly" drops in a hex code, but because someone deliberately picks a share.

Fewer colours to maintain. A dark mode that follows along on its own. And a palette you can still make sense of. Not bad for one CSS function.
