---
title: "color-mix(): wie ich mir zehn Grautöne spare"
description: "Statt für jede Linie und jede Fläche eine eigene Farbe anzulegen, mische ich sie aus der Textfarbe. Ein CSS-Befehl, der hell und dunkel automatisch mitgeht."
date: 2026-12-22
tags: ["Design Engineering"]
draft: false
social: "Meine Trennlinien haben keine eigene Farbe. Sie sind die Textfarbe mit 12 % Deckkraft, gemischt per color-mix() in CSS. Ergebnis: zehn Grautöne weniger, und der Dunkelmodus geht von selbst mit."
---

In vielen Design Systems gibt es eine Ecke mit Grautönen. `gray-50` bis `gray-950`, dazu `border-light`, `border-subtle`, `divider`, `overlay`, `overlay-strong`. Jeder davon einmal für Hell und einmal für Dunkel. Und niemand weiß mehr so genau, welcher wofür war.

Auf dieser Seite habe ich das anders gelöst. Die meisten Linien und halbdurchsichtigen Flächen haben gar keine eigene Farbe. Sie werden gemischt, direkt im Browser, aus einer Farbe, die es sowieso gibt.

## Wasser in die Farbe

Das Werkzeug dafür heißt `color-mix()`. Ein CSS-Befehl, der zwei Farben in einem bestimmten Verhältnis mischt. Alle aktuellen Browser können das seit 2023.

So sieht meine Trennlinie aus:

```css
--rule: color-mix(in oklch, var(--foreground) 12%, transparent);
```

Auf Deutsch: Nimm die Textfarbe, nimm 12 Prozent davon, und der Rest ist durchsichtig. Wie ein Tropfen Tusche in einem Glas Wasser. Auf Weiß ergibt das ein ganz zartes Grau. Auf dem dunklen Hintergrund ein ganz zartes Hellgrau.

Und genau da liegt der Trick. Ich muss für den Dunkelmodus keine Linienfarbe festlegen. Die Textfarbe wechselt sowieso, und die Linie geht einfach mit. Ein Token, der nicht nachdenken muss, weil er aus einem anderen entsteht.

## Was ich damit alles mische

Wenn man einmal angefangen hat, findet man überall Stellen dafür. Auf dieser Seite sind es unter anderem:

- **Trennlinien** mit 12 Prozent Textfarbe, kräftigere Linien und Rahmen von Zweit-Buttons mit 25 Prozent.
- **Die Navigation oben**, die als halbdurchsichtige Pille über dem Inhalt schwebt: Hintergrundfarbe mit 80 Prozent, dahinter ein leichter Weichzeichner.
- **Hover-Flächen** in der Suche und im Consent-Banner: nur 4 Prozent Textfarbe. Man sieht sie gerade so.
- **Das Leuchten** um gelbe Elemente im Dunkelmodus: die Primärfarbe mit 55 Prozent, als weicher Schein.

Das sind vier Arten von Farbe, für die ich sonst jeweils zwei Werte pflegen müsste. Am Ende hängen sie an zwei Tokens: Textfarbe und Hintergrund.

## Warum oklch?

Das `in oklch` am Anfang sagt dem Browser, in welchem Farbraum er mischen soll. Klingt nach Detail, macht aber einen sichtbaren Unterschied.

Der Farbraum ist sowas wie die Landkarte, auf der der Browser den Weg zwischen zwei Farben sucht. Auf der alten Landkarte, sRGB, führt der Weg zwischen zwei kräftigen Farben oft durch ein schmutziges Grau. OKLCH ist eine Karte, die sich danach richtet, wie wir Helligkeit wirklich sehen. Die Mischungen wirken gleichmäßiger und bleiben sauberer. Bei Grau auf Weiß merkt man das kaum. Beim Gelb-Leuchten schon.

## Wo es wehtut

Ganz ohne Haken ist es nicht. Zwei Dinge sollte man wissen.

Erstens: Durchsichtige Farben hängen vom Hintergrund ab. Eine Linie mit 12 Prozent Textfarbe sieht auf Weiß anders aus als auf einer grauen Karte. Auf einem Foto kann sie ganz verschwinden. Für Trennlinien ist das okay, die sind Dekoration. Für alles, was man erkennen muss, um es zu bedienen, also Eingabefelder oder Fokusringe, nehme ich lieber eine feste Farbe, deren Kontrast ich messen kann. Wie wichtig das ist, habe ich bei [einem Rand mit 1,25 : 1](/blog/rahmen-1-25-zu-1) gelernt.

Zweitens: Man sieht den fertigen Wert nicht mehr im Code. Wer wissen will, welches Grau da wirklich steht, muss in den DevTools nachschauen. Dafür steht im Styleguide dieser Seite bei den gemischten Tokens, wofür sie gedacht sind.

## Die Regel dahinter

Im Styleguide steht eine Zeile, die das Ganze zusammenfasst: keine festen Farben im Interface, immer Tokens oder `color-mix()` mit Textfarbe oder Primärfarbe. Das hält die Palette klein. Neue Grautöne entstehen nicht mehr, weil jemand „nur mal kurz“ einen Hex-Code einträgt, sondern weil jemand bewusst einen Anteil wählt.

Weniger Farben, die man pflegen muss. Ein Dunkelmodus, der von selbst mitgeht. Und eine Palette, in der man noch durchblickt. Für einen CSS-Befehl ist das ziemlich viel.
