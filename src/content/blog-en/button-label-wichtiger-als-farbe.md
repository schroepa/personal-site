---
title: "Why a button's label matters more than its colour"
description: "We A/B test blue against green while the button has said “Next” for months. Why the label is the bigger lever and how good button copy is put together."
date: 2026-07-13
tags: ["UX & Sprache"]
draft: true
social: "Teams argue about hex codes while the most important button in checkout has said “Next” for years. Colour tells you where to click. Only the label tells you what happens next."
---

In seven years of e-commerce design at DefShop, I spent more time on button colours than on button text. Not because colour mattered more. Because colour was easier to test, easier to justify and easier to show in a sprint review. "We changed the CTA from blue to orange, conversion +2.3%" is a slide everyone gets. "We replaced 'Next' with 'Place order'" sounds like a nitpick. It isn't. It's usually the bigger lever, just harder to measure and harder to sell.

So here's my bold claim: if a team holds more meetings about hex codes than about button text, it has its priorities backwards. Colour says "an action is possible here". The label says what that action actually means. And it's the second piece of information people really need to decide. Not whether to click, but whether they're clicking the right thing.

## The comfort of optimising colour

Colour is a technical problem with a technical solution. You know WCAG 2.1: a contrast ratio of at least 4.5:1 for normal text, 3:1 for large text and UI components. You've got contrast checkers, you've got design tokens for `--primary` and `--primary-hover`, you can put two variants side by side in Figma and decide in five minutes which one "looks better". Colour can be tested in isolation, without thinking about copy, tone or the actual user problem. It's the part of UI design that feels most like engineering: measurable, comparable, with a clear success metric.

Text is less comfortable. Changing a label means asking: what actually happens when someone clicks here? Can it be undone? Does it cost money? Does it delete something for good? Those questions lead straight to product decisions, not stylesheet changes. They force design, UX writing and sometimes legal into the same room. No wonder many teams stick to colour, where the discussion is shorter and consensus comes faster.

I keep seeing the result: <!-- PATRICK: back this up or tone it down ("in almost every audit" isn't documented in the repo) --> well-thought-out, accessible, consistent button colour systems, and on top of them a label like "OK", "Submit" or "Next" that shows up in every other form on the web. The colour is production-ready. The text is a placeholder nobody ever replaced.

## What a label has to do that colour can't

Colour communicates hierarchy: this is the primary action, that one is secondary or destructive. That's it. It says nothing about consequence, context or reversibility. A red "Delete" and a red "Delete permanently" look almost identical to the eye, but they communicate completely different levels of risk. Only one of them actually warns you about what comes next.

For button microcopy I work with a simple pattern: **verb + object + consequence if needed**. "Next" is a verb without an object, it says nothing about where you're going. "Place order" is verb plus object, it says what happens. "Place order and pay" adds the consequence when it matters, for example on the last step of a checkout, where people should know money is about to move. The closer a button is to an irreversible or paid action, the more explicit its label has to be. The more harmless the action, the shorter it can stay.

That's not a nice-to-have for accessibility enthusiasts. It shows up directly in support costs. <!-- PATRICK: Is this accurate for DefShop? Otherwise rephrase. --> At DefShop we saw over several redesign cycles how unclear button labels in checkout led to duplicate orders, confused support requests and abandoned carts. Not because the button was the wrong colour, but because people weren't sure what "Next" would trigger at that particular step.

## Signal versus meaning

It helps to think of colour and label as two separate channels answering different questions. Colour answers: "Where should I look first?" That's purely about attention, solved with visual hierarchy: contrast, saturation, size. The label answers: "What happens if I click here?" That's about meaning, solved with language.

Trouble starts when teams try to answer the second question with the tools of the first. Red for "dangerous" actions is a common pattern, but colour alone doesn't carry that meaning reliably. People with colour vision deficiency (common estimates say around 8% of men and under 1% of women have red-green deficiency) don't rely on red as a warning anyway. Screen reader users don't get the colour at all, for them the label is the only information that exists. A button whose entire meaning lives in its colour is simply meaningless for a significant share of users.

That's where UX writing becomes an accessibility issue, not just a matter of style. "Delete" next to "Cancel" is a guessing game for screen reader users when both buttons are labelled as vaguely as in most dialogs ("OK" / "Cancel"). "Delete account permanently" versus "Cancel, keep account" is unambiguous, for everyone, whatever channel they perceive it through.

## Patterns from practice

A few examples I keep using as guardrails in design system and product work:

**Confirmation dialogs.** Instead of "Yes" / "No" or "OK" / "Cancel", repeat the verb from the question in the button. If the dialog asks "Do you want to archive this project?", the confirming button says "Archive project", not "Yes". That removes the mental translation between question and answer. People don't have to map a generic "Yes" back to the question in their head.

**Multi-step forms.** "Next" is identical across the whole flow and therefore meaningless: it doesn't tell step 2 of 5 from step 4 of 5. Better: the label changes with the next step ("Enter shipping address" → "Choose payment method" → "Review order"). It's more work to maintain, but it gives people an actual map instead of the same arrow pointing forward.

**Destructive actions.** Never a single ambiguous verb like "Remove" for something that can't be undone. The difference between removing an item from a list (reversible, one click on undo) and deleting an account (irreversible, data loss) has to be felt in the label, not just in a follow-up modal that many people click away before reading.

**Paid actions.** Anything that moves money should say so in the label: "Book now and pay" instead of "Confirm booking". That doesn't reduce conversion, as people often fear. <!-- PATRICK: confirm from your own experience --> In my experience it mainly reduces chargebacks, complaints and lost trust, because nobody feels tricked.

## Why A/B tests favour colour, and what that distorts

One structural reason colour gets so much attention in product teams: colour tests are statistically cleaner. You change a single visual variable, keep everything else constant, measure click rate. A textbook controlled experiment.

Copy tests are messier, because language has many dimensions. Change "Next" to "Place order" and you change length, specificity, tone and perceived urgency at the same time. A single A/B test can't cleanly isolate which of those caused the effect. That makes copy testing methodologically awkward, and many teams unconsciously drift towards what's easier to test rather than what has the bigger lever. <!-- PATRICK: name a concrete project or cut this sentence --> I've seen this in several projects: roadmaps with "colour system redesign" as its own workstream, while the actual wording in checkout stayed untouched for years because nobody could or would set up a clean experiment for it.

The pragmatic answer isn't to skip testing, but to take copy changes as seriously as visual ones, with clear before-and-after metrics (completion rate, support requests about that step, form error rate), even if you can't A/B test every single word in isolation. Qualitative testing with think-aloud ("What do you think happens when you click here?") often gives you stronger signals for labels than a colour split test. Just not a percentage for the next sprint review.

## The language dimension colour doesn't have

One thing that becomes very visible in international products: colour translates itself, text never does. A "Next" button works equally badly in every language, low on meaning, but at least consistently so. A precise label like "Place order and pay" has to be rethought in every target language, because tone, formality and legal conventions differ. In Germany, for instance, the so-called "button solution" in distance selling law has required since 2012 that the order button makes the obligation to pay unmistakably clear.

Many international design system teams underestimate this: a colour token can be shared across ten country variants of a product without a second thought. A button label needs a deliberate decision for every language, there's no shortcut. If you treat UX writing as an afterthought rather than a product decision, you'll notice at the latest during the first localisation, when a translation agency is suddenly asked to translate ten variants of "Next" with zero context and has to guess what's meant.

## How I safeguard labels

These days I treat button labels like design tokens: with a bit of governance of their own, not as free text anyone on the team makes up on the spot. A few rules that have held up across projects:

First: no button without a verb. "OK", "Next", "Go" aren't complete descriptions of an action. Second: consequences above a certain threshold (money, data loss, irreversibility) belong in the label, not just in a tooltip or helper text nobody reads. Third: read the label out loud before it ships. What looks neutral on screen often sounds unclear or even threatening when spoken. Fourth: check consistency across the flow. If one step says "Next" and the next says "Continue", you create a small, unnecessary irritation, and those add up.

These rules take more time than tweaking a hex code. But they're the part of the work that actually stops people from bailing out of uncertainty, double-clicking or contacting support because they didn't understand what a click would do.

## Why labels belong in the design system, not in free-text fields

A blind spot I see in almost every design system I look at: colour tokens, radius tokens, spacing tokens, all neatly defined, versioned, synced between Figma variables and code. But button text? Free text that every product owner, developer and designer writes themselves when in doubt, usually right before the merge. That's exactly where the inconsistencies a design system is meant to prevent creep in, just in language instead of visuals, which is why they're noticed less often. Nobody has a diff check for tone.

The approach I now push for in projects treats recurring label patterns like content tokens: a small, versioned collection of standard wordings for the same old situations: confirm, cancel, delete, save, continue and pay. Not as rigid, untouchable strings, but as vetted starting points you deliberately deviate from when a specific context calls for it, instead of reinventing them under time pressure for every new form. It's the same logic a design system applies to colours or spacing: don't make every decision from scratch, fall back on vetted defaults and only deviate with a reason.

At Oetker Digital, where I was embedded directly in the engineering team instead of working through a classic handoff process, exactly that turned out to be the difference that counts: because copy decisions went through the same review cycle as component decisions, there was never a moment where a technically finished feature sat waiting with placeholder text for UX writing to catch up. Wording was part of the definition of done, not a polishing step that's the first thing cut when time runs short.

## The business lever behind it

For product owners, the difference between optimising colour and optimising labels is mostly about impact. A colour change shifts attention by a few percentage points at best. A precise label directly reduces the friction that leads to abandoned forms, duplicate transactions and avoidable support requests. And every avoidable support request is one a team doesn't have to handle, document and escalate. <!-- PATRICK: back this up or tone it down --> In checkout and onboarding flows where I've seen this in practice, unclear microcopy correlates directly with drop-off at exactly the step where the label was ambiguous, not where the colour lacked contrast.

That translates into concrete sprint planning: instead of a colour system workstream that ties up design reviews and accessibility sign-offs for several sprints, many form and checkout problems just need a targeted copy audit with a UX writing focus. Far cheaper, and measurable through support ticket volume rather than a shaky colour split test. If you budget for UI polish but not for microcopy review, you're optimising the wrong lever and you'll pay the difference later in support hours.

In the end, a button isn't a visual object that needs to look good. It's a promise about what happens next. Colour makes the promise visible. Only the label keeps it.
