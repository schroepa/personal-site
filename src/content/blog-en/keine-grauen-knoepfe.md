---
title: "A greyed-out button is half an answer"
description: "In a customer portal I'm designing, buttons that make no sense right now disappear. Why I like that, what speaks against it, and when grey still wins."
date: 2026-12-30
tags: ["UX & Sprache"]
draft: true
social: "A greyed-out button says: you can't. It doesn't say why. Three questions I use to decide whether a button goes grey or disappears altogether."
---

You know the situation: there's a button, but it's grey. You click it anyway. Nothing. You click again, a bit harder, as if that would help.

A greyed-out button says "you can't". It doesn't say why. And it doesn't say when you can.

## Get rid of it

I'm currently designing a new customer portal for a [regional utility company](/projects/kundenportal-versorger). It has a small rule: if an action makes no sense right now, it isn't shown. If you don't have a meter to read, you don't see a button saying "Submit meter reading". Not a grey one, and no error message after clicking either.

You look at a portal like that maybe once or twice a year. You want to know what's open and then get out again. Every grey button would be a small riddle along the way.

## Not everyone agrees

I'm swimming against the current here. Jakob Nielsen, one of the best-known usability people there is, [recommends the opposite](https://www.uxtigers.com/post/inactive-buttons): things that aren't available right now should stay visible, muted and with an explanation. He would only hide what someone can never use.

He has a point. If you saw a button yesterday and can't find it today, you doubt yourself first and the product second.

I'm sticking with the rule anyway, for this case. If there's no reading due, nothing is missing that you could miss. But if someone does go looking for it, they need a sentence somewhere, like "No reading due right now". A button that vanishes without a word is only half an answer too.

<!-- PATRICK: Does the portal already have a sentence like that, and where? If not, it would be something for the next design round. -->

## Where I use grey myself

I'm not that strict, as it turns out. In the same portal, the last button of a form is locked as long as something is missing. I want to show that one, so you can see from the start where this is going.

And in the [Gradient Studio](/en/tools/gradient-generator) on this site, the video export buttons are faded as long as nothing in the picture moves. A line above them tells you to set up some motion first, then there'll be something to export. If the buttons were missing, nobody would know the studio can do video. Undo is faded there too when there's nothing to undo. The button should keep its place so your hand can find it without looking.

## Three questions

This is how I decide now:

- **Can the person do something about it?** Then show it, and say what's missing.
- **Would they look for the button in this spot?** Then show it too, so nothing jumps around.
- **No to both?** Then get rid of it.

For the meter reading, it's no twice. For the video export, the first answer is already yes.

And if it has to be grey, please put the reason next to it. Even the prettiest locked button is still one that somebody clicks three times.
