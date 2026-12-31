---
title: "Five views, and each one leaves something out"
description: "My project tool shows the same tasks in five different ways. Why each view should answer just one question, and what has to stay the same across all of them."
date: 2026-12-31
tags: ["Werkstatt"]
draft: true
social: "Board, list, timeline, calendar, overview: in my project tool those are five looks at the same tasks. What makes them good is the stuff they leave out."
---

The same city has a subway map, a hiking map and an aerial photo. Nobody would think of stacking all three on top of each other. The subway map is good precisely because the streets are missing.

Tasks work the same way. In [ProMan](/projects/proman), my tool for managing projects, you can look at the same tasks in five ways. They're always the same ones, they [only exist once on your hard drive](/en/blog/markdown-ordner-als-datenbank). The interesting bit is what each view keeps quiet about.

## Every view gets one question

- **Overview:** what needs attention today? Four numbers and hardly anything else.
- **Board:** where are things stuck? Columns from "To do" to "Done".
- **List:** what's in here, and what do I want to change in one go?
- **Timeline:** what's waiting for what? Bars you can drag, with lines between them.
- **Calendar:** what's due when?

On the board, subtasks, labels and time spent sit right on the card. The timeline shows none of that. You get a title and a bar, because what I want to know there is whether two things get in each other's way.

If I can't think of a question for a view, I don't need it. It would just be the same thing in a different shape, and people would still have to work out which one to open.

## What has to stay the same everywhere

You can leave out a lot. You can't rename anything. If you switch from the board to the timeline, you have to find your task again without searching.

That's why the filters sit in the same place on the board and in the timeline: client, project, priority. And the icons for switching are at the top of both, in the same order.

In one spot I caught myself out. In my own [screenshots](/projects/proman), a task on the board is called `INT-CORE-1`. In the timeline, the very same task is called `TASK-001`. Two names for one thing. If someone on the phone says "have a look at INT-CORE-1" and I've got the timeline open, I won't find it.

<!-- PATRICK: The screenshots are from October. Please check in ProMan whether the timeline still shows TASK-001. If it's already fixed, put this paragraph in the past tense. If not: fix it and add a sentence. -->

It's the kind of mistake you don't see as long as you design one view after the other. Each one is perfectly fine by itself. You have to take a single task and walk it through all five.

## Which one comes first?

Five views also means someone has to decide which one you see first. In ProMan that's the overview, with the question "What needs attention?". There isn't much you can do there. It shows four numbers and then sends you on, to the board or the list.

<!-- PATRICK: Which view do you have open most often yourself, and which one almost never? One honest sentence about that would make a good ending. -->

If you're building a tool like this yourself, you can test it in an afternoon. Above each view, write the question it answers, then cut everything that isn't part of the answer. The subway map only got good once someone threw out the streets.
