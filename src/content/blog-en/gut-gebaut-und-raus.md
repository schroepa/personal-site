---
title: "Well built, and still out"
description: "My app Teller had a metal material and a glass tab bar. Both worked fine. Why I flattened them anyway, and why the tokens are set to zero instead of deleted."
date: 2026-12-24
tags: ["Design Systems"]
draft: true
social: "A spot of light that follows your finger. A bar made of glass. All tested, all working. Today it's set to zero in my app, and the app is better for it. On taking things back in a design system."
---

My nutrition app [Teller](/projects/teller) used to have metal in it.

That was the name of the material in the design system. Anything selected got a soft sheen with a bright edge. The main button had a spot of light that followed your finger. On top of that, a floating bar made of glass, with the content showing softly through it.

I thought it was pretty good. It was pretty good. Contrast was tested at the lightest and the darkest point of the gradient, so you could read the text everywhere. Nothing stuttered, nothing was faked.

Today you can't see any of it.

## Moving house gave it away

For the first two days, Teller was built straight in code. Then the layout moved to Figma, and suddenly all the screens were lying side by side.

Everyone knows this from moving house. You hold something in your hands and wonder whether it's coming along. In the old flat it was just there. Now you have to carry it.

With the metal, my honest answer was: it doesn't tell you anything. Teller has a rule that exactly one thing may stand out on each screen, the main button or the next meal. One strong colour is enough for that. The sheen said the same thing again, only louder. And the glass bar drew attention to itself when all it should do is show the way.

So I flattened both. The app got calmer.

## Set to zero, not thrown away

I didn't delete the material, though. The tokens still exist, they're just set to zero. No sheen, no spot of light, no blur.

It's like turning a dimmer all the way down instead of ripping the lamp out of the ceiling. Every component still asks for the value and simply gets zero back. I didn't have to touch each button. And if the app had felt dead without the metal, a few numbers would have brought it back.

For me that's an underrated reason to make effects a token in the first place. We always think about changing them. Being able to switch something off in one place is worth just as much.

There's a catch: a token that sits at zero forever eventually becomes clutter that somebody has to explain. At some point it really does have to go.

<!-- PATRICK: Stehen die Metall-Tokens in Teller immer noch auf null, oder sind sie inzwischen gelöscht? Dann den letzten Absatz anpassen. -->

## "But it was a lot of work" doesn't count

The hard part of taking things back is rarely technical. It's the feeling of throwing something away. And the better it's built, the harder that gets. Bad work falls out by itself. Good work stays, because nobody can find anything wrong with it.

So I ask a different question now. I skip "is it well made?" and go for "would I add this today if it weren't there yet?" For the metal, the answer was no.

It still wasn't wasted. Without the metal, I would only have suspected that the app works better when it's calm. This way I've seen both versions.

A design system that only ever gets additions grows louder every month. Once in a while somebody has to walk through and turn a knob down. Ideally the person who put it there.
