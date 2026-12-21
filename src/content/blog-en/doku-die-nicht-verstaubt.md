---
title: "Why design system docs gather dust, and how mine doesn't"
description: "Docs don't go stale because nobody reads them. They go stale because they're kept apart from the code. The one rule that keeps my style guide current."
date: 2026-12-21
tags: ["Design Systems"]
draft: true
social: "Design system docs don't gather dust because nobody reads them. They gather dust because they live apart from the code. My rule: change the design, change the style guide in the same step. Otherwise it's not done."
---

Every design system ends up with documentation. And almost every set of docs ends up in the same state: half of it is still true, a quarter was once planned, and nobody knows whether the rest was ever the case. From then on, nobody reads it. And because nobody reads it, nobody maintains it either. A loop that closes fast.

The usual explanation: people just don't read docs. I think that's the wrong way round. People don't read docs they don't trust. And they don't trust them because they've been caught out by an outdated value before.

<!-- PATRICK: An experience with outdated docs from a team or client project, no names. What happened, what did it cost? -->

## The real problem: docs live somewhere else

Most docs go stale for a simple reason. They live in a different place from the thing they describe. The code is in the repository, the docs are in a wiki, in Notion, on a separate docs site, or on a Figma page called "Read me".

That means every change has to happen in two places. Once in the code, which gets reviewed and shipped. And once in the docs, which get done … at some point. When there's time. There's never time.

That's not a character flaw of the people on the team. It's a flaw in the process. If the second step is optional, it gets dropped as soon as things get tight. And things always get tight.

## Docs that may only say what's live

This site has a style guide. A single file in the repository, `docs/styleguide.md`, a good 560 lines. It describes colours, type sizes, spacing, motion, components and navigation. Nothing special so far.

What's special is the rule that's applied to all work on this site since 10 December. It's in the project rules file and, in short, says: the style guide describes the live state of the site, not wishes. Every change to design, tokens, type, colour, layout, components, motion or navigation updates the style guide in the same pull request.

In the same pull request. That's the whole trick. Not "afterwards", not "next sprint", not "when we tidy up". A design change isn't done until the style guide is right. Just like it isn't done until the code runs.

To be honest: the rule exists because things weren't like that before. The pull request that introduced it was called "bring the style guide up to the live state". It first had to reconcile the style guide with reality. Since then the file has been touched around twenty times, each time together with the change it describes.

## Wishes get their own corner

A second reason docs become unreliable: they mix what is with what should be. "Buttons have an 8-pixel radius" sits right next to "Buttons are getting a new hover animation". Reading that, you can't tell which part has actually been built.

The style guide for this site has its own section for that: the roadmap. Everything planned but not yet built lives only there. Once something ships, it moves into the regular sections and disappears from the roadmap. So every line outside the roadmap makes a promise: this is how it is. Now. Live.

Sounds like bureaucracy. But it's what builds trust. If you find a value in the style guide, you can use it without checking the code.

## Values have to be right, not roughly right

The third ingredient is the least comfortable: values in the style guide have to match the code exactly. Not "about 250 milliseconds", but exactly the duration in the token. Not "a warm grey", but the colour value.

I described how quickly this goes wrong in a piece about [borders in a customer portal](/en/blog/rahmen-1-25-zu-1): a contrast value gets measured once and written into the docs. Then someone changes the background by two percent, and nobody notices that the value is no longer true. So my rule is: contrast gets re-measured after every colour change, never copied from the docs. Docs with a wrong value are worse than none, because they fake certainty.

And so you can see how fresh it all is, the top of the style guide carries a date and the code state it refers to. If the date is three months old, you know where you stand.

## The Teller trick: nothing is done without an explanation

In [Teller](/projects/teller), my nutrition app, I applied the same idea to the user side. There the rule is: every new feature comes with a short article and a first-time hint. Without both, it doesn't count as done.

Same logic, different outfit. The explanation isn't an afterthought, it's part of the feature. Whoever builds the feature writes the article in the same step, because that's when they know best what they built. Three weeks later they'd have to figure it out again.

On top of that, Teller has automated checks I call "guards". They measure every colour pair for contrast, for example, and check grids and focus rings. Whatever a guard checks can't go stale in the docs, because the build turns red the moment it stops being true. That's the best kind of documentation: the kind that checks itself.

## When an AI is reading along

There's one more reason this has become so important to me, and it's fairly new. This site, and Teller too, were built largely with Claude Code, a coding agent. And that agent reads the docs. Every time. Literally.

A person who finds an outdated value in the docs might get suspicious. They check the code, ask the team, notice something's off. An agent doesn't necessarily do that. It takes the value and keeps building with it, friendly and convinced. There's a line in the Teller case study I think about a lot since: an AI phrases mistakes in the same tone as successes.

That means outdated docs used to be annoying. With an agent on the team they're dangerous. They don't just cause confusion, they produce new code that rests on a wrong assumption.

That's why the style guide rule isn't in a wiki, but in the file the agent reads first for every task. So it doesn't just get the docs, it also gets the duty to keep them up to date. And because it takes that literally, it sticks to it more reliably than most people, me included. Every design change ends with a check: does the style guide still match the code? Only then is the work done.

That's a nice reversal. For a long time, docs were something people wrote for people and then forgot. Now they're also instructions for a tool that forgets nothing, but also questions nothing. All the more reason they should say what's actually true.

## What it costs

I won't pretend this is free. Every design change takes a few minutes longer. You have to find the right spot in the style guide, update the value, bump the date at the top. For small changes that sometimes feels like overkill.

But the maths still works out. Those few minutes happen exactly when the change is already in your head. Updating the same docs three months later in a big clean-up day takes hours just to work out what changed at all. And usually that clean-up day never comes.

It also helps that the docs are a plain text file in the same repository. No logging into a second tool, no copying between windows. The code change and the docs change show up in the same list when someone reviews the pull request. If one is missing, it stands out.

<!-- PATRICK: How do you handle this in client projects? Can the rule be enforced there, or do the docs inevitably live somewhere else? -->

## The point in one sentence

Docs don't gather dust because they're boring. They gather dust because maintaining them is a separate step you can skip. Don't make it a separate step, make it part of "done". Then they stay fresh, and people start reading them again.
