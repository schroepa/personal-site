---
title: "Die Tastatur steht in keinem Entwurf"
description: "Am Handy verschwindet beim Tippen ein großes Stück Bildschirm. Was ich in meiner App Teller tue, damit Felder und Knöpfe trotzdem erreichbar bleiben."
date: 2026-12-29
tags: ["Design Engineering"]
draft: true
social: "In Figma ist der Bildschirm immer ganz da. Am Handy kommt beim Tippen die Tastatur und deckt den unteren Teil zu, also genau den mit dem Speichern-Knopf. Drei Dinge, die dagegen helfen."
---

Ich zeichne einen Screen fürs Handy. Oben ein Titel, in der Mitte zwei Felder, unten der Knopf. Sieht gut aus.

Dann tippt jemand in das erste Feld, die Tastatur fährt hoch, und der Knopf ist weg. Er liegt dahinter. In meinem Entwurf war davon nichts zu sehen, weil dort keine Tastatur vorkam.

In [Teller](/projects/teller), meiner Ernährungs-App, wird ständig etwas eingetragen: ein Lebensmittel, eine Packung, eine Menge. Das passiert in Blättern, die von unten hereinkommen. Also ausgerechnet dort, wo auch die Tastatur wohnt. Drei Dinge habe ich dafür geregelt.

## Sie kommt nur, wenn man sie ruft

Öffnet sich ein Blatt, könnte die App den Cursor gleich ins erste Feld setzen. Am Rechner ist das nett. Am Handy heißt es: Das Blatt geht auf, und im selben Moment ist die Hälfte davon verdeckt. Man hat noch nicht mal gelesen, worum es geht.

In Teller bekommt deshalb der Titel den Fokus, nie ein Feld. Erst schauen, dann tippen. Wer ein Feld antippt, bekommt die Tastatur. Vorher nicht.

## Das Blatt sitzt obendrauf

Der zweite Punkt hat mit den Handys selbst zu tun. Auf dem iPhone bleibt die Seite genauso groß wie vorher, wenn die Tastatur kommt. Was unten festgemacht ist, bleibt unten. Also hinter der Tastatur. Chrome auf Android macht es [seit Version 108 genauso](https://developer.chrome.com/blog/viewport-resize-behavior).

Man kann den Browser aber fragen, wie viel gerade wirklich zu sehen ist. Das heißt `visualViewport`. Teller fragt nach und schiebt das Blatt so weit hoch, dass es auf der Tastatur sitzt wie auf einem Regalbrett.

Für Android gibt es zusätzlich eine Abkürzung, eine Angabe im Kopf der Seite:

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1, interactive-widget=resizes-content"
/>
```

Damit wird die Seite kleiner, sobald die Tastatur kommt, und alles rückt von selbst zusammen. Für das iPhone reicht das nicht, darum macht Teller beides.

## Die Taste unten rechts sagt, was passiert

Der dritte Punkt ist der kleinste und mein Liebling. Die große Taste unten rechts kann man beschriften. Ein Wort am Eingabefeld genügt:

```html
<input enterkeyhint="next" />
```

Dann steht dort „Weiter“. Mit `done` steht dort „Fertig“. In Teller hat jedes Feld die passende Beschriftung, und auch das Suchfeld in meinem [Blog](/blog) hat eine: `search`.

Das ist ein Knopf, den man nicht selbst bauen muss, der immer an derselben Stelle sitzt und den der Daumen sowieso schon kennt. Schade, wenn da nur ein Pfeil steht, der alles heißen kann.

<!-- PATRICK: Welches Feld in Teller hat dir mit der Tastatur am meisten Ärger gemacht? Ein konkretes Beispiel würde den Text tragen. -->

## Leg ein graues Rechteck drüber

Mein Rat ist kein Code. Leg in deinen nächsten Handy-Entwurf mit Formular ein graues Rechteck über die untere Hälfte. Siehst du noch, welches Feld du ausfüllst und wie es danach weitergeht?

Wenn nicht, fehlt kein Trick mit dem Browser. Dann hat das Layout nur an einem Handy funktioniert, auf dem niemand tippt.
