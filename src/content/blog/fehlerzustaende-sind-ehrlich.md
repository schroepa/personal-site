---
title: "Fehlerzustände sind die ehrlichste UX deines Produkts"
description: "Der perfekte Ablauf ist das Schaufenster. Wie ein Produkt mit dir umgeht, zeigt sich, wenn etwas schiefgeht. Beispiele aus Teller, Fusca und dieser Seite."
date: 2026-12-21
tags: ["UX & Sprache"]
draft: true
social: "Der perfekte Ablauf ist das Schaufenster. Ehrlich wird ein Produkt erst, wenn etwas schiefgeht: kein Netz, kein Treffer, falsche Taste. Was ich in Teller und Fusca über Fehlerzustände gelernt habe."
---

Es gibt einen schnellen Test für jedes neue Produkt: Mach als Erstes etwas falsch. Absichtlich. Tipp Quatsch in die Suche, schalte das WLAN aus, drück auf Löschen. Nicht aus Bosheit. Sondern weil man in diesen zehn Sekunden mehr über das Team lernt als in einer Stunde Klicken durch den perfekten Ablauf.

Der perfekte Ablauf ist das Schaufenster. Den hat jemand in einer Präsentation gezeigt, der wurde getestet, poliert und abgenommen. Die Fehlerzustände dagegen sind meistens das, was übrig bleibt. Die Ecken, an die keiner gedacht hat, bis das erste Ticket kam. Darum sind sie so ehrlich. Sie zeigen, wie ein Produkt mit dir umgeht, wenn keiner hinschaut.

<!-- PATRICK: Ein Fehlerzustand aus deinem Alltag (App, Automat, Behörde), der dich richtig geärgert oder positiv überrascht hat. Ein, zwei Sätze. -->

## Ein Fehler ist eine Information, kein Urteil

Bei [Teller](/projects/teller), meiner Ernährungs-App, gab es eine Entscheidung, die sich durch alles zieht: Es gibt kein Rot. Wer über seinem Tagesrahmen liegt, sieht „120 kcal über Rahmen“. In derselben ruhigen Farbe, in der sonst „Noch 680 kcal“ steht.

Das klingt nach einer Kleinigkeit. Ist es nicht. Fast jede Kalorien-App färbt die Zahl rot, sobald man drüber ist. Rot heißt: Du hast etwas falsch gemacht. Aber hat man das? Man hat gegessen. Das ist eine Information, kein Fehler. Wer dafür eine rote Zahl bekommt, fühlt sich bestraft, und wer sich bestraft fühlt, trägt irgendwann nicht mehr ein.

Für mich ist das die erste Frage bei jedem Fehlerzustand: Ist das überhaupt ein Fehler? Oder nur ein Zustand, den wir nicht eingeplant haben? Viele „Fehler“ in Interfaces sind in Wahrheit ganz normale Lebenslagen. Kein Ergebnis. Kein Netz. Zu viel gegessen. Die verdienen keinen Alarm, sondern einen klaren Satz.

## Rückgängig schlägt Rückfrage

Das zweite Muster aus Teller: Wenn man eine eingetragene Mahlzeit entfernt, fragt die App nicht „Bist du sicher?“. Sie entfernt sie einfach. Und zeigt unten einen kleinen Hinweis mit „Rückgängig“.

Der Grund ist simpel. Bestätigungsdialoge werden weggeklickt. Nach dem dritten Mal liest sie niemand mehr, man drückt reflexhaft auf „Ja“. Den Fehler bemerkt man aber erst danach. Also muss die Rettung auch danach kommen, nicht davor.

Ein „Bist du sicher?“ schiebt die Verantwortung zum Menschen: Du hättest besser aufpassen müssen. Ein „Rückgängig“ sagt: Passiert, kein Problem, hier ist der Weg zurück. Das ist für mich der Unterschied zwischen einem Produkt, das sich absichert, und einem, das dir hilft.

Natürlich gibt es Grenzen. Etwas, das man wirklich nicht zurückholen kann, ein gelöschtes Konto zum Beispiel, braucht eine Rückfrage. Aber das ist viel seltener, als die meisten Interfaces tun.

## Sag, was passiert ist, und was jetzt geht

Früh im Projekt meldete Teller auf dem iPhone: „Der Scanner lädt gerade nicht.“ Die Ursache war technisch und für die Nutzerin völlig egal. Nach jedem Update der App waren die alten Dateien auf dem Server weg, aber die App, die seit gestern auf dem Home-Bildschirm offen war, wollte noch die alten laden.

Die technische Lösung habe ich in der Case Study beschrieben. Spannender ist, was die App jetzt sagt, wenn es trotzdem passiert. Sie vergleicht ihre Version mit der aktuellen und bietet „Neu laden“ an. Ein Knopf, der das Problem wirklich löst. Kein „Fehler 404“, kein „Etwas ist schiefgelaufen“, kein Kreis, der sich endlos dreht.

Das ist die Regel, die ich seitdem überall versuche: Eine gute Fehlermeldung beantwortet zwei Fragen. Was ist passiert? Und was kann ich jetzt tun? Wenn die zweite Antwort fehlt, ist die Meldung nur eine Beschreibung deines Problems, keine Hilfe.

## Den Zustand zeigen, bevor er zum Fehler wird

Bei [Fusca](/projects/fusca), meiner Scouting-App für den Amateurfußball, ist schlechtes Netz kein Sonderfall. Es ist der Normalfall. Auf einem Sportplatz am Stadtrand gibt es manchmal einfach keinen Empfang.

Deshalb speichert Fusca alles zuerst auf dem Gerät und schickt es später hoch. Jede Änderung hat einen Status: wartet, wird hochgeladen, erledigt, fehlgeschlagen. Und dieser Status ist immer zu sehen, als kleine Anzeige mit „Online“ oder „Offline“ und einem Knopf, um den Abgleich selbst anzustoßen.

Das Entscheidende: Der Zustand „fehlgeschlagen“ ist kein Pop-up, das plötzlich aufpoppt. Er ist ein ruhiger Eintrag in einer Liste, die man jederzeit ansehen kann, mit der Möglichkeit, es noch mal zu versuchen. Man muss der App nicht blind glauben. Man kann nachsehen.

Das ist vielleicht die ehrlichste Form von Fehler-UX: nicht verstecken, dass etwas schiefgehen kann. Sondern so offen damit umgehen, dass der Fehler keine Überraschung mehr ist.

<!-- PATRICK: Gab es am Platz einen Moment, wo ein Bericht hing und die Anzeige geholfen hat? Oder wo sie gefehlt hätte? -->

## Der beste Fehler ist der, der gar nicht passiert

So wichtig gute Fehlermeldungen sind: Noch besser ist ein Interface, in dem der Fehler gar nicht erst entstehen kann. Bei Teller stecken ein paar solcher Entscheidungen drin, die man kaum bemerkt, gerade weil sie funktionieren.

Wenn man eine eingetragene Mahlzeit öffnet, gibt es zunächst keinen „Speichern“-Knopf. Er erscheint erst, wenn man wirklich etwas geändert hat. Damit kann niemand versehentlich etwas speichern, was er gar nicht anfassen wollte. Und wer den Knopf sieht, weiß sofort: Hier ist etwas offen.

Wenn sich ein Fenster von unten öffnet, bekommt dort der Titel den Fokus, nie ein Eingabefeld. Sonst springt auf dem Handy sofort die Tastatur auf und verdeckt genau den Inhalt, den man eigentlich sehen wollte. Das ist kein Fehler im klassischen Sinn. Aber es ist ein Moment, in dem man sich fragt, was die App da gerade macht, und genau diese Momente summieren sich.

Und wenn man einen Snack unterwegs als Mahlzeit einträgt, bietet der kleine Hinweis danach nicht nur „Rückgängig“ an, sondern „Ändern“. Die App ahnt, dass hier vielleicht etwas schiefgelaufen ist, und bietet den kürzesten Weg zur Korrektur an.

Bei Fusca ist es ähnlich. Die Startseite zeigt große Kacheln für die häufigsten nächsten Schritte, statt eine Navigation durchsuchen zu lassen. Wer am Spielfeldrand mit kalten Fingern ein kleines Menü treffen muss, verfehlt es. Große Ziele sind Fehlervermeidung, nur dass sie niemand so nennt.

Das alles hat eins gemeinsam: Man denkt beim Entwerfen nicht nur „Was soll hier passieren?“, sondern auch „Was passiert hier aus Versehen?“. Die zweite Frage ist unbequemer. Aber sie spart später die Fehlermeldung.

## Die kleinen Sackgassen

Nicht jeder Fehlerzustand ist so dramatisch. Die meisten sind kleine Sackgassen. Auch auf dieser Seite gibt es ein paar, und ich habe versucht, keine davon wie eine Wand wirken zu lassen.

Die Suche: Wer etwas sucht, das es nicht gibt, bekommt nicht nur „Keine Treffer“. Darunter steht: „Versuch einen kürzeren Begriff oder ein Thema wie ‚Design System‘ oder ‚Typografie‘.“ Ein Vorschlag, wie es weitergeht, statt einer leeren Fläche.

Die 404-Seite: „Seite nicht gefunden.“ Mehr Erklärung braucht es nicht. Wichtiger sind die drei Wege darunter: zur Startseite, zu den Projekten, zum Blog. Wer auf einer toten Seite landet, wollte irgendwas. Das Mindeste sind drei Türen, durch die man weiterkommt.

Der Tag-Filter im Blog: Wenn ein Thema keine Artikel hat, steht dort „Keine Artikel mit diesem Tag.“ Ehrlich gesagt ist das noch zu knapp. Da fehlt die zweite Hälfte, der Hinweis, was man stattdessen tun kann. Steht auf meiner Liste.

## Der Ton macht den Fehler

Ein Wort zur Sprache, weil das oft unterschätzt wird. Fehlermeldungen werden in Momenten gelesen, in denen man ohnehin genervt ist. Dann trifft jeder Satz doppelt.

Was dabei hilft:

- Kein Fachjargon. „Ungültige Eingabe“ hilft niemandem. „Die Postleitzahl hat fünf Ziffern“ schon.
- Keine Schuld. Nicht „Du hast ein falsches Datum eingegeben“, sondern „Dieses Datum liegt in der Zukunft“.
- Kein Witz um jeden Preis. Ein lustiger Spruch auf der 404-Seite ist okay. Ein Witz, wenn gerade die Zahlung fehlgeschlagen ist, nicht.
- Der Knopf sagt, was passiert. „Neu laden“, „Noch mal versuchen“, „Zurück zur Liste“. Nicht „OK“.

Darüber habe ich schon mal ausführlicher geschrieben, in [Warum ein Button-Label wichtiger ist als seine Farbe](/blog/button-label-wichtiger-als-farbe). Bei Fehlern gilt das doppelt.

## Fehler gehören in den Entwurf

Der Grund, warum Fehlerzustände so oft schlecht sind, ist nicht Bosheit, sondern Reihenfolge. Im Entwurf wird der perfekte Ablauf gestaltet, die Fehler kommen „später“. Später heißt meistens: wenn die Entwicklung fragt, was hier stehen soll, und jemand schnell etwas hinschreibt.

Mein Gegenmittel ist langweilig: Zu jedem Screen gehören die Zustände dazu, bevor er als fertig gilt. Leer, lädt, kein Netz, Fehler, zu viel Inhalt. Nicht als Extra-Seite am Ende der Figma-Datei, sondern direkt neben dem Screen, damit niemand sie übersehen kann.

<!-- PATRICK: Machst du das im Kundenportal oder anderswo konkret so? Wie sieht das in deinen Figma-Dateien aus? -->

Das kostet am Anfang etwas Zeit. Aber es ist die ehrlichste Investition, die man in ein Produkt machen kann. Denn den perfekten Ablauf erlebt jeder nur einmal. Die Fehler erlebt man immer wieder.
