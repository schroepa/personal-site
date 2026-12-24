---
title: "Wie zwei Tropfen zu einem werden"
description: "In meiner App fließt die Markierung wie ein Tropfen zum nächsten Tab. Warum der übliche Trick in Safari ausfranste und wie die Grafikkarte es besser macht."
date: 2026-12-24
tags: ["Motion & Shader"]
draft: true
social: "Zwei Wassertropfen kommen sich nah, und plötzlich ist es einer. Genau das wollte ich für die Markierung in meiner App. Der übliche Trick franste in Safari aus. So geht es ohne Unschärfe."
---

Wenn zwei Wassertropfen auf einer Scheibe aufeinander zulaufen, passiert kurz vor der Berührung etwas Schönes. Zwischen ihnen entsteht ein kleiner Hals, und zack, ist es einer.

Genau das macht in [Teller](/projects/teller) die helle Fläche hinter dem aktiven Tab. Tippst du auf den nächsten, fließt sie hinüber und zieht zwei kleine Tropfen hinter sich her, die kurz mit ihr verschmelzen. Dass sie dabei federt, habe ich in [Federn statt Kurven](/blog/federn-statt-kurven) erzählt. Hier geht es um das Verschmelzen selbst.

## Der übliche Trick: erst matschig, dann scharf

Im Netz findet man dafür fast immer dasselbe Rezept. Man zeichnet zwei Kreise und stellt sie so unscharf, dass sich ihre Ränder überlappen. Dann dreht man den Kontrast extrem hoch. Alles, was halbwegs dunkel ist, wird ganz dunkel, der Rest verschwindet. Aus dem Matsch in der Mitte wird der Hals zwischen den Tropfen.

Das ist clever, wie ein Foto, das man so oft kopiert, bis nur noch Schwarz und Weiß übrig sind. Und wie bei so einer Kopie leiden die Ränder. In Safari sah die Kante ausgefranst aus. Die Nutzerin von Teller hat ein iPhone, damit war das Rezept raus.

## Jeder Punkt fragt: Wie weit ist es bis zum Tropfen?

Ich habe beide Wege auf einer eigenen Testseite nebeneinandergelegt. Gewonnen hat ein Shader, also ein kleines Programm auf der Grafikkarte, das für jeden Bildpunkt einzeln entscheidet, welche Farbe er bekommt.

Die Form wird dabei gar nicht gezeichnet. Jeder Punkt stellt nur eine Frage: Wie weit bin ich vom Rand des nächsten Tropfens weg? Liegt er drinnen, wird er gefärbt. Liegt er draußen, bleibt er leer.

Bei zwei Tropfen gibt es zwei Entfernungen. Normalerweise nimmt man die kleinere, dann hat man zwei getrennte Formen. Für das Verschmelzen mischt man die beiden, sobald sie ungefähr gleich groß sind. Und wo sind sie das? Genau in der Mitte zwischen den Tropfen. Dort entsteht der Hals. Nichts wird unscharf gemacht, also gibt es auch nichts, was ausfransen kann.

## Drei Sachen, die erst beim Bauen auffallen

- **Nahe Tropfen werden dick.** Liegen zwei Formen fast aufeinander, bläht das Mischen sie auf. Deshalb wächst die Weichheit bei mir mit dem Abstand: nah beieinander wenig, weiter weg mehr.
- **Der Rand braucht Luft.** Die Zeichenfläche ragt 16 Pixel über die Leiste hinaus. Sonst wird der Tropfen beim Schwung nach außen abgeschnitten.
- **Der Tropfen bleibt zu Hause.** Er fließt nur innerhalb seiner Leiste und nie quer über den Bildschirm.

## Wofür der ganze Aufwand?

Für einen Tab allein wäre das übertrieben. Aber es gibt in Teller einen Moment, in dem das Verschmelzen etwas erzählt. Ein Teller ist vollständig, wenn Eiweiß, Kohlenhydrate und Fett zusammenkommen. Sobald die dritte Zutat gewählt ist, laufen drei Tropfen in drei Farben ineinander und werden einer. Das ist die ganze Idee der App in einer kurzen Bewegung.

Kann ein Gerät den Shader nicht, gibt es keine Tropfen. Dann federt nur die Markierung rüber. Wer „Bewegung reduzieren“ eingestellt hat, sieht eine ruhige Überblendung. In beiden Fällen weiß man genauso gut, welcher Tab aktiv ist.

Eine halb gelungene Version für ältere Geräte habe ich mir gespart. Ein ausgefranster Tropfen ist kein halber Tropfen. Er sieht einfach nach Fehler aus.
