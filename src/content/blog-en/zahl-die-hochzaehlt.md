---
title: "A number that counts up instead of jumping"
description: "Why the calorie number in Teller runs up smoothly, why it mustn't jitter while it does, and when a number is better off just standing still."
date: 2026-12-31
tags: ["Motion & Shader"]
draft: true
social: "420 becomes 680. If the number jumps, all I see is the new one. If it counts up, I see that something was added. On a small movement, and why the digit 1 gets in its way."
---

At the petrol pump, the numbers run along with you. You watch the total climb and you know without thinking: something's being added right now. If the final price simply popped up at the end, it would be just as correct. You'd just trust it a bit less.

[Teller](/projects/teller), my food app, has a number like that too. It sits next to the ring on the start view and shows how much you've eaten today. Log a meal and it doesn't jump to the new value. It counts up smoothly.

## The jump swallows half the story

Say it reads 420, and after lunch it reads 680. If the number jumps, all I see is the result. Was there something else before? Did anything change at all? I'd have to have remembered the old number, and nobody does that.

If it counts up, the answer is built in. There's more now, and it's because of the thing I just tapped. If I remove the meal, it runs back down. The direction tells you everything.

It can't take long, though. The ring next to it needs 400 milliseconds and [doesn't bounce](/en/blog/federn-statt-kurven). For a number, bouncing would be plain wrong: it would briefly show 690 and then drop back to 680. For a moment you'd be looking at something that isn't true.

## The 1 is too thin

The catch shows up the first time you watch it run. The number counts, and everything next to it trembles.

That's down to the typeface. In many of them the 1 is narrower than the 0, because it looks better in running text. I measured it in Geist, the typeface on this site: at 40 pixels, "111" is 43 pixels wide and "000" is 80. Almost double. So a number that's counting keeps getting wider and narrower, and the "kcal" behind it fidgets along.

That's why numbers in Teller are set in Geist Mono, where every digit has the same width. If you don't want to load a second font, one line of CSS often does the job:

```css
.number {
  font-variant-numeric: tabular-nums;
}
```

It makes the font use its equal-width digits, if it comes with any. In Geist, "111" and "000" are then both exactly 72 pixels wide. You only need more room when a digit gets added, when 980 turns into 1040. Best to keep that space free from the start.

## Not every number needs an entrance

You know those websites: "500+ projects", "98% happy clients", and as you scroll it all rattles up from zero. Nothing happened there. Nobody logged anything. The number just pretends it came into being this second, and I have to wait until I can read it.

My [homepage](/) has two big numbers as well, one for projects and one for articles. They just stand there. They're not going to change while you're looking.

That's the whole rule for me: a number may move when something really did just change. Ideally because of the person sitting in front of it.

<!-- PATRICK: Please check in Teller: does the number also run back down smoothly when you remove a meal? And what does the number do with "Reduce Motion" switched on? According to the case study there are only cross-fades then. If that goes for the number too, a sentence about it fits here. -->
