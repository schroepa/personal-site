---
title: "Eine Zahl, die hochzählt, statt umzuspringen"
description: "Warum die Kalorienzahl in Teller weich hochläuft, warum sie dabei nicht zappeln darf und wann eine Zahl lieber einfach stehen bleiben sollte."
date: 2026-12-31
tags: ["Motion & Shader"]
draft: true
social: "Aus 420 wird 680. Springt die Zahl, sehe ich nur die neue. Läuft sie hoch, sehe ich, dass etwas dazugekommen ist. Über eine kleine Bewegung und warum die 1 dabei stört."
---

An der Zapfsäule laufen die Zahlen mit. Du siehst, wie der Betrag steigt, und du weißt ohne Nachdenken: Da kommt gerade etwas dazu. Würde am Ende einfach nur der Preis aufploppen, wäre er genauso richtig. Du würdest ihm aber weniger glauben.

In [Teller](/projects/teller), meiner Ernährungs-App, gibt es auch so eine Zahl. Sie steht neben dem Ring auf der Startansicht und zeigt, wie viel heute schon gegessen wurde. Trägt man eine Mahlzeit ein, springt sie nicht auf den neuen Wert. Sie zählt weich hoch.

## Der Sprung verschluckt die Hälfte

Sagen wir, da steht 420, und nach dem Mittagessen steht da 680. Wenn die Zahl umspringt, sehe ich nur das Ergebnis. War da vorher etwas anderes? Hat sich überhaupt etwas geändert? Ich müsste mir die alte Zahl gemerkt haben, und das macht niemand.

Läuft sie hoch, ist die Antwort schon drin. Es ist mehr geworden, und zwar wegen dem, was ich gerade getippt habe. Entferne ich die Mahlzeit wieder, läuft sie zurück. Die Richtung sagt schon alles.

Lange dauern darf das nicht. Der Ring daneben braucht 400 Millisekunden und [schwingt nicht nach](/blog/federn-statt-kurven). Bei einer Zahl wäre Nachschwingen auch richtig falsch: Sie würde kurz 690 zeigen und dann auf 680 zurückgehen. Für einen Moment stünde da etwas, das nicht stimmt.

## Die 1 ist zu dünn

Der Haken kommt, wenn man es zum ersten Mal laufen sieht. Die Zahl zählt, und alles daneben zittert mit.

Das liegt an der Schrift. In vielen Schriften ist die 1 schmaler als die 0, weil das im Text besser aussieht. In Geist, meiner Schrift hier auf der Seite, habe ich nachgemessen: Bei 40 Pixel Schriftgröße ist „111“ 43 Pixel breit, „000“ dagegen 80. Fast doppelt so viel. Zählt eine Zahl durch, wird sie also ständig breiter und schmaler, und das „kcal“ dahinter hampelt hinterher.

In Teller stehen Zahlen deshalb in Geist Mono. Da ist jede Ziffer gleich breit. Wer keine zweite Schrift laden will, kommt oft mit einer Zeile CSS hin:

```css
.zahl {
  font-variant-numeric: tabular-nums;
}
```

Damit holt sich die Schrift ihre gleich breiten Ziffern, wenn sie welche dabeihat. Bei Geist sind „111“ und „000“ danach beide genau 72 Pixel breit. Nur wenn eine Stelle dazukommt, aus 980 also 1040 wird, braucht es noch Platz. Den hält man am besten gleich frei.

## Nicht jede Zahl braucht einen Auftritt

Du kennst diese Webseiten: „500+ Projekte“, „98 % zufriedene Kunden“, und beim Scrollen rattert alles von null hoch. Da ist nichts passiert. Niemand hat etwas eingetragen. Die Zahl tut nur so, als wäre sie gerade erst entstanden, und ich muss warten, bis ich sie lesen kann.

Auf meiner [Startseite](/) stehen auch zwei große Zahlen, die Anzahl der Projekte und die der Artikel. Die stehen einfach da. Sie ändern sich ja nicht, während du hinschaust.

Das ist für mich die ganze Regel: Eine Zahl darf sich bewegen, wenn sich gerade wirklich etwas geändert hat. Am besten durch die Person, die davorsitzt.

<!-- PATRICK: Bitte kurz in Teller prüfen: Läuft die Zahl beim Entfernen einer Mahlzeit auch weich zurück? Und was macht die Zahl bei „Bewegung reduzieren“? Laut Case Study gibt es dann nur Überblendungen. Wenn das auch für die Zahl gilt, passt hier ein Satz dazu. -->
