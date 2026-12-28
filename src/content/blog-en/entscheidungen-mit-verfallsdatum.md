---
title: "Best before: seven menu items"
description: "Design decisions often live forever because nobody remembers why they were made. I write down when they expire. Here's how, using one navigation bar."
date: 2026-12-28
tags: ["UX & Sprache"]
draft: true
social: "Milk has a best-before date. Design decisions usually don't. The navigation in my customer portal does: it stays until one of three conditions comes true."
---

Lots of products have that one thing everybody finds odd. Ask about it and you hear: "It's always been like that." Someone decided it once, probably for a good reason. But nobody remembers the reason. And because nobody remembers it, nobody dares to touch it.

Milk tells you how long it keeps. You could print that on decisions as well.

## Bar at the top or bar on the left?

In the [customer portal](/projects/kundenportal-versorger) I'm designing for a regional utility company, the question was the navigation. The obvious choice would have been a bar down the left side, which is what almost every dashboard does. I went for a bar at the top.

I had reasons. People visit a portal like this rarely and briefly. There are only six sections, and they fit next to each other. And the start page gets the full width.

The trouble with these reasons is that they're true today. But the portal is supposed to grow. Electricity, gas and water are meant to be joined at some point by buses, parking and the swimming pool. What then?

## Three conditions on the label

You could spend a long time arguing about what things will look like in three years. Nobody knows.

So I wrote down how we'll notice that the decision has expired. The bar stays at the top until one of these happens:

- There are more than seven sections.
- A section needs a proper submenu.
- People use the portal every day.

Look at that list again next to the reasons. Few sections, short visits: the conditions are simply the reasons turned around. If a reason disappears, we think again. So you don't have to come up with anything new. You just have to be honest about what you're relying on right now.

## A date wouldn't have been enough

"Let's look at it again in a year" sounds similar but is weaker. In a year, maybe nothing has changed and the meeting is a waste of time. Or section number eight turns up in three months, and nobody feels responsible because the review isn't until winter.

A condition speaks up when it's time. But you do have to write it so that you'll recognise it. "When it gets cluttered" is no use, because everyone will feel that on a different day. "More than seven" is something you can count.

## It makes conversations shorter

What I like is what this does to discussions. If you'd rather have a sidebar, you don't have to lose. The answer can be: yes, it may well come, and this is when. "I think" against "I think" turns into a question you can check later.

<!-- PATRICK: Has there been a conversation with the utility company where the three conditions helped you? If so, one or two sentences here, no names. -->

And until then, there's peace. As long as none of it happens, nobody has to reopen the navigation just because it's Monday.

## Keep the exit clear

A label doesn't help much if the rebuild then takes six months. So there's one more part to it: the frame around all pages in the portal is a single component. If the navigation does move to the left one day, that's the one place that changes. Around sixty screens stay as they are.

This isn't worth it for everything. I don't need a label for the colour of a divider. For things that a lot of other things are built on, I do.

Next time you make a bigger decision, try adding one more sentence: "This holds until …" If nothing comes to mind, maybe you don't quite know yet why you decided it that way.
