---
title: "Vier Sekunden Himmel"
description: "Oben in meiner App Teller ist ein Himmel, der sich kurz bewegt und dann stehen bleibt. Warum das Anhalten für mich der wichtigste Teil der Animation ist."
date: 2026-12-25
tags: ["Motion & Shader"]
draft: true
social: "In meiner App gibt es einen Himmel. Er zieht vier Sekunden lang, dann steht er still. Technisch könnte er ewig laufen. Warum ich ihn trotzdem anhalte."
---

Wenn man [Teller](/projects/teller) öffnet, meine Ernährungs-App, ist oben ein Himmel. Morgens sieht er anders aus als abends, und im Dunkelmodus hat er eigene Nachtfarben. Er bewegt sich vier Sekunden lang. Dann bleibt er stehen.

Kein Fehler, das soll so. Der Himmel ist ein Shader, also ein kleines Programm, das die Grafikkarte zeichnen lässt. Der könnte ohne Weiteres den ganzen Tag laufen. Ich lasse ihn nur nicht.

## Aus dem Fenster schauen

Morgens schaut man kurz aus dem Fenster, sieht, was los ist, und macht Kaffee. Niemand steht zehn Minuten da und prüft, ob die Wolken noch ziehen.

Mehr soll der Himmel in der App auch nicht. Er sagt einmal: Es ist Morgen, hier bist du richtig. Danach geht es um das Frühstück. Direkt unter ihm stehen Zahlen und Knöpfe, und wenn darüber dauernd etwas wabert, schaut das Auge immer wieder hoch. Dafür kann es nichts, es reagiert eben auf Bewegung.

## Warum er nicht einfach weiterläuft

Der zweite Grund ist der Akku. Eine Animation, die läuft, muss immer wieder neu gezeichnet werden, auch wenn gerade niemand hinschaut. Ein stehendes Bild kostet danach fast nichts mehr.

Auf dieser Website mache ich es anders. Die Höhenlinien über jedem Blogpost fließen weiter, solange man sie sieht. Das passt für mich, weil man einen Artikel einmal öffnet, dann nach unten scrollt und sie weg sind. Eine App für Mahlzeiten macht man mehrmals am Tag auf, oft nur für ein paar Sekunden. Was beim ersten Mal schön ist, steht beim zehnten Mal im Weg.

Die Frage ist also weniger, ob sich etwas bewegen darf. Mich interessiert, wann es damit fertig ist.

<!-- PATRICK: Bewegt sich der Himmel bei jedem Öffnen der App oder nur beim ersten Mal am Tag? Dann hier einen Satz ergänzen. -->

## Das Ende muss gut aussehen

Wer eine Animation anhält, bekommt ein neues Problem: Sie muss auf einem Bild landen, das man anschauen mag. Und zwar lange, denn das Standbild sieht man viel öfter als die Bewegung.

Deshalb lohnt es sich, von hinten anzufangen. Erst das Bild aussuchen, das stehen bleibt. Dann überlegen, wie man dort hinkommt. Vier Sekunden Bewegung sind der Weg, das Standbild ist die Wohnung.

Auch das Anhalten will gestaltet sein. Stoppt alles auf einen Schlag, wirkt es wie ein Ruckler. Schöner ist es, wenn die Bewegung ausläuft, wie eine Schaukel, die keiner mehr anschubst.

## Und wenn es gar nicht geht?

Der Himmel braucht WebGPU, eine recht neue Technik im Browser. Fehlt sie, zeigt die App einen ruhigen Farbverlauf aus denselben Farben. Man sieht immer noch, ob Morgen oder Abend ist. Nur die Bewegung fehlt, und die vermisst man nicht, wenn man sie nie gesehen hat.

Wer auf dem Handy „Bewegung reduzieren“ eingestellt hat, bekommt den bewegten Himmel ebenfalls nicht. Warum bei mir jede Animation zuerst als ruhiges Bild funktionieren muss, steht in [Bewegung, die nicht nervt](/blog/bewegung-die-nicht-nervt).

## Ein Ende mitplanen

Bei Animationen reden wir viel über den Anfang. Wann startet sie, wie schnell, mit welchem Schwung? Über das Ende redet kaum jemand, vor allem nicht bei Hintergründen. Die laufen einfach, weil sie es können.

Ich stelle inzwischen bei jeder Schleife die Frage: Was hat man nach der fünften Runde davon, das man nach der ersten noch nicht hatte? Beim Himmel war die Antwort: nichts. Also bekommt er vier Sekunden, und dann ist Frühstück.
