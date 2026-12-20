---
title: "Offline on the sideline: UX for bad signal and cold fingers"
description: "What building my scouting app Fusca taught me about apps that have to work without a connection. And why the most important indicator is a tiny one."
date: 2026-12-20
tags: ["UX & Sprache"]
draft: true
social: "A football pitch on the edge of town has no signal. An app that waits for the server on every tap is useless there. What building my scouting app Fusca taught me about offline UX."
---

Picture a football pitch on the edge of town. Saturday, half ten, an under-14 match. It's drizzling. Your phone shows one bar of signal, sometimes none. You're standing on the touchline and want to note what number 7 just did. You've got maybe ten seconds before the next important thing happens.

That's the exact moment I built [Fusca](/projects/fusca) for, a scouting app for amateur and youth football. And that moment shaped almost every decision in the app. Not the desk where you sit down later and go through everything calmly. The wet grass.

<!-- PATRICK: Your own touchline moment: when did you notice that paper or a spreadsheet wasn't cutting it anymore? Two or three sentences. -->

## The app must never wait

Most web apps work like this: you type something, the app sends it to a server, the server says "okay", and only then is it saved. In an office with Wi-Fi you never notice. On the touchline it means: you tap "Save", and a spinner starts turning. And turning. At some point an error shows up, and your report is gone.

So that was my first and most important rule: **the app never waits for the network.** Everything you type lands on your phone first, in storage right inside the browser. Instantly. Whether there's signal or not doesn't matter for saving.

Only after that does the app take care of getting the data into the cloud. There's a queue for that. In the code it's called the outbox, like in your email app. Every change gets a little ticket with a status: waiting, uploading, done or failed. As soon as there's signal again, the app works through the tickets. If something doesn't work, it tries again later.

The comparison that fits best for me is a postbox on the street. You drop the letter in and walk on. You don't stand next to it waiting for the postman. You trust that it gets picked up later. And that's exactly where the real UX work begins.

## Trust needs visible proof

Because: why should you trust it? Anyone who's ever lost a long text in a form doesn't believe an app that simply says "saved".

That's why Fusca always shows the state of the queue. A small "Online" or "Offline" indicator, in the sidebar on desktop and in the header on mobile. Next to it, a button to trigger the sync yourself. And if something went wrong, you can see which report is stuck and give it another push.

That sounds like a detail. I think it's the most important thing in the whole app. An offline app is only as good as the feeling that nothing gets lost. And that feeling doesn't come from an explanation in the help section. It comes from an indicator you can glance at any time. You don't have to blindly trust the app. You can check.

What I learned along the way: the indicator has to be calm. A red banner that pops up at every dead spot makes people nervous. On the touchline, no signal isn't an error, it's normal. So in Fusca, "Offline" isn't an alarm, it's just information. The alarm only comes when something really couldn't be uploaded.

<!-- PATRICK: Does that match the tone of the indicator? If the interface uses different words, please put the real ones in. -->

## Cold fingers need big targets

The second problem on the touchline isn't technical, it's physical. It's cold, maybe wet, maybe you're wearing gloves. And you're not looking at your phone, you're watching the game. So you don't tap as accurately as you do at a desk.

That's why Fusca looks completely different on a phone than on a computer. A bar at the bottom with big buttons your thumb can reach. Short forms instead of long pages. And right on the start screen, big tiles for the things you need most often: new player report, new team report, dashboard, import. No menu you have to open and dig through first.

The rating grid is deliberately simple: four categories, technique, tactics, athleticism and mentality, each from one to ten. Plus a recommendation and a few text fields. That lets you give a rough assessment quickly. And most importantly: you don't have to fill in everything right away.

## Unfinished is allowed

I underestimated this one at first. Lots of forms on the web want you to get everything right in one go. Required fields, red borders, "Please fill in this field".

That doesn't work on the touchline. You type three keywords and a number, and you want to add the rest in the evening at your desk. So in Fusca, editing later isn't a special case, it's completely normal. You start a report at the pitch and finish writing it on desktop. Without creating a new report or copying anything over.

I think more apps should have that attitude: the person decides when something is finished. Not the form.

## Two places, one app

That leads to the basic idea behind Fusca: there are two workplaces, and both matter equally. At the pitch it's about speed. At home it's about calm, a big screen, several reports side by side.

Many tools I looked at beforehand do one side well and the other half-heartedly. Either a phone app that looks like a bloated spreadsheet on a computer. Or a dashboard that turns into fiddly work on a phone.

Fusca is one app with two faces. On the phone, the bar at the bottom and the big tiles. On the computer, a sidebar with overview, dashboard, reports, players and import, with lots of room for tables and filters. Behind both are the same data and the same building blocks. For a scout it feels like a notebook you take home from the pitch.

## Small things with a big effect

Some decisions are so small you barely notice them. But on the touchline they make the difference.

**Dark mode that remembers.** A bright white screen at dusk is blinding. Fusca remembers dark mode per device, so you don't have to switch it on every time.

**Add it to your home screen.** Fusca can be installed on your phone like a normal app. It starts faster and uses the whole screen, no address bar. At the pitch, every second counts.

**Photos straight from the report.** Want a quick photo of the line-up or the match sheet? Take it right inside the report. Not in the camera app, to match it up somehow later.

**No video uploads.** Sounds like a missing feature at first. Fusca only stores links to videos with timestamps, not the video files. Uploading video on the touchline with one bar of signal would be exactly the kind of waiting I wanted to avoid.

**Try it without an account.** If you just want to test Fusca, you can use it entirely on one device, no sign-up, no cloud. Capturing, photos and export work the same. Only syncing between devices goes away.

## Help for later, not for now

One more thing, and this one is about language. Nobody reads a manual on the touchline. If you have a question there, you want a one-sentence answer or none at all.

So Fusca explains briefly how everything fits together the very first time you open it, and then stays out of the way. You can restart that intro any time from the help page. The help itself is sorted by the things people actually look for: getting started, privacy and visibility, offline and sync, phone and desktop, reports, rating fields, formations, video, import, analysis.

"Offline and sync" isn't near the top by accident. It's exactly the question you ask yourself at some point, usually at home: "Did my report from Saturday actually make it?" The answer is in the help. But ideally you never need it, because the tiny indicator already told you.

One simple question helps me with every help text: where is the person standing when they read this? At the pitch? Then one sentence. At a desk? Then a paragraph is fine.

## What this means for other apps

Fusca is a niche app. But I think the lessons apply almost everywhere. More people than we think use our products in bad conditions: on the train, in a basement, out in the countryside, on an old phone, one-handed because the other hand is holding a coffee.

Three things I'm taking with me:

- **Saving must never depend on the network.** Save locally first, then upload. If you wait for the server before saying "saved", you'll lose data eventually.
- **Show the state instead of explaining it.** A small, calm hint that everything is safe builds more trust than any help text.
- **Design for the worst moment.** If you design for cold fingers and one eye on the pitch, the desk version automatically gets easier too.

So when I start a new app today, the first thing I picture isn't a desk. It's the pitch on the edge of town, Saturday, half ten, drizzle. If it works there, it works everywhere.

<!-- PATRICK: Optionally one sentence on how Fusca is used today (by you, by a club?), if you want to say that publicly. -->
