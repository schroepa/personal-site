---
title: "Five audits in one day: what AI agents found on my own website"
description: "Security, code, speed, design and UX: I had AI agents audit my own site. What they found, and what it taught me about audits in general."
date: 2026-12-19
tags: ["Design Engineering"]
draft: true
social: "I had AI agents audit my own website. Five audits, one day. My name was misspelled in 33 places and my privacy policy was lying. Here's what else came up."
---

As a designer I spend a lot of time reviewing other people's work. My own site, on the other hand, I treated like my own flat for years: after a while you stop seeing the flaws. The crack in the tile is just part of the place.

In December I changed that. I put my site through five audits in a single day, and I didn't do them myself. AI agents did. Each agent got one topic: security, code, speed, design and UX. Each one wrote a report, and each report turned into a pull request. By the evening most of the findings were fixed and live.

That sounds like an ad for AI. It's only half of one. What I found more interesting than the speed was what came up. And above all, what I would never have found myself.

<!-- PATRICK: Why now? Was there a reason for the audits (new enquiries, job applications, plain curiosity)? One or two sentences. -->

## How it worked

The work ran in one project with several threads. Each thread is its own session with a fresh copy of the code. I said what I wanted in one sentence, something like "Do a security audit". The thread read, measured, wrote a report and showed me the findings. Anything it could fix without asking, it fixed. Anything that needed a decision came back to me as a question.

The key part: the five audits ran side by side, not one after another. The UX thread knew the design thread was handling colours and the Lighthouse thread was handling speed, so it left those points alone on purpose. Nobody broke anyone else's work.

## Security: my privacy policy was lying

The most awkward finding came first. My privacy policy said, more or less: no tracking. At the same time the site was running Google Analytics, Google Tag Manager and Cookiebot. And some of the Google scripts loaded before anyone had even said yes.

That wasn't on purpose. It was leftovers. At some point I'd added analytics and never touched the privacy page again. That's how these mistakes happen: not through a bad decision, but through a forgotten one.

On top of that there were missing security headers, small instructions that tell the browser how to treat the site. And 61 warnings about outdated packages. After the cleanup there were 5 left. All of them depend on a big Astro upgrade that needs its own rebuild.

One finding surprised me: the repo still held the file of a typeface the site no longer used. With fonts that matters, because almost every licence says where the file is allowed to live. The site now uses only Geist, which is free. One typeface, one licence, no headaches.

## Code: 130 kilobytes for a homepage

The code thread counted. 33 errors in the type check, 13 from the linter, the tool that watches for sloppy code. Afterwards: zero and zero.

My favourite number is about the homepage. Its script was 130 kilobytes, compressed. Afterwards it was 1.6. The reason was a 3D library that every device downloaded, including phones that never show the effect. Now it only loads on devices with a mouse.

Then there was the attic. The repo held 88 megabytes of videos that weren't used anywhere. Plus cover images as straight-from-the-camera originals, 27 megabytes together. After resizing: 2.5. No visitor ever sees that. But it shows how much junk piles up when nobody looks.

There were two real bugs as well. "Copy link" under articles stopped working if you'd clicked from one article to the next. And an emergency timer reloaded the whole page on slow connections. You never notice either one when testing yourself, because you have fast internet and always start fresh.

## Speed: the three biggest brakes weren't mine

Lighthouse is Google's tool for checking speed, accessibility and a few other things. My article page scored 81 out of 100 on mobile and 66 on desktop. For a page that's mostly text, that's embarrassing.

The biggest brakes were exactly those three third-party scripts from the security audit. So they went. PostHog now does the measuring instead of Google Analytics, and instead of Cookiebot there's a [consent banner I built myself](/en/blog/eigener-consent-banner). There was also a shader in the article header that froze the browser for up to 2.3 seconds on load. Now it only starts once you interact with the page.

Afterwards: 99 on mobile, 100 on desktop. To keep it that way, a Lighthouse run now checks every change automatically. If a score drops, the pull request goes red.

## Design: 16 findings I could have spotted myself

The design thread took screenshots of the site at lots of sizes and laid them side by side. It came back with 16 findings. None of them was dramatic. Together they were the difference between "looks good" and "is clean".

One example: the "About" section on the homepage got cut off on phones and on a small laptop at 1280 × 720 pixels. On my screen it looked perfect. Another one: logo, navigation, menu button and footer each sat on a slightly different left edge. Now they share one line. And in a few places, semi-transparent text sat on top of semi-transparent text. Each layer was fine on its own, but together the contrast was too weak.

That's the finding that stung the most, because it's my job. I could have seen all of it. I didn't, because I always look at my site on the same two devices.

<!-- PATRICK: Which design finding annoyed or surprised you personally the most? -->

## UX: my name was wrong 33 times

The UX thread read the site the way someone reads it who doesn't know me. Right at the start it noticed that my surname was misspelled in 33 places. "Schröder" instead of "Schrödter". Only the CV page had it right. Page title, legal notice, the data for search engines: the wrong name everywhere.

That's funny until you think about how many people might have typed my name into a search engine.

The rest was classic UX work. An accessibility checker found 6 violations, then 0, in light and dark, on desktop and on phones. The end of each case study had no way to get in touch with me. Now it does. And my newest and biggest project, the customer portal, sat at position 13 in the project list. The list was sorted in an order only I understood. Now the newest is on top.

## Where I was needed

As much as the agents could fix on their own, there were a few places where they couldn't do it without me. And those were the places I learned the most from.

The security thread could simply have rewritten the privacy policy. It did, with a big note: not legal advice, please double-check. But the real question was a different one. Do I even want Google Analytics anymore? No agent can decide that for me. I said no, and only then did a patch turn into a real fix. Instead of locking Google's scripts behind a banner, they disappeared completely.

Same with the fonts. The agent asked: keep them or clean up? I decided: Geist only, everything else goes. Since then that question doesn't exist anymore. Not for me, and not for the next thread that works on the site.

And then there were points that stayed open, because they need more than an afternoon. The postal address in the legal notice, for example. I don't want to put my home address online and had to find another way first. Or the big Astro upgrade that the last five package warnings depend on. The agents didn't hide those points. They collected them in every report under "needs your input". It's a small thing, but an important one: a good audit doesn't just say what it did, it also says what it didn't do.

That turned into a split of work that feels right. The agents find, measure and build. I decide what the site should be. That sounds like not much work for me. It isn't. But it's the work only I can do.

## What I took away

**An audit is a fresh pair of eyes, not a clever one.** None of the findings were especially smart. With enough time and distance I could have found almost all of them myself. That's the point: I didn't have the distance. The agents had nothing but.

**Several small audits beat one big one.** If I'd said "check my site", I'd have got a list of everything. Five threads with one topic each went deeper, because each one only looked at one thing. Like five specialists instead of one caretaker.

**A finding is only done when it can't come back.** Lighthouse now runs on every change, accessibility included. A bug I found by hand once, I never want to find by hand again.

**AI describes mistakes in the same tone as successes.** Every report sounded confident. So I checked every number against the code and looked at every change in the browser before it went live. That took time. Less than the audits saved.

And one thing stuck: the site isn't a finished thing I touch once a year anymore. It's a product that gets checked regularly. Like a client's site. Except this time the client is me.

<!-- PATRICK: What have you done differently since? Are you planning regular audits, say once a quarter? -->
