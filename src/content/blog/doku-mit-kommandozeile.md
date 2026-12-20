---
title: "Die nächste Projekt-Doku in sechs Fragen"
description: "Aus der Doku für ein Kundenportal wurde ein Werkzeug: Ein kleines Programm stellt sechs Fragen und setzt daraus die nächste Doku-Seite auf."
date: 2026-12-20
tags: ["Design Engineering"]
draft: true
social: "Ich habe für ein Kundenportal eine Doku-Webseite gebaut. Dann gemerkt: Fast nichts daran ist projektspezifisch. Jetzt stellt ein kleines Programm sechs Fragen und setzt die nächste Doku auf."
---

Für das [Kundenportal eines regionalen Versorgers](/projects/kundenportal-versorger) sollte am Ende mehr rauskommen als eine Figma-Datei. Nämlich eine Webseite, die den Mitarbeitenden ihre Fragen zum Produkt beantwortet. Was kann das Portal? Warum ist die Navigation oben? Welche Farbe hat die Sparte Wasser, und warum?

Diese Seite habe ich gebaut, mit Astro und Starlight, komplett umgestylt im Look meiner eigenen Seite plus einer Akzentfarbe des Kunden. Drin sind die Screens aus Figma, eine filterbare Liste der Entscheidungen und Funktionen und das Design System mit rund 280 Tokens und 58 Komponenten. Geprüft wie ein Produkt: null Verstöße gegen die Barrierefreiheits-Richtlinien laut axe, auf 35 Seiten, hell und dunkel.

Und dann, mitten im Bauen, kam der Moment, den man bei solchen Projekten öfter hat: **Fast nichts an dieser Seite ist eigentlich projektspezifisch.**

## Was wirklich zum Kunden gehört

Ich habe mir angeschaut, was an der Doku nur für diesen einen Kunden gilt. Die Antwort war erstaunlich kurz: eine Konfigurationsdatei, die Inhalte, das Logo und die Bilder aus Figma. Das war es.

Alles andere, also das Layout, die Komponenten, die Stile, die Skripte, die Bilder aus Figma holen, ist allgemein. Das würde bei der nächsten Doku genauso aussehen. Nur mit anderem Logo und anderer Farbe.

Also habe ich es rausgelöst. Es gibt jetzt ein eigenes Paket mit Komponenten, Stilen und Figma-Skripten. Und dazu ein kleines Programm, das man im Terminal startet.

## Ein Programm, das Fragen stellt

Das Programm macht im Grunde nur eins: Es stellt Fragen. Wie heißt der Kunde? Welche Produkte gibt es? Welche Akzentfarbe? Welche Sprache? Welche Abschnitte soll die Doku haben? Und wo liegt die Figma-Datei?

Aus den Antworten schreibt es die Konfiguration und legt die Dateien an, die noch fehlen. Danach steht das Gerüst einer neuen Doku, und man kann direkt mit den Inhalten anfangen.

Man kann sich das vorstellen wie ein Formular beim Arzt, das man nur einmal ausfüllen muss. Beim nächsten Besuch steht alles schon drin, und man ändert nur, was neu ist.

## Zwei Regeln, die mir wichtig waren

Damit das Programm nicht mehr kaputtmacht, als es hilft, folgt es zwei Regeln.

**Es überschreibt nie Inhalte.** Es legt nur an, was fehlt. Wer schon Texte geschrieben hat, muss keine Angst haben, dass sie beim zweiten Durchlauf verschwinden.

**Es merkt sich die Antworten.** Startet man es noch mal, schlägt es die alten Antworten als Vorgabe vor. Man drückt einfach Enter, wo sich nichts geändert hat.

Beides klingt selbstverständlich. Aber genau daran hängt, ob man so ein Werkzeug ein zweites Mal benutzt oder nach dem ersten Mal lieber wieder von Hand arbeitet.

<!-- PATRICK: Wie lange hat das Aufsetzen der zweiten Test-Doku ungefähr gedauert, verglichen mit der ersten? Eine grobe Zahl würde den Punkt sehr stark machen. -->

## Was daraus werden soll

Eine zweite Test-Doku hat gezeigt, dass das trägt. Das Ziel ist ein Werkzeug, mit dem ich für jedes neue Projekt, jedes Produkt und jeden Kunden in kurzer Zeit eine Doku aufsetze. Auch für Kunden mit mehreren Produkten. Irgendwann soll es öffentlich als Paket erscheinen.

Was ich daraus mitnehme: Wenn man etwas zum zweiten Mal baut, lohnt es sich, kurz innezuhalten und zu fragen, was davon wirklich zum Projekt gehört. Meistens ist es weniger, als man denkt.
