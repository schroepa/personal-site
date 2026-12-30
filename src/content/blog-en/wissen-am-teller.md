---
title: "The best article arrives three weeks too early"
description: "Good knowledge in the wrong place helps nobody. How my app Teller cuts food knowledge into small portions and shows it right when you need it."
date: 2026-12-30
tags: ["UX & Sprache"]
draft: true
social: "You once read why soy skyr has more protein than soy yogurt. Three weeks ago, on the sofa. Now you're choosing between them and it's gone. Knowledge has a location problem."
---

At some point you've probably read a really good article about food. On the sofa, in the evening, on your phone. It explained which soy products are high in protein and which aren't. You nodded and decided to remember that.

Three weeks later you're making breakfast. Soy yogurt or soy skyr? There was something about that.

The article was good, and there's nothing wrong with your memory either. The knowledge was just in the wrong place. It was on the sofa, and you need it in the kitchen.

## Knowledge has an address

A lot of [Teller](/projects/teller), my food app for exactly one user, is about this problem. The usual way would be: the app does its thing, and next to it there's a section with articles. If you want to know something, you look it up there.

That section really exists, with 30 articles. I like it. But on its own it doesn't solve the problem, because it assumes that someone stops in the middle of putting a meal together, switches pages, searches, reads, comes back and still remembers what they wanted. Nobody who's hungry does that.

So it pays to turn the question around. Instead of "What should people know about nutrition?", ask "What exactly do you need to know while you're looking at this list?" The answer is almost always alarmingly short.

## Five places, five sizes

What came out wasn't one big text but the same material in different portion sizes. The closer you are to a decision, the smaller the portion.

**In the list you choose from**, a food shows one label at most. One word, "Iron" for example. No more than that, or the list turns into a package leaflet.

**On the plate** there are up to three. You've already chosen, so there's room for a bit more. Plus one tip about combining things, at most.

**On the food itself**, when you tap it, "Why it's good" gives you everything: how much is in a portion, what share of the day that is and where the number comes from.

**In the knowledge section** are the articles. Short ones that fit on one screen, long ones for people who really want to know.

**In the weekly view** you see what went well over the last few days. You don't learn anything new there, you just notice you're already doing it.

Designers call this progressive disclosure. It sounds like something from an intelligence agency, but all it means is: show a little first, more on request, and don't hide any of it completely.

## Add some peppers

A single tip shows this best. Lentils contain iron. Your body absorbs iron from plants better when there's vitamin C around. That's well established, and every other food guide says so.

In the guide it's a paragraph. In Teller it's a few words: "Add peppers or lemon". They appear below the finished plate, and only if there's something with iron on it and nothing with vitamin C. If the peppers are already there, you get a quick confirmation that the two make a good team.

The sentence isn't smarter than the paragraph. It's actually dumber, because the why is missing. But it shows up while the peppers are still in the fridge and you can simply get them out.

Sometimes it isn't even a tip. Iodine is something to keep an eye on if you eat vegan. I could have built a pretty card with a light bulb icon for it. Instead, warm dishes have one more step in the instructions: "Season with iodised salt". Follow the instructions and you've done it right, without feeling lectured. Of all the hints in the app this one is my favourite, because nobody notices it's a hint.

## A tip has to know when to shut up

Once you start putting knowledge in the right place, you quickly end up with too much of it. There's something clever to say everywhere, after all. And a tip that's always there turns into wallpaper.

So Teller has a few rather strict rules:

- There's one tip below the plate at most. Never two.
- It only appears when the plate is complete. Before that it would be talking over something unfinished.
- If there's too little on the plate, the note about the amount goes first. Full before clever.
- It's 140 characters at most.
- "I know this" hides it for 14 days.

That last one matters to me. "I know this" isn't a grumpy little close button. It's an answer, and the app takes it seriously. If you know the lemon trick, you don't need to read it three times a week. After two weeks the app may ask again, because "I know this" and "I do this" are two different things. I speak from experience.

<!-- PATRICK: Which food tip have you known for years and still don't follow? One sentence is enough, otherwise cut the last sentence above. -->

## What the research says

This isn't just a gut feeling. The Nielsen Norman Group describes [two kinds of help](https://www.nngroup.com/articles/help-and-documentation/) in interfaces: hints that pop up regardless of what you're doing, and hints that fit what you're doing right now. People tend to click the first kind away because it interrupts them. The second kind stands a better chance because it's useful in that moment.

That explains my allergy to "Did you know?" windows. The content is often perfectly fine. It's just that nobody asked what I was trying to do.

## Short doesn't mean sloppy

There's a catch. The shorter a hint is, the more you have to take it on trust.

In an article I can write "it depends on how much of it you eat". Next to a food, it just says "Iron". One word, no small print. If that's wrong, it's worse than a vague paragraph, because nobody can see that it's vague.

That's why the labels in Teller are calculated, from an open database of nutrition values. Nobody types them in by feel. And they have to be true for the amount that's actually on the plate, not just for 100 grams. Where there's no number, there's no label.

The same goes for the texts. Every source sits in one central place, with the date it was last checked. A test makes sure every article has sources and that no words have crept in that I don't want, "forbidden" or "bad" for example. Short texts take more work behind the scenes than long ones. You just don't see it.

## The road runs both ways

So far, the knowledge travels from the article to the plate. It works the other way round too.

If someone does sit on the sofa and read an article, great. But an article like that usually ends with three more articles. You get lost in reading, and dinner is what dinner always is.

In Teller, the article about iron ends with a button: "Build a plate with lentils". One tap and you're looking at a new plate with lentils and peppers already on it. The way from reading to doing is exactly one finger long.

That's why I'd always write articles like that from the end: what should you be able to do afterwards? If there's no answer, it may be a nice text, but not one for an app. Every article in Teller also opens with its most important point. If you leave after the first sentence, you already have what matters.

## It's more work

An article is quick to publish. Showing the same knowledge in five places takes effort, and it keeps taking effort. When a recommendation changes, the tip below the plate can't go on claiming the old thing while the article already says the new one.

So you have to make sure the five places aren't five copies. The nutrition values exist once, and the list, the plate and the detail page show different amounts of them. That way the list can't say "Iron" while the detail page knows nothing about it.

And I can't back up with numbers that any of this works. Teller has a single user. I can ask her, but that won't give me statistics.

<!-- PATRICK: Did a hint ever make her do something differently, like actually adding the peppers? If so, and if she's fine with it, it belongs here. -->

## Not just for lentils

Most products have a help section somewhere, full of clever things. An energy provider explains there where to find your meter number. You need that next to the field where you type the meter number, usually in the basement with one hand on the light switch. A banking app explains in its help pages how long a transfer takes. I want to know right before I press "Send".

You don't have to write anything new for this. Take the five help articles people read most and find the one sentence in each that matters. Then work out which screen someone is on just before they go looking for that article. That's where the sentence belongs. Keep the article, it's now the long way round for anyone who wants more.

Sometimes you'll find that the sentence isn't needed at all once the field has a better name. Even better. The shortest piece of knowledge is the one you no longer have to explain.

## And this text?

Yes, I know. This is an article. You're probably reading it on the sofa or on a train, with no interface in front of you to put a hint into. In three weeks, when you do have one, you'll have forgotten most of it.

So here's the version for the sticky note on your monitor: "Where is someone when they want to know this?"
