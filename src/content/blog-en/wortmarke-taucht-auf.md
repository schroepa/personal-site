---
title: "A wordmark that surfaces like land from the sea"
description: "At the very bottom of my homepage the water level drops until my name is standing there. How it works, and why it has to be unreadable at first."
date: 2026-12-22
tags: ["Motion & Shader"]
draft: true
social: "Scroll to the very bottom of my homepage: first you only see contour lines, then the water drops and my name surfaces as land. Here's how the trick works, no formulas."
---

Go to my [homepage](/) and scroll all the way down. Slowly. The page lifts like a curtain, and underneath there's a black footer. At the very bottom, something happens: first you only see thin lines drifting around. Then bright patches appear, with a yellow edge for a moment. And then, in huge letters, there's PTRCKSCHRDTR.

On most sites the footer is where the legal notice and the privacy policy live. Nobody looks forward to it. I figured anyone who scrolls that far deserves a little reward.

<!-- PATRICK: Add the demo here. Suggestion: the wordmark in its own box with a "water level" slider from 0 to 100 percent, so people can drag the whole thing back and forth. Based on src/scripts/footerWordmark.ts or the prototype shader-header/footer-wortmarke.html. Until then, the stills from footer-phasen would work too. -->

## The letters are mountains

Every blog post here has a [little map made of contour lines](/en/blog/topografie-header-aus-dem-slug) above it. The wordmark uses the same idea with one trick: there are mountains hidden in the landscape, and they're shaped like letters.

Picture a model made of sand. Gentle hills everywhere, and in the middle someone has piled up my name, higher than everything else. Now you let water in until nothing sticks out. From above, all you see are the lines that show how deep it is underneath.

Then you pull the plug. The water drops. The highest spots come out first, and those are the letters. Just before the water is gone, the hills around them flatten out too. Only the name is left.

The plug is your scrolling. The more of the footer is uncovered, the lower the water. Scroll back and it rises again.

## At first you shouldn't recognise anything

This mattered most to me. If you can read the name from the start, the rest is just an effect. You wait for it to finish. But if you don't know what it's going to be, you look.

So at the beginning the letters aren't just under water, they're also heavily bent. As if you were seeing them through a wave. In the first phase they're blotches, islands, something or other. They only straighten out as the water drops. By the end every edge is clean and nothing wobbles.

A second detail helps. There are two copies of the wordmark, one sharp and one blurred. The soft one is used at the start. That way the letters grow out of the water as round hills, not as a stamp with hard edges. The closer it gets to the end, the more the sharp one takes over.

## A yellow coastline

The lines are grey, the name is almost white. Only where land is just coming out of the water does the edge glow neon yellow. It's the site's only signal colour, and for a moment it has a proper job here: it shows where something is happening.

At the end the yellow goes away again. A wordmark with a permanent yellow edge would be a logo with a halo.

## Why it doesn't feel sticky

The image is tied to your scrolling, but not rigidly. It trails your finger a tiny bit, like a boat on a line. Even if you scroll in jerks, the movement stays soft.

The waves also move when you're not scrolling. Clearly at the start, barely at the end. The more of the name is there, the calmer it gets.

What doesn't happen matters too: the page never holds on to you. Some sites hijack your scrolling until their animation is over. Here you scroll as usual, and the image comes along.

## A footer that's always there

The setup had one catch. The footer doesn't slide in from below. It sits behind the page the whole time and only gets uncovered. To the browser that means it's always in view, even when you're still at the top. So the first version kept drawing non-stop. For nobody.

Now the graphics only get set up when you come close, and drawing only happens while the footer is actually uncovered. If you've reduced motion on your system, or your device can't handle the graphics, you get the finished wordmark as a still image. And if you have the page read to you, you simply hear the name.

## Why at the end and not at the start?

I could have put this at the top, as a grand entrance. I wanted it at the bottom. At the top you want to know who I am and what I do. An animation would only be in your way. At the bottom you've seen everything, and I get to sign it.

Because that's really all it is. In graffiti, the name goes up big on the wall as well. Here it just takes a moment for the water to clear.
