---
title: "Ein Blatt, das so schnell zugeht, wie du wischst"
description: "Ein Fenster nach unten wegziehen klingt simpel. Bis man klären muss, was der Finger gerade will. So löst es Teller, vom Gummiband bis zur Tastatur."
date: 2026-12-26
tags: ["Motion & Shader"]
draft: true
social: "Finger drauf, nach unten ziehen, weg. Damit sich das richtig anfühlt, muss die App ständig raten, was du meinst: schließen, scrollen oder doch nur die Tastatur loswerden?"
---

In [Teller](/projects/teller), meiner Ernährungs-App, passiert fast alles Eintragen auf einem Blatt, das von unten ins Bild kommt. Am Handy kann man es mit dem Finger wieder nach unten wegziehen. Das kennt jeder, darüber denkt keiner nach, und genau deshalb fällt es sofort auf, wenn es sich falsch anfühlt.

## Weit oder schnell

Wann soll das Blatt zugehen? Die naheliegende Antwort ist: wenn man es weit genug gezogen hat. In Teller reicht ein Viertel der Höhe.

Damit allein wird es aber zäh. Viele schieben ein Blatt gar nicht weg, sie schnippen es, kurz und schnell. Das ist vielleicht nur ein Zentimeter, aber die Absicht ist glasklar. Also zählt auch das Tempo: Wer schneller ist als 0,4 Pixel pro Millisekunde, macht zu, egal wie kurz der Weg war. Beide Werte habe ich von Vaul übernommen, einer verbreiteten Bibliothek für solche Blätter.

Wer langsam zieht und auf halbem Weg loslässt, bekommt das Blatt zurück. Auf Geräten, die das können, gibt es an der Schwelle einen kleinen Tick zum Fühlen. Dann weiß man schon vor dem Loslassen, was gleich passiert.

## Der Schwung bleibt drin

Beim Loslassen übernimmt eine Feder. Sie startet mit genau dem Tempo, das der Finger gerade hatte. Wer schnippt, dem fliegt das Blatt weg. Wer es gemütlich schiebt, dem gleitet es gemütlich hinterher.

Ohne diesen Schwung würde das Blatt im Moment des Loslassens kurz abbremsen und dann neu anfahren. So wie ein Einkaufswagen, der beim Loslassen erst mal stehen bleibt, bevor er weiterrollt. Mehr zu den Federn steht in [Federn statt Kurven](/blog/federn-statt-kurven).

Nach oben gibt es ein Gummiband. Man kann ein bisschen ziehen, es gibt nach, aber mit Widerstand. So merkt man, dass die App den Finger gespürt hat und da oben nur nichts mehr kommt.

## Was will der Finger eigentlich?

Der kniffligste Teil hat mit Bewegung wenig zu tun. Auf dem Blatt liegen oft lange Listen, und auch die bewegt man mit dem Finger rauf und runter. Dieselbe Geste kann „zumachen“ oder „zurück nach oben scrollen“ heißen.

Teller unterscheidet das nach dem Ort. Am Griff ganz oben heißt Ziehen immer zumachen. Im Inhalt nur dann, wenn die Liste schon am Anfang steht. Sonst wird gescrollt.

Und dann ist da noch die Tastatur. Ist sie offen und man wischt nach unten, will man vermutlich nur sie loswerden. Das Blatt mit den halb ausgefüllten Feldern soll bitte bleiben. Also schließt der erste Wisch nur die Tastatur.

<!-- PATRICK: Ist dir beim Testen mal ein Blatt aus Versehen zugegangen? So ein Moment würde hier gut passen. -->

## Kein halb offen

Viele Apps haben Blätter, die auf halber Höhe stehen bleiben. Für eine Karte mit einer Liste darunter ist das super. In Teller sind die Blätter aber Formulare und Details, und unten sitzt der wichtigste Knopf. Ein halb offenes Blatt würde ausgerechnet den verstecken. Es gibt deshalb nur auf oder zu.

## Es geht auch ohne Wischen

Eine Geste sieht man nicht. Man muss sie kennen, und man muss sie ausführen können. Darum schließt auch die Escape-Taste das Blatt, und ab iPad-Größe wird es ein Fenster in der Mitte mit einem Kreuz zum Schließen.

Wer am Gerät „Bewegung reduzieren“ eingestellt hat, bekommt statt der Fahrt eine Überblendung. Das Blatt ist dann einfach weg. Nur eben ohne Schwung.
