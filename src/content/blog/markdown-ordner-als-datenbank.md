---
title: "Ein Ordner voller Textdateien als Datenbank"
description: "Warum mein Projektmanagement-Tool ProMan keinen Server hat und alle Aufgaben als Markdown in einem Ordner auf deiner Festplatte speichert. Und wo das wehtut."
date: 2026-12-19
tags: ["Werkstatt"]
draft: true
social: "Mein Projektmanagement-Tool hat keinen Server. Jede Aufgabe ist eine Textdatei in einem Ordner auf deiner Festplatte. Lesbar in Obsidian, im Finder, in zehn Jahren. Warum, und wo das wehtut."
---

Wie viele Projektmanagement-Tools hast du schon gewechselt? Ich habe aufgehört zu zählen. Und jedes Mal war der Umzug das Schlimmste. Export als CSV, Import in das neue Tool, die Hälfte der Felder kommt nicht an, Anhänge fehlen, Kommentare sind weg.

<!-- PATRICK: Welche Tools waren das bei dir? Ein, zwei Namen und ein konkreter Moment, an dem ein Umzug wehgetan hat. -->

Das Problem ist nicht das einzelne Tool. Das Problem ist, wo die Daten liegen. Fast immer auf einem fremden Server, in einem Format, das nur dieses Tool versteht. Die Aufgaben gehören dir, aber lesen kannst du sie nur mit Erlaubnis.

Bei [ProMan](/projects/proman) habe ich das umgedreht. ProMan ist mein eigenes Projektmanagement-Tool, mit Kanban-Board, Liste, Zeitplan, Kalender und Dokumenten. Und es hat keinen Server. Alles liegt in einem ganz normalen Ordner auf deiner Festplatte.

## Jede Aufgabe ist eine Datei

Wenn du ProMan zum ersten Mal öffnest, fragt es dich nach einem Ordner. Den Ordner nenne ich Vault, wie einen Tresor. Ab dann schreibt ProMan alles dort hinein.

Jede Aufgabe wird eine eigene Textdatei im Markdown-Format. Oben ein paar Zeilen mit Angaben wie Status und Fälligkeit, dann der Titel, dann die Beschreibung. Kunden, Projekte und Personen stehen in einer einzigen Datei namens `clients.json`. Dokumente sind wieder Markdown-Dateien, Anhänge liegen in einem eigenen Unterordner.

```
mein-vault/
  clients.json
  tasks/ACM-WEB-1.md
  tasks/archive/
  docs/DOC-*.md
  attachments/
```

Das ist alles. Keine Datenbank, kein Konto, keine Cloud.

Der Vergleich, der mir am besten gefällt, ist ein Aktenschrank. Die meisten Tools sind wie ein Schließfach bei einer Bank: sicher, bequem, aber du kommst nur zu den Öffnungszeiten ran, und wenn die Bank zumacht, hast du ein Problem. ProMan ist ein Aktenschrank in deinem Büro. ProMan ist nur die Person, die ihn ordentlich hält.

## Was man dafür bekommt

Der schönste Nebeneffekt ist, dass ProMan nicht das einzige Programm ist, das den Ordner lesen kann.

Du kannst den Vault in Obsidian öffnen, einer beliebten Notiz-App, und siehst alle Aufgaben als Notizen. Du kannst ihn mit Git versionieren und siehst bei jeder Aufgabe, wer wann was geändert hat. Du kannst im Finder nach einem Wort suchen und findest die Aufgabe, auch wenn ProMan gerade nicht läuft. Und wenn es ProMan in zehn Jahren nicht mehr gibt, sind es immer noch Textdateien. Die kann jedes Gerät öffnen.

Dazu gibt es eine Regel, die mir wichtig war: **Gelöscht wird nichts.** Erledigte und entfernte Aufgaben wandern in einen Archiv-Ordner. Wer eine Aufgabe aus Versehen wegklickt, holt sie dort wieder raus. Ohne Support-Anfrage.

Und wer erst mal nur ausprobieren will, muss gar keinen Ordner verbinden. Dann speichert ProMan im Browser und zeigt ein paar Beispieldaten.

## Fünf Ansichten, eine Datei

Eine Sorge höre ich oft, wenn ich das erkläre: Textdateien sind doch viel zu simpel für ein richtiges Tool. Wo bleiben Board, Zeitplan, Kalender?

Die Antwort ist: Die Ansichten sind nur verschiedene Brillen auf dieselben Dateien. Eine Aufgabe liegt einmal im Ordner. ProMan zeigt sie als Karte auf dem Kanban-Board, als Zeile in der Liste, als Balken im Zeitplan und als Eintrag im Kalender. Wer die Karte auf dem Board verschiebt, ändert eine Zeile in der Datei. Mehr passiert nicht.

Das hat einen Vorteil, den ich anfangs unterschätzt habe. Weil es nur eine Quelle gibt, können die Ansichten nie auseinanderlaufen. Es gibt kein „im Board steht erledigt, aber im Kalender ist sie noch offen“. Es gibt nur die Datei, und die sagt, was gilt.

Auf der Startseite fragt ProMan deshalb auch nicht nach einem Dashboard voller Diagramme, sondern zeigt vier Zahlen: offen, dringend oder überfällig, diese Woche fällig, in Arbeit. Mehr braucht man morgens nicht, um zu wissen, wo man anfängt.

Und wer doch mal raus muss, bekommt die Daten trotzdem in den üblichen Formaten: als Tabelle für Excel und als Kalenderdatei für den eigenen Kalender. Nur muss man das eben nicht, um an seine Daten zu kommen.

## Ein Team ohne Server

Die naheliegende Frage: Und wenn wir zu zweit sind? Ohne Server gibt es niemanden, der Änderungen von zwei Leuten zusammenführt.

Für kleine Teams habe ich eine einfache Lösung gebaut. Ihr legt den Vault auf eine gemeinsame Netzwerkfestplatte im Büro. Beim Start sagt jeder „Ich bin …“. ProMan merkt sich für jede Datei eine Art Fingerabdruck. Hat jemand anderes die Datei in der Zwischenzeit geändert, stimmt der Fingerabdruck nicht mehr. Dann zeigt ProMan einen Hinweis, statt einfach drüberzuschreiben. Und gespeichert wird so, dass eine Datei nie halb geschrieben auf der Festplatte liegt.

Im Projekt heißt das „Soft Concurrency“, ich sage lieber sanftes Miteinander. Es ist kein Google Docs, in dem fünf Leute gleichzeitig tippen. Es ist eher wie ein gemeinsamer Kühlschrank mit einem Zettel dran: Wer etwas rausnimmt, sieht, ob jemand anderes schon dran war.

<!-- PATRICK: Nutzt du ProMan selbst mit jemandem zusammen? Wenn ja, ein Satz dazu, wie gut das sanfte Miteinander im Alltag funktioniert. -->

## Wo es wehtut

So schön das klingt, es hat Preise. Ich will sie nicht verschweigen.

**Nicht jeder Browser macht mit.** Dass eine Webseite mit deiner Erlaubnis einen Ordner auf deiner Festplatte öffnen und beschreiben darf, ist eine recht neue Fähigkeit von Browsern. Nicht alle unterstützen sie.

<!-- PATRICK: Bitte prüfen und ergänzen, in welchen Browsern ProMan den Ordner verbinden kann (Stand heute vermutlich Chrome und Edge, nicht Safari und Firefox) und was die anderen stattdessen bekommen. -->

**Kein Zugriff von unterwegs.** Wenn der Ordner auf deinem Laptop liegt, liegt er auf deinem Laptop. Vom Handy aus kommst du nicht ran, außer du legst ihn in einen Ordner, der sich ohnehin abgleicht, etwa über iCloud oder Dropbox. Dann hast du aber wieder einen fremden Server im Spiel, nur einen, den du selbst ausgesucht hast.

**Strenge Regeln braucht man trotzdem.** Ohne Datenbank, die aufpasst, muss das Programm selbst aufpassen. ProMan blockiert deshalb ein paar Dinge hart: Eine Aufgabe kann nicht erledigt werden, solange Unteraufgaben offen sind. Und Abhängigkeiten im Kreis, also A wartet auf B und B wartet auf A, lassen sich gar nicht erst speichern. In einer klassischen App würde das der Server prüfen. Hier ist es meine Aufgabe.

## Gebaut wie der Ordner: ohne Ballast

Zum Prinzip passt, wie ProMan gebaut ist. Es gibt kein großes Framework wie React, keine fertige Komponenten-Bibliothek, kein Tailwind. Nur TypeScript und ein eigenes Design System mit eigenen Tokens.

Die Flächen bauen aufeinander auf, von der Arbeitsfläche über die Seitenleiste bis zum schwebenden Element. Hierarchie entsteht über Fläche und Tiefe, nicht über Rahmen. Die Schrift ist Geist, wie auf dieser Seite. Und die Farbskalen kommen aus [Tintfield](/projects/tintfield), meinem Werkzeug für Farbskalen. Man kann sie dort direkt austauschen.

Das ist kein Purismus. Es ist dieselbe Idee wie beim Ordner: Je weniger fremde Teile, desto weniger kann mir jemand später wegnehmen oder kaputt updaten.

## Tests als Versprechen

Ein Tool ohne Server muss sich auf sich selbst verlassen können. Deshalb hat ProMan neben den üblichen Tests zwei Arten, die ich so vorher nicht gebaut hatte.

Die einen prüfen das Design. Zum Beispiel, dass nirgends ein ungestyltes Auswahlmenü aus dem Browser in die Oberfläche rutscht, und dass die Kontraste stimmen. Die anderen prüfen Versprechen an die Nutzer, also Regeln dafür, wie sich die App anfühlen soll. Beides läuft bei jeder Änderung automatisch.

<!-- PATRICK: Ein konkretes Beispiel für einen UX-Vertrags-Test wäre hier gut. Welche Regel prüft so ein Test? -->

## Was ich mitnehme

Local-First, also „zuerst lokal“, ist kein Trend für Technik-Fans. Es ist eine Haltung gegenüber den Menschen, die ein Tool benutzen. Sie sagt: Deine Daten gehören dir, und zwar nicht nur auf dem Papier, sondern so, dass du sie jederzeit ohne mich lesen kannst.

Das macht das Bauen nicht leichter. Vieles, was ein Server einem abnimmt, muss man selbst lösen. Aber jedes Mal, wenn ich den Vault im Finder öffne und meine Aufgaben als ganz normale Dateien sehe, weiß ich, warum ich es so gemacht habe. Das beste Exportformat ist das, für das man keinen Export braucht.
