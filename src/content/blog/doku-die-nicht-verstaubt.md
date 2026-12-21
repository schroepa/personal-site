---
title: "Warum Design-System-Doku verstaubt und wie meine es nicht tut"
description: "Doku veraltet nicht, weil keiner sie liest. Sie veraltet, weil sie getrennt vom Code gepflegt wird. Die eine Regel, mit der mein Styleguide aktuell bleibt."
date: 2026-12-21
tags: ["Design Systems"]
draft: true
social: "Design-System-Doku verstaubt nicht, weil keiner sie liest. Sie verstaubt, weil sie getrennt vom Code gepflegt wird. Meine Regel: Wer das Design ändert, ändert im selben Schritt den Styleguide. Sonst ist es nicht fertig."
---

Jedes Design System hat irgendwann eine Doku. Und fast jede Doku hat irgendwann denselben Zustand: Die Hälfte stimmt noch, ein Viertel war mal geplant, und beim Rest weiß keiner, ob das jemals so war. Ab da liest sie niemand mehr. Und weil sie niemand liest, pflegt sie auch niemand. Ein Kreis, der sich schnell schließt.

Die übliche Erklärung lautet: Die Leute lesen eben keine Doku. Ich glaube, das ist falsch herum. Die Leute lesen keine Doku, der sie nicht trauen. Und sie trauen ihr nicht, weil sie schon einmal auf einen veralteten Wert reingefallen sind.

<!-- PATRICK: Ein Erlebnis mit veralteter Doku aus einem Team oder Kundenprojekt, ohne Namen. Was ist passiert, was hat es gekostet? -->

## Das eigentliche Problem: Doku lebt woanders

Die meisten Dokus veralten aus einem einfachen Grund. Sie leben an einem anderen Ort als das, was sie beschreiben. Der Code liegt im Repository, die Doku in einem Wiki, in Notion, auf einer eigenen Doku-Seite oder in einer Figma-Seite namens „Read me“.

Das heißt: Jede Änderung muss an zwei Stellen passieren. Einmal im Code, der wird geprüft und ausgeliefert. Und einmal in der Doku, die wird … irgendwann gemacht. Wenn Zeit ist. Es ist nie Zeit.

Das ist kein Charakterfehler der Leute im Team. Es ist ein Fehler im Ablauf. Wenn der zweite Schritt freiwillig ist, fällt er weg, sobald es eng wird. Und eng wird es immer.

## Eine Doku, die nur sagen darf, was live ist

Für diese Seite gibt es einen Styleguide. Eine einzige Datei im Repository, `docs/styleguide.md`, gut 560 Zeilen. Sie beschreibt Farben, Schriftgrößen, Abstände, Bewegungen, Komponenten und Navigation. Bis hierhin nichts Besonderes.

Besonders ist die Regel, die seit dem 10. Dezember für jede Arbeit an dieser Seite gilt. Sie steht in der Datei mit den Projektregeln und lautet im Kern: Der Styleguide beschreibt den Live-Stand der Seite, nicht Wünsche. Jede Änderung an Design, Tokens, Schrift, Farbe, Layout, Komponenten, Bewegung oder Navigation aktualisiert den Styleguide im selben Pull Request.

Im selben Pull Request. Das ist der ganze Trick. Nicht „danach“, nicht „im nächsten Sprint“, nicht „wenn wir mal aufräumen“. Eine Änderung am Design ist nicht fertig, solange der Styleguide nicht stimmt. Genau wie sie nicht fertig ist, solange der Code nicht läuft.

Ehrlicherweise: Die Regel gibt es, weil es vorher nicht so war. Der Pull Request, der sie eingeführt hat, heißt „Styleguide auf Live-Stand bringen“. Er musste den Styleguide erst wieder mit der Wirklichkeit versöhnen. Seitdem wurde die Datei rund zwanzig Mal angefasst, jedes Mal zusammen mit der Änderung, die sie beschreibt.

## Wünsche bekommen eine eigene Ecke

Ein zweiter Grund, warum Doku unzuverlässig wird: Sie mischt, was ist, mit dem, was sein soll. „Buttons haben einen Radius von 8 Pixeln“ steht direkt neben „Buttons bekommen eine neue Hover-Animation“. Wer das liest, kann nicht unterscheiden, was davon schon gebaut ist.

Im Styleguide dieser Seite gibt es dafür einen eigenen Abschnitt: die Roadmap. Alles, was geplant, aber noch nicht gebaut ist, steht nur dort. Ist ein Punkt umgesetzt, wandert er in die normalen Abschnitte und verschwindet aus der Roadmap. Damit hat jede Zeile außerhalb der Roadmap ein Versprechen: Das ist so. Jetzt. Live.

Klingt nach Bürokratie. Ist aber das, was Vertrauen schafft. Wer einen Wert im Styleguide findet, kann ihn benutzen, ohne im Code nachzusehen.

## Werte müssen stimmen, nicht ungefähr

Die dritte Zutat ist die unangenehmste: Die Werte im Styleguide müssen exakt mit dem Code übereinstimmen. Nicht „ungefähr 250 Millisekunden“, sondern genau die Dauer, die im Token steht. Nicht „ein warmes Grau“, sondern der Farbwert.

Wie schnell das schiefgeht, habe ich in einem Text über [Rahmen in einem Kundenportal](/blog/rahmen-1-25-zu-1) beschrieben: Ein Kontrastwert wird einmal gemessen und in die Doku geschrieben. Dann ändert jemand den Hintergrund um zwei Prozent, und keiner merkt, dass der Wert nicht mehr stimmt. Darum gilt für mich: Kontrast wird nach jeder Farbänderung neu gemessen, nie aus der Doku abgeschrieben. Eine Doku mit falschem Wert ist schlimmer als gar keine, weil sie Sicherheit vorgaukelt.

Und damit man sieht, wie frisch das Ganze ist, steht ganz oben im Styleguide ein Datum und der Stand des Codes, auf den er sich bezieht. Wenn das Datum drei Monate alt ist, weißt du, woran du bist.

## Der Trick bei Teller: nichts ist fertig ohne Erklärung

Bei [Teller](/projects/teller), meiner Ernährungs-App, habe ich dieselbe Idee auf die Nutzer-Seite übertragen. Dort gilt: Jede neue Funktion bringt einen kurzen Artikel und einen Hinweis für den ersten Kontakt mit. Ohne beides gilt sie nicht als fertig.

Das ist dieselbe Logik in einem anderen Gewand. Die Erklärung ist kein Nachtrag, sondern Teil der Funktion. Wer die Funktion baut, schreibt den Artikel im selben Schritt, weil er in dem Moment am besten weiß, was er gebaut hat. Drei Wochen später müsste er es erst wieder herausfinden.

Dazu kommen bei Teller automatische Prüfungen, die ich „Wächter“ nenne. Sie messen zum Beispiel jedes Farbpaar auf Kontrast und prüfen Raster und Fokusringe. Was ein Wächter prüft, kann in der Doku gar nicht mehr veralten, weil der Build rot wird, sobald es nicht mehr stimmt. Das ist die beste Form von Doku: eine, die sich selbst überprüft.

## Wenn eine KI mitliest

Es gibt noch einen Grund, warum mir das so wichtig geworden ist, und der ist ziemlich neu. Diese Seite und auch Teller sind zu großen Teilen mit Claude Code entstanden, einem Coding-Agenten. Und dieser Agent liest die Doku. Jedes Mal. Wörtlich.

Ein Mensch, der einen veralteten Wert in der Doku findet, wird vielleicht stutzig. Er schaut in den Code, fragt im Team, merkt, dass da etwas nicht stimmt. Ein Agent tut das nicht unbedingt. Er nimmt den Wert und baut damit weiter, freundlich und überzeugt. In der Teller-Case-Study steht ein Satz, den ich seitdem oft denke: Eine KI formuliert Fehler im selben Ton wie Erfolge.

Das heißt: Eine veraltete Doku war früher ärgerlich. Mit einem Agenten im Team ist sie gefährlich. Sie erzeugt nicht nur Verwirrung, sie erzeugt neuen Code, der auf einer falschen Annahme steht.

Die Regel mit dem Styleguide steht deshalb nicht in einem Wiki, sondern in der Datei, die der Agent bei jeder Arbeit zuerst liest. Er bekommt also nicht nur die Doku, sondern auch die Pflicht, sie mitzupflegen. Und weil er sie wörtlich nimmt, hält er sich daran zuverlässiger als die meisten Menschen, mich eingeschlossen. Am Ende jeder Design-Änderung steht der Abgleich: Stimmt der Styleguide noch mit dem Code? Erst dann ist die Arbeit fertig.

Das ist eine schöne Umkehrung. Lange war Doku etwas, das Menschen für Menschen schreiben und dann vergessen. Jetzt ist sie auch eine Arbeitsanweisung für ein Werkzeug, das nichts vergisst, aber auch nichts hinterfragt. Umso wichtiger, dass drinsteht, was wirklich gilt.

## Was das kostet

Ich will nicht so tun, als wäre das gratis. Jede Design-Änderung dauert ein paar Minuten länger. Man muss die richtige Stelle im Styleguide finden, den Wert anpassen, das Datum oben mitziehen. Bei kleinen Änderungen fühlt sich das manchmal übertrieben an.

Aber die Rechnung geht trotzdem auf. Die paar Minuten fallen genau in dem Moment an, in dem man die Änderung ohnehin im Kopf hat. Wer dieselbe Doku drei Monate später in einem großen Aufräum-Tag nachzieht, braucht Stunden, um herauszufinden, was sich überhaupt geändert hat. Und meistens kommt dieser Aufräum-Tag nie.

Es hilft auch, dass die Doku eine einfache Textdatei im selben Repository ist. Keine Anmeldung in einem zweiten Werkzeug, kein Kopieren zwischen Fenstern. Die Änderung am Code und die Änderung an der Doku stehen in derselben Liste, wenn jemand den Pull Request prüft. Fehlt eine, fällt das auf.

<!-- PATRICK: Wie hältst du es in Kundenprojekten? Lässt sich die Regel dort durchsetzen, oder liegt die Doku da zwangsläufig woanders? -->

## Der Kern in einem Satz

Doku verstaubt nicht, weil sie langweilig ist. Sie verstaubt, weil ihr Pflegen ein eigener Schritt ist, den man weglassen kann. Mach daraus keinen eigenen Schritt, sondern einen Teil von „fertig“. Dann bleibt sie frisch, und die Leute fangen wieder an, sie zu lesen.
