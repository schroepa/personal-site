---
title: "The next project docs in six questions"
description: "The docs for a customer portal turned into a tool: a small program asks six questions and sets up the next documentation site from the answers."
date: 2026-12-20
tags: ["Design Engineering"]
draft: true
social: "I built a documentation site for a customer portal. Then I noticed almost nothing in it was specific to that project. Now a small program asks six questions and sets up the next one."
---

For the [customer portal of a regional utility company](/projects/kundenportal-versorger), the end result was supposed to be more than a Figma file. Namely a website that answers the staff's questions about the product. What can the portal do? Why is the navigation at the top? What colour is the water division, and why?

I built that site with Astro and Starlight, fully restyled in the look of my own site plus one accent colour from the client. It holds the screens from Figma, a filterable list of decisions and features, and the design system with around 280 tokens and 58 components. Tested like a product: zero accessibility violations according to axe, across 35 pages, light and dark.

And then, in the middle of building, came the moment you often get on projects like this: **almost nothing on this site is actually specific to the project.**

## What really belongs to the client

I looked at what in the docs only applies to this one client. The answer was surprisingly short: one config file, the content, the logo and the images from Figma. That's it.

Everything else, the layout, the components, the styles, the scripts that pull images from Figma, is generic. It would look exactly the same for the next set of docs. Just with a different logo and a different colour.

So I pulled it out. There's now a separate package with components, styles and Figma scripts. Plus a small program you start in the terminal.

## A program that asks questions

The program basically does one thing: it asks questions. What's the client called? Which products are there? Which accent colour? Which language? Which sections should the docs have? And where's the Figma file?

From the answers, it writes the config and creates any files that are still missing. After that you've got the skeleton of a new documentation site and can start right away on the content.

Think of it like a form at the doctor's that you only have to fill in once. Next visit, everything's already there and you only change what's new.

## Two rules that mattered to me

So the program doesn't break more than it helps, it follows two rules.

**It never overwrites content.** It only creates what's missing. If you've already written text, you don't have to worry it'll disappear on the second run.

**It remembers your answers.** Run it again and it suggests your previous answers as defaults. Just hit Enter wherever nothing has changed.

Both sound obvious. But that's exactly what decides whether you use a tool like this a second time or go back to doing it by hand after the first.

<!-- PATRICK: Roughly how long did setting up the second test docs take compared to the first? A rough number would make this point really strong. -->

## Where this is going

A second test documentation site showed it holds up. The goal is a tool that lets me set up docs quickly for every new project, every product and every client. Including clients with several products. At some point it should be published as a package.

What I'm taking away: when you build something for the second time, it's worth pausing for a moment to ask what really belongs to the project. Usually it's less than you think.
