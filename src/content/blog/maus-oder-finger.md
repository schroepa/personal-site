---
title: "Maus oder Finger?"
description: "Am Desktop wirkte meine App klobig, am iPad genau richtig. Beide Bildschirme sind breit. Warum Teller deshalb zuerst fragt, womit du sie bedienst."
date: 2026-12-25
tags: ["Design Systems"]
draft: true
social: "Ein iPad im Querformat ist breit wie ein kleiner Laptop. Bedient wird es trotzdem mit dem Finger. Warum in meiner App die Breite allein nicht mehr entscheidet, wie groß ein Knopf ist."
---

Am iPhone fühlte sich [Teller](/projects/teller) gut an. Am Desktop sah dieselbe App aus, als hätte jemand zu weit reingezoomt. Riesige Knöpfe, große Schrift, alles ein bisschen klobig.

Kein Wunder. Die Knöpfe waren 44 Pixel hoch, weil ein Finger Platz braucht. Eine Maus trifft auch etwas viel Kleineres.

## Breit heißt noch lange nicht Maus

Der übliche Weg wäre: Ab einer bestimmten Breite wird alles kompakter. Schmal ist Handy, breit ist Computer.

Dann nimmt man ein iPad und dreht es quer. Das ist jetzt so breit wie ein kleiner Laptop, liegt aber auf dem Küchentisch und wird mit dem Daumen bedient. Vielleicht klebt noch Hummus dran. Genau dort wären kleine Knöpfe das Dümmste, was man machen kann.

Die Breite sagt mir, wie viel Platz ich habe. Sie sagt nicht, wie genau jemand trifft. Das sind zwei Fragen, und eine Zahl kann nur eine davon beantworten.

## Zum Glück kann man fragen

Der Browser weiß, womit das Gerät hauptsächlich bedient wird. In CSS heißt ein genauer Zeiger `fine`, das sind Maus und Trackpad. Ein Finger ist `coarse`, also grob. Teller fragt nach beidem, Platz und Zeiger:

```css
@media (min-width: 1024px) and (pointer: fine) {
  /* kompakte Dichte */
}
```

Nur wenn beides stimmt, wird es kompakt. Das iPad im Querformat bekommt das breite Layout mit Seitenleiste, behält aber seine großen Knöpfe.

## Eine zweite Dichte, keine zweite App

Was sich dann ändert, ist überschaubar:

| | Finger | Maus |
| --- | --- | --- |
| Höhe der Bedienelemente | 44 px | 36 px |
| Lesetext | 17 px | 15 px |

Dazu werden die Ecken etwas weniger rund, damit sie zu den kleineren Knöpfen passen, und die Seitentitel stehen bei 30 Pixeln.

Es sind dieselben Bausteine, dieselben Farben, dieselben Texte. Wie bei einem Buch, das es als große Ausgabe und als Taschenbuch gibt. Steht das Gleiche drin, liegt nur anders in der Hand.

Dabei hilft es, wenn Bausteine ihre Größe nicht selbst kennen. Ein Knopf sagt „so hoch wie ein Bedienelement“, und wie hoch das ist, steht an einer einzigen Stelle.

## Was die Regel nicht weiß

Ganz sauber ist die Welt leider nicht. Es gibt Laptops, deren Bildschirm man auch antippen kann. Die Abfrage schaut nur auf das wichtigste Eingabegerät. Meldet der Laptop die Maus, kommt die kompakte Version, und wer dann doch mit dem Finger tippt, hat 36 statt 44 Pixel.

Damit kann ich leben. 36 Pixel sind immer noch deutlich mehr als die 24, die die Regeln für Barrierefreiheit (WCAG 2.2, Stufe AA) als Minimum nennen. Wer es genauer braucht, kann mit `any-pointer` abfragen, ob irgendein grober Zeiger angeschlossen ist.

<!-- PATRICK: Hast du Teller mal auf einem Laptop mit Touchscreen oder am iPad mit Trackpad ausprobiert? Falls ja, passt hier ein Satz dazu. -->

Wichtig ist mir, dass im Zweifel die große Version gewinnt. Zu große Knöpfe sehen am Schreibtisch etwas plump aus. Zu kleine Knöpfe am Küchentisch heißen, dass man danebentippt.

## Die bessere Frage

Wir sagen „mobil“ und „Desktop“ und meinen meistens die Breite. Dabei steckt darin eine ganze Situation: Sitze ich oder stehe ich? Habe ich beide Hände frei? Danach kann ein Browser nicht fragen.

Aber nach Maus oder Finger schon. Das kostet eine halbe Zeile CSS. Dafür muss man am iPad nicht mehr zielen.
