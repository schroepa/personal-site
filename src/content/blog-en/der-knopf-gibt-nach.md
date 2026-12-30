---
title: "The button gives way"
description: "You can't press a sheet of glass. Why buttons in Teller give way anyway, what the iPhone needs for it, and where this site still cheats."
date: 2026-12-30
tags: ["Motion & Shader"]
draft: true
social: "You press on a sheet of glass and nothing gives. That a button still feels like a button is pure illusion. A very small, very fast one."
---

Press a light switch. It moves, it clicks, and your finger knows before the light is on.

Now press your phone. It's just glass. It doesn't give, it doesn't click, and your finger knows nothing at all. The screen has to show you whether the tap got through.

## The little gap after the tap

There's always a moment between "I tapped" and "something happened". Sometimes it's tiny, sometimes something has to load first. If nothing happens in that moment, you tap again. And now you've logged two lunches.

So in [Teller](/projects/teller), my food app, buttons give way immediately. They get a tiny bit smaller when you press them, as if they were sinking backwards. Let go and they come back. That doesn't mean "done" yet. It just means: got you.

## Fast, and no wobble

For the movement, Teller uses a [spring](/en/blog/federn-statt-kurven), the fastest of five. It takes 250 milliseconds and doesn't bounce.

Leaving out the bounce mattered to me. A button that wobbles like jelly after every tap is funny the first time. The twentieth time that day, you want to hold it still. Things you touch all the time shouldn't make a fuss.

How far a button gives is defined in one single place in the design system. A test makes sure nobody enters their own number for an individual button. Otherwise each one feels slightly different, and you notice without being able to say what's off.

## The iPhone needs a special invitation

On the iPhone that's not enough. The browser does know when a button is pressed, in CSS that's called `:active`. But on the iPhone it only gets through once the page has said that it cares about touches. The fix is a line that does nothing:

```js
document.addEventListener("touchstart", () => {}, { passive: true })
```

I also turned off the grey flash the browser shows on every tap by default. But you only get to do that if you have something better. Turn it off without a replacement and you've swapped the light switch for a wall.

<!-- PATRICK: Quick check on the iPhone: is this still needed on current iOS? And do you remember when you noticed it? -->

## Where I still cheat

On this very site, sadly, it's less pretty. In the [Gradient Studio](/en/tools/gradient-generator), the most important buttons only fade when you press them. The others do nothing at all when pressed, they only react when the mouse passes over them. And nobody brings a mouse to their phone.

It's a classic mistake: you design on a computer, build a nice hover state and forget about pressing. Yet pressing is the one moment everybody gets, whatever device they're on.

Try it on yours: put your finger on a button and leave it there. Does the button look different now? If it doesn't, your finger knows nothing.
