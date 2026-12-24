---
title: "Tidy your Figma file like an AI is moving in"
description: "An AI builds exactly what your Figma file says, mess included. These are the rules I use so it doesn't have to guess, and why most of them are numbers."
date: 2026-12-24
tags: ["Design Systems"]
draft: true
social: "When your Figma file is unclear, a person asks. An AI guesses, and sounds very sure about it. My rules for a file both of them can build from. Almost all of them are numbers."
---

Imagine lending someone your kitchen. You can tell a friend: the pans are somewhere at the bottom, and that one cupboard sticks. They'll manage. And if they don't, they'll call.

An AI doesn't call. It opens the first cupboard, finds a pot, calls it a pan and starts cooking. The result even looks like food.

That's roughly what happens when an AI has to build from a Figma file only its author understands. I'm currently designing a [customer portal for a regional utility company](/projects/kundenportal-versorger). The deliverable there isn't a presentation, it's the Figma file. A developer will build from it, together with whatever AI they use. In the case study I promised to write the rules down properly one day. Here they are.

## Who's reading this, anyway?

Until now, a Figma file had two kinds of readers. Me, and people who can ask me. That's why you could get away with a surprising amount of mess. "Screen final 3" next to "Screen final new" is fine as long as someone in the room knows which one counts.

The AI is a new reader with three quirks. It mostly reads text and structure: names, descriptions, values, what sits inside what. A person sees at once that the frame lying crooked off to the side is probably an old attempt. The AI sees a frame.

It also remembers nothing. Every session starts from zero. Whatever you explained yesterday is gone today, unless it's written down somewhere.

And it guesses without blushing. If something is missing, you don't get a question. You get a plausible answer in the same tone as everything else.

So the job is pretty clear: everything that normally lives in my head has to move into the file.

## The same words on both sides

It starts with names. The portal's design system is built on shadcn/ui, the same kit the developers use. A button in Figma has its counterpart in code. And colours have the same names in Figma as in code: `primary`, `border` and so on.

That sounds minor. But every name that differs is a spot where someone has to translate. If the colour is called "Brand green standard" in Figma and `primary` in code, a person knows after a week. The AI has to work it out again in every session. And at some point it will kindly add a second colour with almost the same name.

If you take one thing from this post, make it this: sit down with a developer, go through your names once, and make them match.

## Every value says what it's for

A name alone still isn't enough. In the portal, every token has a description. It doesn't say "grey 200", it's a sentence explaining what the thing is meant for.

The border of the input fields shows why that matters. The general border colour there has a contrast of 1.25:1. As a thin divider that's perfectly fine. As the edge of a form field it disappears, and takes the field with it. I've told [the whole story](/en/blog/rahmen-1-25-zu-1) before.

If all you see is the name `border`, you'll use it for anything with an edge. Makes sense, really. Only the sentence next to it says: for dividers, not for fields. A person might get suspicious just by looking. The AI either has the sentence or it doesn't.

That also means no bare values lying around. Spacing, corners, shadows and colours all hang on variables. If the AI finds 13 pixels somewhere, it can't know whether that was a decision or a slipped mouse. It builds 13 pixels.

## A label above every screen

Above every screen in the portal sits a small card. It has the name, the purpose, the status and the decisions that shaped the screen.

It was originally meant for people. You zoom out and still understand what you're looking at. By now it's the thing I'd be least willing to give up when an AI is reading along. A screen only ever shows what's there. It never shows what's missing, or why.

An example: if you don't have a meter to read right now, the portal doesn't show you a "Submit meter reading" button. Not even a grey one. That's a rule. On the screen, though, all you see of it is a gap. Without the sentence on the card, a helpful AI will fill that gap again, because a button like that would be useful there.

Gaps need labels. That goes for new people on the team too, by the way.

## Tidiness, in numbers

Now for the canvas itself. Claude works right inside the Figma file with me. It creates variables, builds components, writes descriptions, cleans up. And what I learned is that it doesn't tidy up on its own.

Screens ended up on top of each other. Spacing was made of empty frames someone had wedged in between. Values were hard-coded. "Please work neatly" does nothing against that. Everyone has their own idea of neat, and an AI's idea is whatever happens to fit.

<!-- PATRICK: ein konkreter Moment, in dem Claude die Arbeitsfläche verwüstet hat. Was lag da übereinander, und wie hast du es gemerkt? Ein, zwei Sätze reichen. -->

What does help is numbers:

- A section has 80 pixels of air inside.
- The card sits 80 pixels above its screen.
- There are 160 pixels between two sections.
- No screen overlaps another. Look for free space before adding one, check again afterwards.
- Spacing only comes from auto layout, never from empty frames.

Whether it's 80 or 100 pixels doesn't matter. What matters is that you can measure it. Nobody can check "enough space". You can check 160, and the AI can even do it itself before it tells you it's done.

It's an old trick, really. In a good kitchen the sign on the wall doesn't say "Please keep clean". It says which board is for meat.

## You should be able to see what's finished

A file grows. There are experiments, dropped ideas, half-finished variants. I find that valuable, because I can browse through it. For someone who has to build from it, it's a minefield.

So every screen has a status, and whatever is finished carries Figma's own "Ready for dev" marker. Old test pages get a tick in their name and a note saying which of their ideas already made it in.

Nothing gets deleted. There's a simple reason: an AI that's allowed to delete will eventually delete the wrong thing. If something looks like a leftover, it gets hidden when in doubt. You can undo that in a second.

And one small thing you only notice when it's too late: slashes in names. On export, Figma turns them into folders. "Invoice/Detail" becomes a folder called "Invoice" with a file called "Detail". So I use hyphens.

## The file that writes itself down

All those names and descriptions end up in a second document. A script reads the Figma file and writes everything into a text file: every colour, every component, every rule. People can read it, and an AI certainly can.

This is when you find out whether you were tidy. If a component has no description, the text file has none either. That leaves a hole, and where there's a hole, someone guesses.

One trap here: some colours in Figma aren't simple references but small calculations, like a colour with its own opacity. A simple script outputs nothing at all for those. No error, just a blank. So it's worth reading through the result once.

The document also has to be rewritten when something changes. I've fixed when that happens: new token, new component, changed colour. Otherwise, two months later, you own a very tidy description of something that no longer exists.

## Rules that still count tomorrow

That leaves the memory problem. I could tell the AI all of these rules again every morning. I don't plan to.

So they live in project notes that every new session reads first. The grid for the canvas, the checklist before each screen, delete nothing. The best time to add a rule is right after something went wrong. Fix the mistake first, then write down the sentence that would have prevented it.

There's a small test for whether a sentence works as a rule: could someone who doesn't know me answer yes or no to whether it was followed? With "nice, airy arrangement" they can't. With "screens never overlap" they can.

## So where does the chaos go?

I admit this all sounds very tidy. While you're designing, it can be the opposite. Variants can lie all over the place and nothing needs a proper name. If you're thinking about section spacing while you sketch, you're not sketching.

The rules are for the part of the file people build from. There's a step in between, and you have to take it on purpose: move it over, name it, describe it, set the status. People used to skip that step and hold a handover meeting instead.

An AI doesn't come to the meeting. That may be the best thing about it. It makes me write down what I would otherwise only have said.

## The five-minute test

If you want to know how your own file is doing, take a screen you consider finished. Give it to an AI without a word of explanation and ask what the screen does, what happens when there's no data, and what colour the edge of the fields is.

Wherever the answer is wrong, your file is missing a sentence. Wherever it's right, your new colleague wouldn't have had to ask anyone on day one either.

They're the one you're really doing it for. The AI just complains sooner. Or rather it doesn't, and that's the whole problem.
