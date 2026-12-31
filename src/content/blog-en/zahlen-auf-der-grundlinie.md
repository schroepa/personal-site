---
title: "680 calories, but as a footnote"
description: "One font feature turns 1/2 into a lovely fraction and every other number into a footnote. Three small rules for setting numbers in an interface."
date: 2026-12-31
tags: ["Design Systems"]
draft: true
social: "One line of CSS turns 1/2 into a pretty ½. Switch it on everywhere and 680 calories become tiny digits stuck to the top of the line. Three rules for numbers in an interface."
---

You can write half a portion as "1/2 portion". Reads like a date. "½ portion" looks better, like something out of a cookbook.

Many fonts can do that on their own. There's a feature called `frac`, and when you switch it on, the font turns 1/2 into a proper fraction: small 1 on top, a slash, small 2 below. [Teller](/projects/teller), my food app, is full of half portions. So why not switch it on for the whole app?

Please don't.

## The font doesn't know what a fraction is

I tried it with Geist, the typeface in Teller and on this site. With `frac`, 1/2 looks gorgeous. But "680 kcal" turns into a tiny 680 hanging at the top of the line like a footnote. And "1½ portions" becomes a mini one next to half a fraction.

The font has no way of knowing which number belongs to a fraction. In Geist, the feature first makes every digit small and moves it up, just in case a slash is about to follow. If none does, it stays stuck up there.

That's why Teller's design system has a sentence that sounds a bit silly at first: **digits always sit on the baseline.** That's the invisible line all the letters stand on. You only get the fraction where there really is one, with its own little class:

```css
.fraction {
  font-variant-numeric: diagonal-fractions;
}
```

For the common cases it's even simpler: ½, ¼ and ¾ exist as ready-made characters. You don't have to switch on anything.

## Numbers want to be compared

You read text from left to right. You read numbers in a list from top to bottom. 80, 120, 1040: which one's the biggest? You see it straight away when the ones sit under the ones and the tens under the tens. Like doing sums on squared paper at school.

That takes two things. The numbers are aligned to the right, and every digit has the same width. In Teller, Geist Mono takes care of that. After the number comes the unit, "g" or "kcal", in grey. You need the unit once, to know what we're talking about. After that you only want to see the number.

## Why this belongs in the design system

None of this is hard. It's just easy to forget. You won't notice the fraction mistake on the screen you built it for, because there is a fraction there. It turns up three views later, on a calorie count that suddenly nobody can read.

Plenty of design systems have twelve text sizes and not one word about numbers. Yet in most apps, numbers are exactly what people look at: price, time, balance, amount.

<!-- PATRICK: Did the `frac` thing really happen to you in Teller, or did you catch it beforehand? A sentence about it would be nice here. The case study only says the detail kept you busy for longer than expected. -->

Three sentences are enough to start with: digits on the line. Numbers in lists to the right and equally wide. The unit quieter than the value. Fits on a sticky note.
