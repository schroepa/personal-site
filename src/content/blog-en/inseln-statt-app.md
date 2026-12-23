---
title: "My site stays asleep until you need it"
description: "Almost everything on this site is finished text. Only two small parts wake up. Why that's less of a tech question and much more of a design decision."
date: 2026-12-23
tags: ["Design Engineering"]
draft: true
social: "On this blog post, exactly two things are a small app: the search and the light/dark switch. The rest is finished text. Which part of a page has to be awake is a design question, not a tech one."
---

Think of this post as a piece of furniture for a second. Headline, text, a few links. It stands there and doesn't have to do anything except be readable. Like a bookshelf.

Up in the corner, though, there are two things that do something: the search and the switch for light and dark. Those are more like lamps. They need power.

Plenty of websites wire up the entire shelf anyway. Every headline, every paragraph, every link gets touched by a program again when the page opens, even though none of it ever changes. You can feel it, too: the page looks finished, but scrolling stutters and your first click goes nowhere.

This site is built with Astro, and Astro does it the other way round. By default, everything is off. If a part wants power, you have to order it individually. Those parts are called "islands", because they sit in a sea of finished text.

People mostly talk about this as technology. I think it's mainly a design question.

## The question behind the island

The moment you create an island, you have to answer two questions. Does this part need to do anything at all? And if so, from when?

The first one sounds trivial. But try asking it about every single part of a page in a real project. The carousel, does it have to? The fold-out menu with three items? The number that counts up as you scroll past?

Often the honest answer is: it could just sit there. And then you haven't solved a technical problem, you've dropped a component nobody needed.

The second question is even better. What it's really asking is: what matters on this page, and what can wait? That's hierarchy. You're just setting it with time and not with type sizes.

## What's awake here and what isn't

A normal blog post on my site has exactly two of these islands. The search and the switch. Both wait until the browser has finished the important stuff and has nothing to do. Only then do they get their power.

That order is on purpose. If you open a post, you want to read. Nobody comes here and hunts for the dark mode switch in the first half second.

The [Gradient Studio](/en/tools/gradient-generator) is the opposite. It's a tool for building colour gradients. Almost the whole page is one big island, and it starts immediately. That order is on purpose as well: if you land there, you want to play with sliders. A nice text about sliders won't help.

Same site, same menu, two completely different answers. So you can't make a website "fast" or "interactive" as a whole. You decide it corner by corner.

In [alterli](/projects/alterli), my pension calculator, the border is even clearer. The pages that explain what it is are finished text. Only when you open the questionnaire do you step onto the one island where the maths happens.

## Not everything that moves is an island

You might say: hang on, things are moving on your site all the time. The lines above the post, the grid on the homepage, the name in the footer.

True. But those aren't islands. They're small scripts that lay themselves over a finished picture. The one for the grid, for example, comes down the wire at less than five kilobytes. If it never starts, you simply see normal lines. I described the rule behind that in [Motion that doesn't annoy](/en/blog/bewegung-die-nicht-nervt): the still image first, then the movement.

The two islands are different. And this is where it gets a little embarrassing.

## What a switch weighs

The search and the switch are built with React. That's a construction kit for interfaces, and it's handy when a lot is going on at once. But the kit always comes as a whole. I measured it: for the two islands together, your browser loads around 90 kilobytes, already compressed. A good 55 of those are just the kit.

The switch itself weighs one or two kilobytes. The rest is toolbox.

For the search, I'm fine with that. It has its own window, filters as you type, works with the arrow keys and has to work with a screen reader too. For a switch that flips between two states it would be absurd. It's only on board because the bus is running anyway.

That's the honest thing about islands: you see the price. On a site that's one big app, a switch like this disappears in the total. Here it's a separate line on the bill, and I can ask myself whether it's worth it.

My verdict: as long as the search is there, yes. If the search ever goes or gets slimmer, the switch will have to find its way home without the bus.

## The button that's there but doesn't work yet

Islands have a catch that the technical articles rarely mention. There's a moment when you can already see the button, but it's still asleep.

The text "Suche ⌘K" ("Suche" is German for search) is at the top of my site from the very start, because it's part of the finished page. It only wakes up later. If you click in the gap between, you get: nothing. No message, no spinner. The click is gone.

On a fast computer that gap is so short you won't hit it. On an old phone with a bad connection it can last longer. And that's exactly where people are already impatient.

It's a state I've never seen in any Figma layout: "visible, but not ready yet". Yet it belongs in the design as soon as you work with islands. There are a few options:

- **Show it later.** The button only appears once it works. That's what I do with the search on phones. Honest, but something pops up where there was nothing before.
- **Work without power.** The button is really a link to a normal page. If it's awake, it opens the fancy window. If it's still asleep, you get the simple version.
- **Live with it.** For things nobody needs in the first second, that's fine. The light and dark switch, for example.

I like the second one best. With the desktop search, to be honest, I'm still at the third. A link to the blog overview, which has its own search, would be the next step there.

## The light has to be on before you walk in

One detail shows nicely why you have to think about the order yourself and can't leave it to the kit.

The switch for light and dark is welcome to wake up late. The decision whether the page is light or dark is not. Otherwise a white page shines in your face at one in the morning, and a second later it turns black.

So I keep the two apart. A few lines at the very start of the page check what you picked last time, or what your device is set to, and set the colours before anything is visible. The button for switching follows in its own good time.

In the design, that's one component. In time, it's two: one that has to be there immediately and one that can wait. Pairs like this are more common than you'd think. In a shopping cart, the number on the icon would matter, the window behind it wouldn't. With a video, it's the preview image, not the player.

## And if the power never comes?

The last check is the simplest one: what's left if none of it wakes up?

On the [blog overview](/en/blog) you can filter by topic, search and expand more posts. If that fails for whatever reason, the search and the filters disappear and the full list is there. Longer, but complete. Nobody sees a search field that doesn't search.

On a site that's all app, I wouldn't even have that state. Often you'd just be left with a white page. With islands you get it almost for free, because the sea around them is already finished. You only have to check once whether it still makes sense without them.

## What I'd write into the design

If you design and someone else builds, you don't need to know anything about Astro. It's enough to pin three small notes to every component:

- **Does it have to do anything?** If not, it's text and images. Done.
- **From when?** Right away, once everything else is there, or only when you scroll to it.
- **What do you see before that?** And what if it never arrives?

For the light and dark switch, for example, it would say: yes, once everything else is there, you can already see it before that, and the colours are right even without it. One sentence, no diagram.

Any developer can work with that, whatever tools they use. And you've made a decision that otherwise just happens on the side.

Some things do need power everywhere, of course. [Fusca](/projects/fusca), my scouting app, has to save offline and sync later, so interaction is the whole point. But most websites are more shelf than lamp. A portfolio, a blog, a company site, a magazine.

This post, for example. You've read it now, and if you didn't touch the switch up there, it's been waiting for nothing the whole time. That's perfectly fine. It's what it's there for.
