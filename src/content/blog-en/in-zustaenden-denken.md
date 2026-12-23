---
title: "A screen is just a photo: learning to think in states"
description: "A design shows one moment, a product is made of hundreds. Why I write down the states before I draw anything, and how you can practise doing the same."
date: 2026-12-23
tags: ["Design Engineering"]
draft: true
social: "A screen is a photo of a product that's in the middle of moving. In my head, my blog overview is one screen. When I counted, it was seven. Why I write down states first and draw second."
---

Imagine someone has to rebuild a traffic light and all you give them is a photo. Nice photo, good light, the signal is green. Everything's there: the housing, the three lamps, even the sticker on the pole.

What's missing is the traffic light. That red exists. That green is followed by yellow and not straight by red. That it might just blink at night. From that photo you can build a very pretty sign that glows green forever.

That's what a lot of design handovers look like. A stack of photos, all taken in perfect weather.

## The one moment when everything fits

When I draw a screen in Figma, I automatically pick the best-looking moment. Three items in the list, short names, the bill is paid, the connection is fine. There's no bad intent. It's simply the moment when the layout looks its best.

Hardly anyone ever gets to see it. The real list has zero items, or two hundred. The name is four times as long. And at the exact moment you tap "Save", the train goes into a tunnel.

Somebody designs those other moments too. It's just not me, it's whoever builds the thing. Usually under time pressure, and without us ever having talked about it. Then you're sitting in the review, wondering why there's one naked sentence in black on white.

<!-- PATRICK: Can you think of a real moment when a state turned up in a review that nobody had drawn? One or two sentences would fit well here. -->

## What a state actually is

It sounds technical. It isn't. A state is the answer to the question: what's going on right now?

A door is open, closed or locked. That's three states. Each one comes with things you can do: you can close an open door, but you can't lock it. If you only draw the closed door, you've left out two thirds. And the key.

Interfaces work the same way. There's a handful of situations, and there are paths between them. A screen is the picture you see in one of them. So the picture comes last. First you need to know which situations exist at all.

## One button is five buttons

The smallest part shows it best. The button in [Teller](/projects/teller), my nutrition app, has five states: default, pressed, focused, disabled, loading. Times four variants. That's twenty pictures for a rectangle with some text in it.

Sounds over the top, but that's the easy part. Those five are on every checklist, and Figma has variants for them. The more interesting states are the ones no tool suggests, because they depend on the product.

An example: when you open a logged meal in Teller, there's no "Save" button. It only turns up once you've changed something. So the meal has two states, "unchanged" and "changed", and the button belongs to just one of them.

On a screen, that's invisible. The button is either there or it isn't. That its appearance is the whole idea isn't in either picture.

## How many pictures is my blog overview?

I went and counted on this very site. The [blog overview](/en/blog) is nothing wild: tiles at the top, a list with a search below. In my head that was one screen. In reality it's at least these situations:

- **Freshly opened:** all topics, the first twelve posts, a button for the rest.
- **Topic picked:** one tile is active, the list is shorter.
- **Searching:** the heading now says "Results", there's a count next to it and a button to clear.
- **Topic and search together:** works too, and you need to be able to undo both.
- **Nothing found:** one sentence and a button back to all posts.
- **Everything expanded:** the button for the rest is gone, because there is no rest.
- **No JavaScript:** search and filters disappear, and the whole list is just there.

Seven situations for one list. And nothing has even broken yet.

The most interesting question sits between those lines, though. What happens if I pick a topic, read a post and then go back? On my site the selection is stored in the page address. So you can also send it to someone, and they'll see the same filtered list. That question would never have come up on a screen. It only comes up when you think about paths.

## The list first, then the picture

So this is how I work now: before I draw anything, I write down everything that could be going on. As a plain list, no Figma.

For the customer portal I'm currently designing for an [energy supplier](/projects/kundenportal-versorger), there's a fixed checklist. Its longest section is called "States": normal, empty, very full, loading, error, success. A widget only counts as done once all of them are drawn.

"Very full" is my favourite, because it gets forgotten so easily. Some of the portal's customers are households with one electricity contract. Others are housing companies with hundreds. If you only draw the household, you build a view with tiles. But a hundred tiles that all say "Electricity" aren't an overview anymore. So you can switch between cards and a list, and there's search and filtering on top.

This is where states change the design. It's not about quickly sketching the ugly cases at the end. If you write them down early enough, you build a different layout.

## Things that must never happen

There's a second list, and I find it almost more useful: which situations should never exist?

A door that's open and locked at the same time is a broken door. Interfaces do this constantly. The spinner is spinning while the error message is already showing underneath. The button says "Saved", but there's no connection. Two things that contradict each other are visible together, because nobody said they rule each other out.

A few bans like that from my own projects:

- In Teller, you can only log a plate once all three parts are on it. If one is missing, it shows up as an open item, and tapping it takes you right there.
- In the customer portal, there's no "Submit meter reading" button when there's nothing to submit. Not even a grey one.
- In [ProMan](/projects/proman), my project management tool, a task can't be done while it still has open subtasks.

Each of those sentences saves at least one error message. And none of them can be shown on a single screen. You have to write them down.

## Motion lives between the states

If you think in photos, you're always late to animation. It's the question at the end: should this fly in or something?

If you think in states, you already have the animation. It's the way from one to the next. A new item grows in, a deleted one fades out, a moved one glides into place. In Teller that's a fixed rule for everything that changes. Motion is there to explain what just happened. But for that you need to know where something comes from and where it's going.

And sometimes the bug is hiding in exactly that in-between. On my new homepage, a word in long titles jumped to the next line as soon as you hovered over it. Both pictures, before and after, looked great on their own. The story is in [My new homepage was already online](/en/blog/startseite-als-prototyp).

## How to practise

I think this is habit more than talent. A few things that help me:

**Ask "and before that?".** For every screen. How did I get here, and what was on screen one second ago? Usually a loading state or an empty start comes to mind right away.

**Draw boxes and arrows before you draw screens.** Paper is fine. Every box is a situation, every arrow is something a person does or something that happens by itself. A box with no arrow leading out is a dead end. You'll find those in five minutes.

**Pick an app and count.** Take anything on your phone, a shopping list or the alarm clock, and write down every state a single screen can be in. With the alarm you'll quickly get to ten. Off, on, ringing, snoozing, weekdays only.

**Overfill things on purpose.** The longest name you can think of. Two hundred items. Nothing at all. If the layout survives that, it'll survive the pretty moment too.

**Open the browser.** In real code, states aren't hidden. They're right there, and they have names. I wrote about why that helps me so much in [Nie wieder ohne DevTools](/blog/nie-wieder-ohne-devtools) (German only, sorry).

## And Figma?

Figma isn't to blame. You can set up variants, connect prototypes and switch variables. But the canvas is, well, a canvas with pictures on it, and it invites you to put the next picture beside the last one.

What helps me is keeping the states right next to the screen, not on a separate page that nobody ever opens. With names on them, using the words that are used in the code. If the developer calls it `loading` and I call it "Skeleton new v3", we're talking past each other for no reason.

And sometimes the more honest route is to just build a small part. A list with search, filter and an empty state is quicker to try out in a browser than in fourteen connected frames.

## Not everything needs twenty pictures

Don't get me wrong: I don't draw every state of everything. That would be busywork nobody reads. For a lot of things one sentence will do. "While loading, the old list stays and fades a little" is a finished design, no picture needed.

What matters is that someone made the decision. Someone who cares about design, and not at 5 pm on a Friday because there was nobody around to ask.

The photo of the traffic light is still pretty, after all. You should just add a note that it can also turn red.
