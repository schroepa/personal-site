---
title: "A hundred icons, one grammar"
description: "A utility company brings along around a hundred colourful icons. Why I'm redrawing them all by the same few rules, and what gets lost on the way."
date: 2026-12-25
tags: ["Design Systems"]
draft: true
social: "Around a hundred icons, all colourful, each one fine on its own. Side by side, they all talk at once. Five small rules are enough to make them look like a family and survive dark mode."
---

The utility I'm currently designing a [customer portal](/projects/kundenportal-versorger) for already has icons. Around a hundred of them, in several colours. They're supposed to move into the new portal.

Sadly, just dropping them in doesn't work. I'm adapting them step by step.

## Colour is a problem once the lights go out

A multicoloured icon comes with its colours baked in. On white that looks good, that's what it was drawn for.

But the portal also has a dark mode. And every service, so electricity, gas or water, gets its own colour. Then there are states: active, locked, error. An icon with fixed colours can't keep up with that. You'd have to recolour it for every one of these situations. With a hundred icons, nobody does that voluntarily.

## Five rules

Instead of fixing each icon separately, they all get the same grammar. I didn't make one up, I took the one from Lucide. That's a free icon collection that goes well with shadcn, which the design system is built on. The rules are quickly explained:

- Every icon sits in a box of 24 by 24 pixels.
- The stroke is 2 pixels wide everywhere.
- Ends and corners are round.
- Shapes aren't filled in.
- The colour comes from the text next to it.

The last rule makes the difference. The icon no longer has a colour of its own. It simply takes whatever the text has right now. If the text turns light in dark mode, so does the icon. If a button is locked and its label is pale, the icon is pale too. Nobody has to look after that any more.

## Like letters

I come from graffiti, and there you learn one thing fast: you don't recognise an alphabet by a single letter. You recognise it because the A and the S come from the same hand. Same pressure, same swing, same endings.

It's the same with icons. Each one can be beautifully drawn on its own. Put six of them in a row, and if one has thick strokes, one has thin ones and one is filled in, the row feels restless. It looks thrown together.

That's why I call it a grammar. The rules don't say what an icon should tell you. They make sure all of them speak the same language.

## What gets lost

Colour helps you recognise things. A blue drop is water, instantly. A grey outline of a drop takes a moment longer. And two symbols that used to differ mainly in colour can suddenly look almost the same as lines.

So translating also means redrawing. Just removing the colour often isn't enough. You have to ask which part of the shape carries the meaning and leave out the rest.

<!-- PATRICK: Is there an icon that stopped working as a pure outline and that you had to draw completely differently? Without the client's name, it would make a good example. -->

And where the meaning matters, there should be a word next to it. An icon on its own is almost always a little quiz.

## Don't get too tidy

Every rule needs a human to take a look now and then. A circle and a square of exactly the same width don't look the same size, the circle seems smaller. That's why the O in a typeface may stick out over the line a little. Icons need the same leniency.

My test is simple: put them all in a row and squint. If one jumps out, it's too heavy or too light, whatever the measurements say.

If a new service comes along later, the swimming pool for example, nobody has to work out what its icon should look like. Only what's on it.
