---
title: "Undo, but how far?"
description: "An undo button is quick to build. The harder question is what counts as one step. What I learned about that in Gradient Studio and in Teller."
date: 2026-12-26
tags: ["UX & Sprache"]
draft: true
social: "You drag a slider from left to right. Was that one step or eighty? The answer decides whether ⌘Z saves you or drives you mad. A short note on undo buttons."
---

Open [Gradient Studio](/en/tools/gradient-generator) and drag a slider from left to right. For you that was one movement. For the computer it was maybe eighty small changes, one after the other.

Now you press ⌘Z. What should happen?

If the computer goes by its own count, the slider moves back a tiny bit. You press again. Another tiny bit. After the twentieth time you give up and drag it back yourself, and the undo button has failed at its job, even though technically it works.

## A short pause separates the steps

So in Gradient Studio, the pause is what counts. If the next change comes in less than 0.6 seconds, it still belongs to the same step. Only when you stop for a moment does a new one begin. The whole drag is one step, and a single ⌘Z takes you back to where you were before. The tool remembers up to a hundred of these.

While writing about this rule, though, I spotted a catch. The tool only looks at the clock. It has no idea *what* you're changing. If you hit the dice for random colours very quickly, three rolls turn into one single step. If the second one was the prettiest, it's gone.

So grouping is right for the slider and wrong for the dice. Every roll is its own decision and should come back on its own, too.

<!-- PATRICK: Should I fix this in Gradient Studio right away (every roll becomes its own step)? Then I'll rewrite this paragraph as "used to be like that, now fixed". -->

## Teller only has one step

[Teller](/projects/teller), my nutrition app, gets by without a list like that. Remove your lunch and a small message with "Undo" appears at the bottom. Why I like that better than asking "Are you sure?" is covered in [my piece on error states](/en/blog/fehlerzustaende-sind-ehrlich).

The step is easy to spot here, because it's exactly what the button said. "Remove lunch" takes away the whole meal, so "Undo" has to bring back the whole meal, with every amount. If only an empty meal came back, that would be like the airline delivering your lost suitcase with nothing in it.

A message like that has a different problem: it disappears. If you're busy stirring and only look at your phone afterwards, you may have missed it.

<!-- PATRICK: How long does the message stay on screen in Teller, and has that been long enough in daily use? -->

## Sometimes you don't want to go back

There's one case I'm especially fond of. If you're out and log a snack as a meal in Teller, the message offers you "Change". After all, most of it is probably right, just not the amount, or the meal it was filed under. Taking it all back and starting over would be more work than the mistake itself.

## What I sort out first

Before I write "Undo" anywhere, I now answer three questions. What would the person call *one* step? Does everything really come back? And how long do they have to notice?

You can test the first one without building anything, by the way. Let someone change a setting and ask: "What did you just do?" Nobody says: "Eighty small changes."
