---
title: "Back is not undo"
description: "Why the filters on my blog live in the address bar but not in the history, why that would be wrong in a shop, and which of my own lists still forgets."
date: 2026-12-29
tags: ["UX & Sprache"]
draft: true
social: "Filter five times, read a post, hit back. Then what? On my blog the list is still exactly as you left it. It remembers every click without turning any of them into a step in your history."
---

You're looking through a list. You filter, load more entries, read the seventh result and go back. The list has started over. No filter, no seventh result, do not pass Go.

I didn't want that on my [blog overview](/en/blog). So I had to work out what "back" actually means there.

## The address remembers everything

Click a topic on my blog and the address at the top of your browser changes. It now says which topic is on, what you typed into the search field and how many rows are open.

Think of a bookmark that moves along with you. You can send the link to someone and they'll see the same selection. And when you come back from a post, the page reads its own address and rebuilds the list the way you left it.

There's one small catch. The list has to be unfolded before the browser scrolls to your old spot. Otherwise the page is too short and you end up somewhere, just not at your seventh result.

## But it's not a step in the history

It used to be that every click on a topic added an entry to the history. If you'd tried five topics, you had to go back five times to leave the page, watching your own clicks in reverse.

Now the address gets overwritten instead of stacked. In code, that's one different word: `replaceState` instead of `pushState`. Go back once and you're where you were before the blog.

You can still undo a filter. The topics are always visible, and a second click on the active one switches it off.

## In a shop, this would be wrong

This isn't a rule for every site. The Baymard Institute studied what people expect from the back button in online shops and [recommends the opposite](https://baymard.com/blog/back-button-expectations): there, going back should remove the last filter.

Their reasoning makes sense to me. If nearly everything changes after a click, it feels like a new page, whatever happened technically. Someone setting size, colour and price in a shop is building a selection step by step. Each of those steps is worth something.

My blog has six tiles, and exactly one of them is on at any time. That's closer to a light switch than to a journey, which is why I went this way. If I had three filters you could combine, I'd do it differently.

<!-- PATRICK: Have you watched someone, or yourself, get surprised by what "back" did? One sentence about it would fit nicely here. -->

## And my homepage can't do it

While writing this I noticed I'd only solved half of it. My [homepage](/) has a filtered list too: projects, posts, tools. It remembers nothing. Filter, read, go back, and it says "All" again.

That's going on the to-do list. Maybe on yours as well: set a filter, open an entry, go back. It takes ten seconds, and then you know whether your site remembers you.
