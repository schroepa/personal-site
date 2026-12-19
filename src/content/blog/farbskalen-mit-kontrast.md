---
title: "Farbskalen, bei denen Stufe 600 überall dasselbe kann"
description: "Warum Teal 600 und Orange 600 in den meisten Farbskalen nicht gleich gut lesbar sind und wie Tintfield das löst: Kontrast verteilen statt Helligkeit."
date: 2026-12-19
tags: ["Werkstatt"]
draft: true
social: "Text auf Weiß ab Stufe 600. Eine Regel für die ganze Palette. Klingt einfach, geht aber mit den meisten Farbskalen nicht. Warum, und wie ich das in Tintfield gelöst habe."
---

Jeder, der schon mal eine Markenfarbe in ein Design System übersetzt hat, kennt das Spiel. Man wirft den Farbwert in einen Generator und bekommt elf Abstufungen zurück, von fast Weiß bis fast Schwarz. Sieht gut aus. Und dann fängt die Nacharbeit an.

Stufe 400 und 500 sind kaum zu unterscheiden. Die eigentliche Markenfarbe hängt irgendwo zwischen zwei Stufen. Und bei Teal ist Text auf Weiß ab Stufe 600 lesbar, bei Orange aber erst ab 700. Also schreibt man für jede Farbe eigene Regeln. Und vergisst sie wieder.

Genau diese Nacharbeit wollte ich loswerden. Daraus ist [Tintfield](/projects/tintfield) entstanden, ein kleines Werkzeug, das aus einer Farbe eine komplette Skala macht.

## Gelb ist heller als Blau. Auch wenn der Computer was anderes sagt

Das Grundproblem hat mit unseren Augen zu tun. Die meisten Generatoren rechnen in einem Farbmodell namens HSL. Darin hat jede Farbe einen Wert für Helligkeit. Ein reines Gelb und ein reines Blau können dort genau denselben Helligkeitswert haben.

Nur sieht das niemand so. Gelb wirkt viel heller als Blau. Unsere Augen reagieren auf manche Farben stärker als auf andere. HSL weiß davon nichts.

Wenn ein Generator jetzt die Helligkeit gleichmäßig über elf Stufen verteilt, macht er das in einer Rechnung, die nicht zu unseren Augen passt. Bei manchen Farbtönen liegen die Stufen dann eng beieinander, bei anderen weit auseinander. Und Stufe 600 ist bei jeder Farbe ein bisschen etwas anderes.

<!-- PATRICK: Hier die Demo einbauen. Vorschlag: zwei Skalen nebeneinander (Teal und Orange), oben „Helligkeit gleich verteilt“, unten „Kontrast gleich verteilt“. Unter jeder Stufe ein kleines „Aa“ auf Weiß, das grün wird, sobald es lesbar ist. Man sieht sofort, wo die Grenze springt. Kann als React-Island aus Tintfield übernommen werden. -->

## Tintfield verteilt Kontrast, nicht Helligkeit

Tintfield rechnet in einem anderen Farbmodell, OKLCH. Der Name ist sperrig, die Idee nicht: Es ist ein Farbmodell, in dem „heller“ ungefähr das bedeutet, was dein Auge als heller sieht. Gelb und Blau mit demselben Wert wirken dort auch ungefähr gleich hell.

Das allein reicht aber noch nicht. Der eigentliche Trick ist, wonach die Stufen verteilt werden. Tintfield verteilt nicht die Helligkeit gleichmäßig, sondern den Kontrast. Jede Stufe ist so gewählt, dass sie gegenüber Weiß einen festen Kontrast erreicht. Egal, welcher Farbton.

<!-- PATRICK: Bitte prüfen, ob „fester Kontrast gegenüber Weiß pro Stufe“ die Logik in Tintfield richtig beschreibt (oder ob gegen Schwarz bzw. beides gerechnet wird). -->

Daraus folgen drei Dinge, die mir in der Praxis am meisten bringen.

- **Jede Stufe ist klar unterscheidbar.** Keine zwei Töne, die optisch zusammenfallen.
- **Deine Farbe landet auf ihrer natürlichen Stufe.** Ein dunkles Teal sitzt auf 700, ein helles Orange auf 600. Nicht beide zwangsweise auf 500, nur weil 500 die Mitte ist.
- **Gleiche Stufe, gleicher Kontrast.** Teal 600 und Orange 600 bestehen dieselben Prüfungen.

Der dritte Punkt ist der, auf den es ankommt. Er heißt: Man kann eine einzige Regel für die ganze Palette schreiben. „Text auf Weiß ab Stufe 600.“ Fertig. Für jede Farbe. Auch für die, die nächstes Jahr dazukommt.

## Die Skala spricht deine Sprache

Ein zweites Ärgernis bei vielen Generatoren: Sie geben ihre eigenen Stufennamen aus. Man bekommt eine Skala von 1 bis 10 und muss sie hinterher auf die Stufen umbiegen, die das eigene Projekt benutzt.

Tintfield bringt deshalb Vorlagen für die gängigen Systeme mit: die Stufen 50 bis 950 von Tailwind, 1 bis 12 von Radix, die Töne aus Material 3, dazu Ant Design, Carbon und Open Color. Man wählt sein System, und die Skala kommt mit den Namen raus, die man ohnehin schon benutzt.

Exportiert wird als Code für Tailwind 4 und 3, als CSS-Variablen oder als Design Tokens, jeweils für Hell und Dunkel. Alles läuft im Browser, ohne Anmeldung und ohne Limit.

## Wie das im echten Projekt aussieht

Die Skalen sind nicht nur ein Spielzeug. In [ProMan](/projects/proman), meinem Projektmanagement-Tool, lassen sich die zwölfstufigen Grau- und Markenskalen direkt gegen Vorlagen aus Tintfield austauschen. Das Theming dort steht auf genau dieser Regel: gleiche Stufe, gleicher Kontrast.

<!-- PATRICK: Hast du Tintfield schon in einem Kundenprojekt eingesetzt? Wenn ja, ein Satz dazu, wie viel Nacharbeit es gespart hat. -->

Die Farb-Mathematik selbst steckt in einer kleinen Bibliothek namens culori. Und weil bei Farben kleine Fehler große Folgen haben, ist sie mit automatischen Tests abgesichert. Eine Stufe, die plötzlich zwei Prozent dunkler ist, fällt dort auf, bevor sie in irgendeinem Design System landet.

## Was noch fehlt

Als Nächstes kommt ein Figma-Plugin. Es soll die Skalen direkt als Figma-Variablen anlegen, mit Hell- und Dunkelmodus. Ändert man die Ausgangsfarbe, ziehen alle Variablen mit.

Das ist für mich der eigentliche Punkt. Eine gute Farbskala ist nicht die, die am schönsten aussieht. Es ist die, über die man nicht mehr nachdenken muss. Eine Regel, die für alle Farben gilt, ist besser als zehn Ausnahmen, die man sich merken muss.
