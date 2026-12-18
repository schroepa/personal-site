---
title: "Federn statt Kurven: wie Teller sich bewegt"
description: "Fünf Federn, zwei Kurven, keine festen Zeiten im Code: warum sich in meiner App alles wie echte Dinge bewegt und wie ich das gebaut habe."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "In meiner App Teller bewegt sich alles wie an einer Feder. Fünf Stück reichen für die ganze App. Warum das besser funktioniert als normale Animationskurven und wie man das baut."
---

Wer Interfaces animiert, kennt das: Man gibt einer Animation eine Dauer und eine Kurve, die sagt, ob sie schnell startet oder langsam ausläuft. Ein bisschen rumprobieren, fertig. <!-- PATRICK: eigener Satz, wie du bisher animiert hast --> Bei Teller, einer Ernährungs-App für genau eine Nutzerin, hab ich mir eine Regel gesetzt, mit der das nicht mehr reicht: **Jede Änderung ist animiert, und sie fühlt sich natürlich an.**

Natürlich heißt für mich: Dinge bewegen sich, als hätten sie Gewicht. Sie werden schneller, laufen aus, schwingen manchmal ein kleines bisschen nach. Und wenn ich ein Fenster mit dem Finger wegwische, fliegt es genau so schnell weiter, wie ich es losgelassen habe. Mit einer normalen Kurve geht das nicht. Mit einer Feder schon.

## Was an normalen Kurven nervt

Eine Animationskurve sagt: In 300 Millisekunden von hier nach da, und zwar so. Für Ein- und Ausblenden ist das super. Für Bewegung gibt es drei Probleme.

Erstens fängt eine Kurve immer bei null an. Wenn ein Element schon in Bewegung ist, weil mein Finger es gerade zieht, bremst die Kurve es erst mal ab und startet dann neu. Das gibt einen kleinen Ruck. Man kann ihn nicht benennen, aber man spürt ihn.

Zweitens kann eine Kurve kaum nachschwingen. Ein bisschen übers Ziel hinaus geht, aber nur einmal. Dieses typische Hin und Her, immer kleiner, bis es stillsteht, kriegt man damit nicht hin. Genau das lässt Dinge aber echt wirken.

Und drittens, eigentlich das größte Problem: Kurven werden mit vier Zahlen beschrieben, die keiner lesen kann. Ist `0.32, 0.72, 0, 1` jetzt schnell oder weich? Man muss es ausprobieren. Darüber kann man im Team schlecht reden.

## Zwei Zahlen, die jeder versteht

Ich hab für Teller das Modell von Apple übernommen. Da hat eine Feder nur zwei Werte: **wie lange sie sich anfühlt** und **wie stark sie nachschwingt** (Bounce). Bounce 0 heißt, sie kommt ruhig an. Bounce 0,3 heißt, sie wippt deutlich nach. Zwei Zahlen, über die man reden kann, ohne Physik studiert zu haben.

## Fünf Federn für die ganze App

Das Überraschende: Man braucht ganz wenige. Teller kommt mit fünf aus:

| Feder | Dauer | Bounce | Wofür |
| --- | --- | --- | --- |
| snappy | 250 ms | 0 | Drücken, Schalter, Chips |
| smooth | 400 ms | 0 | Fenster, Layout-Wechsel, Blöcke, Kalorienring |
| lively | 450 ms | 0,15 | Auswahl-Markierung, Fortschritt |
| gooey | 550 ms | 0,25 | Tropfen, Hinweise |
| liquid | 700 ms | 0,35 | Reserve für mehr Tropfen-Effekt |

Dazu gibt es noch genau zwei normale Kurven: eine fürs Einblenden von Farbe und Deckkraft (180 ms) und eine fürs Ausblenden (126 ms). Ausblenden ist absichtlich schneller. Was geht, soll nicht im Weg stehen.

Und eine feste Regel: **Große Flächen wippen nie nach.** Ein Fenster, das am Ende wackelt, wirkt nicht verspielt, sondern instabil. Nachschwingen dürfen nur kleine, lebendige Sachen: die Markierung hinter dem aktiven Tab, ein Hinweis, ein Tropfen.

Die Namen sind übrigens Absicht. Beim Bauen frag ich mich nicht „400 oder 450 Millisekunden?“, sondern „Soll das ruhig sein oder lebendig?“. Das ist eine Design-Frage, keine Zahlenfrage. Und fünf Federn kann man sich merken, fünfundzwanzig nicht.

## Wie die Feder ins CSS kommt

Lange konnte CSS keine Federn. Man brauchte JavaScript, das jedes einzelne Bild selbst ausrechnet. Inzwischen kann CSS eine Kurve aus vielen einzelnen Punkten zusammensetzen. Damit kann man auch eine Feder nachbauen.

In Teller rechnet ein kleines Skript jede der fünf Federn einmal durch, setzt 40 Punkte auf die Kurve und legt das Ergebnis als fertigen Wert ab. Es rechnet auch aus, wie lange die Feder wirklich braucht, bis sie stillsteht. Bei Federn mit Bounce ist das länger als die gefühlte Dauer, und die Animation muss so lange laufen, sonst wird das Ende abgeschnitten.

Im Code steht deshalb nirgends eine feste Zeit. Da steht nur der Name der Feder. Ein Test passt auf, dass das so bleibt. Wer eine neue Animation baut, muss sich für eine der fünf entscheiden. Genau so will ich das.

<!-- PATRICK: Codebeispiel aus dem Teller-Repo einsetzen, falls du es zeigen willst. -->

## Wenn der Finger mitredet

Bei Gesten reicht das vorab Gerechnete nicht. Am Telefon kann man ein Fenster nach unten wegziehen. Lässt man los, entscheidet die App: zurückschnappen oder schließen. Die Grenzen dafür hab ich von einer bekannten Bibliothek (Vaul) übernommen: schneller als 0,4 Pixel pro Millisekunde oder weiter als ein Viertel der Höhe, dann geht es zu.

Danach läuft dieselbe Feder, aber live gerechnet und mit dem Tempo des Fingers als Startschwung. Das Fenster macht genau da weiter, wo der Daumen aufgehört hat. Kein Ruck. Das ist der Moment, in dem sich eine Web-App plötzlich anfühlt wie eine echte App.

## Bewegung, ohne an jedes Feature zu denken

Die Federn sind nur das Material. Die eigentliche Arbeit war, dass sie überall greifen, ohne dass ich bei jedem neuen Feature dran denken muss.

Teller zeichnet seine Ansichten jedes Mal komplett neu. Danach weiß der Browser nicht mehr, welcher Block vorher welcher war. Also bekommt jeder Block ein kleines Namensschild. Vor dem Neuzeichnen merkt sich die App, wo welcher Block war. Danach vergleicht sie: Ist er neu, wächst er rein. Ist er weg, blendet er als „Geist“ aus. Ist er verschoben, gleitet er an die neue Stelle. Hat er neuen Inhalt, blendet er über.

Damit ist Bewegung keine Aufgabe pro Feature mehr. Wer etwas Neues baut, bekommt die Animation geschenkt.

<!-- PATRICK: Vergleich mit einem früheren Projekt, in dem jede Animation einzeln gebaut wurde, falls du ein Beispiel hast. -->

## Der Tropfen

Ein Element in Teller ist mehr als eine Feder: die helle Markierung hinter dem aktiven Tab oder dem aktiven Menüpunkt. Sie springt nicht einfach rüber. Sie fließt als Tropfen zur neuen Stelle und zieht zwei kleine Tropfen hinter sich her, die kurz mit ihr verschmelzen.

Der übliche Trick dafür ist ein Filter aus Weichzeichnen und Kontrast. In Safari sah der ausgefranst aus. Ich hab beide Wege auf einer eigenen Testseite nebeneinandergelegt und mich dann für die Grafikkarte entschieden: Sie zeichnet die Formen so, dass sie weich ineinanderlaufen, wie zwei Wassertropfen.

Und wenn das Gerät das nicht kann? Dann gibt es keinen Tropfen, nur die Markierung selbst federt rüber. Lieber eine saubere einfache Version als eine halbe aufwendige.

## Und wer keine Bewegung will?

Wer im System „Bewegung reduzieren“ eingestellt hat, bekommt in Teller nur Überblendungen. Keine Wege, keine Tropfen, kein Vibrieren. Die Info bleibt, die Bewegung geht. Die automatischen Tests laufen genau in diesem Modus. Die volle Bewegung prüfe ich deshalb zusätzlich von Hand.

Für den Fall „Ich sehe gar keine Animationen“ gibt es eine kleine Prüfseite. Sie zeigt, ob Bewegung reduziert ist, ob der Browser die Federn kann, ob die Grafikkarte mitspielt und wie schnell der Bildschirm ist. Spart viel Rätselraten.

## Was ich nächstes Mal anders mache

Früher aufschreiben. Die ganze Bewegung in Teller ist inzwischen in einem Dokument beschrieben: 13 Grundsätze, die Federn, wiederverwendbare Muster und eine Liste jeder einzelnen Animation. Das kam aber erst, als die App schon voller Bewegung war. Mit dem Dokument vorher hätte ich mir ein paar Runden Nachjustieren gespart.

Und ein Tipp: Nimm deine drei häufigsten Animationen, ersetz die Kurve durch eine Feder mit Dauer und Bounce, und schau, ob du zurückwillst. Ich wollte nicht.
