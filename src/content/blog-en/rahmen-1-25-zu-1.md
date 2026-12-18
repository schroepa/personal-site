---
title: "1.25 : 1 – when input fields vanish into the background"
description: "A border that's perfect for dividers makes form fields invisible. Why inputs need their own border colour and what WCAG 1.4.11 has to say about it."
date: 2026-12-18
tags: ["UX & Sprache"]
draft: true
social: "1.25 : 1. That was the contrast between my input borders and the card behind them. Great for a divider, invisible for a field. Why one token can't do every job."
---

Some numbers stick. One of mine is 1.25 : 1. That's the contrast the general border colour reached against the card surface in the design system of a customer portal I'm working on for a regional utility company. For a divider between two list items, totally fine. For an input field, a disaster.

A field whose border you can't see is a field you can't find. You see a label, below it a faint greyish hint of a box, and you wonder whether you're supposed to click in there. Some people click. Some scroll on. Some pick up the phone.

The interesting part isn't that this happens. It's why.

## One token, two jobs

The portal is built on shadcn/ui. Tokens are named the same in Figma as in code: `primary`, `muted`, `border`. That's deliberate, so handoff isn't translation but comparison. I still think it's the right call.

But `border` is a dangerously general name. In shadcn this one token colours everything that's sort of an edge: dividers, table rows, cards, popovers and, yes, input fields. One token, lots of jobs. And those jobs have different requirements.

A divider is decoration. It structures things, but if you can't see it, nothing bad happens. The white space around it usually does the heavy lifting anyway. A subtle edge is even better here, because it keeps the surface calm.

An input border is information. It says: here's a thing you can do something with. It marks the click target and shows where your text will go. When it disappears, the field disappears.

Draw both with the same colour and you have to choose: either your dividers get too loud, or your fields get too quiet. Mine got quiet.

## What the standard says

WCAG is refreshingly clear here. Text needs 4.5 : 1. For everything else you need to recognise in order to operate an interface, WCAG 2.1 added success criterion 1.4.11, "Non-text Contrast": 3 : 1 against adjacent colours. That covers icons, focus rings, checkboxes and the visual cues that tell you something is a control.

There's a subtlety that often gets lost: 1.4.11 doesn't strictly require a border. If a field stands out some other way, say a fill with enough contrast to the background, the border can stay subtle. But then the fill has to hit 3 : 1. Something has to. In my case, nothing did: field and card shared the same surface, and the border came in at 1.25.

By the way, 3 : 1 is a floor, not a target. Nobody has ever said, "That field is too easy to see."

## Grey isn't the answer

The reflex now would be: give the field a grey fill so it stands out. I'd already made that mistake in another project. In Teller, a nutrition app I built for exactly one user, input fields started out with a grey fill.

The Nielsen Norman Group looked at how people read grey fields: many assume they're disabled. In everyday interfaces grey means "not available right now". So a field that's supposed to look usable must not look like that.

Since then Teller has a simple rule: active fields are white with a 1px border. Grey is reserved for the disabled state. And the border hits at least 3 : 1, in light and dark mode. The rule doesn't just apply to text inputs, but also to checkbox and radio borders and the track of a switch that's off. It lives in Figma as a variable and in code as a token.

For me that's the real lesson: a research finding only becomes useful once it turns into a rule in the system. Otherwise it depends on someone remembering it every time a new form gets built.

## The fix: a token of its own

For the customer portal that means form fields get their own border colour. Not recolouring `border` everywhere, but an extra token just for controls that reaches 3 : 1 against the card surface. Dividers stay subtle, fields become visible. Every job gets its own value.

To be honest: that's next on the list for the portal, it isn't built yet. I'm writing about it anyway, because the path there teaches more than the result.

<!-- PATRICK: Update with the portal's current state if the field border has shipped (token name, measured value light/dark). -->

In practice it's a small extension that fits the system's principle nicely: extend, don't deviate. Shadcn even has `border` and `input` as separate variables already. They often point to the same value because that's how the default theme ships. That's exactly where it pays to take a closer look.

## Dark mode does its own maths

A border that reaches 3 : 1 in light mode is nowhere near guaranteed to do so in dark mode. Steps between dark greys feel different to the eye than steps between light ones, and the WCAG contrast formula reflects that. A border that looks solid on white can almost vanish on charcoal, even though the token says it's "the same" step.

That's why I now design dark mode from day one, mobile first in the customer portal, instead of patching it in at the end. And that's why the Teller rule explicitly says "light and dark". A token has two values, so there are two measurements. Do only one and you've checked half.

## Focus is a second border

Once you start paying attention to borders, you spot the next one: the focus ring. If you tab through a form with a keyboard, the focus ring is the only way to see which field is active. It falls under 1.4.11 too, and it has to stand out against whatever it sits on.

The same mistake hides here in a different shape. If the focus ring is just a slightly darker version of the field border, you can barely tell "field" from "focused field". On this site, focus has its own tokens for width and offset, so the ring doesn't hug the edge of the element but shows up as its own ring with a bit of air around it. A focus ring that looks like a thicker border isn't a focus ring.

## Same principle, different element

The customer portal has a related rule that seems to have nothing to do with forms at first: status badges are filled. Not subtly outlined, not pastel. A status you have to look for isn't a status.

The idea is the same as with the field border. Some elements are there to keep the surface calm, others are there to tell you something. The first kind can be quiet. The second can't. Cards in the portal are borderless, depth comes from shadows. Borders only appear where accessibility demands them. And there they have to actually be visible.

## A quick checklist

If you want to check whether your own system has the same problem:

1. Find every place where a border is the only edge of a control: text inputs, selects, checkboxes, radios, switches in the off state.
2. Measure the border against the surface the control actually sits on, in both colour modes.
3. If it's below 3 : 1 and the fill doesn't stand out either, the control gets its own token.
4. Check that your disabled fields look clearly different from active ones. And that your active ones don't accidentally look disabled.
5. Write the value into the token description, but measure again with every change.

## Measure, don't copy

Why doesn't this get caught earlier? Because contrast values tend to get measured once and then copied. Into the docs, into the token description, into the style guide. Then someone nudges the card background by two percent lightness, and the value in the docs is wrong. Nobody notices, because the docs say everything is fine.

My rule for this is stricter than the standard: after every colour change, contrast gets measured again. Never taken from the docs. Docs with an outdated value are worse than no docs, because they fake certainty.

Measuring isn't a big deal. Chrome DevTools show the contrast ratio right in the colour picker, Figma has plugins for it, and if your tokens live in code you can even automate it: read border and surface from the tokens, compute the ratio, fail the build below 3 : 1. The effort is small. It only gets expensive when you skip it and the problem shows up in a test with real people, or never at all.

And measure against the surface the element actually sits on. Not the page background if the field lives on a card. The 1.25 : 1 in the portal was against the card surface. Against the page background it might have looked different, but there's no form sitting there.

## Why this is a UX topic, not a colour topic

You could file this text under "colour". I see it more as a question of how readable an interface is. A form is a conversation: the system asks, a person answers. If you can't tell where the answer goes, the conversation fails before it starts. No label, however good, and no helper text, however friendly, saves a field nobody can find.

<!-- PATRICK: Your own observation from a test or conversation where someone missed a field, if you have one. Otherwise cut this paragraph. -->

The 1.25 : 1 taught me something else too: tokens with general names are convenient until two jobs that have nothing in common end up under one name. Then an extra token isn't sprawl, it's honesty. It says: this is a different job.
