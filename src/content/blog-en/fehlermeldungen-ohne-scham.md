---
title: "Error messages that don't shame anyone"
description: "Many error messages sound like a teacher with a red pen. Where that comes from, which words trigger it, and how to say the same thing in a kinder way."
date: 2026-12-23
tags: ["UX & Sprache"]
draft: true
social: "\"Invalid input\" translates to: you did something wrong, and I'm not telling you what. How error messages sound when the form takes a look at itself for once."
---

You type your phone number into a form. With spaces, the way people write phone numbers. Red. "Invalid input." You take out the spaces. Red. "Invalid input." You take out the brackets. And at some point, very quietly, you think: am I too stupid for this?

You're not. Your number was right the whole time. The form just expected one very specific way of writing it and kept that to itself.

I've written before about [why error states are so honest](/en/blog/fehlerzustaende-sind-ehrlich). That was about what a product does when something goes wrong. This one is about how you feel afterwards. Because many messages are factually correct, and you still feel like you're back in third grade, standing at the blackboard.

## Shame is a bad teacher

People who feel embarrassed don't get more careful. They leave. Or they carry on with a knot in their stomach and trust themselves a little less at the next field.

What makes it really mean is that it doesn't hit everyone equally. If you deal with forms every day, you swear briefly and try something else. If you already feel unsure, about technology, the language or the subject, you take the message personally. The people who need help are the ones who get slapped.

And then there's what forms tend to be about. Money, health, government, contracts. You're rarely at your best there.

## Who's actually to blame here?

My quickest test for an error message: who's the culprit in the sentence?

"You entered an incorrect date." Culprit: you. "Your input is invalid." Culprit: also you, just with a detour. "This date is in the past." Culprit: nobody. It just says what's going on.

And then there's the version you almost never read: "We didn't understand that." Culprit: us. Even though that's the most accurate one surprisingly often. A phone number with spaces isn't a mistake by the person. It's a weakness of the form.

A few examples, the way you might find them anywhere:

| Sounds like a red pen           | Sounds like help                                                    |
| ------------------------------- | ------------------------------------------------------------------- |
| "Invalid input"                 | "The house number is still missing."                                |
| "Wrong format"                  | "Please write the date like this: 24/12/2026"                       |
| "Password too weak"             | "Four more characters and you're good."                             |
| "Required field not completed"  | "We need your email to send you the confirmation."                  |
| "Meter reading not plausible"   | "This reading is lower than last time. Could you take another look?" |

There's no "unfortunately" on the right, and no "oops". It gets friendly because the sentence helps you move on. Nice words on their own don't change anything. "Oops, looks like something went wrong!" is still a red pen, just one with glitter.

## Words I no longer use

There are a few words that drag every message down. Invalid. Incorrect. Illegal. Denied. Not plausible.

They come from the workshop. In code, "invalid" just means something doesn't match the rule. It's completely neutral there. In red, right next to my name, it isn't neutral anymore. Now it says my last name is invalid. For people with a hyphen, an apostrophe or only two letters in their name, that really happens.

In [Teller](/projects/teller), my nutrition app, there's even an automated test for the tips that finds words like "bad" and "forbidden". That's about food, but you can copy the idea one to one. Write down five words that must never appear in an error message, then search for them. It takes ten minutes, and it's a bit of a shock.

## "Please check", not "wrong"

My favourite example of how much a small difference can do is also from Teller.

You can paste the ingredients of a recipe straight in. The app then reads it line by line and tries to work out what you mean. That often works, but not always. "A handful of the good cheese" isn't an easy one for a machine.

The old way would have been a list of errors: three lines recognised, two errors. In Teller, the lines it's sure about say "recognised" and the others say "please check".

Two words, but the roles are swapped. The app did its best, isn't sure in two places and asks me for help. I didn't do anything wrong, I just know better than it does. Which, strictly speaking, is true.

It's similar when something is still missing on the plate. You don't see an error, you see an open item. Tapping it takes me to exactly the place where I can add it. "Not finished yet" is a different thing from "wrong".

## Don't interrupt

Tone is only half of it. The other half is timing.

Some forms start complaining at the first letter. I type a "p" into the email field and it turns red: "Please enter a valid email address." Yes. Working on it. It's like someone correcting you after the first word, before you've finished the sentence.

My rule of thumb: speak up when someone is done with the field, meaning they've moved on. And once the problem is fixed, the message goes away immediately, while they're still typing. Be patient with criticism, be quick with the all-clear.

There's one exception. If you can help while someone is typing, you're allowed to say something earlier. "Four more characters" on a password isn't criticism, it's a countdown.

## Best case, nobody notices

Back to the phone number. The best message for that one is no message.

Spaces, brackets, hyphens: a computer can clear those away in no time. It just has to want to. The same goes for an IBAN in blocks of four, a comma where you expected a decimal point, and the accidental space after the email address that phone keyboards love to add.

If a form understands what you meant and complains anyway, that's no longer an error. That's pettiness. So before I polish a message, I ask: can't we just accept this?

And the second question: could we have said it earlier? If the password needs twelve characters, that belongs next to the field. Not in the message afterwards. A rule I only learn about after breaking it is a trap.

## When you can't say everything

There's one place where being open hurts: the login. "This password doesn't belong to this email" sounds helpful, but it tells any stranger that the account exists. So many sites stay vague on purpose.

Vague doesn't have to mean cold, though. "Incorrect credentials" sends me back with no idea what to do. "That email and password don't match. You can try again or have a new password sent to you" gives away just as little and offers me two things I can do. And forgetting a password really does happen to everyone. No reason to get stricter in tone.

## A look at my own workshop

I'm in a glass house here, by the way. In the [Gradient Studio](/en/tools/gradient-generator) on this site you can export gradients as video. Not every browser can do that in every format.

I like one of the messages for that: "Your browser can't encode MP4. WebM works in real time." It says what the problem is. The problem isn't you. And it names a way that works. You could find a simpler word than "encode", but fair enough.

I don't like the other one. If something unexpected happens, it says "Export failed", a colon, and then the raw technical text. Usually cryptic. That helps me when I'm fixing things, but it helps nobody who's exporting. This would be better: "The export didn't work. Try again or pick a smaller size." With the technical details tucked away somewhere for anyone who wants to write to me about it.

This kind of thing doesn't come from bad intent. It happens because, while you're building, you're glad to have a message at all. And then you never pass by again, because the error never shows up for you.

<!-- PATRICK: Do you have an error message from a real project (anonymous is fine) that people complained about or that you rewrote? It would fit perfectly here. And: should I rewrite the export message in the Gradient Studio while we're at it? -->

## Colour and placement talk too

You can write the kindest sentence in the world and then put it across the whole screen in screaming red with a warning triangle. Nobody will read the sentence.

I'm not against red in general. If a bank transfer didn't go out, I want to see that immediately. But a missing house number isn't an emergency. A calm note right at the field will do, with a small icon so you can spot it without the colour.

Right at the field is the important part. A summary at the very top, "Please correct the highlighted fields", sends me on a treasure hunt. And please, please keep what I've already typed. A form that empties itself after an error doesn't need words anymore. Message received.

## Read it out loud

The best test is free. Imagine someone sitting next to you, filling in the form. You're watching. Now the error happens, and you read the message out loud, exactly as it's written.

"Invalid input."

Would you say that to a person? To your mum? To a customer who's trying to buy something from you right now? You'd probably say: "Ah, they want it without the spaces. Hang on."

There it is, your error message. You just have to write it down. Or take the space out yourself.
