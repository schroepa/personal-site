---
title: "How two drops become one"
description: "In my app, the highlight flows to the next tab like a drop of water. Why the usual trick frayed in Safari, and how the graphics card does it better."
date: 2026-12-24
tags: ["Motion & Shader"]
draft: true
social: "Two drops of water get close, and suddenly there's only one. That's what I wanted for the highlight in my app. The usual trick frayed at the edges in Safari. Here's how it works without any blur."
---

When two drops of water run towards each other on a window, something lovely happens just before they touch. A little neck forms between them, and snap, it's one drop.

That's what the light shape behind the active tab does in [Teller](/projects/teller). Tap the next tab and it flows across, pulling two small drops behind it that briefly melt into it. I covered the springy part in [Springs, not curves](/en/blog/federn-statt-kurven). This one is about the melting.

## The usual trick: mushy first, then sharp

Look it up and you'll find the same recipe almost everywhere. Draw two circles and blur them until their edges overlap. Then push the contrast to the extreme. Anything halfway dark turns fully dark, the rest disappears. The mush in the middle becomes the neck between the drops.

It's clever, like photocopying a photo until only black and white are left. And as with that photocopy, the edges suffer. In Safari the outline looked frayed. The one person who uses Teller has an iPhone, so that was the end of that recipe.

## Every dot asks: how far to the nearest drop?

I put both approaches side by side on a separate test page. The winner was a shader, a small program on the graphics card that decides the colour of every single dot on its own.

The shape never actually gets drawn. Each dot just asks one question: how far am I from the edge of the nearest drop? If it's inside, it gets coloured. If it's outside, it stays empty.

With two drops there are two distances. Normally you take the smaller one, and you get two separate shapes. To make them melt, you blend the two distances whenever they're about the same. And where are they the same? Right in the middle between the drops. That's where the neck appears. Nothing gets blurred, so there's nothing left to fray.

## Three things you only notice while building

- **Close drops get fat.** When two shapes are almost on top of each other, the blending puffs them up. So the softness grows with distance: little when they're close, more when they're further apart.
- **The edge needs air.** The drawing area sticks out 16 pixels beyond the bar. Otherwise the drop gets cut off when it swings outwards.
- **The drop stays home.** It only flows inside its own bar, never across the screen.

## Why go to all this trouble?

For a tab alone it would be overkill. But there's one moment in Teller where the melting means something. A plate is complete when protein, carbs and fat come together. As soon as the third one is picked, three drops in three colours run into each other and become one. That's the whole idea of the app in one short movement.

If a device can't run the shader, there are no drops. The highlight just springs across. If you've turned on "reduce motion", you get a calm fade. Either way you can tell just as well which tab is active.

I skipped the half-good version for older devices. A frayed drop isn't half a drop. It just looks like a bug.
