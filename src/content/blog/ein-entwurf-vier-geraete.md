---
title: "Ein Entwurf, vier Geräte"
description: "Handy, Tablet hochkant, Tablet quer, Desktop: Statt jeden Bildschirm viermal zu zeichnen, baue ich in Figma Vorlagen mit leeren Fächern. So geht das."
date: 2026-12-28
tags: ["Design Systems"]
draft: true
social: "Einen Bildschirm viermal zeichnen, für Handy, Tablet hoch, Tablet quer und Desktop? Nö. Ich baue in Figma Vorlagen mit leeren Fächern und schalte nur noch das Gerät um."
---

Früher oder später kommt in jedem Projekt die Frage: „Und wie sieht das auf dem Tablet aus?“ Dann nimmt man den fertigen Handy-Entwurf, kopiert ihn, zieht ihn breit und schiebt alles zurecht. Danach dasselbe für den Desktop. Und wenn sich am Handy etwas ändert, fängt man wieder von vorne an.

Bei [Teller](/projects/teller), meiner Ernährungs-App, wollte ich das nicht. Die läuft auf iPhone, iPad und Desktop, und das iPad kann man auch noch drehen. Macht vier Varianten pro Bildschirm. Bei zehn Bildschirmen wären das vierzig Zeichnungen, die alle zusammenpassen müssen.

## Der Setzkasten

Die Lösung sind Vorlagen mit leeren Fächern. In Figma heißen die Fächer Slots.

Stell dir einen Setzkasten vor. Der Rahmen steht fest, die Fächer auch. Was du reinlegst, ist deine Sache. Eine Vorlage in Teller hat zum Beispiel ein Fach für den Kopf, eins für den Inhalt und eins für eine Spalte daneben. Der Rest ist schon da: die Navigation, die Ränder, die maximale Breite.

Will ich einen neuen Bildschirm entwerfen, nehme ich die Vorlage und lege fertige Bausteine in die Fächer.

## Ein Schalter für das Gerät

Der schöne Teil kommt jetzt. Jede Vorlage hat eine Einstellung namens „Gerät“, mit vier Werten: iPhone, iPad hoch, iPad quer, Desktop.

Schalte ich um, baut sich der Rahmen um. Am iPhone sitzt die Navigation unten. Am hochkanten iPad wandert sie nach oben. Quer wird daraus eine Leiste an der Seite, und am Desktop ist diese Leiste etwas breiter. Was in den Fächern liegt, bleibt dasselbe.

Damit sehe ich in ein paar Sekunden, ob ein Entwurf überall trägt. Und zwar beim Entwerfen und nicht erst, wenn alles gebaut ist. Wenn eine Karte am Desktop plötzlich aussieht wie ein Handtuch, will ich das jetzt wissen.

## Vier Vorlagen reichen

Man könnte für jeden Bildschirm eine eigene Vorlage bauen. Dann hätte man allerdings nichts gewonnen. In Teller sind es vier:

- eine für die Hauptseiten, die man über die Navigation erreicht
- eine für Abläufe in mehreren Schritten, mit einem Platz für den Weiter-Knopf
- eine zum Lesen, mit einer schmalen Spalte für Artikel
- eine für Fenster, die sich über alles legen

Bei der letzten steckt eine Vorlage in der anderen: Hinten liegt eine Hauptseite, davor das Fenster. Am iPhone kommt es von unten, ab dem iPad sitzt es in der Mitte.

Die Vorlagen beschreiben also, was man gerade tut: stöbern, etwas erledigen, lesen, kurz etwas einstellen. Das ändert sich viel seltener als der Inhalt.

<!-- PATRICK: Gab es einen Bildschirm, der in keine der vier Vorlagen gepasst hat? Was hast du dann gemacht? -->

## Umschalten ist noch nicht entwerfen

Eine Falle hat das Ganze. Wenn beim Umschalten nichts kaputtgeht, denkt man schnell, man sei fertig.

Der Schalter zeigt aber nur, ob der Entwurf passt. Ob er den Platz auch nutzt, zeigt er nicht. „Teller bauen“ ist am iPhone zum Beispiel ein Ablauf in vier Schritten, weil nur einer auf den Bildschirm passt. Am Desktop sieht man alle Spalten nebeneinander. Das hat mir keine Vorlage geschenkt, das musste ich entscheiden.

Die Vorlage nimmt mir die langweilige Arbeit ab. Die interessante bleibt übrig.

## Auch der Umbau wird billiger

Im [Kundenportal](/projects/kundenportal-versorger), an dem ich gerade arbeite, mache ich es ähnlich. Dort ist der ganze Rahmen um die Seiten eine einzige Komponente mit Fächern für Kopf und Inhalt. Sollte die Navigation irgendwann woanders hin, ändere ich diese eine Komponente und nicht sechzig Bildschirme.

Falls du das ausprobieren willst: Nimm drei Bildschirme aus deinem Projekt und leg sie übereinander. Alles, was sich nicht bewegt, ist der Rahmen. Alles andere kommt in ein Fach.
