---
title: "Tone as a token: making a product sound like one person"
description: "“Friendly and approachable” helps nobody write an error message. How I break tone down into situations, rules and examples, and test part of it automatically."
date: 2026-12-22
tags: ["UX & Sprache"]
draft: true
social: "“Friendly and approachable” is in almost every tone guide. When you're writing an error message, it helps exactly zero. So I treat tone like colour in a design system: fixed roles, clear rules, one test."
---

Most style guides have a line about how the product should sound. "Friendly, approachable, competent." Everyone nods. Then someone sits in front of an empty message box, the payment just failed, and they wonder: what does "approachable" sound like right now?

The three words aren't wrong. You just can't do anything with them. Nobody would describe a colour palette that way. "Our colours are fresh and modern" is a mood. `--primary` is a value you can use.

We carefully define colours, spacing and corners. Not tone. Everyone writes that by feel, and it shows: the homepage chats with me like a friend, the form talks like a lawyer, and the error message sounds like a government office.

I think you can treat tone the way you treat colour in a design system. Not all the way. But a lot further than most teams do.

## Voice is the typeface, tone is the weight

First, two words that often get mixed up.

**Voice** always stays the same. It's who is speaking. **Tone** changes with the situation. I use the same voice to wish someone a happy birthday and to tell them their car got towed. Hopefully not the same tone.

This site uses one typeface, Geist. Differences come from size and weight. That's how I picture language too: one voice, several weights. A headline can be loud, a caption can't. And you can still tell they belong together.

So if you've only defined the voice, you've picked the font. You still need the sizes.

## A token says what something is for

A good colour token isn't called "light grey", it's called "line". It describes the job, not the look. That works for tone as well. Instead of "friendly" I need names for situations:

| Situation | Rule | What it sounds like |
| --- | --- | --- |
| Asking for something | Say what you want and what it means | "Mind if I count?" |
| Showing where things stand | Give the number, don't judge it | "120 kcal over your budget" |
| Something went well | Name what's new, no applause | "Newly discovered: tempeh" |
| Nothing to see here | Say what's going on and show a way out | "Page not found." plus four ways on |
| Things get sensitive | Reassure right here, not in the small print | "No data stored" |

These are real examples, translated from German. The first is from the consent banner on this site, the fourth from my 404 page. The two in between are from [Teller](/projects/teller), my nutrition app. And the last one is from [alterli](/projects/alterli), my pension calculator.

If you need a new piece of text now, you stop asking "is this friendly enough?". The question becomes "which situation am I in?". That one has an answer. And then there's a rule and an example to hold on to.

## Three products, three tones

Something I noticed while sorting: my own projects sound different from each other, and that's how it should be.

**Teller** talks like someone standing next to you in the kitchen. Short, warm, no judgement. The app has exactly one user, and it's about food. A wrong sentence gets personal fast. So it only mentions what was on the plate, never what was missing. You dismiss tips with "Got it, I know". Not with "Close", and definitely not with "No thanks, I don't want to improve myself".

**alterli** is matter-of-fact. It's about pensions, money, and the fear that neither will be enough. So after the questions you don't get a chart first. You get the main finding in plain language: "Your state pension: about €442 a month." No "Well done!", no "Warning!". Most calculators online want to sell you something next. This one doesn't, and you should be able to hear that.

**The customer portal** I'm working on for an [energy supplier](/projects/kundenportal-versorger) should sound calm and trustworthy. It's about bills and electricity, not entertainment. It's still allowed to be fun, but through the design, not through jokes on your invoice.

One designer, three different tones. "Friendly and approachable" would fit all three. Which is exactly why it's useless as a description.

<!-- PATRICK: A product or project where the tone jumped from page to page (formal and informal mixed, relaxed homepage, stiff form). What did that cause? No names needed. -->

## The list of banned words

Now the part that feels most like a design system: you can test tone. A little, at least.

Teller doesn't do guilt. No food is the problem, it's about amount and combination. That sounds like a resolution you forget after three weeks. So there's an automated test for it. It reads all the tips and looks for words like "bad" or "forbidden". It also looks for miracle claims, sentences that pretend a food will cure you. If it finds something, the text isn't done.

A second test looks for eggs. The user never eats them, so they can't show up anywhere. Not in a recipe, not in a tip, not as an example in an article. Sounds odd, but it's a tone question too. An app that knows me and still suggests scrambled eggs wasn't listening.

And there's a length rule: a tip is 140 characters at most. To me that's the simplest tone token there is. With only 140 characters, you can't lecture anyone. There's no room.

No test in the world can tell you whether a sentence is good. But it can tell you there's a word in there you didn't want. Contrast works the same way: the test doesn't say whether the colour is pretty. It only says whether you can read the text. That's worth a lot, because it's one thing you no longer have to discuss.

## This blog has a list like that, too

There's a working guide for the texts here. At first it said the tone should be relaxed and casual. That wasn't enough. The first drafts are made with AI, and to an AI, casual apparently still leaves room for "deterministic".

My comment was roughly: I can build this, but I'd never explain it like that. Since then the guide spells out what I mean. Short sentences. Tech explained through everyday comparisons. And a small list of words that have to go.

That's the real lesson: everyone reads an adjective differently. Everyone reads an example and a banned word the same way. People and machines alike.

## How I'd start

You don't need a project with its own name and a kickoff. An afternoon is enough for a first version.

Collect twenty texts from your product, right across the board: buttons, errors, empty lists, confirmations, emails. Put them in one document, one below the other, without the screens around them. Then read them out loud. You'll hear straight away where somebody else is talking.

Next, sort them by situation. My guess is five to eight piles, not more. For each pile, pick the best text and write one sentence about why it's good. Those are your tokens. One situation, one rule, one example.

Then the word list. What do you never want to say? Mine has words that judge. A bank's might have words that play things down. Five words is a good start.

Where it lives hardly matters, as long as it's next to the components and not in a slide deck. Besides colours and numbers, Figma can also store text as variables. That's handy for labels that keep coming back. I'd put the rules themselves wherever it says which button is meant for what. Why button texts in particular belong in the design system is something I've [written about before](/en/blog/button-label-wichtiger-als-farbe).

<!-- PATRICK: Have you ever documented copy or tone rules right on the components in Figma? One sentence on what that looked like and whether anyone used it. -->

## Where the comparison ends

It's not a perfect match, of course. I put in a colour and it fits. A sentence is never just put in. It has a context and a length, and the person reading it is having a good day or a bad one.

Language plays a part as well. You're reading the English version of a German text, and it isn't translated word for word. The tone should stay the same, so the words have to change. With a colour that would be absurd: nobody translates yellow.

And you can overdo it. If there's a rule for every half sentence, the product will sound the same everywhere, but like a vending machine. Tokens are the floor you stand on. You still have to do the dancing.

Even so, I'll take a product with five clear rules over one with three nice adjectives. You can apply rules when you're in a hurry. And honestly, when do error messages get written? Always when someone's in a hurry.
