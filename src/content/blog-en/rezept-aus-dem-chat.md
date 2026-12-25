---
title: "An app that says \"please check\""
description: "In Teller you can paste a list of ingredients straight from a chat. Why the app would rather ask you than make up a number that looks good."
date: 2026-12-25
tags: ["Werkstatt"]
draft: true
social: "\"2 tbsp oil, 1 tin of chickpeas, some salt.\" People get that instantly, an app doesn't always. Mine tells you for every line whether it's sure. And if it isn't, it says: please check."
---

A list of ingredients from a chat looks something like this:

```text
1 tin of chickpeas
2–3 tbsp olive oil
½ lemon
200 g tomatoes
some parsley (optional)
```

Anyone who has ever cooked understands that. For an app, it's real work. How much is "one tin"? Two tablespoons or three? And what do you do with "some"?

In [Teller](/projects/teller), my nutrition app, you can add your own dishes. If you make a certain bake often, you enter the ingredients for the whole tray once, plus how many portions it makes. You can look up every ingredient one by one. Or you paste the list the way it appears in the recipe or the chat. (The app itself speaks German, so I've translated the examples here.)

## Line by line

The app takes each line on its own. It knows fractions like "½", ranges like "2–3", tablespoons and the word "optional". Then it looks for the matching ingredient in its own collection.

Picture someone standing in front of the supermarket shelf with your shopping list. Tomatoes, sure. Olive oil, sure. At "the good bread", they'd rather give you a call.

## Two stamps

That phone call is exactly what many apps leave out. They take whatever sounds closest and carry on. You find out later, when a number looks odd, and most of the time you don't find out at all.

So Teller gives every line one of two stamps: "erkannt" (recognised) or "bitte prüfen" (please check). If the app is sure, you don't have to do anything. If it isn't, it says so right on the line in question.

What I like about this is how the work is split. The app does the boring part, the human only does the rest. And they don't have to go through the whole list again to find the one shaky entry.

<!-- PATRICK: Was there a real line from a recipe that Teller got stuck on during testing? It would be perfect here. -->

## Better a gap than a made-up number

Two stricter rules go with it.

If the pasted text already contains a number, say "about 450 kcal per portion", the app doesn't use it. It always calculates with its own nutrition values. After all, nobody knows where the number in the chat came from. Maybe from the label, maybe someone guessed it, maybe an AI made it up.

And if the app doesn't know an ingredient, it doesn't guess a value. Then it's the human's turn.

At first that seems less clever. An app with an answer to everything makes a bigger impression. But a guessed number looks exactly like a correct one. Same font, same size, same colour. After the first wrong one, you can't trust any of the others.

## Uncertainty belongs on the screen

Now that so much gets built with AI, I run into this all the time. Programs answer in a tone that always sounds equally sure, whether they know something or are only guessing.

Yet uncertainty is useful information. You just have to show it, in the right place and with a way forward. A general note at the bottom of the page saying that details may be incorrect helps nobody. "Please check" next to the tin of chickpeas does. You know what to do.

Two words, and the app sounds a lot more sensible. You still have to make the bake yourself.
