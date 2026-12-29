---
title: "Nobody eats 100 grams of tahini"
description: "Nutrition facts are always per 100 grams. What you eat is a spoonful. Why a nutrient label in my app Teller has to clear two hurdles before you see it."
date: 2026-12-29
tags: ["Werkstatt"]
draft: true
social: "100 grams of tahini is a source of calcium. A tablespoon isn't. So in my app every nutrient label has to clear two hurdles: once per 100 grams, and once on the actual plate."
---

Tahini is rich in calcium. You'll read that on plenty of food blogs, and per 100 grams there's something to it. But who eats 100 grams of tahini? That's six or seven tablespoons, neat, straight from the jar.

In real life a tablespoon ends up on your plate. And then the sentence stops being true.

In [Teller](/projects/teller), my food app, every food shows what it's good for. "Iron", for example, or "Omega-3". Short words you believe without asking. So I wanted them to be true, and true for what actually gets eaten.

## Hurdle one: the food

I didn't make up the first hurdle. The EU has rules for when a package may say "source of". For vitamins and minerals, 100 grams have to contain at least [15 percent of what counts as a day's worth](https://www.legislation.gov.uk/eur/2011/1169/annex/XIII). For "high in", twice that.

For calcium, that's 120 out of 800 milligrams. The values come from an open German food database, the Bundeslebensmittelschlüssel. Nobody types these labels in by hand, the app works them out.

Tahini clears this hurdle. If we stopped here, it would say "Calcium".

## Hurdle two: the spoon

So there's a second one. The same amount also has to be in the portion on your plate.

Let's do the sums. A tablespoon is roughly 15 grams. To get 120 milligrams of calcium out of that, you'd need 800 per 100 grams. A full day's worth in six or seven spoonfuls. Tahini can't do that. The label stays off.

With tofu it's the other way round. You eat a proper portion of it, so it says "Omega-3 · Calcium · Iron". Same rule, different result, because the amount is different.

## What gets lost

This means the app says less. Some foods that are sold as small miracles elsewhere simply have no label in mine. That's on purpose, but it comes at a price: if you like tahini for its calcium, you won't find that confirmed here, and you may wonder whether the app forgot.

<!-- PATRICK: Did the person who uses Teller ever ask about a label that was missing? If so, and if she's fine with it, it belongs right here. -->

Selenium is stricter still. The database has no values for it, so Teller has no label for it either. I could estimate. But in the app an estimate would look exactly like a calculated figure, and then you couldn't trust any of them.

If you want the details, tap the food. It tells you how much is in one portion, what share of the day that is and where the number comes from.

## Per 100 grams is just a unit

You find this pattern everywhere, not only with food. A number is correct, but only for an amount that never comes up in daily life. The battery lasts 20 hours, at half brightness with no signal. The plan costs 9 euros, for the first month.

So whenever I put a number into an interface, I now ask: is that true for the spoon or for the jar?
