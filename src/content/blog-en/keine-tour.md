---
title: "No tour, thanks"
description: "Five cards to swipe through, and nobody knows more afterwards. Why Teller explains almost nothing up front and tells you the rest when you need it."
date: 2026-12-26
tags: ["UX & Sprache"]
draft: true
social: "New app, five cards, swipe, swipe, swipe, \"Let's go\". And what did they say? Exactly. Why my app explains almost nothing up front, and what it does instead."
---

You open a new app. Before you can do anything, a card appears with a nice drawing and a sentence. Five dots at the bottom, the first one filled in. You swipe. You swipe again. By the third one you're already looking for "Skip".

Now for the quiz question: what did the second card say?

I couldn't tell you for a single app. And yet a tour like this is often the first idea anyone has when an app needs explaining. In [Teller](/projects/teller), my nutrition app, I left it out. It doesn't get by without any explaining, though. That just happens somewhere else.

## The cards don't make it easier

It isn't only my gut that says tours do very little. Nielsen Norman Group, who have spent decades studying how people get on with software, [tested it in 2020](https://www.nngroup.com/articles/mobile-tutorials/). 70 people, four iPhone apps. One half read the introduction cards, the other half skipped them. Then everyone did the same tasks.

With the cards, 91 percent of tasks worked out. Without them, 94 percent. The gap is so small it could be chance. So the cards didn't measurably improve anything.

I find the second number more interesting. Everyone was asked how easy the tasks felt, on a scale up to seven. The people who had read the cards found the tasks *harder*: 4.9 points against 5.5.

Four apps aren't the whole world, and the study says so itself. But I can easily picture the result. If you have to read five cards first, you think: right, so this is complicated.

## Handing over the keys

Imagine arriving at a holiday flat. The owner stands in the doorway and explains everything. The bins go out on Thursday, there's a trick to the hot water, the hob needs two fingers at once, and the Wi-Fi password is something with a lighthouse. You nod politely, your bag still on your shoulder, and all you really want is the loo.

In the evening you stand in front of the hob, pressing it with one finger.

The owner didn't lie. They didn't forget anything either. Everything they said was correct and useful, only four hours too early. A small note next to the hob would have done more: "Two fingers, press together."

That's the difference between a tour and a hint. Both may say the very same sentence. But the note is right where you're stuck.

## What the first start looks like

Teller doesn't leave anyone standing there without a hello. The very first time you open it, there's one screen, and I do mean one. It shows the basic rule as a picture of a plate: protein, carbs, fat, and vegetables on the side. That's the one thing you need to have understood, because everything else builds on it.

Below that, there's something to do right away. You choose what kind of day it is: quiet, normal or active. And then there's a button: "Build your first plate".

It mattered to me that this screen isn't an opening credit. The app really does need to know what kind of day it is, because the amounts depend on it. And the button leads straight to the thing you opened the app for. By the end you've put together a meal and picked up the most important part along the way, without it feeling like a lesson.

After that, the screen never comes back on its own.

## One sentence, the first time

Teller explains everything else once you're standing in front of it. The first time you reach a feature, there's a sentence about it. One. It comes with two buttons: "More about this" and "Got it".

"Got it" means: thanks, take it away. The hint is done and won't return. "More about this" leads to an article that explains the whole thing at leisure.

That way, everyone decides for themselves how much explaining they can take right now. Most people don't want to read an essay while cooking. Some do want the details, though, and they shouldn't be fobbed off with one little sentence.

When a new feature comes along later, it works the same way. If you already know the app, the hint also carries a small "New". There's no "What's new in version 2.4!" window that pushes in front of everything when you open the app. If you just want to log your lunch quickly, you should get to log your lunch.

## Twenty want to talk, one may

There is a catch, and I care about it because it's easy to miss. If every feature may bring a hint, sooner or later you have twenty of them. Nobody reads twenty notes on a hob either. You'd have the same tour, cut into little pieces and scattered across the app.

So Teller has fixed spots for hints, on every screen. The features register what they'd like to say and how urgent it is. For each spot, the app picks exactly one hint. The others have to wait.

It's like a good panel host. Everyone can raise a hand, but only one person talks at a time. And whoever builds a new feature doesn't have to worry about who else wants to say something.

One small thing makes a big difference here: the app remembers dismissed hints on all your devices. What the iPhone has explained, the iPad won't explain again. Few things make you doubt an app's intelligence as much as getting the same explanation for the third time.

## For looking things up

Sometimes you want to go back to something you dismissed long ago. For that, the knowledge section has its own category: "How it works". That's where the guides live, for the barcode scanner for example. You'll find them when you look for them, and they're in nobody's way.

So the order is: one screen at the start, one sentence the first time, one article for anyone who wants more. A tour tries to do all three at once, at the very moment you have the least patience for it.

## Not finished without a hint

All of this has turned into a rule I wouldn't want to give up. Every new feature in Teller comes with its hint and its article. If one is missing, the feature isn't finished, even if the code has been running for ages.

That sounds like extra work, and it is. But it forces you to explain the feature in a single sentence. If you can't, there's usually something wrong with the feature. Maybe it does two things at once, or the name doesn't fit. Or it sits somewhere nobody would expect it.

You notice things like that while writing, when you can still change them. For a tour somebody bolts on shortly before launch, it's too late. It ends up explaining what should have been rebuilt.

<!-- PATRICK: Was there a feature in Teller that you changed again after writing its hint? That would be the best example here. -->

## And what about Fusca?

Now I have to admit something. [Fusca](/projects/fusca), my scouting app for amateur football, has an introduction on first start. So I'm preaching something here that I don't do everywhere myself.

There are a few reasons for it in that case. Fusca is a work tool. It has its own terms, a rating grid and formations, plus a phone part for the touchline and a desktop part for the analysis. If you work with it, you might really sit down beforehand and look at everything. During the match, there's certainly no time for that.

You can also restart the introduction in Fusca whenever you like, from the help section. That makes it a lot more bearable for me. Most tours get exactly one appearance, right when you can use them least, and then they're gone for good.

Whether it's necessary, or whether a few well-placed hints would do, I can't say for sure. Today I'd try the hints first.

<!-- PATRICK: Is that right? And how many steps does Fusca's introduction have, and do the scouts read it? -->

## When a tour is fine

So I wouldn't ban tours altogether. Two cases come to mind.

In the first one, the first mistake would be expensive. If a wrong click costs money or sends something to other people, I want a warning beforehand. Though you may well ask why a single click can do that.

In the second, people have set time aside anyway. A new program at work, for example, with a training session in the morning. There the tour is part of something bigger.

In an app you try out at the bus stop, neither is true.

## What I can't prove

Teller is built for exactly one person. So I have no charts showing that hints work better than cards. I have the study, my own impatience, and an app you can start using without opening credits. In a product with many thousands of people, I'd measure it: how many tap "More about this"? How many make it to their first finished plate?

Hints can be annoying, too. If they come too often, they're just another kind of interruption. That's why the fixed spot and the "only one at a time" rule matter at least as much as the texts themselves.

## Try it with your own tour

If you have a tour in your product right now, you don't have to throw it away. Take the cards and go through them one by one. For each, ask: on which screen would someone need this sentence?

Usually there's a clear answer. Then the sentence moves there, shows up the first time, and can be dismissed.

Some cards have no such place. "Welcome to the easiest way to organise your finances", for example. That's advertising, and the person has already installed the app. The card can go.

And sometimes you're left with a card that explains something you really ought to be able to see on the screen. "Press and hold an entry to edit it" is one of those. I wouldn't write a hint for that. I'd add a button that says "Edit".
