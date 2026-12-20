---
title: "Built backwards: my own site as a design system in Figma"
description: "Usually Figma comes first, then code. I rebuilt my finished site in Figma instead. What came out of it was mostly an honest look at my own code."
date: 2026-12-20
tags: ["Design Systems"]
draft: true
social: "Usually Figma comes first, then code. I flipped it and rebuilt my finished site as a design system in Figma. The main result: a list of things in my code that weren't quite right."
---

This is how it usually goes: you design in Figma first, then you build. Figma is the blueprint, the code is the house.

With my own site it was the other way round. The site came first. Built with Astro and Tailwind, grown over months, with tokens in the CSS and a [style guide](https://github.com/schroepa/personal-site/blob/main/docs/styleguide.md) in the repo that describes what's live. There was no Figma file. Why would there be? I'm my only client.

At some point I decided to rebuild the whole site in Figma anyway. Not as a collection of screenshots, but as a proper design system. With every state, with tokens, with documentation on every component. Backwards, basically: from the house to the blueprint.

That sounds like busywork with no payoff. It was the opposite.

<!-- PATRICK: Why did you actually want this? To show clients, for yourself, as a starting point for the relaunch? One or two honest sentences. -->

## The blueprint follows the house

The most important rule for the rebuild: Figma shows what's in the code. Not what I wish was there. If a colour has a certain name in the CSS, it has exactly that name in Figma. Every Figma variable carries the real CSS variable from my stylesheet as its code name. Click a colour in Figma and you immediately see what it's called in code.

I sorted the variables into groups, a bit like organising a toolbox. At the bottom, the raw colour values, hidden so nobody uses them directly. Above that, the theme with light and dark mode. Then groups for screen sizes (desktop, tablet, phone), typography, spacing, shapes, motion and effects.

The pages in the file follow a simple structure: an introduction, then the foundations like colour, type, space, shape, motion and icons. After that, the building blocks from small to large. First single elements like buttons and tags, then combinations of those, then whole areas like header and footer, and finally complete pages. Every component has its own page with the same frame: variants, light and dark, settings, tokens used, motion, dos and don'ts, and accessibility notes.

<!-- PATRICK: Please check whether these numbers are fine to share: around 19 atoms, 14 molecules, 12 organisms and 10 templates, each for desktop and phone, light and dark. If yes, add them as a sentence. -->

## Rebuilding means measuring

And here's the part I didn't see coming. When you rebuild something, you have to touch every value. Every font size, every spacing, every radius. You can't glance at it and say "looks fine". You have to type in a number.

And that's when you notice what isn't as clean in the code as you thought.

For me, one example was font sizes. In the code they were calculated from a formula, with awkward decimals. You don't see that in the browser. In Figma, suddenly it said: 39.06 pixels. Who's going to remember that? Who's going to say that out loud in a meeting?

So I decided: token values don't get decimals anymore. The type scale is now 12, 13, 16, 20, 25, 31, 39 and 49 pixels. Radii are 4, 6, 8 and 10 pixels, and above that it continues in whole numbers. The difference from the exact formula is under half a pixel. Nobody can see that. But now everybody can read it.

A few values I deliberately didn't round: the icon stroke width of 1.5, the motion curves and the colour values themselves. Rounding those would have visibly changed something. So the rule isn't "round everything", it's "round where nobody sees it but everyone reads it".

## The focus ring that stuck

The second example was smaller, but almost more important to me. In Figma I built every button in its focus state too, meaning how it looks when you jump to it with the keyboard.

That's when I noticed the focus ring was glued right onto the content. No breathing room, the outline basically sat on the text. I'd never consciously seen it in the browser, because I rarely tab through my own site.

That turned into three new tokens: a width for the ring, a gap to the content and a slightly bigger gap for whole list rows. Since then, every focus ring on the site has some air. Without the rebuild I probably wouldn't have noticed for a long time.

## A list of small embarrassments

Besides those big points, a list of small things piled up. Things you overlook day to day, but spot instantly in a cleanly built frame.

On the tool page, a label was cut off because the column was too narrow. The ring around an active selection was clipped on the left. In the mobile header, a title was stuck right against the back link. And on a narrow phone, a footer link wrapped onto two lines when it belonged on one.

None of that is dramatic. But together it's exactly the kind of fuzziness that makes a site feel a bit less serious. And I wouldn't have found any of it by just clicking through the site.

One point went the other way, by the way: a component in Figma differed from the code, and it wasn't clear which version was right. That's a result too. Where blueprint and house disagree, you have to decide what counts.

<!-- PATRICK: Do you remember how the filter tag question ended? If so, one sentence on it. -->

## From rebuild to workshop

The best part came afterwards. Once the file was in place, it wasn't just documentation anymore. It became the place where new things happen.

For my new home page I put several rough layouts side by side in Figma, no colour, just structure. One of them was called "Werkstatt", German for workshop. I kept reworking it in Figma and filled it with real content from the repo. Today that exact home page is live.

Same with the hover animation for list rows: the small glowing dot that slides in and the title that shifts a bit to the side. First tried out as a component in Figma, then built in code. It now runs on the home page, the projects page and the blog.

So now it goes both ways. What's in the code gets mirrored in Figma. What gets tried out in Figma ends up in code. And the style guide in the repo records what's actually live.

## Built with help

Honestly: I wouldn't have done this at this scale on my own. Claude did most of the rebuild through the Figma API. Creating variables, building components with variants, filling the documentation frames. I designed, reviewed, corrected and decided.

What mattered: clear rules that every new session reads again. For example, that nothing may be cut off, neither text nor focus rings. Or that old components aren't deleted for now, even when there are new ones. I've written about how to teach an AI rules like that so they stick using my [utility customer portal](/projects/kundenportal-versorger) as the example.

<!-- PATRICK: Is that split of work accurate? And was there anything the AI did particularly well or badly during the rebuild? -->

## What I'm taking away

If you have a site or product that grew without a Figma file, I can only recommend rebuilding it. Not because you absolutely need a Figma file. But because rebuilding is a very thorough way of checking.

Three things I learned:

- **Rebuilding is an audit.** If you have to type in every value, you'll find every crooked one.
- **The blueprint follows the house, not the wish.** Figma shows what's in the code. Only once that's true can you start trying new things in Figma.
- **Readable numbers are part of the design.** A token you can't say out loud won't get used.

And maybe the most important bit: the rebuild made my site better, not the Figma file. The file was just the tool that finally made me look closely.
