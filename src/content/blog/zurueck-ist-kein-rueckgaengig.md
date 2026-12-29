---
title: "„Zurück“ ist kein Rückgängig"
description: "Warum die Filter in meinem Blog in der Adresse stehen, aber nicht im Verlauf, wo das in Shops falsch wäre und welche meiner Listen es noch nicht kann."
date: 2026-12-29
tags: ["UX & Sprache"]
draft: true
social: "Fünfmal filtern, einen Artikel lesen, zurück. Und dann? In meinem Blog steht die Liste noch genau so da. Dafür merkt sie sich jeden Klick, ohne daraus einen Schritt im Verlauf zu machen."
---

Du suchst in einer Liste, filterst, klappst mehr Einträge auf, liest den siebten Treffer und gehst zurück. Die Liste steht wieder am Anfang. Kein Filter, kein siebter Treffer, alles auf Los.

Das wollte ich in meiner [Blog-Übersicht](/blog) nicht haben. Also musste ich klären, was „Zurück“ dort eigentlich heißt.

## Die Adresse merkt sich alles

Klickst du bei mir auf ein Thema, ändert sich oben im Browser die Adresse. Dort steht dann, welches Thema an ist, was du ins Suchfeld getippt hast und wie viele Zeilen offen sind.

Das ist wie ein Lesezeichen, das von selbst mitwandert. Du kannst den Link verschicken, und die andere Person sieht dieselbe Auswahl. Und wenn du aus einem Artikel zurückkommst, liest die Seite ihre eigene Adresse und baut die Liste wieder so auf, wie du sie verlassen hast.

Eine Kleinigkeit hängt noch daran. Die Liste muss schon aufgeklappt sein, bevor der Browser an die alte Stelle scrollt. Sonst ist die Seite zu kurz, und du landest irgendwo, nur nicht bei deinem siebten Treffer.

## Aber kein Schritt im Verlauf

Früher hat jeder Klick auf ein Thema einen Eintrag im Verlauf erzeugt. Wer fünf Themen durchprobiert hatte, musste fünfmal zurück, um die Seite zu verlassen, und schaute dabei seinen eigenen Klicks rückwärts zu.

Jetzt wird die Adresse überschrieben statt gestapelt. Im Code ist das ein einziges anderes Wort: `replaceState` statt `pushState`. Einmal zurück, und du bist da, wo du vor dem Blog warst.

Einen Filter rückgängig machen geht trotzdem. Die Themen sind immer sichtbar, und ein zweiter Klick auf das aktive schaltet es aus.

## In einem Shop wäre das falsch

Das ist keine Regel für alle Seiten. Das Baymard Institute hat untersucht, was Leute in Online-Shops vom Zurück-Knopf erwarten, und [empfiehlt das Gegenteil](https://baymard.com/blog/back-button-expectations): Zurück soll dort den letzten Filter wieder wegnehmen.

Ihre Begründung leuchtet mir ein. Wenn sich nach einem Klick fast alles ändert, fühlt sich das an wie eine neue Seite, egal, was technisch passiert ist. Wer in einem Shop Größe, Farbe und Preis einstellt, baut sich Schritt für Schritt eine Auswahl. Da ist jeder Schritt etwas wert.

In meinem Blog gibt es sechs Kacheln, von denen immer genau eine an ist. Das ist eher ein Lichtschalter als ein Weg. Darum habe ich mich so entschieden. Hätte ich drei Filter, die man kombinieren kann, würde ich es anders machen.

<!-- PATRICK: Hast du das mal bei jemandem beobachtet oder selbst erlebt, dass „Zurück“ etwas anderes getan hat als erwartet? Ein Satz dazu wäre hier gut. -->

## Und meine Startseite kann es nicht

Beim Schreiben ist mir aufgefallen, dass ich das nur halb gelöst habe. Auf der [Startseite](/) gibt es auch eine Liste mit Filter: Projekte, Artikel, Tools. Die merkt sich nichts. Filtern, lesen, zurück, und es steht wieder „Alle“ da.

Das kommt auf die Liste. Bei dir vielleicht auch: Filter setzen, einen Eintrag öffnen, zurückgehen. Dauert zehn Sekunden, und danach weißt du, ob deine Seite sich an dich erinnert.
