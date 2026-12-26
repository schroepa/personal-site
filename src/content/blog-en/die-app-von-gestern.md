---
title: "Yesterday's app is still open"
description: "I publish a new version, and suddenly the scanner stops working on the iPhone. Why that happens, and the three things that help against it."
date: 2026-12-26
tags: ["Design Engineering"]
draft: true
social: "New version online, everything tested, everything green. Except the scanner on the iPhone, because yesterday's app is still open there. What I do differently now."
---

"The scanner won't load right now." That's what the iPhone said early on in [Teller](/projects/teller), my nutrition app. There was nothing wrong with the scanner, or with the connection. It was my doing, because I had just published a new version.

## A note with the old address

A web app doesn't load everything at once. You don't need the barcode scanner every time you open the app, so Teller only fetches it when it's needed. That makes the start faster.

The file has a name that changes with every edit. That's how the browser knows there's something new. Handy, as long as everyone is on the same version.

But on a phone, an app can easily stay open until the next day. It sits on the home screen, you switch back and forth, and you never deliberately reload it. That app from yesterday still holds a note with the scanner's old address. When it rings the bell today, the scanner has moved out. On my hosting plan, the old files are no longer served once a new version is up.

You hardly notice this on your own computer. While building, you reload the page all the time, so you always have today's app.

## What I changed

**Fetch it earlier.** Teller now loads parts like this in the background shortly after the start, while the address is still right. The start stays fast, and the scanner is ready when you need it. That takes care of most cases.

**Check what's going on.** If it still fails, the app compares itself with the version that's online right now. If the two are different, it knows what the problem is.

**Offer a button that helps.** Then it says "Reload". That fetches today's app, and the scanner works again.

My first instinct would have been a "Try again" button. It sounds friendly, but it does nothing here. The old file is gone, on the fifth attempt too. Some browsers even remember the failure and don't bother asking again.

## Reload all by itself?

You could also let the app restart itself as soon as it notices it's out of date. Technically that's no problem.

I'd rather leave the decision to the person. Maybe they're putting together a plate and have already picked three things. An app that goes white mid-tap and starts over feels more broken than a scanner that won't load.

<!-- PATRICK: Does a half-finished plate actually survive the reload? If so, that belongs here as a sentence. -->

## One more question before every update

In Teller, the rule now applies to everything that gets loaded later. It comes with a question I didn't use to ask: what happens to the people who have the app open right now?

On a website with a few articles it hardly matters. You click on and get the new page. With an app on the home screen, there may be two versions out there at the same time, and the older one is in somebody's pocket.

It's easy to try, by the way. Open the app on your phone, publish a new version, pick the phone up again. Then tap everything you haven't used in that session yet.
