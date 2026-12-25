---
title: "Zero contracts, a hundred contracts"
description: "The average customer is hardly any work to design for. Why an empty account and a housing company taught me far more about a customer portal."
date: 2026-12-25
tags: ["UX & Sprache"]
draft: true
social: "One customer, one electricity contract, everything looks lovely. Then someone shows up with zero contracts and someone with hundreds, and the layout falls over. Why I now start with those two."
---

The same person tends to live in all my designs. They have one electricity contract, maybe gas as well, a surname with seven letters, and they never do anything unusual. Every screen looks good with them in it.

Right now I'm designing a [customer portal for a regional utility](/projects/kundenportal-versorger). Electricity, gas, water, and quite a bit more later on. This easy-going person exists there too, of course, and there are many of them. But they taught me next to nothing about the design. Two others did that: someone without a single contract, and a housing company with hundreds.

## The middle can take anything

With two contracts, pretty much any layout works. Two cards side by side, done. Two rows on top of each other, also fine. Make them big or small, colourful or grey. Nothing pushes back, so you never find out whether the idea is any good.

It's like a shelf with two books on it. Looks sturdy. Whether it is sturdy, you only know once it's full. And whether it still looks like a shelf when it's empty, rather than a plank someone forgot on the wall, is a question of its own.

At the edges, things start to push. And where something pushes, you have to make a decision.

## Zero: someone's here, but nothing else is

Let's start with the empty account. Sounds like an error at first, but it isn't one. Someone has signed up and hasn't ordered anything yet. Or their last contract has ended and they're stopping by anyway.

The portal's home page answers three questions, in this order: What's open? How much am I using? Do I need to submit a meter reading? With zero contracts, the answer is the same three times: there isn't any.

And there you are, facing a decision the easy-going person would never have asked of you. What is this page, actually, when everything on it goes away? Three empty boxes saying "No data" would be the lazy answer. It makes a perfectly healthy account look like the server just died.

One rule helped me here, and it now applies across the whole portal: if something makes no sense right now, it isn't shown. If you have no meter, you don't see a button for submitting a reading. Not even a grey one. The empty account is the toughest test of that rule, because almost everything drops out. What's left is only what's really there for this person.

<!-- PATRICK: What does the home page show for an account without a contract in the current design? One sentence, as far as confidentiality allows. -->

By the way, the gap between "nothing yet" and "nothing any more" is bigger than it looks. Both accounts have zero contracts. But one person is just getting started, and the other is probably looking for an old bill. Same number, two different people. You only notice that when you take the zero seriously.

## A hundred: a list turns into a puzzle

Now the other end. A housing company doesn't have an electricity contract. It has hundreds. There can be one for every stairwell, every underground car park and every empty flat.

Lay all of those out as pretty cards and you'll be scrolling until home time. And every card says "Electricity".

"Electricity" a hundred times over isn't an overview. Two things in the portal came out of this that a household with one contract would never have needed.

The first is a switch between cards and a list, along with search, filters and pages. If you have two contracts, you stay with the cards. If you have two hundred, you take the list.

The second is less flashy, and I like it more. Contract titles carry an extra bit that says where the connection is. It comes straight from the billing system. That turned "Electricity" into something you can find again.

Nobody had to invent anything for that. The information was there all along. As long as you only picture a single contract, you just don't notice it's missing. Everyone knows which one you mean.

## Fixing the edges often helps the middle

Kerbs are lowered at crossings so that people in wheelchairs can get across. Everyone uses them: with a pram, with a suitcase, with the bike they happen to be pushing.

The location in the title works the same way. It was made for the housing company. But if you have a flat and also pay for the electricity in your garage, you already have "Electricity" twice in your list. And if you're moving, you may have the old and the new address at the same time for a while.

Same story with the services. Today there are three. Later on come things you wouldn't expect from a utility: the swimming pool, buses, parking, internet. So the project has a rule that every layout has to work with six services or more, even though none of the new ones has been drawn yet.

That changed the chart on the home page, for example. With three lines in one picture, you can still find your way somehow. With six, it's a plate of spaghetti. So it only ever shows one service, with a switch. And what do you know, that's easier to read with three services too.

I won't claim it always works out. Sometimes the fix for the edge really only helps the edge. But often enough, the extreme case is just the normal case with the volume turned up. The problem was already there, you could simply ignore it.

## One person, two accounts

Not every edge is a number. Customer feedback brought up a case that's easy to miss from behind a desk: people have signed contracts under different email addresses. One with their private address, say, and one with their work address. Now they'd like everything in one place.

One person, one account: that sounds so obvious that you don't even write it down. And what isn't written down doesn't get questioned.

The portal now has a planned way to merge accounts. How to check that it's really the same person is for the utility to sort out. That isn't a design question, and I'm not going to pretend it is.

For me, that's the real lesson. I can write down the edges I know about. The dangerous ones are where I mistake an assumption for a fact. You rarely find those on your own. You need the people who talk to real customers every day. Customer service is on first-name terms with the special case.

## How to look for the edges

Before every design I go through a checklist, and states are the longest part of it. If you only want to hunt for extremes, a few simple questions get you a long way:

- **What does it look like with zero?** And why is it zero: nothing yet, nothing any more, or nothing right now?
- **What does it look like with one?** A list with a single entry quickly looks silly, especially with search and filters on top.
- **What does it look like with a hundred?** How do you recognise a single entry then?
- **What if an assumption is wrong?** One person, one account. One contract, one address. Write down everything that starts with "one", then try it with "two".
- **What if the device gives up?** A swimming pool ticket on your phone is handy until the battery dies.

The fourth question is my favourite because it's so cheap. You take a sentence about your own product, swap one word and see if it hurts.

After that, it's worth drawing the two ends first, roughly, without colour. Only when an idea works with zero and with a hundred does the easy-going person get their turn. By then their screen is almost done, because there's hardly anything left to decide in the middle.

## Do you have to design for every special case?

No. Otherwise you'd never finish, and at some point the product would look like a tax form.

For every edge, I ask two things. How bad is it for the person if we ignore this? And what does it cost the company? In the portal, every proposal needs both reasons anyway: one for the people using it, one for the client.

With the housing company, both add up right away. Without a list, nobody there can find a contract, so they call. And those are exactly the customers with the most contracts. That makes the switch more than an extra for a handful of oddballs. It helps people who could hardly use the portal otherwise.

There are also edges where the answer is: that doesn't work here, and we'll say so nicely. You can only submit a meter reading in the portal when you're signed in, for example. That's less convenient, but every reading ends up with the right account. An edge you draw on purpose is perfectly fine. The annoying ones are those people trip over because nobody knew they existed.

## Rare for whom?

I'm not that fond of the term "edge case". It sounds like someone standing at the edge, getting in the way.

For the empty account, though, zero is no edge case. It's the first impression. For the person managing contracts at the housing company, hundreds of them is just a Tuesday.

All of this is only rare in my Figma file. That one person with the short surname still lives there. They're welcome to stay. They just have to wait until the other two have had their turn.
