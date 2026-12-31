---
title: "680 Kalorien, aber als Fußnote"
description: "Eine Schriftfunktion macht aus 1/2 einen schönen Bruch und aus jeder anderen Zahl eine Fußnote. Drei kleine Regeln für Zahlen im Interface."
date: 2026-12-31
tags: ["Design Systems"]
draft: true
social: "Eine Zeile CSS macht aus 1/2 ein hübsches ½. Schaltet man sie überall ein, werden aus 680 Kalorien winzige Ziffern, die oben in der Zeile hängen. Drei Regeln für Zahlen im Interface."
---

Eine halbe Portion kann man „1/2 Portion“ schreiben. Liest sich wie ein Datum. „½ Portion“ sieht besser aus, wie in einem Kochbuch.

Viele Schriften können das von allein. Es gibt eine Funktion, die `frac` heißt, und wenn man sie einschaltet, macht die Schrift aus 1/2 einen richtigen Bruch: kleine 1 oben, Strich, kleine 2 unten. In [Teller](/projects/teller), meiner Ernährungs-App, wimmelt es von halben Portionen. Also einfach für die ganze App einschalten?

Bitte nicht.

## Die Schrift weiß nicht, was ein Bruch ist

Ich habe das mit Geist ausprobiert, der Schrift aus Teller und von dieser Seite. Mit `frac` wird 1/2 wunderschön. Aus „680 kcal“ wird aber eine winzige 680, die oben in der Zeile hängt wie eine Fußnote. Und aus „1½ Portionen“ wird eine Mini-Eins neben einem halben Bruch.

Die Schrift kann nämlich nicht wissen, welche Zahl zu einem Bruch gehört. In Geist wird mit der Funktion erst mal jede Ziffer klein und wandert nach oben, für den Fall, dass gleich ein Schrägstrich kommt. Kommt keiner, bleibt sie da oben hängen.

Deshalb steht im Design System von Teller ein Satz, der erst mal albern klingt: **Ziffern stehen immer auf der Grundlinie.** Das ist die unsichtbare Linie, auf der alle Buchstaben sitzen. Den Bruch gibt es nur dort, wo wirklich einer steht, mit einer eigenen kleinen Klasse:

```css
.bruch {
  font-variant-numeric: diagonal-fractions;
}
```

Für die häufigen Fälle geht es noch einfacher: ½, ¼ und ¾ gibt es als fertige Zeichen. Da muss man gar nichts einschalten.

## Zahlen wollen verglichen werden

Text liest man von links nach rechts. Zahlen in einer Liste liest man von oben nach unten. 80, 120, 1040: Welche ist die größte? Das sieht man sofort, wenn die Einer unter den Einern stehen und die Zehner unter den Zehnern. Wie früher beim schriftlichen Addieren auf Karopapier.

Dafür braucht es zwei Dinge. Die Zahlen stehen rechtsbündig, und jede Ziffer ist gleich breit. In Teller übernimmt das Geist Mono. Dahinter kommt die Einheit, also „g“ oder „kcal“, in Grau. Die Einheit braucht man einmal, um zu wissen, worum es geht. Danach will man nur noch die Zahl sehen.

## Warum das ins Design System gehört

Nichts davon ist schwer. Es ist nur leicht zu vergessen. Der Fehler mit den Brüchen fällt auf dem Screen, für den man ihn einbaut, nicht auf, denn da steht ja ein Bruch. Er taucht drei Ansichten weiter auf, bei einer Kalorienzahl, die plötzlich niemand mehr lesen kann.

In vielen Design Systems gibt es zwölf Textgrößen und kein Wort über Zahlen. Dabei schaut man in den meisten Apps genau auf die: Preis, Uhrzeit, Kontostand, Menge.

<!-- PATRICK: Ist dir das mit `frac` in Teller wirklich passiert, oder hast du es vorher gemerkt? Ein Satz dazu wäre hier schön. In der Case Study steht nur, dass dich das Detail länger beschäftigt hat als gedacht. -->

Drei Sätze reichen für den Anfang: Ziffern auf die Linie. Zahlen in Listen nach rechts und gleich breit. Einheit leiser als der Wert. Passt auf einen Klebezettel.
