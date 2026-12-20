---
title: "Trust as a feature: a finance calculator that sends nothing"
description: "My German pension calculator alterli doesn't send a single input to a server. Why that's a design decision, what it costs, and how to make it visible."
date: 2026-12-20
tags: ["UX & Sprache"]
draft: true
social: "My pension calculator alterli doesn't send a single input anywhere. No server, no cookie, no tracking. Reload the page and it's all gone. Why that isn't a bug, it's the actual feature."
---

You know the drill. You want to find out how much pension you'll get one day. You end up on an insurance company's website and type in your age, salary and marital status. At the end there's a number that looks suspiciously good. And right below it, a big button: "Book your consultation now".

That's when you start wondering: where is my data now? And who's going to call me next week?

That's exactly the feeling I wanted to get rid of with [alterli](/projects/alterli). alterli is my retirement calculator for Germany. It compares the state pension, civil servant pensions and the various German subsidised schemes, including the new retirement savings account coming in 2027, depending on your job type. And it has one property you can't see, but that carries everything else: **it doesn't send a single input anywhere.**

## The distrust is justified

Almost every pension calculator online belongs to an insurer, a bank or a comparison site. That's not an accusation. They earn money from contracts, that's the business. But it also means the calculator has a job, and that job isn't only to inform you.

Once you get that, you read every number differently. Is the result this good because it's true? Or because I'm supposed to sign something afterwards? And when I type in my gross salary, does it end up in some customer database?

<!-- PATRICK: Was there a specific moment that gave you the idea for alterli? A calculator, an advice session, a letter from the pension fund? -->

I don't think you can talk that distrust away with a sentence. "We take your privacy seriously" is on every website. Nobody believes it anymore. You have to build it.

## Built, not promised

alterli has no server that sees any of your inputs. That isn't a promise in the privacy policy. It's simply how it's built.

The site is built once and then just delivered, like a printed booklet. The questionnaire runs entirely in your browser. Everything you enter only lives in the memory of that one page. No cookie, no browser storage, no tracking on that page. And there's no place in the code that sends inputs anywhere. The maths happens on your device too, in two small files that hold all the calculation logic.

A comparison that helps me: most calculators are like a form you hand in at a government office. You fill it in, pass it over the counter, and someone else does the maths. alterli is like a pocket calculator someone hands you. You type, you see the result, you put it down again. Nobody's looking over your shoulder.

And then there's the one sentence that shows best how seriously this is meant: **if you reload the page, everything is gone.** Your whole analysis. That's not a bug. That's exactly how it's supposed to work.

## What it costs

I won't sugarcoat it. This decision has a price, and I paid it on purpose.

There's no link to share your result. No saving to continue tomorrow on your laptop. No account, no login. If you need your analysis again in three months, you fill in the questionnaire again.

For a lot of products that would be a problem. For alterli it's the logical consequence. Every convenience feature that keeps your data longer than one visit would need some kind of storage. And as soon as there's storage, there's the question of who can get to it. I decided not to let that question come up at all.

The nice side effect: because nothing is stored, there's no database, no server, no running costs and no data retention questions. The site just sits there, like a file.

## Making the invisible visible

Now comes the actual UX problem. You can't see that nothing gets sent. To the person in front of the screen, alterli looks like any other calculator at first. How are they supposed to know it's different here?

My answer: say it where the worry is biggest. Not in a banner on first load that everyone clicks away. But right at the moment people hesitate.

So in the questionnaire, every step has a small note in the bottom left: "No data storage" (in German, "Keine Datenspeicherung"). Always in the same spot. Including the moment you're asked for your gross salary. That's not a cookie notice out of habit, it's deliberate repetition. Right where most people are most sceptical, the answer is already there.

I think that's a rule for every trust promise: don't say it once, loudly, at the start. Say it quietly, but exactly where the question comes up.

## Honest also means: the sentence first, then the chart

Trust isn't only about data, though. It's also about what the result looks like.

Many calculators end with a dashboard of ten tiles, three charts and a score. Looks like a lot of information. But afterwards you often don't know what you actually learned.

After the questionnaire, alterli first shows just one sentence. I call it the "honest moment". Something like this (translated from German):

> "Your state pension: about €442/month. Riester adds about €151 on top — €593 in total. You pay €1,025/year and get a €175 subsidy; the 2027 retirement savings account could grow faster."

No traffic light, no points, no infographic. Just the essentials, in plain language, with your numbers. That sentence doesn't reassure and doesn't sell. It just says how things are. Only after that, if you want, does the full dashboard open with charts and recommendations.

Internally, alterli does calculate scores, for subsidies, stability, risk and benefit. But they never show up as a bare number. They feed into the text. I didn't want anyone fixating on a 64 out of 100 without knowing what it means.

## Honest also means: admitting what you can't do

There's one group alterli deliberately doesn't calculate a number for: members of professional pension schemes in Germany, like doctors, lawyers, architects or tax advisers. Their rules differ so much from scheme to scheme that a general calculator could only guess.

So alterli doesn't guess. If you pick that group, you get a friendly note that a serious calculation isn't possible here, instead of a number that might be wrong. In the code it's called a "soft exit".

For a product, that feels wrong at first. You're losing users. But I think that's exactly what makes the rest believable. A calculator that's willing to say "I don't know" suddenly sounds much more honest in all its other answers.

## And the small things in the questionnaire

Trust also comes from small details. A few I paid attention to:

- **One question per step.** Seven steps, and every question has a reason in the calculation. There's no question that's only there to learn more about you.
- **Say clearly why an answer is needed.** Gender, for example, is only asked because it statistically affects how long people draw a pension on average. And it says so.
- **The Next button stays greyed out until the input fits.** No error message afterwards, but a state you see right away.

<!-- PATRICK: Please check that the reason for asking about gender is actually visible in the interface. The case study says it's "only relevant for the statistical pension duration"; if that isn't in the questionnaire, drop this point. -->

## What I'm taking away

Trust isn't a piece of text. It's a series of decisions you have to make before you write the first line of copy. With alterli, the most important one was technical: no server. Everything else, the small note, the honest sentence, the soft exit, builds on that.

Three things I'd tell anyone building something where people type in personal numbers:

- **Ask yourself first whether you need the data at all.** The safest database is the one that doesn't exist.
- **Say it where the worry starts.** Not in the small print, not in a banner, but next to the field that makes people uneasy.
- **Admit what you can't do.** An honest gap makes the rest more believable than any chart.

And if someone asks why there's no "save result" button? That's the best question anyone could ask. Because the answer is the whole product.
