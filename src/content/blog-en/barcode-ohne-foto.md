---
title: "The camera is on, the picture stays here"
description: "Teller scans barcodes right on the phone. No photo leaves the device, only a number does. How that works, and what happens when scanning fails."
date: 2026-12-24
tags: ["Werkstatt"]
draft: true
social: "An app wants your camera. What does it do with the pictures? For my barcode scanner the answer is: nothing. Only the number under the stripes leaves the phone. Here's how it's built."
---

When an app asks for my camera, I flinch a little. What can it see now? And where does it all end up?

In [Teller](/projects/teller), my nutrition app, you can scan products. Point the camera at the package, done, there are the nutrition facts. I wanted the answer to "where does it end up?" to be short: nowhere. The picture stays on the phone.

## A barcode is just a number

That works because there's no secret in a barcode. The stripes are a number in a typeface that machines read well. On food, the same digits are usually printed right below. Every pack of the same product carries the same number. So it says something about the tofu, but nothing about the kitchen it's lying in.

You don't need a server to read it. Some browsers can recognise barcodes out of the box, and then Teller uses that. If they can't, the app brings its own reader. That one comes from the same address as the app, not from some outside service.

In the end, only the number goes out. A small relay uses it to ask Open Food Facts, an open database for food, and brings back the values. So scanning doesn't work completely offline. But whatever else the camera saw along the way, the worktop, the pile of mail, half the kitchen, stays where it was.

## Don't believe everything that comes back

An open database is filled in by a lot of people. That's great, and you should still be careful.

There's one thing I'm especially strict about: "vegan". The person using Teller eats vegan to vegetarian, so nothing wrong can show up there. Teller only takes over the word if it's really printed on the package. An automatic reading of the ingredients list isn't enough. I'd rather have the note missing than guessed.

## And when it doesn't work?

Scanners are moody. Too dark, too crumpled, no connection, unknown product. Or someone simply doesn't want to share their camera, which is perfectly fine.

Then there's still the form. You type in the digits below the stripes or enter the values from the package yourself. Scanning is a shortcut. It's never the only way in.

One time, though, it was my fault. "The scanner isn't loading right now," said the iPhone. I had released a new version while the old one was still open on the home screen. It was looking for its scanner under a name that no longer existed on the server. Like a key to a door that got replaced yesterday.

Now the app loads the scanner in the background shortly after it starts, before anyone needs it. If it still goes wrong, it checks whether there's a newer version and offers to reload.

## The best part comes after

If you're scanning a product, you're probably holding it in your hand and you're hungry. So after saving, Teller asks if you want to log it right away. One tap, and it's on your plate.

You don't notice at all in that moment that no picture leaves the phone. So you have to say it, ideally right where the camera opens. [Building alterli](/en/blog/vertrauen-als-feature) taught me how much a short sentence in the right place can do.

<!-- PATRICK: Steht in Teller beim Öffnen der Kamera schon ein Satz, dass Bilder auf dem Gerät bleiben? Wenn ja, hier zitieren. Wenn nein: Den Satz einbauen, bevor der Post live geht. -->
