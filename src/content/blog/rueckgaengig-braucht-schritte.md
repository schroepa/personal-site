---
title: "Rückgängig, aber wie weit?"
description: "Ein Rückgängig-Knopf ist schnell eingebaut. Schwieriger ist die Frage, was als ein Schritt zählt. Was ich dazu im Gradient Studio und in Teller gelernt habe."
date: 2026-12-26
tags: ["UX & Sprache"]
draft: true
social: "Du ziehst einen Regler von links nach rechts. War das ein Schritt oder achtzig? Davon hängt ab, ob ⌘Z dich rettet oder in den Wahnsinn treibt. Kleine Notiz über Rückgängig-Knöpfe."
---

Zieh im [Gradient Studio](/tools/gradient-generator) einen Regler von links nach rechts. Für dich war das eine Bewegung. Für den Computer waren es vielleicht achtzig kleine Änderungen, eine nach der anderen.

Jetzt drückst du ⌘Z. Was soll passieren?

Wenn der Computer nach seiner Zählung geht, wandert der Regler ein winziges Stück zurück. Du drückst noch mal. Wieder ein Stück. Nach dem zwanzigsten Mal ziehst du ihn genervt selbst zurück, und der Rückgängig-Knopf hat seinen Job verfehlt, obwohl er technisch funktioniert.

## Eine kurze Pause trennt die Schritte

Im Gradient Studio zählt deshalb die Pause. Kommt die nächste Änderung in weniger als 0,6 Sekunden, gehört sie noch zum selben Schritt. Erst wer kurz absetzt, fängt einen neuen an. Der ganze Zug am Regler ist damit ein Schritt, und ein Druck auf ⌘Z bringt dich dahin, wo du vorher warst. Bis zu hundert solcher Schritte merkt sich das Tool.

Beim Schreiben über diese Regel ist mir allerdings ein Haken aufgefallen. Das Tool schaut nur auf die Uhr, es weiß nicht, *was* du änderst. Wer den Würfel für Zufallsfarben ganz schnell hintereinander drückt, macht aus drei Würfen einen einzigen Schritt. War der zweite der schönste, ist er weg.

Beim Regler ist die Zusammenfassung also richtig, beim Würfel falsch. Jeder Wurf ist eine eigene Entscheidung und müsste auch einzeln zurückgehen.

<!-- PATRICK: Soll ich das im Gradient Studio gleich beheben (jeder Würfelwurf wird ein eigener Schritt)? Dann schreibe ich den Absatz auf „war so, ist jetzt behoben“ um. -->

## In Teller gibt es nur einen Schritt

[Teller](/projects/teller), meine Ernährungs-App, kommt ohne so eine Liste aus. Wer das Mittagessen entfernt, bekommt unten einen kleinen Hinweis mit „Rückgängig“. Warum ich das besser finde als die Frage „Bist du sicher?“, steht schon in [meinem Text über Fehlerzustände](/blog/fehlerzustaende-sind-ehrlich).

Hier ist der Schritt leicht zu erkennen, denn es ist genau das, was der Knopf gesagt hat. „Mittagessen entfernen“ nimmt die ganze Mahlzeit weg, also muss „Rückgängig“ auch die ganze Mahlzeit zurückbringen, mit allen Mengen. Käme nur eine leere Mahlzeit wieder, wäre das wie ein Koffer, der vom Flughafen nachgeliefert wird, aber ohne Inhalt.

Dafür hat so ein Hinweis ein anderes Problem: Er verschwindet. Wer gerade umrührt und erst danach aufs Handy schaut, hat ihn vielleicht verpasst.

<!-- PATRICK: Wie lange bleibt der Hinweis in Teller stehen, und hat das im Alltag gereicht? -->

## Manchmal willst du gar nicht zurück

Einen Fall mag ich besonders. Wer in Teller unterwegs einen Snack als Mahlzeit einträgt, bekommt im Hinweis „Ändern“ angeboten. Wahrscheinlich stimmt ja fast alles, nur die Menge nicht oder die Mahlzeit. Alles zurückzunehmen und von vorn anzufangen wäre mehr Arbeit als der Fehler selbst.

## Was ich vorher kläre

Bevor ich irgendwo „Rückgängig“ hinschreibe, beantworte ich inzwischen drei Fragen. Was würde die Person als *einen* Schritt bezeichnen? Kommt danach wirklich alles wieder? Und wie lange hat sie Zeit, es zu merken?

Die erste kann man übrigens gut testen, ohne etwas zu bauen. Lass jemanden etwas verstellen und frag: „Was hast du gerade gemacht?“ Niemand antwortet: „Achtzig kleine Änderungen.“
