---
title: "Three layers of Figma variables: a token model for services that don't exist yet"
description: "How I organise Figma variables in three layers so a customer portal can take on new services without anyone hunting down and replacing colours."
date: 2026-12-19
tags: ["Design Systems"]
draft: true
social: "Three services today, eight tomorrow. How I organise Figma variables in three layers so a customer portal can grow without anyone hunting down and replacing colours."
---

Picture this: you're designing a customer portal for a utility company. Electricity, gas, water. Three services, three colours, done. Then someone in a meeting says: next year we're adding the swimming pool, buses, parking, mobility and internet.

That's exactly the situation with a portal I'm working on right now. I wrote up the whole story in the [customer portal case study](/projects/kundenportal-versorger) (in German). This post is about one part of it that nobody sees but that holds everything up: how the Figma variables are organised.

Short version: in three layers. Each value points to another one, until there's a real colour at the bottom. Sounds like red tape. It's actually the reason a new service takes an afternoon instead of a rebuild.

## The problem with one big list

Most Figma files I see have one layer. A long list of colours: Green 500, Green 600, Grey 100, Grey 900. Components use them directly. The button takes Green 600, the card takes Grey 100.

That works as long as nothing changes. When the brand colour changes, you go looking for every place Green 600 is used. And then the guessing starts. Was this green on purpose, because it's the main colour? Or just because it looked nice that day? The list doesn't know. It knows colours, not reasons.

With three services you can live with that. With eight you can't.

## Three layers, three questions

So I sort the variables into three collections. Each one answers a different question.

**Bottom: which colours exist?** These are the raw values. Green in every step, grey in every step, red for errors. None of them is used directly in a component. Think of it as the paint shelf in the basement.

**Middle: what is a colour for?** These are the roles. "Primary", "background", "border", "muted text". Each role points to a raw value on the shelf. The names are the same ones shadcn/ui uses in code: `primary`, `background`, `border`. If you open the Figma file after working in the code, there's nothing to look up.

**Top: where exactly is it used?** These are component tokens, but only where a component really needs its own. A button, an input field, a status badge. They point to a role in the middle.

A comparison that helped me: a theatre. At the bottom are the actors. In the middle, the roles in the play. At the top, the individual scene. When an actor drops out, you don't rewrite every scene. You recast the role.

## Why every token needs a description

One rule matters to me almost more than the layers themselves: **every token has a description.** One sentence saying what it's for and what it's not for.

That sounds like busywork. It's actually the part I'd drop last. A name like `border` tells you what a token is. The description tells you when you're allowed to use it.

And the file isn't only read by people. A script pulls out every variable and turns it into a document that an AI can understand too, the AI helping the developer build it. The AI doesn't see the canvas. It only sees text. If the description is missing, it guesses. And an AI that guesses sounds just as sure of itself as one that knows.

## A service is a mode, not an exception

Now for the services. Figma variables can have modes, meaning several values for the same variable. Most people know that from light and dark mode. I use the same thing for services.

Each service gets its own colour mode. The roles stay the same, only what's behind them changes. The role "service accent" points to one colour in the electricity mode and another in the water mode. A component doesn't need to know any of that. It asks for the role and gets the right colour.

<!-- PATRICK: Please check this: do the service modes live in the middle collection (roles)? And is there a role like "service accent", or is it called something else? -->

The rule is: **a new service may use existing colours or add new ones. But always as a mode, never as an exception.** No one-off colour straight in the swimming pool's ticket screen. No "just this once". As soon as there's one exception, there'll soon be ten.

That's the real payoff of the three layers. When the swimming pool arrives next year, I add a mode, connect the roles to colours from the shelf and check the contrast. Every screen that already exists can show up in the new service straight away.

## What still takes manual work for a new service

Of course it doesn't all happen by itself. A mode is quick to set up. But there are three things I check by hand for every new service.

**Contrast gets measured again.** Every time. My rule here is stricter than the standard: after every colour change it gets measured, never copied from the docs. A colour that works fine as an accent on white can fail as text on a tinted surface. The floor is WCAG AA, so 4.5 : 1 for text and 3 : 1 for borders and icons. Docs with an outdated value are worse than no docs, because they fake safety.

**The icons have to play along.** The utility's existing icon set has around a hundred multicoloured icons. I'm bringing them step by step into one consistent drawing style: same stroke width, round ends, no fill, and above all: the colour comes from the text. That sounds cosmetic, but it's the reason an icon automatically has the right colour in every service, light and dark. A multicoloured icon would need its own version for each service. With eight services and two colour schemes, that's sixteen.

**Charts are a special case.** On the dashboard a chart shows consumption, always for one service, with a switch. Nobody reads six lines in one chart. The lead colour is the brand green, and for a utility where green energy matters, a green curve says something too. I'm still agreeing the final chart colours with the client, though. That's one of the places where a token model only makes room. The decision itself stays a design question.

## Where the layers hit their limits

So much for theory. In practice there were three places where things got stuck.

**One token, too many jobs.** The `border` role reached just 1.25 : 1 contrast against the card surface. Fine for a divider, fatal for an input field. The fix was a separate role for field borders that reaches 3 : 1. The lesson: a role describes a job, not a look. If two things look the same but matter differently, they need two roles. The full story is in [1.25 : 1 – when input fields disappear into the background](/en/blog/rahmen-1-25-zu-1).

**Colours with their own opacity.** Some tokens aren't a simple pointer, but a colour with its own transparency. In Figma that looks harmless. But when a script reads the file, a value like that doesn't resolve like the others. A simple script just outputs nothing for it. If you document your variables automatically, check exactly these cases once by hand.

**Font sizes don't have modes.** Text styles in Figma have no modes. A heading can't say "28 pixels on phones, 44 on desktop". My proposal: font sizes hang off number variables in their own collection, with one mode per screen size and rough values like 44, 34 and 28 pixels for the largest step. It's not built yet. It's the part of the system I'm most curious about.

## Nothing is typed in by hand

For the layers to work at all, there's one last strict rule: **not a single value in the file is entered directly.** No colour, no spacing, no radius, no shadow. Everything hangs off a variable. If one is missing, I add it before the component counts as done.

That's tiring. Every time you want to quickly try something, you first have to think about which role it actually is. But that question is the point. If you can't answer it, you don't really know yet what you're designing.

The system now has around 280 tokens and 58 components. That sounds like a lot. But it's only that many because every token has exactly one job.

<!-- PATRICK: A real moment from the project would fit well here. Was there a change (say, a colour from the client) that went especially fast thanks to the layers? -->

## What I took away

Three layers aren't an end in themselves. For a landing page with five colours they'd be overkill. They pay off as soon as one of three things is true: there's more than one colour scheme, variants are coming that you don't know about yet, or someone other than you builds from the file.

For the customer portal all three are true. So the question I ask before every new colour isn't "which green?" anymore, but "which job?". The green follows from that.
