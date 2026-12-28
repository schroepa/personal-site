---
title: "One design, four devices"
description: "Phone, tablet upright, tablet sideways, desktop: instead of drawing every screen four times, I build Figma templates with empty compartments. Here's how."
date: 2026-12-28
tags: ["Design Systems"]
draft: true
social: "Draw every screen four times, for phone, tablet upright, tablet sideways and desktop? Nope. I build Figma templates with empty compartments and just flip the device."
---

Sooner or later every project gets the question: "And what does that look like on a tablet?" So you take the finished phone design, copy it, stretch it and push everything back into place. Then the same again for desktop. And when something changes on the phone, you start all over.

With [Teller](/projects/teller), my food app, I didn't want that. It runs on iPhone, iPad and desktop, and you can turn the iPad sideways too. That makes four versions of every screen. Ten screens would mean forty drawings that all have to agree with each other.

## The cutlery tray

The answer is templates with empty compartments. Figma calls them slots.

Think of a cutlery tray. The frame is fixed, and so are the compartments. What you put in them is up to you. One template in Teller, for example, has a compartment for the header, one for the content and one for a column on the side. The rest is already there: the navigation, the margins, the maximum width.

When I want to design a new screen, I take the template and drop finished building blocks into the compartments.

## A switch for the device

Now for the nice bit. Every template has a setting called "Device" with four values: iPhone, iPad upright, iPad sideways, desktop.

When I flip it, the frame rearranges itself. On the iPhone, the navigation sits at the bottom. On the upright iPad it moves to the top. Sideways it becomes a bar down the side, and on desktop that bar gets a little wider. Whatever is in the compartments stays the same.

So within seconds I can see whether a design holds up everywhere. And I see it while designing, before anything has been built. If a card suddenly looks like a beach towel on desktop, I want to know now.

## Four templates are enough

You could build a separate template for every screen. Then you wouldn't have gained anything, though. Teller has four:

- one for the main pages you reach through the navigation
- one for tasks with several steps, with a spot for the next button
- one for reading, with a narrow column for articles
- one for panels that slide over everything else

The last one has a template inside a template: a main page at the back, the panel in front. On the iPhone it comes up from the bottom, from the iPad upwards it sits in the middle.

So the templates describe what you're doing at that moment: browsing, getting something done, reading, quickly adjusting something. That changes far less often than the content does.

<!-- PATRICK: Was there a screen that didn't fit any of the four templates? What did you do then? -->

## Flipping a switch isn't designing

There's a trap in this. If nothing breaks when you flip the switch, it's tempting to think you're done.

But the switch only shows whether the design fits. It doesn't show whether it makes good use of the space. Building a plate, for example, takes four steps on the iPhone, because only one of them fits on the screen. On desktop you see all the columns side by side. No template gave me that for free. I had to decide it.

The template takes the boring work off my hands. The interesting work is still there.

## Rebuilding gets cheaper too

I do something similar in the [customer portal](/projects/kundenportal-versorger) I'm working on right now. There, the whole frame around the pages is a single component with compartments for header and content. If the navigation ever has to move somewhere else, I change that one component and not sixty screens.

If you want to try it: take three screens from your project and lay them on top of each other. Everything that doesn't move is the frame. Everything else goes in a compartment.
