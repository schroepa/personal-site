---
title: "A design system for exactly one user"
description: "Teller has a single user and still a strict design system. Why that isn't overkill, but exactly what a project built with AI actually needs."
date: 2026-12-19
tags: ["Design Systems"]
draft: true
social: "One app, one user, a full design system with tests, Figma variables and five levels of emphasis. Overkill? No. A design system isn't a tool for big teams. It's a memory."
---

There's a line you hear a lot about design systems: they only pay off once your team reaches a certain size. For a small project they're overkill. Build first, tidy up later.

I thought the same for a long time. Then I built [Teller](/projects/teller) (case study in German). A nutrition app for exactly one user. No team, no client, no roadmap meetings. And still Teller has the strictest design system I've ever built. With tests, Figma variables, rules for every colour and documentation that lives right next to the code.

That wasn't a quirk. It was the only way the project could work.

## Who's actually on the team?

The answer is in one number. After four days Teller had 28 threads. Each thread is its own session with Claude, an AI that writes code, builds in Figma and tests. Often several ran at once: one turned Figma screens into code, one wrote knowledge articles, one made images.

Every one of those threads starts without a memory. It doesn't know what the previous thread decided. It doesn't know I don't want red anywhere in the app. It doesn't know why the main button is exactly that colour.

So Teller has only one user. But the team building it is bigger than plenty of agency teams. And it forgets everything every night.

<!-- PATRICK: A line from your agency days would fit here. How big were the teams, and did they have a design system? -->

In a setup like that, a design system isn't a luxury. It's the project's memory. Anything that isn't written down gets reinvented in the next session. Usually a little differently.

## Rule one: give reasons before you build

The most important rule in Teller is a tiring one: **every decision about colour, type and interaction is researched first and written down with its reasoning.** Not "looks good", but: which source says so? Which measurement? Which alternative did I reject, and why?

That takes time. But it has an effect I didn't expect: reasons last longer than decisions.

An example. The colour system has five levels of emphasis. The top one I call the "anchor": exactly one element per screen in the strong accent colour. The main button, or the next open meal. Everything else is calmer. The test for it is old and simple: squint, and exactly one thing should stand out.

The accent colour itself changed completely during the project. First violet, then mint. The rule "one anchor per screen" survived every colour change. No thread had to rethink what gets highlighted. Only what with.

## Rule two: measure, don't feel

In Teller, contrast isn't a feeling, it's a test. An automated test checks every colour pair in the app, light and dark, with two methods: the well-known WCAG standard and a newer method that also takes font size into account. Every new colour pair goes into that test before it shows up anywhere in the app.

Sounds fussy. Until it finds something. When I switched the colours from violet to mint, the test found two pairs just below the line. White on the main button came in at 4.50 : 1, the secondary text colour at 4.48 : 1. You can't see that with the naked eye. Both got a little darker.

Would I have noticed working alone without the test? Honestly: no. And neither would the AI. It would have switched the colours and told me everything looked great. In the same tone it uses when everything really does look great.

## Rule three: no value that's just sitting there

Teller's Figma file doesn't contain a single raw value. Colours, spacing, radii, shadows, font sizes, even animation timing: all variables. In code, the same values have the same names. If a token is missing, it gets created before the component counts as done.

For a one-person project that looks over the top. But look at it from the twentieth thread's point of view. It walks into a file it's never seen and is asked to build a new screen. If it finds a 13-pixel gap, it can't tell whether that was on purpose. If it finds the variable for the gap between cards, it can.

The file is also organised by Atomic Design, quite literally: every component has its own page, sorted into atoms, molecules, organisms and templates. The templates have slots, fixed places for header, content and action. A new screen is a template with components dropped into its slots. One switch shows whether it holds up on iPhone, iPad and desktop.

## How a study becomes a rule

Here's what giving reasons looks like day to day, with a small example. At the start, the input fields in Teller had a grey background. It looked calm and fit the rest.

Then, during some research, a study by the Nielsen Norman Group came up, one of the best-known usability research firms. The short version: grey fields look switched off to a lot of people. You see them and think you can't type anything there right now.

That turned into a rule that's been in the system ever since: **active fields are white with a thin border. Grey is only for the "disabled" state.** The border has to reach at least 3 : 1 contrast, light and dark. And because a rule only helps if it applies everywhere, it doesn't just cover text fields, but also the borders of checkboxes, radio buttons and the track of a switch that's turned off. A variable in Figma, a token in code, with the same name.

The nice part is what happens next. No thread ever has to read that study again. No thread has to wonder whether a field is allowed to be grey. The rule is there, with its source, and every new screen sticks to it. An hour of research turns into a decision that never costs time again.

That's why, to me, a design system is mainly a collection of decisions like that, not a collection of components. The components are just where you get to see the decisions.

## Rule four: be allowed to take things back

A design system for one person has an advantage big systems rarely get: you can take things away without anyone protesting.

For a while Teller had its own material that I called "metal". A soft sheen on selected elements, a spot of light on the main button that followed your finger, and a floating glass tab bar. Cleanly built, with contrast tests on the brightest and darkest spots.

When the layout moved into Figma, I flattened all of it. The tokens still exist, set to zero. It was well made, but it wasn't needed. The app got calmer without it.

For me that might be the most important part of a design system: it makes visible what's in there. And with that, what can go. A system that only grows gets loud.

## Rule five: write down what the app doesn't do

The last rule sounds odd for a design system, but it was as much work as all the others: a list of things Teller never does.

No red. No streaks, meaning no counters for "this many days in a row". No suggestion to eat less. No made-up values. Every point has a reason, most of them from research into motivation and eating habits. And every point matters as much as a feature, because it shapes the app just as much.

With AI in particular, you need that list. An AI asked to extend a nutrition app likes to reach for what's normal in nutrition apps. A red bar when you're over your target. A flame icon for seven days in a row. Without a written-down no, that creeps in sooner or later, with a friendly explanation. With the list, it never comes up.

## But one user? Really?

The obvious question: wouldn't it have been fine without? The user would never have noticed the difference between 4.48 and 4.50.

Maybe. But I think the question starts from the wrong picture. A design system isn't a product for the user. She never sees it. It's a tool for everyone who builds the app. And in Teller's case there were a lot of them, even if only one was human.

So the question isn't "how many people use this?" but "how many people build on it without knowing about each other?". If you work with AI, that number gets big faster than you'd think.

<!-- PATRICK: How did the user react to the app? A sentence or a small scene would ground this section. No name, if she should stay anonymous. -->

## What I took away

Design systems don't pay off at a certain team size. They pay off the moment someone keeps building your project who wasn't there when you made the decisions. That can be a new colleague. It can be you in three months. Or an AI session that started five minutes ago.

With Teller that was true from day one. So the system existed from day one. Not as a library with a hundred components, but as a handful of strict rules that every new session reads first. One good rule replaces a hundred questions. And it doesn't forget anything overnight.
