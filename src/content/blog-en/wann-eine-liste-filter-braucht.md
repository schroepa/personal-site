---
title: "Twelve things don't need a filter"
description: "My blog got a search field, my projects didn't. Same day, same layout underneath. How I decide when a list has grown enough to need filters."
date: 2026-12-29
tags: ["UX & Sprache"]
draft: true
social: "My blog now has filters and search. The projects page next door has neither, on purpose. A filter only helps once you can't see everything any more. Before that, it just hides things."
---

On 22 December I rebuilt two pages: the [blog overview](/en/blog) and the [overview of my projects](/projects). They share the same layout. A grid of tiles at the top, three things pinned, a list underneath.

The blog also got topics to filter by and a search field. The projects got neither.

At first glance that looks like I forgot. It would have been easy, the code was right there. But I think that's exactly the moment when many lists get worse: when something gets added because it happens to be lying around.

## A filter doesn't show, it hides

We say a filter helps you find things. Strictly speaking it does the opposite. It takes things away, and we hope the right one is left over.

With a mountain of stuff, that's great. If a shop shows me 4,000 shoes, I want 3,950 of them to disappear. Nobody will miss them.

With twelve projects it's a different story. They fall into three areas: three projects for companies, six products of my own, three about graffiti and lettering. Filter by "for companies" and you get three rows. The other nine are gone, even though they weren't in the way.

And as a visitor you usually have no idea what you're missing. Someone is looking for a designer for a customer portal, dutifully filters by companies and never finds out that I build apps on the side. Or that I paint graffiti. Which might be the very reason to write to me.

<!-- PATRICK: Has anyone ever got in touch because of a project they weren't looking for? Graffiti, for example? That would be the perfect example here. -->

## What the projects have instead

Twelve things still need some order. So they're listed by area, one below the other, with headings. At the top sit three tiles with the name of each area, the number of projects and a small arrow pointing down.

They look a lot like the topic tiles on the blog but do something else. On the blog, they hide. On the projects page, they jump. One click and you're at the right spot on the page, and if you keep scrolling, the rest is there.

It's the difference between a signpost and a bouncer. The signpost says: products are that way. The bouncer says: you're here for the products, so products are all you'll see.

For small numbers the signpost is almost always better. It can't break anything. Take a wrong turn and you still see everything.

## The order does some of the work

Before you hide something, you can try moving it. People tend to forget that, probably because you can't see it afterwards. A good order just looks like a list.

In each area of the projects page, the newest comes first. That's the boring half. The other half is the three pinned tiles, and I didn't leave those to the date. They show [Teller](/projects/teller), the [customer portal](/projects/kundenportal-versorger) and [Digital Art](/projects/digital-art). An app of my own, a piece of work for a company, and some graffiti. Exactly one from each area.

If you only see those three and leave, you still have a rough idea of what I do. No filter can manage that, because a filter waits for someone to click. And many people never do. They take a quick look, scroll a bit and then decide whether to stay.

## What changed on the blog

The blog already had a topic filter. It was a line of words above the list, and as long as there were only a dozen or so posts, that was enough.

Then a lot of new ones arrived in December. There are more than thirty now, and the number keeps climbing. So the list only shows twelve rows, and you unfold the rest. With that, the biggest advantage of a short list is gone: you no longer see everything.

That's when tools start to pay off. The topics got their own tiles, each with one sentence and the number of posts. And there's a search across title, description and topic.

To try it out, I filled the overview with 143 made-up posts. I'd recommend that to anyone designing a list. With eight examples, every list looks good. With 143, you find out whether it will still work in two years.

## The number isn't the whole answer

This is where I'd love to have a neat rule. Under twenty, no filter, above that, yes. Sadly it isn't that simple, because quantity is only one of four questions I ask myself now.

**Can you see everything without unfolding anything?** As long as two scrolls will do, your eye is faster than any filter. It skims twelve names in a few seconds and sorts as it goes.

**Is the list growing?** I add a few projects a year. Posts are arriving almost daily right now. So for the blog I'm building for next year as well. For the projects I don't have to.

**Do people know what they're looking for?** You might come back to the blog because you remember a post about tokens. That's what search is for. You're more likely to visit the projects page to see what's there in the first place. If you don't know what you want yet, you can't type it into a field.

**Are the things labelled properly?** That one wasn't on my list for a long time. Then, during the rebuild, I saw which tags were attached to my projects.

## Graffiti, built with React

Two of my graffiti projects were tagged "React". Also "Recharts" and "Data Visualization". One of them is digital lettering, the other is called [PAST](/projects/past) and is about giving analogue another go. They have about as much to do with charts as a spray can has with Excel.

Nobody had noticed until then. A wrong word in small grey type at the edge is easy to miss.

With a filter it would have become a real problem. Click "React" and you'd have got graffiti. The reverse is worse: if the right word is missing, a project drops out of the results and nobody ever finds out. A list without a filter forgives sloppiness. A list with one turns it into a feature.

I fixed the tags and set up the areas separately. Every project now belongs to exactly one, and without an area the site won't even build. It's the same with posts and their topics, which come from a fixed list. I'd rather have a small, strict set like that than thirty tags, ten of which mean almost the same thing.

## A filter is never just a filter

Here's what's easy to underestimate: on the blog, the tiles and the search field weren't the end of it. That's when it started.

What does it say when nothing is found? How do you get out of that empty state? How can you tell which topic is on, even if you have trouble telling colours apart? Does someone who has the page read aloud to them notice that there are only four posts now? What happens when you open a post and go back? Does "ubersicht" find "Übersicht" too? And what does someone see if the script doesn't load?

Each of these questions has an answer, and none of them is hard. But together they're more work than the search field itself. That's perfectly fine when the filter is needed. For twelve projects, I'd have done the same work so that someone could not see nine of them.

## What about the homepage?

I'm not quite as tidy as this makes me sound. My [homepage](/) has a third list with everything in it: projects, posts, tools. That one has a filter by type, but no search.

I think that's right, because very different things are mixed together there. If you only want projects, you'd otherwise have to pick them out from between more than thirty posts. But it's also the list I'm least sure about. Maybe one day it won't need a filter at all, because it gets shorter and only shows what's new.

And if you do want something specific on the projects page, you're not left out in the rain. The search for the whole site knows the projects as well. It just isn't part of the list.

## How I'll know it's time

The projects may get a filter one day too. I already know what I'm watching for, and it isn't a round number.

It's time when I have to hide entries to stop the page getting too long. Or when one area fills more than a screen on its own. Or when someone writes to me, "Didn't you once do something with football?", even though it was in the list all along.

Until then, I'll let twelve things be twelve things. If you're designing a list right now, try this: leave the filter out and write a good heading above each group. If someone still can't find something, you have a real reason for a filter. And you'll even know what it needs to filter by.
