---
title: "Label your boxes before you move"
description: "Why lists in apps tend to twitch when something new comes in, and how small invisible name tags let everything in my app glide into place instead."
date: 2026-12-28
tags: ["Motion & Shader"]
draft: true
social: "You add one thing and half the page jumps. In my app, everything glides to its new spot instead. The trick: name tags and a quick before-and-after comparison."
---

You tap "Add", and bam, the page looks different. Something new has appeared at the top and everything else has slid down. The button you were about to press is gone. Well, not gone. It's now 80 pixels further down.

That happens in a lot of apps, and mostly we put up with it. I think we notice anyway. It feels as if someone had switched off the light for a second and moved the furniture.

So in [Teller](/projects/teller), my food app, there's a rule: nothing jumps. Easy to say.

## The app forgets everything

The problem lies in how a page like that is made. When something changes, Teller throws away the old view and draws a new one. That's simple and reliable. But the new view knows nothing about the old one. To the browser, the "Lunch" card after redrawing is a complete stranger that happens to look the same as before.

And if you can't recognise something, you can't move it. You can only put it down.

## A label on every box

When you move house, you stick labels on the boxes. "Kitchen", "bathroom", "cables, no idea". Then it doesn't matter who carries them or in what order they arrive.

Teller does exactly that. Every block on the page has a name you can't see. Before redrawing, the app makes a note: who's here, where are they, what do they say? Afterwards it looks again and compares. Only four things can come out of that:

- **The name is new.** The block grows in.
- **The name is missing.** The old block fades out, like a brief ghost.
- **The name is somewhere else.** The block glides from the old spot to the new one.
- **The name is the same but the content isn't.** One fades into the other.

There are no other cases. Nearly everything that happens in the app is some mix of these.

## The gliding is a cheat

The third case is the prettiest, because the block has actually moved already. Right after redrawing, it's sitting in its new place. The app just quickly shifts it back to the old one, before you can see it, and then lets go. A [spring](/en/blog/federn-statt-kurven) pulls it to where it belongs.

This even has a name: FLIP. I didn't invent it, and it's pretty well known among people who build animations. In Teller it just looks after the whole app instead of a single list.

## Build it once, have it everywhere

That's the real win. Normally, with every new feature, you ask yourself: so how does this one move? By then it's usually Friday, and it doesn't move at all.

In Teller the question hardly comes up any more. When a new block is added, it gets compared like all the others. If someone forgot to give it a name, it gets one automatically.

<!-- PATRICK: Was there a moment when the comparison got it wrong, so that something glided between two things that had nothing to do with each other? That would be a nice example here. -->

## Leaving is quicker

One more detail, because you can barely see it. Things leave faster than they arrive. Fading out takes 126 milliseconds, fading over takes 180. If you've just deleted something, you don't want to stand there waving it goodbye.

And if you've switched on "Reduce motion" on your device, you don't get any gliding at all, only gentle fades. Moving surfaces make some people feel sick, and even the nicest spring won't fix that.

Tomorrow, watch what happens in your most-used app when something new comes in at the top. If you have to search for a second to find where you were, somebody didn't label the boxes.
