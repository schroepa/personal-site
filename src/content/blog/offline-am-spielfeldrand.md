---
title: "Offline am Spielfeldrand: UX für schlechtes Netz und kalte Finger"
description: "Was ich beim Bau meiner Scouting-App Fusca über Apps gelernt habe, die ohne Netz funktionieren müssen. Und warum die wichtigste Anzeige ganz klein ist."
date: 2026-12-20
tags: ["UX & Sprache"]
draft: true
social: "Ein Sportplatz am Stadtrand hat kein Netz. Eine App, die dort bei jedem Tippen auf den Server wartet, ist nutzlos. Was ich beim Bau meiner Scouting-App Fusca über Offline-UX gelernt habe."
---

Stell dir einen Sportplatz am Stadtrand vor. Samstag, halb elf, C-Jugend. Es nieselt. Das Handy zeigt einen Balken Empfang, manchmal keinen. Du stehst an der Seitenlinie und willst festhalten, was die Nummer 7 da gerade gemacht hat. Du hast vielleicht zehn Sekunden, bevor das nächste Wichtige passiert.

Genau für diesen Moment habe ich [Fusca](/projects/fusca) gebaut, eine Scouting-App für den Amateur- und Jugendfußball. Und genau dieser Moment hat fast jede Entscheidung in der App geprägt. Nicht der Schreibtisch, an dem man später in Ruhe auswertet. Der nasse Rasen.

<!-- PATRICK: Eigener Moment am Spielfeldrand: Wann hast du selbst gemerkt, dass Zettel oder Excel nicht mehr reichen? Zwei, drei Sätze. -->

## Die App darf nie warten

Die meisten Web-Apps funktionieren so: Du tippst etwas, die App schickt es an einen Server, der Server sagt „okay“, und erst dann ist es gespeichert. Im Büro mit WLAN merkt man davon nichts. Am Spielfeldrand heißt das: Du drückst auf „Speichern“, und dann dreht sich ein Kreis. Und dreht sich. Und irgendwann kommt eine Fehlermeldung, und dein Bericht ist weg.

Das war für mich die erste und wichtigste Regel: **Die App wartet nie auf das Netz.** Alles, was du eintippst, landet zuerst auf deinem Handy, in einem Speicher direkt im Browser. Sofort. Ob Netz da ist oder nicht, ist für das Speichern egal.

Erst danach kümmert sich die App darum, die Daten in die Cloud zu bringen. Dafür gibt es eine Warteschlange, im Code heißt sie Outbox, wie der Postausgang beim Mailprogramm. Jede Änderung bekommt dort einen Zettel mit einem Status: wartet, wird gerade hochgeladen, erledigt oder fehlgeschlagen. Sobald wieder Netz da ist, arbeitet die App die Zettel ab. Klappt etwas nicht, versucht sie es später noch mal.

Der Vergleich, der für mich am besten passt: ein Briefkasten an der Straße. Du wirfst den Brief ein und gehst weiter. Du stehst nicht daneben und wartest, bis der Postbote kommt. Dass der Brief später abgeholt wird, darauf verlässt du dich. Und genau da fängt die eigentliche UX-Arbeit an.

## Vertrauen braucht einen sichtbaren Beweis

Denn: Warum sollte man sich darauf verlassen? Wer einmal einen langen Text in einem Formular verloren hat, glaubt keiner App mehr, die einfach „gespeichert“ sagt.

Deshalb zeigt Fusca den Zustand der Warteschlange immer an. Eine kleine Anzeige mit „Online“ oder „Offline“, am Desktop in der Seitenleiste, auf dem Handy oben im Kopfbereich. Daneben ein Knopf, mit dem man den Abgleich selbst anstoßen kann. Und wenn etwas schiefgegangen ist, sieht man, welcher Bericht hängt, und kann es noch mal anstoßen.

Das klingt nach einem Detail. Ich glaube, es ist das Wichtigste an der ganzen App. Eine Offline-App ist nur so gut wie das Gefühl, dass nichts verloren geht. Und dieses Gefühl entsteht nicht durch eine Erklärung in der Hilfe, sondern durch eine Anzeige, auf die man jederzeit schauen kann. Man muss der App nicht blind glauben. Man kann nachsehen.

Was ich dabei gelernt habe: Die Anzeige muss ruhig sein. Ein roter Banner, der bei jedem Funkloch aufpoppt, macht nervös. Am Spielfeldrand ist ein Funkloch kein Fehler, sondern der Normalfall. Also ist „Offline“ bei Fusca kein Alarm, sondern einfach eine Information. Alarm gibt es erst, wenn wirklich etwas nicht hochgeladen werden konnte.

<!-- PATRICK: Stimmt das so mit der Tonalität der Anzeige? Falls die Texte im Interface anders lauten, bitte die echten Wörter einsetzen. -->

## Kalte Finger brauchen große Ziele

Das zweite Problem am Spielfeldrand ist nicht technisch, sondern körperlich. Es ist kalt, vielleicht nass, vielleicht hast du Handschuhe an. Und du schaust nicht auf das Handy, sondern auf das Spiel. Du triffst also nicht so genau wie am Schreibtisch.

Darum sieht Fusca auf dem Handy ganz anders aus als am Rechner. Unten eine Leiste mit großen Knöpfen, die man mit dem Daumen erreicht. Kurze Formulare statt langer Seiten. Und gleich auf der Startseite große Kacheln für die Dinge, die man am häufigsten braucht: neuer Spielerbericht, neuer Teambericht, Dashboard, Import. Kein Menü, das man erst aufklappen und durchsuchen muss.

Das Bewertungsraster ist bewusst einfach: vier Kategorien, Technik, Taktik, Athletik und Mentalität, jeweils von eins bis zehn. Dazu eine Empfehlung und ein paar Textfelder. Man kann damit am Platz schnell eine grobe Einschätzung abgeben. Und das Wichtigste: Man muss nicht alles sofort ausfüllen.

## Unfertig ist erlaubt

Das war eine Entscheidung, die ich anfangs unterschätzt habe. Viele Formulare im Netz wollen, dass du alles auf einmal richtig machst. Pflichtfelder, rote Rahmen, „Bitte füllen Sie dieses Feld aus“.

Am Spielfeldrand funktioniert das nicht. Da tippst du drei Stichworte und eine Zahl, und den Rest willst du abends am Rechner ergänzen. Deshalb ist bei Fusca das spätere Bearbeiten kein Sonderfall, sondern ganz normal. Ein Bericht wird am Platz angefangen und am Desktop fertig geschrieben. Ohne dass man einen neuen Bericht anlegen oder irgendetwas kopieren muss.

Ich finde, das ist eine Haltung, die viel mehr Apps haben sollten: Der Mensch entscheidet, wann etwas fertig ist. Nicht das Formular.

## Zwei Orte, eine App

Daraus ergibt sich die Grundidee von Fusca: Es gibt zwei Arbeitsplätze, und beide sind gleich wichtig. Am Platz zählt Tempo. Zu Hause zählt Ruhe, ein großer Bildschirm, mehrere Berichte nebeneinander.

Viele Tools, die ich mir vorher angesehen habe, machen eine der beiden Seiten gut und die andere halbherzig. Entweder eine Handy-App, die am Rechner aussieht wie eine aufgeblasene Tabelle. Oder ein Dashboard, das auf dem Handy zur Fummelei wird.

Bei Fusca ist es eine einzige App mit zwei Gesichtern. Auf dem Handy die Leiste unten und die großen Kacheln. Am Rechner eine Seitenleiste mit Übersicht, Dashboard, Berichten, Spielern und Import, mit viel Platz für Tabellen und Filter. Dahinter stecken dieselben Daten und dieselben Bausteine. Für dich als Scout fühlt sich das an wie ein Notizbuch, das du vom Platz mit nach Hause nimmst.

## Kleine Dinge, die am Platz große Wirkung haben

Ein paar Entscheidungen sind so klein, dass man sie kaum bemerkt. Aber gerade am Spielfeldrand machen sie den Unterschied.

**Dunkler Modus, der sich merkt.** Ein grell weißer Bildschirm in der Abenddämmerung blendet. Fusca merkt sich den dunklen Modus pro Gerät, damit man ihn nicht jedes Mal neu einschalten muss.

**Auf den Homescreen legen.** Fusca lässt sich wie eine normale App auf dem Handy installieren. Dann startet sie schneller und nutzt den ganzen Bildschirm, ohne Adressleiste. Am Platz zählt jede Sekunde.

**Fotos direkt aus dem Bericht.** Wer schnell ein Foto von der Aufstellung oder vom Spielberichtsbogen machen will, macht das direkt im Bericht. Nicht in der Kamera-App, um es später irgendwie zuzuordnen.

**Keine Videos hochladen.** Klingt erst mal nach einer fehlenden Funktion. Fusca speichert nur Links zu Videos mit Zeitmarken, keine Videodateien. Videos am Spielfeldrand hochzuladen, mit einem Balken Empfang, wäre genau die Art von Warten, die ich vermeiden wollte.

**Ausprobieren ohne Konto.** Wer Fusca nur testen will, kann es komplett auf einem Gerät nutzen, ohne Anmeldung und ohne Cloud. Erfassen, Fotos und Export funktionieren genauso. Nur der Abgleich zwischen mehreren Geräten fällt weg.

## Hilfe für später, nicht für jetzt

Eine Sache noch, die mit Sprache zu tun hat. Am Spielfeldrand liest niemand eine Anleitung. Wer da eine Frage hat, will eine Antwort in einem Satz oder gar keine.

Deshalb erklärt Fusca beim allerersten Öffnen kurz, wie alles zusammenhängt, und hält sich danach raus. Diese Einführung kann man jederzeit wieder starten, über die Hilfeseite. Die Hilfe selbst ist nach Themen sortiert, die man wirklich sucht: Erste Schritte, Datenschutz und Sichtbarkeit, Offline und Sync, Handy und Desktop, Berichte, Bewertungsfelder, Formationen, Video, Import, Auswertung.

Das Thema „Offline und Sync“ steht da nicht zufällig weit oben. Es ist genau die Frage, die man sich irgendwann stellt, meistens zu Hause: „Ist mein Bericht von Samstag eigentlich angekommen?“ Die Antwort steht dann in der Hilfe. Aber eigentlich soll man sie gar nicht brauchen, weil die kleine Anzeige sie schon gegeben hat.

Mir hilft dabei eine einfache Frage beim Schreiben jedes Hilfetexts: Wo steht die Person gerade, wenn sie das liest? Am Platz? Dann ein Satz. Am Schreibtisch? Dann darf es ein Absatz sein.

## Was das für andere Apps heißt

Fusca ist eine Nischen-App. Aber ich glaube, die Lektionen gelten fast überall. Mehr Menschen, als wir denken, benutzen unsere Produkte unter schlechten Bedingungen: im Zug, im Keller, auf dem Land, mit altem Handy, mit einer Hand, weil die andere einen Kaffee hält.

Drei Dinge nehme ich mit:

- **Speichern darf nie vom Netz abhängen.** Erst lokal sichern, dann hochladen. Wer auf eine Antwort vom Server wartet, bevor er „gespeichert“ sagt, verliert am Ende Daten.
- **Zeig den Zustand, statt ihn zu erklären.** Ein kleiner, ruhiger Hinweis, ob alles in Sicherheit ist, schafft mehr Vertrauen als jeder Hilfetext.
- **Gestalte für den schlechtesten Moment.** Wer für kalte Finger und ein Auge auf dem Spielfeld gestaltet, macht es am Schreibtisch automatisch auch einfacher.

Wenn ich heute eine neue App anfange, stelle ich mir deshalb als Erstes nicht den Schreibtisch vor. Sondern den Sportplatz am Stadtrand, Samstag, halb elf, Nieselregen. Wenn es da funktioniert, funktioniert es überall.

<!-- PATRICK: Optional ein Satz, wie Fusca aktuell genutzt wird (von dir selbst, von einem Verein?), falls du das öffentlich sagen willst. -->
