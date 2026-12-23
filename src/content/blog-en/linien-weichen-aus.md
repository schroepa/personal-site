---
title: "The lines on my homepage get out of your way"
description: "The grid on my homepage dodges your cursor while the content stays put. How the effect works, and why the lines are the only thing allowed to move."
date: 2026-12-23
tags: ["Motion & Shader"]
draft: true
social: "Move your mouse across my homepage. The lines between the tiles get out of the way, ten pixels at most. The text stays where it is. Why it has to be like that, and what happens on a phone."
---

If you're on a computer, move your mouse across my [homepage](/), slowly, over one of the lines between the tiles. It gets out of your way. Nothing dramatic, ten pixels at most. Move on and it settles back into a straight line.

I like straight lines and a strict grid. But a grid quickly makes you think of a spreadsheet. I wanted it to look strict and still feel like it's made of rubber.

## Only the lines, never the text

The most important rule: nothing moves except the lines. No text, no image, no surface.

As soon as text wobbles, you have to chase it with your eyes, and that gets annoying after five seconds. And if a link moves while you're aiming at it, the toy turns into an obstacle. The lines, though, are only there to separate things. They can afford a bit of nonsense without anyone missing out.

That's also why it stops at ten pixels. There's enough breathing room inside the tiles. A line can bend that far without stepping on any letter's toes.

## The same landscape as everywhere else

The lines don't just dodge in a neat circle. They get slightly restless, as if they were running across terrain. That's no accident. Behind it is the same made-up landscape that also produces the [contour lines above the blog posts](/en/blog/topografie-header-aus-dem-slug).

You don't notice that consciously. But it's the reason the grid and the maps look like they belong to one site and not like two effects that happened to meet.

To make that work, the graphics card draws the lines, in lots of little pieces of six pixels each. Like a bicycle chain: every link is straight, but the whole chain can still bend. Where two lines meet, they move together. Otherwise the grid would tear at every corner.

The further a line moves aside, the stronger it gets. In dark mode it turns neon yellow, in light mode almost black. You could hardly see thin yellow lines on white.

## And without a mouse?

On a phone there's no pointer to dodge. Dropping the effect would be a shame. Running it all the time would be silly.

So something else happens there. Once per visit, the grid on the homepage starts out bent and smooths itself flat in a little over a second. Like a tablecloth you pull straight once. After that, it's quiet. Only when you tap somewhere does a small ripple spread from that spot.

On the [blog overview](/en/blog) even that entrance is gone. If you go there, you're looking for something. The grid waits until you move the mouse or tap.

## If nothing works, they're lines

Underneath it all are perfectly normal lines. If someone has reduced motion on their device, or the graphics don't get going, those simply stay. Nobody sees an error, because there isn't one. It's a grid with straight lines, which is what the design looked like anyway.

Nobody needed this, by the way. No one is going to write to me because a line bends. But if you build a site out of straight lines, you're allowed to show that you kept them straight by choice.
