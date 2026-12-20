---
title: "Rückwärts gebaut: meine eigene Seite als Designsystem in Figma"
description: "Normalerweise kommt erst Figma, dann Code. Ich habe meine fertige Seite in Figma nachgebaut und dabei vor allem Fehler in meinem eigenen Code gefunden."
date: 2026-12-20
tags: ["Design Systems"]
draft: true
social: "Normalerweise kommt erst Figma, dann der Code. Ich habe es umgedreht und meine fertige Seite als Designsystem in Figma nachgebaut. Das Ergebnis war vor allem: eine Liste von Dingen, die im Code nicht stimmten."
---

So läuft es normalerweise: Erst wird in Figma gestaltet, dann wird gebaut. Figma ist der Plan, der Code ist das Haus.

Bei meiner eigenen Seite war es umgekehrt. Die Seite war zuerst da. Gebaut mit Astro und Tailwind, über Monate gewachsen, mit Tokens im CSS und einem [Styleguide](https://github.com/schroepa/personal-site/blob/main/docs/styleguide.md) im Repo, der beschreibt, was live ist. Eine Figma-Datei dazu gab es nicht. Wozu auch? Ich bin ja mein einziger Kunde.

Irgendwann habe ich trotzdem beschlossen, die ganze Seite in Figma nachzubauen. Nicht als Bildersammlung, sondern als richtiges Designsystem. Mit allen Zuständen, mit Tokens, mit Doku an jeder Komponente. Rückwärts sozusagen: vom Haus zum Plan.

Das klingt erst mal nach Fleißarbeit ohne Nutzen. Es war das Gegenteil.

<!-- PATRICK: Warum wolltest du das eigentlich? Für Kunden zeigen, für dich selbst, als Startpunkt für den Relaunch? Ein, zwei ehrliche Sätze. -->

## Der Plan folgt dem Haus

Die wichtigste Regel beim Nachbauen war: Figma bildet ab, was im Code steht. Nicht, was ich gerne hätte. Wenn im CSS eine Farbe heißt, wie sie heißt, dann heißt sie in Figma genauso. Jede Figma-Variable trägt als Code-Namen die echte CSS-Variable aus meiner Stildatei. Wer in Figma auf eine Farbe klickt, sieht sofort, wie sie im Code heißt.

Die Variablen habe ich in Gruppen sortiert, ungefähr so, wie man einen Werkzeugkasten einräumt. Ganz unten die rohen Farbwerte, versteckt, damit niemand sie direkt benutzt. Darüber das Theme mit hellem und dunklem Modus. Dann Gruppen für Bildschirmgrößen (Desktop, Tablet, Handy), Typografie, Abstände, Formen, Bewegung und Effekte.

Die Seiten in der Datei folgen einem einfachen Aufbau: Einführung, dann die Grundlagen wie Farbe, Schrift, Raum, Form, Bewegung und Icons. Danach die Bausteine von klein nach groß. Erst einzelne Elemente wie Buttons und Tags, dann Kombinationen daraus, dann ganze Bereiche wie Header und Footer, am Ende komplette Seiten. Jede Komponente hat eine eigene Seite mit demselben Rahmen: Varianten, hell und dunkel, Einstellungen, verwendete Tokens, Bewegung, was man tun und lassen sollte, und Hinweise zur Barrierefreiheit.

<!-- PATRICK: Bitte prüfen, ob diese Zahlen öffentlich passen: rund 19 Atome, 14 Moleküle, 12 Organismen und 10 Templates, jeweils für Desktop und Handy, hell und dunkel. Wenn ja, als Satz einbauen. -->

## Nachbauen heißt nachmessen

Und jetzt kommt der Teil, mit dem ich nicht gerechnet hatte. Wer etwas nachbaut, muss jeden Wert anfassen. Jede Schriftgröße, jeden Abstand, jeden Radius. Man kann nicht drüberschauen und sagen „passt schon“. Man muss eine Zahl eintragen.

Und dabei fällt auf, was im Code nicht so sauber ist, wie man dachte.

Bei mir waren das zum Beispiel die Schriftgrößen. Im Code waren sie aus einer Formel berechnet, mit krummen Nachkommastellen. Im Browser sieht man das nicht. In Figma stand plötzlich da: 39,06 Pixel. Wer soll sich das merken? Wer soll das in einem Gespräch sagen?

Also habe ich entschieden: Token-Werte bekommen keine Nachkommastellen mehr. Die Schriftgrößen-Skala ist jetzt 12, 13, 16, 20, 25, 31, 39 und 49 Pixel. Die Radien 4, 6, 8 und 10 Pixel, und darüber geht es in ganzen Zahlen weiter. Die Abweichung von der exakten Formel liegt unter einem halben Pixel. Sehen kann das niemand. Aber lesen kann es jetzt jeder.

Ein paar Werte habe ich bewusst nicht gerundet: die Strichstärke der Icons mit 1,5, die Kurven für Bewegung und die Farbwerte selbst. Da hätte das Runden sichtbar etwas verändert. Die Regel heißt also nicht „alles rund“, sondern „rund, wo es niemand sieht, aber jeder liest“.

## Der Fokus-Ring, der klebte

Das zweite Beispiel war kleiner, aber mir fast wichtiger. In Figma habe ich jeden Button auch im Fokus-Zustand gebaut, also so, wie er aussieht, wenn man mit der Tastatur dorthin springt.

Dabei ist mir aufgefallen, dass der Fokus-Ring direkt am Inhalt klebte. Kein Luftraum, der Rahmen lag quasi auf dem Text. Im Browser hatte ich das nie bewusst gesehen, weil ich selten mit der Tastatur durch meine eigene Seite gehe.

Daraus sind drei neue Tokens geworden: eine Breite für den Ring, ein Abstand zum Inhalt und ein etwas größerer Abstand für ganze Listenzeilen. Seitdem hat jeder Fokus-Ring auf der Seite Luft. Das wäre mir ohne den Nachbau vermutlich noch lange nicht aufgefallen.

## Eine Liste mit kleinen Peinlichkeiten

Neben diesen großen Punkten kam eine Liste mit Kleinigkeiten zusammen. Dinge, die man im Alltag übersieht, aber in einem sauber aufgebauten Rahmen sofort sieht.

Auf der Tool-Seite war ein Label abgeschnitten, weil die Spalte zu schmal war. Der Ring um eine aktive Auswahl wurde links abgeschnitten. Im mobilen Header klebte ein Titel direkt am Zurück-Link. Und auf einem schmalen Handy brach ein Link im Footer um, der in eine Zeile gehört hätte.

Nichts davon ist dramatisch. Aber zusammen ist es genau die Art von Unschärfe, die eine Seite ein bisschen weniger ernst wirken lässt. Und keins davon hätte ich gefunden, wenn ich nur durch die Seite geklickt hätte.

Ein Punkt ging übrigens in die andere Richtung: Eine Komponente in Figma wich vom Code ab, und es war nicht klar, welche Version die richtige ist. Auch das ist ein Ergebnis. Wo Plan und Haus sich widersprechen, muss man entscheiden, was gilt.

<!-- PATRICK: Weißt du noch, wie die Frage mit den Filter-Tags ausgegangen ist? Wenn ja, ein Satz dazu. -->

## Vom Nachbau zur Werkstatt

Das Schönste kam danach. Als die Datei einmal stand, war sie nicht mehr nur Doku. Sie wurde der Ort, an dem Neues entsteht.

Für meine neue Startseite habe ich in Figma mehrere grobe Entwürfe nebeneinandergelegt, ohne Farbe, nur Aufbau. Einer davon hieß „Werkstatt“. Den habe ich in Figma weiter umgebaut und mit echten Inhalten aus dem Repo gefüllt. Heute ist genau diese Startseite live.

Dasselbe mit der Hover-Animation für Listenzeilen: der kleine leuchtende Punkt, der einfährt, und der Titel, der ein Stück zur Seite rückt. Erst als Komponente in Figma ausprobiert, dann in Code gebaut. Inzwischen läuft sie auf der Startseite, bei den Projekten und im Blog.

Das heißt: Der Weg geht jetzt in beide Richtungen. Was im Code steht, wird in Figma abgebildet. Was in Figma ausprobiert wird, landet im Code. Und der Styleguide im Repo hält fest, was davon live ist.

## Gebaut mit Hilfe

Ehrlich gesagt: Allein hätte ich das in dem Umfang nicht gemacht. Den Großteil des Nachbaus hat Claude über die Figma-Schnittstelle erledigt. Variablen anlegen, Komponenten mit Varianten bauen, Doku-Rahmen füllen. Ich habe gestaltet, geprüft, korrigiert und entschieden.

Was dabei wichtig war: klare Regeln, die jede neue Sitzung wieder liest. Zum Beispiel, dass nichts abgeschnitten sein darf, weder Text noch Fokus-Ringe. Oder dass alte Komponenten erst mal nicht gelöscht werden, auch wenn es neue gibt. Wie man so etwas einer KI so beibringt, dass es hält, habe ich am Beispiel meines [Kundenportals](/projects/kundenportal-versorger) beschrieben.

<!-- PATRICK: Passt diese Arbeitsteilung so? Und gibt es etwas, das die KI beim Nachbau besonders gut oder besonders schlecht gemacht hat? -->

## Was ich daraus mitnehme

Wenn du eine Seite oder ein Produkt hast, das ohne Figma-Datei gewachsen ist, kann ich den Nachbau nur empfehlen. Nicht, weil man unbedingt eine Figma-Datei braucht. Sondern weil Nachbauen eine sehr gründliche Form von Prüfen ist.

Drei Dinge, die ich gelernt habe:

- **Nachbauen ist ein Audit.** Wer jeden Wert eintragen muss, findet jeden krummen Wert.
- **Der Plan folgt dem Haus, nicht dem Wunsch.** Figma bildet ab, was im Code steht. Erst wenn das stimmt, darf man in Figma Neues ausprobieren.
- **Lesbare Zahlen sind Teil des Designs.** Ein Token, den man nicht aussprechen kann, wird auch nicht benutzt.

Und vielleicht das Wichtigste: Meine Seite ist durch den Nachbau besser geworden, nicht die Figma-Datei. Die Datei war nur das Werkzeug, mit dem ich endlich genau hingeschaut habe.
