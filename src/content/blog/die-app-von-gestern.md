---
title: "Die App von gestern ist noch offen"
description: "Ich veröffentliche eine neue Version, und auf dem iPhone geht plötzlich der Scanner nicht mehr. Warum das passiert und welche drei Dinge dagegen helfen."
date: 2026-12-26
tags: ["Design Engineering"]
draft: true
social: "Neue Version online, alles getestet, alles grün. Nur auf dem iPhone geht der Scanner nicht mehr, weil dort noch die App von gestern offen ist. Was ich seitdem anders mache."
---

„Der Scanner lädt gerade nicht.“ Das stand früh im Projekt auf dem iPhone, in [Teller](/projects/teller), meiner Ernährungs-App. Am Scanner lag es nicht, und am Netz auch nicht. Schuld war ich, weil ich kurz vorher eine neue Version veröffentlicht hatte.

## Der Zettel mit der alten Adresse

Eine Web-App lädt nicht alles auf einmal. Den Barcode-Scanner braucht man nicht bei jedem Öffnen, also holt Teller ihn erst, wenn er gebraucht wird. Das spart Daten und macht den Start schneller.

Die Datei dafür hat einen Namen, der sich mit jeder Änderung ändert. So merkt der Browser, dass es etwas Neues gibt. Praktisch, solange alle dieselbe Version haben.

Auf einem Handy bleibt eine App aber gern mal bis zum nächsten Tag offen. Sie liegt auf dem Home-Bildschirm, man wechselt hin und her und lädt sie nie bewusst neu. Diese App von gestern hat noch einen Zettel mit der alten Adresse vom Scanner. Und wenn sie heute dort klingelt, ist er umgezogen. Bei meinem Hosting-Tarif werden die alten Dateien nach einer neuen Version nämlich nicht mehr ausgeliefert.

Am eigenen Rechner fällt so etwas kaum auf. Beim Entwickeln lädt man die Seite ständig neu, man hat also immer die App von heute.

## Was ich geändert habe

**Früher holen.** Teller lädt solche Teile jetzt kurz nach dem Start im Hintergrund, wenn die Adresse noch stimmt. Der Start bleibt schnell, und der Scanner liegt schon bereit, wenn man ihn braucht. Damit ist der Fall meistens erledigt.

**Nachsehen, was los ist.** Klappt es trotzdem nicht, vergleicht die App sich mit der Version, die gerade online ist. Sind die beiden verschieden, weiß sie, woran es liegt.

**Einen Knopf anbieten, der hilft.** Dann steht da „Neu laden“. Das holt die App von heute, und der Scanner geht wieder.

Mein erster Reflex wäre ein Knopf „Noch mal versuchen“ gewesen. Der klingt freundlich, bringt hier aber nichts. Die alte Datei ist weg, auch beim fünften Mal. Manche Browser merken sich den Fehlschlag sogar und fragen gar nicht erst neu nach.

## Von allein neu laden?

Man könnte die App auch einfach selbst neu starten lassen, sobald sie merkt, dass sie veraltet ist. Technisch wäre das kein Problem.

Ich lasse das lieber die Person entscheiden. Vielleicht stellt sie gerade einen Teller zusammen und hat schon drei Sachen ausgewählt. Eine App, die mitten im Tippen kurz weiß wird und neu anfängt, wirkt kaputter als ein Scanner, der gerade nicht lädt.

<!-- PATRICK: Bleibt ein angefangener Teller beim Neuladen eigentlich erhalten? Wenn ja, gehört das hier als Satz rein. -->

## Eine Frage mehr vor jedem Update

Die Regel gilt in Teller jetzt für alles, was erst später geladen wird. Dazu gehört eine Frage, die ich früher nicht gestellt habe: Was passiert mit den Leuten, bei denen die App gerade offen ist?

Bei einer Website mit ein paar Texten ist das fast egal, da klickt man weiter und bekommt die neue Seite. Bei einer App auf dem Home-Bildschirm sind im Zweifel zwei Versionen gleichzeitig unterwegs, und die ältere steckt bei jemandem in der Hosentasche.

Ausprobieren kann man das übrigens ohne viel Aufwand: App auf dem Handy öffnen, neue Version veröffentlichen, Handy wieder in die Hand nehmen. Dann alles antippen, was man in dieser Sitzung noch nicht benutzt hat.
