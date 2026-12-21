---
title: "Error states are the most honest UX your product has"
description: "The happy path is the shop window. How a product treats you shows when something goes wrong. Examples from Teller, Fusca and this site, and what they taught me."
date: 2026-12-21
tags: ["UX & Sprache"]
draft: true
social: "The happy path is the shop window. A product only gets honest when something goes wrong: no signal, no results, wrong tap. What I learned about error states building Teller and Fusca."
---

There's a quick test for any new product: do something wrong first. On purpose. Type nonsense into the search, switch off the Wi-Fi, hit delete. Not out of spite. Because in those ten seconds you learn more about the team than in an hour of clicking through the happy path.

The happy path is the shop window. Someone showed it in a presentation, it was tested, polished and signed off. Error states, on the other hand, are usually what's left over. The corners nobody thought about until the first ticket came in. That's why they're so honest. They show how a product treats you when nobody's watching.

<!-- PATRICK: An error state from everyday life (app, ticket machine, public office) that really annoyed or pleasantly surprised you. One or two sentences. -->

## An error is information, not a verdict

In [Teller](/projects/teller), my nutrition app, one decision runs through everything: there's no red. If you're over your daily budget, you see "120 kcal over budget". In the same calm colour that otherwise says "680 kcal left".

Sounds like a detail. It isn't. Almost every calorie app turns the number red as soon as you're over. Red means: you did something wrong. But did you? You ate. That's information, not an error. Get a red number for it and you feel punished, and people who feel punished stop logging eventually.

For me that's the first question for every error state: is this even an error? Or just a state we didn't plan for? Lots of "errors" in interfaces are really perfectly normal situations. No results. No signal. Ate a bit more. They don't deserve an alarm, they deserve a clear sentence.

## Undo beats "Are you sure?"

The second pattern from Teller: when you remove a logged meal, the app doesn't ask "Are you sure?". It just removes it. And shows a small message at the bottom with "Undo".

The reason is simple. Confirmation dialogs get clicked away. After the third time nobody reads them, you hit "Yes" on reflex. But you only notice the mistake afterwards. So the rescue has to come afterwards too, not before.

"Are you sure?" pushes the responsibility onto the person: you should have paid more attention. "Undo" says: happens, no problem, here's the way back. To me that's the difference between a product covering itself and a product helping you.

There are limits, of course. Something you really can't get back, a deleted account for instance, needs a confirmation. But that's far rarer than most interfaces act like.

## Say what happened, and what works now

Early in the project, Teller said on the iPhone: "The scanner isn't loading right now." The cause was technical and completely irrelevant to the user. After every update, the old files were gone from the server, but the app that had been open on the home screen since yesterday still wanted to load them.

I described the technical fix in the case study. The more interesting part is what the app says now when it happens anyway. It compares its version with the current one and offers "Reload". A button that actually solves the problem. No "Error 404", no "Something went wrong", no spinner going round forever.

That's the rule I've tried to apply everywhere since: a good error message answers two questions. What happened? And what can I do now? If the second answer is missing, the message is just a description of your problem, not help.

## Show the state before it becomes an error

In [Fusca](/projects/fusca), my scouting app for grassroots football, bad signal isn't a special case. It's the normal case. A pitch on the edge of town sometimes just has no reception.

So Fusca saves everything on the device first and uploads it later. Every change has a status: waiting, uploading, done, failed. And that status is always visible, as a small "Online" or "Offline" indicator with a button to trigger the sync yourself.

The key bit: "failed" isn't a pop-up that suddenly appears. It's a calm entry in a list you can look at any time, with the option to try again. You don't have to trust the app blindly. You can check.

That might be the most honest form of error UX: not hiding that things can go wrong. Instead, being so open about it that the error is no longer a surprise.

<!-- PATRICK: Was there a moment at the pitch when a report got stuck and the indicator helped? Or when it would have been missing? -->

## The best error is the one that never happens

As important as good error messages are, an interface where the error can't happen in the first place is even better. Teller has a few decisions like that, which you barely notice precisely because they work.

When you open a logged meal, there's no "Save" button at first. It only appears once you've actually changed something. So nobody can accidentally save something they didn't mean to touch. And anyone who sees the button knows straight away: something's open here.

When a sheet opens from the bottom, the title gets focus, never an input field. Otherwise the keyboard pops up on the phone right away and covers exactly the content you wanted to see. That's not an error in the classic sense. But it's a moment where you wonder what the app is doing, and those moments add up.

And when you log a snack on the go as a meal, the little message afterwards doesn't just offer "Undo" but "Change". The app suspects something might have gone wrong here and offers the shortest way to fix it.

Fusca is similar. The start screen shows big tiles for the most common next steps instead of making you dig through a navigation. Anyone trying to hit a small menu with cold fingers at the pitch will miss it. Big targets are error prevention, it's just that nobody calls them that.

All of this has one thing in common: when designing, you don't just think "what should happen here?" but also "what happens here by accident?". The second question is less comfortable. But it saves you the error message later.

## The small dead ends

Not every error state is that dramatic. Most are small dead ends. This site has a few too, and I've tried to make none of them feel like a wall.

Search: if you look for something that doesn't exist, you don't just get "No results". Below it there's a suggestion to try a shorter term or a topic like "Design System" or "Typography". A way forward instead of an empty box.

The 404 page: "Page not found." No more explanation needed. What matters more are the three paths below it: home, projects, blog. Anyone landing on a dead page wanted something. The least you can do is offer three doors to keep going.

The tag filter on the blog: if a topic has no posts, it says "No posts with this topic." Honestly, that's still too short. It's missing the second half, the hint at what to do instead. It's on my list.

## Tone makes the error

A word on language, because it's often underrated. Error messages get read in moments when you're already annoyed. Every sentence hits twice as hard.

What helps:

- No jargon. "Invalid input" helps nobody. "A postcode has five digits" does.
- No blame. Not "You entered a wrong date", but "This date is in the future".
- No joke at any price. A funny line on a 404 page is fine. A joke when your payment just failed isn't.
- The button says what happens. "Reload", "Try again", "Back to the list". Not "OK".

I've written about this in more detail in [Why a button label matters more than its colour](/en/blog/button-label-wichtiger-als-farbe). With errors it counts double.

## Errors belong in the design

The reason error states are so often bad isn't malice, it's order. The design covers the happy path, errors come "later". Later usually means: when a developer asks what should go here and someone quickly types something.

My antidote is boring: every screen comes with its states before it counts as done. Empty, loading, offline, error, too much content. Not as an extra page at the end of the Figma file, but right next to the screen, so nobody can miss them.

<!-- PATRICK: Do you actually do this in the customer portal or elsewhere? What does it look like in your Figma files? -->

It costs some time up front. But it's the most honest investment you can make in a product. Everyone experiences the happy path once. The errors you experience again and again.
