---
title: "A folder full of text files as a database"
description: "Why my project management tool ProMan has no server and stores every task as Markdown in a folder on your own disk. And where that hurts."
date: 2026-12-19
tags: ["Werkstatt"]
draft: true
social: "My project management tool has no server. Every task is a text file in a folder on your own disk. Readable in Obsidian, in Finder, in ten years. Why I built it that way, and where it hurts."
---

How many project management tools have you switched between? I've stopped counting. And every time, the move was the worst part. Export as CSV, import into the new tool, half the fields don't make it, attachments are missing, comments are gone.

<!-- PATRICK: Which tools were they for you? One or two names and one concrete moment when a move hurt. -->

The problem isn't any single tool. The problem is where the data lives. Almost always on someone else's server, in a format only that tool understands. The tasks belong to you, but you can only read them with permission.

With [ProMan](/projects/proman) I turned that around. ProMan is my own project management tool, with a kanban board, list, timeline, calendar and docs. And it has no server. Everything lives in a plain folder on your own disk.

## Every task is a file

When you open ProMan for the first time, it asks you for a folder. I call that folder the vault. From then on, ProMan writes everything into it.

Each task becomes its own text file in Markdown. A few lines at the top with things like status and due date, then the title, then the description. Clients, projects and people live in a single file called `clients.json`. Docs are Markdown files too, attachments sit in their own subfolder.

```
my-vault/
  clients.json
  tasks/ACM-WEB-1.md
  tasks/archive/
  docs/DOC-*.md
  attachments/
```

That's it. No database, no account, no cloud.

The comparison I like best is a filing cabinet. Most tools are like a safe deposit box at a bank: secure, convenient, but you only get in during opening hours, and if the bank closes you've got a problem. ProMan is a filing cabinet in your own office. ProMan is just the person who keeps it tidy.

## What you get for it

The nicest side effect is that ProMan isn't the only program that can read the folder.

You can open the vault in Obsidian, a popular notes app, and see every task as a note. You can put it under Git and see who changed what and when, for every task. You can search for a word in Finder and find the task even when ProMan isn't running. And if ProMan no longer exists in ten years, they're still text files. Any device can open them.

There's one rule that mattered to me: **nothing gets deleted.** Done and removed tasks move into an archive folder. If you click a task away by accident, you get it back from there. No support ticket.

And if you just want to try it out, you don't have to connect a folder at all. ProMan then saves in the browser and shows some sample data.

## Five views, one file

One worry I hear a lot when I explain this: text files are far too simple for a real tool. What about the board, the timeline, the calendar?

The answer: the views are just different lenses on the same files. A task lives in the folder once. ProMan shows it as a card on the kanban board, as a row in the list, as a bar in the timeline and as an entry in the calendar. Move the card on the board and you change one line in the file. That's all that happens.

That has an upside I underestimated at first. Because there's only one source, the views can never drift apart. There's no "the board says done, but the calendar still shows it open". There's only the file, and the file says what's true.

That's also why ProMan's start page doesn't show a dashboard full of charts, just four numbers: open, urgent or overdue, due this week, in progress. In the morning that's all you need to know where to start.

And if you do need to get out, you still get your data in the usual formats: as a spreadsheet for Excel and as a calendar file for your own calendar. You just don't have to, to get to your data.

## A team without a server

The obvious question: what if there are two of us? Without a server, there's nobody to merge changes from two people.

For small teams I built a simple answer. You put the vault on a shared network drive in the office. On start, everyone picks "I am …". ProMan remembers a kind of fingerprint for every file. If someone else has changed the file in the meantime, the fingerprint no longer matches. Then ProMan shows a notice instead of just writing over it. And files are saved in a way that never leaves one half-written on the disk.

In the project it's called "soft concurrency". It's not Google Docs, where five people type at once. It's more like a shared fridge with a note on it: whoever takes something out can see whether someone else got there first.

<!-- PATRICK: Do you use ProMan together with anyone? If so, one sentence on how well soft concurrency works day to day. -->

## Where it hurts

As nice as that sounds, it comes at a price. I don't want to hide that.

**Not every browser plays along.** A website being allowed to open and write to a folder on your disk, with your permission, is a fairly new browser feature. Not all of them support it.

<!-- PATRICK: Please check and fill in which browsers can connect the folder in ProMan (probably Chrome and Edge today, not Safari and Firefox) and what the others get instead. -->

**No access on the go.** If the folder is on your laptop, it's on your laptop. You can't get to it from your phone, unless you put it in a folder that syncs anyway, say via iCloud or Dropbox. But then there's a server in the picture again, just one you picked yourself.

**You still need strict rules.** Without a database keeping watch, the program has to keep watch itself. So ProMan blocks a few things outright: a task can't be marked done while subtasks are still open. And circular dependencies, where A waits for B and B waits for A, can't be saved in the first place. In a classic app the server would check that. Here it's my job.

## Built like the folder: no extra baggage

The way ProMan is built fits the idea. There's no big framework like React, no ready-made component library, no Tailwind. Just TypeScript and a design system of my own with its own tokens.

Surfaces build on each other, from the canvas through the sidebar to floating elements. Hierarchy comes from surface and depth, not borders. The typeface is Geist, like on this site. And the colour scales come from [Tintfield](/projects/tintfield), my colour scale tool. You can swap them out directly.

That's not purism. It's the same idea as the folder: the fewer outside parts, the less anyone can take away from me later or break with an update.

## Tests as a promise

A tool without a server has to be able to rely on itself. So besides the usual tests, ProMan has two kinds I'd never built before.

One kind checks the design. For example, that no unstyled browser dropdown ever slips into the interface, and that the contrasts are right. The other kind checks promises to users, rules for how the app is supposed to feel. Both run automatically on every change.

<!-- PATRICK: A concrete example of a UX contract test would help here. Which rule does one of these tests check? -->

## What I took away

Local-first isn't a trend for tech fans. It's an attitude towards the people who use a tool. It says: your data belongs to you, not just on paper, but in a way that lets you read it any time without me.

That doesn't make building it easier. A lot of what a server would handle for you, you have to solve yourself. But every time I open the vault in Finder and see my tasks as plain files, I know why I did it this way. The best export format is the one you don't need to export.
