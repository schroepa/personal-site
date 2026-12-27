---
title: "Two doors, one room"
description: "Some people know what they need to do. Others only notice while looking around. Why the same task in a customer portal gets two entrances but only one form."
date: 2026-12-27
tags: ["UX & Sprache"]
draft: true
social: "\"Which contract is this for?\" asks the form. The one I was just looking at! Why important tasks in a portal need two entrances."
---

You're looking at your electricity contract. Meter number, tariff, monthly payment. Then you remember you still have to send in your meter reading. You click "Submit meter reading", and the form asks: "Which contract is this for?"

This one, obviously. I was standing right in front of it.

It's not a big mistake. It's just the kind that tells you nobody was listening.

## Some search, some stumble

I'm currently designing a [customer portal](/projects/kundenportal-versorger) for a regional utility company. With tasks like the meter reading, people arrive from two directions.

Some got a letter. Meter reading by the end of the month, please. They log in with exactly one goal and look for the button. They aren't thinking about their contract, and why would they?

The others only wanted a look around. They ended up in their contract, read a bit, and noticed there that something needs doing.

Both want the same thing in the end. But "Which contract?" is a necessary question for the first group and a silly one for the second.

## Every task gets two doors

So the rule in the portal is: anything to do with a contract or a meter always has two entrances. That's meant for meter readings, monthly payments, moving house, cancelling and reporting a fault.

The first door is in the navigation and on the start page. If you go in there, you first pick what it's about.

The second is in the contract itself. If you come from there, you've already picked, and the form simply takes that over.

Behind both is the same room. One form, not two. Otherwise you build everything twice, and six months later one version looks slightly different from the other.

## Take it over, but say so

One thing goes wrong easily here. If the form takes over your choice silently, you no longer know what you're filling it in for. With two meters in the basement, that's awkward. The water reading ends up under electricity, and nobody notices until the bill arrives.

That's why there's a line at the top of the form that says what this is about. Next to it is a link: "Change". If you're in the right place, you read straight past it. If you're not, one click takes you to the selection, without going back and starting over.

It's like being at a counter. "This is about your electricity contract, right?" One short sentence, a nod, carry on.

<!-- PATRICK: What happens through the first door if someone only has a single contract? Does the selection step disappear? -->

## When a door is one too many

Two entrances doesn't mean a button everywhere. The portal also has a rule that you only see what makes sense right now. If no reading is due, there's no button for it. Not at either door.

And not every task needs this. I change my password in my account, and there's no contract attached to it. A second door is worth it where looking at a thing gives you the idea of doing something with it.

So far, this is built for the meter reading. Making it a fixed rule in the design system comes next, so that the other four tasks behave the same way.

## The quick test

You can check this in any product. Open some item: a contract, an order, an appointment. Click an action that belongs to it. Does the next screen ask you which item you mean?

Then someone only thought of the first door. Usually there's no bad intent behind it. Whoever designed the form came in through the front themselves.
