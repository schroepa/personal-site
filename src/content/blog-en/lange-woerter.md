---
title: "\"Ernährungsberatung\" doesn't fit the column"
description: "Eighteen letters, no space, and the grid is crooked. How layouts survive long German words, with the few lines of CSS I use to keep them in shape."
date: 2026-12-26
tags: ["Design Engineering"]
draft: true
social: "The mockup says \"Settings\". Real life says \"Ernährungsberatung\". Eighteen letters, no space. What I do so the layout stays standing anyway."
---

"Ernährungsberatung" is German for nutrition counselling. It has eighteen letters and not a single spot where a browser would break it of its own accord. Put it in a narrow column as a heading and one of two things happens: it sticks out, or it pushes the column wider and shoves everything next to it aside.

[Teller](/projects/teller), my nutrition app, speaks German and has a firm rule for this: text may wrap, but it may never shift the grid or stick out of its box. Even if your product only exists in English today, the first translation will bring you the same problem.

## Hyphenate properly first

The nicest option is for the browser to split the word correctly. It can, if you let it:

```css
.title {
  hyphens: auto;
  overflow-wrap: break-word;
}
```

That's also what this site's homepage uses for the titles in its tiles. The first line allows hyphens in the right places. The second is for words where the browser doesn't know any.

For this to work, the browser has to know which language it's looking at. A small `lang="de"` at the very top of the page's code tells it. If that's missing, it won't hyphenate. If it says `en` by accident, it tries English rules on German words. So when hyphenation doesn't work, that's the first place I look.

## Then the emergency brake

An email address shouldn't get a hyphen, or someone will type it along with the rest. The contact tile shows my address rather large, and on a narrow phone things get tight. There it's only the emergency brake:

```css
.mail {
  overflow-wrap: anywhere;
}
```

It means: if nothing else helps, break wherever you like. It isn't pretty, but the address stays readable and the page keeps its shape.

The difference from `break-word` is small and nasty. With `anywhere`, the column itself is allowed to get narrower than its longest word. With `break-word`, it digs its heels in on some grids and ends up wider than it should be.

## Let the rest grow along

Hyphenation isn't enough on its own. If one column heading wraps onto two lines and the one next to it doesn't, the content below starts at different heights. So in Teller the columns share the same rows (this is called subgrid). If one heading gets taller, they all do.

And when space gets tight next to a long name, the amount and the calories slip underneath it. That depends on the width of the row, not of the screen. A narrow column on a huge monitor is still narrow.

Two things are off limits: fixed heights, and text cut off with three dots. "Ernährungsber…" saves space, but nobody should have to guess here.

## Test with the worst words

Nice sample texts hide the problem. That's why Teller has an automatic test that goes through the app at 17 widths, from a small phone to a very wide monitor, and fills in extra-long German words along the way. If something sticks out or slips, it raises the alarm.

You can do a small version of this in Figma. Swap every heading in your design for "Ernährungsberatung", "Kündigungsbestätigung" (confirmation of cancellation) or "Grundstückseigentümer" (property owner). Takes five minutes.

If you only design with English words, you won't notice any of this for a long time. "Settings" fits anywhere. Then the translation arrives, and eight letters turn into thirteen: "Einstellungen".
