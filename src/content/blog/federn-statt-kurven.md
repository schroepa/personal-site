---
title: "Federn statt Kurven: wie Teller sich bewegt"
description: "Fünf Federn, zwei Kurven, keine festen Zeiten im Code: warum sich in meiner App alles wie echte Dinge bewegt und wie ich das gebaut habe."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: false
social: "In meiner App Teller bewegt sich alles wie an einer Feder. Fünf Stück reichen für die ganze App. Warum das besser funktioniert als normale Animationskurven und wie man das baut."
---

Wer Interfaces animiert, kennt das: Man gibt einer Animation eine Dauer und eine Kurve, die sagt, ob sie schnell startet oder langsam ausläuft. Ein bisschen rumprobieren, fertig.## Wenn der Finger mitredet

Bei Gesten reicht das vorab Gerechnete nicht. Am Telefon kann man ein Fenster nach unten wegziehen. Lässt man los, entscheidet die App: zurückschnappen oder schließen. Die Grenzen dafür hab ich von einer bekannten Bibliothek (Vaul) übernommen: schneller als 0,4 Pixel pro Millisekunde oder weiter als ein Viertel der Höhe, dann geht es zu.

Danach läuft dieselbe Feder, aber live gerechnet und mit dem Tempo des Fingers als Startschwung. Das Fenster macht genau da weiter, wo der Daumen aufgehört hat. Kein Ruck. Das ist der Moment, in dem sich eine Web-App plötzlich anfühlt wie eine echte App.

## Bewegung, ohne an jedes Feature zu denken

Die Federn sind nur das Material. Die eigentliche Arbeit war, dass sie überall greifen, ohne dass ich bei jedem neuen Feature dran denken muss.

Teller zeichnet seine Ansichten jedes Mal komplett neu. Danach weiß der Browser nicht mehr, welcher Block vorher welcher war. Also bekommt jeder Block ein kleines Namensschild. Vor dem Neuzeichnen merkt sich die App, wo welcher Block war. Danach vergleicht sie: Ist er neu, wächst er rein. Ist er weg, blendet er als „Geist“ aus. Ist er verschoben, gleitet er an die neue Stelle. Hat er neuen Inhalt, blendet er über.

Damit ist Bewegung keine Aufgabe pro Feature mehr. Wer etwas Neues baut, bekommt die Animation geschenkt.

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
