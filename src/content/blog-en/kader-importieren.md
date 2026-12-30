---
title: "Nobody enjoys typing in a squad"
description: "Before you can rate your first player in Fusca, they have to be in there. How importing from other sites works, and what happens when one of them locks up."
date: 2026-12-30
tags: ["Werkstatt"]
draft: true
social: "An empty app is just work at first. In Fusca you fetch a squad with a link instead of typing it in. And when the source locks up, you get less, but never nothing."
---

Imagine you want to try a new app. It's about football, you're a scout, there's a match tomorrow. And before you can observe anything at all, you're supposed to type in an entire youth squad. First name, last name, position, date of birth. By the sixth player you're wondering whether the notebook wasn't good enough after all.

That's where an app loses people before it had a chance to show what it can do. So in [Fusca](/projects/fusca), my scouting app for amateur and youth football, you can import a squad.

## Link in, squad out

The names are usually out there already. On Transfermarkt, for example, or on the club's page at fussball.de, the big German site for amateur football. You give Fusca the address and the app fetches what it can find: name, position, date of birth.

Nothing gets added without asking. First you see a table with everything it found, and you confirm the entries one by one or all at once. That's an extra step, but I don't want someone else's data running straight into your collection. Maybe it's the wrong team. Maybe someone moved clubs ages ago.

And if you import the same squad again a few months later, you won't end up with every player twice. Fusca remembers which site a player came from and what number they have there. The number is safer than the name, because there's probably more than one Leon Müller in German youth football.

## And when the source locks up?

Now for the uncomfortable part. These sites aren't mine. They can look different tomorrow, and some squads are locked. That happens on fussball.de.

The easy way out would be an error message: "Import failed." Then you're back in front of the empty app, typing.

In that case Fusca takes what's still there, which is a plain list of names. Position and date of birth are missing, you have to add those yourself. It's less than you wanted. But the names are in, and the typing shrinks to the part that's really missing.

By now I think that's almost more important than the import itself. Between "works" and "doesn't work" there's often something you can still use. You just have to plan for it.

<!-- PATRICK: Did you try this with a real club? How many names came through, and what was missing? -->

## Every source gets its own plug

So that one broken source doesn't take everything down with it, each one is built separately. It's like a travel adapter: the socket looks different in every country, your charger stays the same. If a site changes its layout, I fix that one plug. If a new source comes along, I build a new one and leave the others alone.

I still wouldn't rely on any of them. The import is a shortcut, not a foundation. Fusca also works if every source disappears at once, you're just typing again.

## Day one counts

With new apps, people talk a lot about the homepage and very little about the moment after it, when everything is empty and the work is on the user. Have a look at what people have to type into yours before something useful happens for the first time. Then ask yourself whether it isn't already written down somewhere.
