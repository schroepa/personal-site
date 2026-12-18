---
title: "Why a button's label matters more than its colour"
description: "We test blue against green while the button has said “Next” for months. Why the words on a button do more and what good button copy looks like."
date: 2026-07-13
tags: ["UX & Sprache"]
draft: true
social: "Teams argue about colour codes while the most important button in checkout has said “Next” for years. Colour shows where to click. Only the words say what happens next."
---

I spent seven years as an e-commerce designer at DefShop. In that time I talked about button colours way more than about button text. Not because colour mattered more. Because it's easier to test and easier to show in a meeting. "Button went from blue to orange, three percent more clicks" – everyone gets that. "'Next' became 'Place order'" sounds like a detail. It isn't. Most of the time the text does more. It's just harder to see.

My take: if a team talks about colour codes more often than about button text, something's off. Colour says: you can click here. Text says: this is what happens when you do. And that's what people want to know before they click.

## Colour is comfortable

Colour is easy to argue about because there are clear rules. Text has to stand out enough from the background, there are fixed values and tools to check that. Put two versions side by side and decide in five minutes. Feels like real work, numbers and all.

Text is less comfortable. If you change a button label, you have to ask: what actually happens here? Can you undo it? Does it cost money? Is something gone afterwards? Those aren't design questions anymore, they're questions about the product. Sometimes legal has to weigh in. No wonder a lot of teams stick with colour.

I keep seeing the result: <!-- PATRICK: back this up or tone it down ("in almost every audit" isn't documented in the repo) --> the colours are well thought out, accessible and consistent. And the button says "OK", "Submit" or "Next". The colour is finished. The text is a placeholder nobody ever replaced.

## What text can do that colour can't

Colour only tells you how important a button is. This is the main thing, that's a side thing, that one's dangerous. That's it. A red "Delete" and a red "Delete permanently" look almost the same. But only one of them really warns you.

I write button labels with a simple pattern: **what I'm doing + to what + what follows, if it matters.** "Next" only says that something comes next. What? "Place order" says what happens. "Place order and pay" also says money is about to move. The closer a button is to something you can't undo or that costs money, the clearer the text has to be. For harmless stuff it can stay short.

This isn't a nice extra. Unclear text costs money, in customer support. <!-- PATRICK: Is this accurate for DefShop? Otherwise rephrase. --> At DefShop we saw over several redesigns how unclear buttons in checkout led to duplicate orders, confused support requests and abandoned purchases. Not because of the colour. Because people weren't sure what "Next" would do at that step.

## Not everyone sees the colour

Red for dangerous actions is a well-known pattern. But colour alone isn't enough. A lot of people have trouble telling red from green, around eight percent of men by common estimates. And if you have the page read out to you because you can't see well or at all, you don't get the colour at all. For those people the text is the only information there is.

So a button whose whole meaning sits in its colour tells them: nothing. "Delete" next to "Cancel" is a guessing game. "Delete account permanently" next to "Cancel, keep account" is clear. For everyone.

## A few patterns I keep using

**Confirmations.** Instead of "Yes" and "No", put the words from the question on the button. If the dialog asks "Archive project?", the button says "Archive project", not "Yes". Then nobody has to translate back in their head what the yes refers to.

**Multi-step forms.** If every step says "Next", you never know where you are. Better: the button says what's coming. "Go to delivery address", "Go to payment", "Review order". More work, but you get signposts instead of the same arrow pointing forward.

**Deleting.** Never just "Remove" if something is gone for good. Taking something off a list (you can get it back) and deleting an account (gone is gone) need different words. Not only in the warning dialog afterwards, which many people click away without reading.

**Anything that costs money.** Say so on the button. "Book now and pay" instead of "Confirm booking". People worry fewer will click. <!-- PATRICK: confirm from your own experience --> My experience: mainly you get fewer chargebacks and complaints, because nobody feels tricked.

## Why everybody tests colour

Testing colour is easy. Change one thing, keep the rest the same, see where more people click. Clean experiment.

Testing text is harder. When "Next" becomes "Place order", everything changes at once: length, tone, how urgent it sounds, how precise it is. Which of those made the difference? No idea. So many teams test what's easy to test instead of what matters more. <!-- PATRICK: name a concrete project or cut this sentence --> I've seen projects where the colour system got its own work package while nobody touched the checkout text for years.

My suggestion: take text as seriously as colour. Compare before and after: how many people finish the form, how many support questions come in about that step, how often errors happen. And test with real people: "What do you think happens if you click here?" The answer often tells you more than any colour test. Just not a percentage for the next meeting.

## Colour doesn't need translating, text does

On sites in several languages you really notice the difference. A colour works everywhere. "Next" is equally bad in every language, but at least it's simple. Good text like "Place order and pay" has to be rethought in every language. In Germany, by the way, that kind of wording on the order button has been required by law since 2012, the so-called "button solution".

Many teams underestimate this. You can share a colour across ten countries. Not a button label. If you leave text for the end, you'll notice at the latest when a translation agency gets "Next" ten times without any context and has to guess what it means.

## How I keep button text in check

These days I treat button labels like colours in a design system: with a few fixed rules instead of everyone writing whatever comes to mind.

- No button without a verb. "OK", "Next", "Go" don't say what happens.
- If money moves, something gets deleted or it can't be undone, it says so on the button. Not just in a hint nobody reads.
- Read the text out loud before it ships. What looks harmless written down sometimes sounds unclear or even threatening when spoken.
- Call the same things the same. If one step says "Next" and the next says "Continue", people trip. Small trips add up.

That takes longer than changing a colour value. But it's exactly what stops people from giving up out of doubt, clicking twice or calling support.

## Text belongs in the design system

In almost every design system I look at, everything is neatly defined: colours, corners, spacing. Same in Figma and in code. Except button text. Everyone writes that themselves, usually at the last minute. That's where the mess a design system is supposed to prevent creeps in. You just don't spot it as quickly, because it's not in the visuals, it's in the language.

So in projects I set up a small collection of fixed wordings for things that come up again and again: confirm, cancel, delete, save, continue and pay. Not rigid rules, but tested starting points. If there's a good reason, you change it. But you don't reinvent everything for every new form.

At Oetker Digital I sat right in the developer team, without the usual detour through a handover. That's exactly what made the difference: text was discussed and signed off together with the components. No feature was done while placeholder text was still in it. Text was part of the work, not the last thing that gets cut when time runs out.

## What it gets you in the end

A new colour might guide the eye a bit better. Clear text means fewer people give up, fewer order twice and fewer call support. Every request that doesn't come in is one nobody has to handle. <!-- PATRICK: back this up or tone it down --> In checkouts and sign-up flows I've seen, people drop off exactly where the text was unclear. Not where the colour was too pale.

So for a lot of form problems you don't need a new colour system that takes weeks to plan and sign off. Often it's enough to look at all the text once. Much cheaper, and you see the result in fewer support requests. If you spend money on nicer colours but none on better text, you're turning the wrong screw.

A button isn't a picture that has to look nice. It's a promise about what happens next. Colour makes the promise visible. The text has to keep it.
