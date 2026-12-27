---
title: "Two picked, still one portion"
description: "Putting tofu and edamame on your plate doesn't mean you want to eat twice as much. How Teller splits portions, and why simple maths beats exact maths."
date: 2026-12-27
tags: ["Werkstatt"]
draft: true
social: "Tofu and edamame on one plate: is that two portions? Not in my app. It says \"2 picked · ½ portion each\", and anyone can check that in their head."
---

[Teller](/projects/teller), my nutrition app, is based on a sheet of paper from the fridge door. Three columns: protein, carbs, fat. For each meal you take one portion from every column, plus as many vegetables as you like.

On paper that's crystal clear. Then you're standing in the kitchen with half a block of tofu and a handful of edamame, and you want both.

## Dot or box

For "pick one", interfaces have the round radio button. Choose the second and the first one pops out. That would have matched the sheet perfectly. Sadly it doesn't match real food.

So in Teller they're checkboxes. You can take several. And that gives you a new problem straight away: what does it mean for the amount?

If every portion counts in full, there's twice as much protein on the plate as planned. If the app asks, someone has to hand out grams before they've even started cooking. Both are annoying.

## Just divide by two

Teller does what you'd do at the stove. Two things picked, half of each. Under the list it then says (in German): "2 picked · ½ portion each".

It works out because the sheet allows it. Every portion in a column brings roughly the same amount. For protein that's around 25 to 35 grams, whether it's tofu or edamame. So half of one and half of the other ends up roughly where a whole one would have. Like a pizza that's half salami, half mushroom. Still one pizza.

After that, each amount is rounded to the nearest step you could also set with minus and plus. That way there's never an odd number that no kitchen scale in the world will hit.

## It could be more exact

Of course you could do this more finely. The app knows the nutritional values. It could work out which mix hits the protein to the gram, and then suggest 87 grams of one and 41 of the other.

That would be more exact. But nobody could tell you where the 87 came from. You'd have to take it on faith.

With "½ portion each" there's nothing to take on faith. You see two ticks, you see a half, fine. And if you want more tofu than edamame, you use minus and plus, because it's clear what you're moving away from.

Besides, the sheet itself says "about". Maths to the gram would pretend to know better. It doesn't. You're going to cut that block of tofu by eye anyway.

<!-- PATRICK: Which two things really end up together in one column in Teller? A real pair would be nicer than tofu and edamame. -->

## The sentence is part of it

The maths alone wouldn't have been enough. Imagine you pick tofu and see an amount. Then you add edamame, and suddenly there's only half the tofu left. Without an explanation, that looks like a bug.

That's why the little sentence sits under the list. A few words and a fraction, at the exact moment something changes that you didn't touch yourself.

My rule of thumb since then: if an app works something out for you, you should be able to check the result in your head. If you can't, you need either a better explanation or simpler maths. I usually go for the simpler maths.
