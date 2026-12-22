---
title: "A new colour is not a small update"
description: "One line changed, same name, and suddenly every focus ring on white would be gone. How I tell how big a change in a design system really is."
date: 2026-12-22
tags: ["Design Systems"]
draft: true
social: "Swapped magenta for yellow. One line of code, same name. And on white, every focus ring would have been invisible. The size of a design system change isn't measured in lines."
---

A few days ago this site got a signal colour. First it was a neon magenta. All built in, looked good. Then I pushed things around in Figma some more and changed my mind: neon yellow.

As changes go, that's a joke. The colour lives in one place in the code, it's called `--primary`, and every part of the site only asks for that name. Swap the value, done. That's what you have a design system for.

It wasn't done, as it turned out. And this little story explains pretty well why version numbers in design systems lie so often.

## Three numbers, three promises

If you work with developers, you know numbers like 2.4.1. Behind them is an agreement about how big a change is. I like to explain it with a flat.

The last number means: we fixed a dripping tap. You notice nothing, except that it stopped dripping. The middle one means: there's a balcony now. You don't have to use it, your day stays the same. The first one means: the kitchen has moved. You'll have to rearrange your stuff.

With code this works quite well. Rename a function and things blow up immediately, so everyone knows. In design nothing blows up. Something just looks a bit off. Or something can't be seen anymore, and then nobody notices for a while.

## Same name, different colour

Back to the yellow. On white, the magenta had a contrast of roughly 3.8:1. That's enough for lines, dots and focus rings, where 3:1 is the minimum. So one colour could do everything: fill surfaces and draw lines.

The yellow gets 1.1:1 on white. It's practically invisible. As a surface with dark text on it, it's great. As a line on white, it simply isn't there.

If I'd only swapped the value, nothing would have broken that a computer can report. No error, no red test, the name is still right. But anyone moving through the light version of the site with a keyboard would no longer have seen where they were.

So one token became three. `--primary` is now only for surfaces. Lines and dots get `--primary-ink`, and the edge of yellow surfaces gets `--primary-edge`. In dark mode, all three are yellow. In light mode, the two new ones are almost black.

In the end the switch touched 16 files, from the button to the style guide. For "just a colour".

The thing is, the yellow wasn't the problem. The problem was a silent promise hidden in the old value: "You can also use this colour for lines on white." It wasn't written down anywhere. With the new value, it stopped being true.

## Five font sizes, and nobody notices

The counterexample is eight days older. I changed five font sizes at once. Sounds big, right? The whole type scale!

It was about decimals. One size was 31.248 pixels, another 39.056. That's what you get when each step is a quarter larger than the last and you never round. The browser doesn't care. But it looks awful in Figma, and you make mistakes when you copy it by hand.

Now they're 31 and 39. None of the sizes moved by more than half a pixel. Nobody can see that. That's the dripping tap. You fix it, write it down, and nobody has to do anything.

Five values changed: small thing. One value changed: big thing. So the number of lines tells you nothing.

## The question I ask instead

I've stopped asking "how much did we change?". I ask: **does somebody else need to look again?**

If not, it's small. A size rounded, a contrast slightly improved, a typo fixed in a description.

If they can but don't have to, it's an addition. A new token, a new variant. `--primary-ink` on its own would have been one of those. If you've never heard of it, your page looks the same as before.

If they do, it's big. Even if it's one line. Even if the name stayed the same. Especially then, because otherwise nobody finds out.

This also helps with the opposite mistake. Some teams are so scared of the big number that they hide changes. "It's only a colour, we'll slip it into the small update." And three weeks later somebody asks why the borders in their form are gone.

<!-- PATRICK: A "small update" from a team that turned out to be bigger (Oetker Digital, DefShop, A Eins or elsewhere). What happened, who noticed? No names needed. -->

## How to spot a big change

A few cases that look small and almost never are:

- **A colour gets lighter or darker.** A shift in hue is mostly harmless. Lightness changes the contrast, and the contrast decides what you're allowed to use the colour for.
- **Some spacing grows.** It looks better inside the component. Two pages on, a headline wraps.
- **A component gets a new default.** With nothing specified, the button used to be the quiet one. Now it's the loud one. Suddenly there are pages with four main actions.
- **Something gets deleted that "nobody uses anymore".** How do you know? Did someone search, or did someone just ask around?

That's why the [customer portal](/projects/kundenportal-versorger) I'm working on has two stubborn rules. After every colour change, the contrast gets measured again, never copied from the docs. And nothing gets deleted in the Figma file. If something looks like a leftover, it gets hidden when in doubt. With around 280 tokens, nobody can tell you off the top of their head what's attached to what.

## The name stays so nothing falls over

Sometimes it's the other way round: everything is new, but nobody outside should have to move anything.

Until recently, my gradient tool was called Gradient Generator. Now it's Gradient Studio, looks different and does a lot more. The address stayed the same anyway, `/tools/gradient-generator`. It doesn't quite match the name anymore, which bugs me a little. But every link from outside still works.

It's the same thinking as with a token. The name is an address. Other people have written it down. I can renovate behind it as much as I like, as long as what they expect to find is still there. With Gradient Studio it was. With the yellow it wasn't.

## A number that does something

This site has no version number for its design system. It has exactly one user, me, and I let myself know. For a small team with one product, I think that's completely fine.

There's one exception. The [contour lines above the blog posts](/en/blog/topografie-header-aus-dem-slug) get saved as images when the site is built. If I change how they're drawn, I bump a number. Right now it's at 3. The number is part of the file name, so all the images get made again instead of the old ones being reused.

What I like is that the number has a job. It isn't decoration at the top of a document. When it changes, something happens. That would be my yardstick for a big design system too: if nobody does anything differently when a new major version comes out, you can skip the number.

## Write down what the others have to do

More important than the number is the sentence next to it. Many changelogs say what was done: "Primary colour updated." That's written for the people who did it. Everyone else needs something different.

For the yellow, this is what I'd have written in a team:

> The primary colour is now yellow. You can keep using it for surfaces, and text on it is always dark. If you draw lines, dots or borders with it, use `--primary-ink` from now on. Otherwise you won't see them on white.

Four sentences. What's different, who it affects, what to do. If you don't draw lines with it, you're done after the second sentence and can get on with your day.

The why belongs in there too, at least as half a sentence. "Otherwise you won't see them on white" will help the person who wonders a year from now why there are two yellow tokens and whether one of them can go.

## Before the next "it's just a small thing"

I've written before about why [tokens and components should be treated separately](/blog/tokens-vs-komponenten-infrastruktur) (in German), versions included. I still think that's right. But splitting them only helps if you're honest about how big a change is.

So before your next update, imagine for a moment that you're someone else. Someone who uses your system and has completely different plans today. Does this person have to interrupt their day? Then it's big. Write it down, tell them what to do, and tell them why.

And if you're not sure, look at the page instead of reading the code. Once in light mode, once in dark, once with only the keyboard. Nobody would have found the yellow in the code. On screen you see it within ten seconds. Or rather, you don't.
