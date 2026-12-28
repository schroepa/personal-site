---
title: "Not on the list, not coming in"
description: "Tests sound like an engineering thing. In my food app they mostly guard the design: contrast, spacing, wording. And in one case, they look for eggs."
date: 2026-12-28
tags: ["Design Engineering"]
draft: true
social: "My food app has a test that looks for eggs. Another one measures contrast, one hunts for banned words. Why I have my design decisions guarded instead of trying to remember them."
---

My food app has a test that looks for eggs. It goes through every recipe, every tip and every article. If it finds one anywhere, a red light goes on.

I built [Teller](/projects/teller) for exactly one user, and she doesn't eat eggs. Ever. So none should show up, not even as an example in half a sentence. I could try to remember that. Or I could put someone at the door who remembers it for me.

Teller has quite a few of these bouncers by now. And the longer I work with them, the less I think of tests as an engineering topic.

## What a test actually does

In case you don't deal with code much: a test is a small program that checks another program. It asks a question with a clear answer. Does the plate say 150 grams of tofu when it's supposed to say 150 grams? Yes or no.

You run all the tests whenever something has changed. If everything stays green, you carry on. If one turns red, you go and look.

In early December, Teller had 173 small tests that check individual rules and content. On top of that came 99 big ones that use the app the way a person would: tap, pick, log a meal. Each of those runs in four device sizes.

Sounds like bookkeeping. It gets interesting when you look at what's being guarded.

## The note on the fridge is right

The app grew out of a kitchen cheat sheet. Three columns, with amounts next to each food. That sheet is the truth, and everything else follows it.

So every number on the sheet has a test. If I want to change an amount, I have to change the test first. That's annoying, and it's meant to be. I can't nudge a number by accident while I'm busy with something else. I have to stop for a second and say: yes, I mean this.

A good bouncer doesn't turn everyone away either. He just makes sure nobody slips in unnoticed.

## Who's on the door

The egg test has colleagues, and most of them look after the design.

**One measures colours.** Every combination of text and background in the app gets checked for contrast, in light and in dark. When I moved the colours from violet to mint, it found a text colour at 4.48 : 1. The minimum is 4.5 : 1. No human can see that. But a limit is a limit, and now the colour is a touch darker.

**One reads along.** Words like "bad" or "forbidden" aren't allowed in the tips, and neither are promises that some food will cure you. The app shouldn't make anyone feel guilty. I've written more about [how that works with tone](/en/blog/ton-als-token).

**One pulls at the window.** It opens the app in 17 widths, from a small phone to a huge monitor, and throws in extra long German words. If something sticks out or a column slips, it speaks up.

**One presses the tab key.** If you get around without a mouse, you need a visible outline around the thing you're currently on. That outline likes to get cut off at the edges. The test walks through every screen and checks that you can see all of it.

**One watches the clock.** Movement in Teller has fixed durations, kept in one place. If someone types in their own number somewhere, it gets noticed.

None of these check whether the program crashes. They check whether the app is still the one I designed.

## I find it once, then never again

I didn't sit down on day one and write a list of bouncers. The guards for grid, focus outlines, contrast and motion exist because I had found something by hand. Once. And didn't feel like finding it by hand again.

For me that's the best moment to do it. The bug is fresh, I know exactly what it looks like, and I can describe it. So I write down how to recognise it, and from then on someone else keeps watch.

If you start the other way round and try to imagine everything that could go wrong, you end up guarding the back door of a club nobody wants to get into.

<!-- PATRICK: Which bug in Teller annoyed you most before there was a test for it? A real example in two or three sentences would be nice here. -->

## It matters more with AI

I built Teller together with Claude Code, an AI that writes code. Often several jobs ran at once, each in its own session. I can't stand next to every single change.

And there's something you have to get used to: an AI tells you about a failure in the same tone as a success. "Done, everything looks good" can be true. Or not. You can't hear the difference.

With people I notice when someone is dodging the question. With AI I need something that isn't impressed by a confident sentence. The test doesn't care how convincing the explanation was. 4.48 is less than 4.5, have a nice evening.

It gives me freedom, too. I don't have to sign off every little thing any more. A change that makes it past all the bouncers can't have broken that much.

## Before and after have to match

My favourite case is the one where nothing is supposed to happen.

Every now and then you have to tidy up inside an app. Sort files, rename things, merge duplicates. For the user, nothing changes. At least that's the plan.

The big tests take screenshots along the way. After a clean-up like that, the pictures have to look exactly like they did before. It's the photo you take of the rental car before you drive off. You hope you won't need it. But if there's a scratch afterwards, nobody has to argue.

## What no bouncer can do

Now for the catch, because this has a limit, and a pretty clear one.

A test tells you whether a rule was followed. It has no idea whether it's a good rule. It can confirm that the text is readable, that nothing sticks out and that there's no egg in there. And the page can still be boring, clumsy or plain ugly. There's no red light for that.

Then there are gaps you need to know about. The big tests in Teller run with reduced motion, for example. So they never see whether an animation really flows. I check that myself, on a real device in my hand.

Bouncers don't replace looking, then. They make sure that when I look, I have time for the things only I can see.

## And when the test gets on your nerves?

There are two possibilities, and it's worth keeping them apart.

Either the test is right and you don't want to hear it. We've all been there. It's late, you want to be done, and you're stuck because of 0.02 of contrast. Only one thing helps: change the colour.

Or the rule no longer holds because I've decided differently. Then I change the test, on purpose, before I change anything else. If my user started eating eggs tomorrow, the egg test would be the first thing to go.

What doesn't work is option three: switch the test off for now and look at it later. A bouncer who lets his mates in might as well go home.

## Is it worth the effort?

It isn't free. Every new screen in Teller has to be registered with the guards before it counts as finished. That takes a few minutes each time.

And I don't want to pretend I do this everywhere. This website, for one, doesn't have a single hand-written test for its design. There are automatic checks for the code and one for speed and accessibility, and that's it. The design rules live in the style guide, and somebody has to go and read it.

For a site I work on alone and see every day, that's fine. For an app that decides what someone else puts on their plate, it wouldn't be enough for me.

## How I'd start

You don't need to know how to code for this. The code isn't the hard part. The hard part is turning a feeling into a question you can answer with yes or no.

"The page should feel calm" can't be checked by anyone. "Every screen has at most one button in the strong colour" can. "Our copy is friendly" doesn't work. "These eight words never appear" does.

So take the last bug that annoyed you and write one sentence about it: this must never happen again, and you can tell it has because … If you can finish the sentence, you've got your first bouncer. Hiring him is the easier half. A developer can do that, or you do it together with an AI.

And if you can't finish the sentence, that tells you something as well. Maybe it wasn't a rule yet, just taste. You're allowed to keep that. You'll just have to stand at the door yourself.
