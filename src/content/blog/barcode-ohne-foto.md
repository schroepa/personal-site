---
title: "Die Kamera ist an, das Bild bleibt hier"
description: "Teller scannt Barcodes direkt auf dem Handy. Kein Foto verlässt das Gerät, nur eine Nummer. Wie das geht und was passiert, wenn das Scannen nicht klappt."
date: 2026-12-24
tags: ["Werkstatt"]
draft: true
social: "Eine App will an deine Kamera. Was macht sie mit den Bildern? Bei meinem Barcode-Scanner ist die Antwort: nichts. Nur die Nummer unter den Strichen geht raus. So ist er gebaut."
---

Wenn eine App an die Kamera will, zucke ich kurz. Was sieht die jetzt alles? Und wo landet das?

In [Teller](/projects/teller), meiner Ernährungs-App, kann man Produkte scannen. Kamera auf die Packung, fertig, die Nährwerte stehen da. Ich wollte, dass die Antwort auf „Wo landet das?“ kurz ausfällt: Nirgends. Das Bild bleibt im Handy.

## Ein Barcode ist nur eine Nummer

Das geht, weil ein Barcode gar kein Geheimnis enthält. Die Striche sind eine Zahl in einer Schrift, die Maschinen gut lesen können. Bei Lebensmitteln stehen dieselben Ziffern meistens gleich darunter. Jede Packung derselben Sorte trägt dieselbe Nummer. Sie sagt also etwas über den Tofu, aber nichts über die Küche, in der er liegt.

Zum Lesen braucht man deshalb keinen Server. Manche Browser können Barcodes von Haus aus erkennen, dann nimmt Teller das. Können sie es nicht, bringt die App ihren eigenen Leser mit. Der kommt von derselben Adresse wie die App und nicht von irgendeinem fremden Dienst.

Raus geht am Ende nur die Nummer. Eine kleine Zwischenstation fragt damit bei Open Food Facts nach, einer offenen Datenbank für Lebensmittel, und bringt die Werte zurück. Ganz ohne Netz geht das Scannen also nicht. Aber was die Kamera nebenbei gesehen hat, die Arbeitsplatte, der Stapel Post, die halbe Küche, bleibt da, wo es war.

## Nicht alles glauben, was zurückkommt

Eine offene Datenbank wird von vielen Menschen gefüllt. Das ist toll, und man sollte trotzdem vorsichtig sein.

Bei einer Sache bin ich besonders streng: „vegan“. Die Nutzerin ernährt sich vegan bis vegetarisch, da darf nichts Falsches stehen. Teller übernimmt das Wort nur, wenn es wirklich auf der Packung steht. Eine automatische Auswertung der Zutatenliste reicht nicht. Lieber fehlt der Hinweis, als dass er geraten ist.

## Und wenn es nicht klappt?

Scanner sind launisch. Zu dunkel, zu zerknittert, kein Netz, Produkt unbekannt. Oder jemand möchte die Kamera einfach nicht freigeben, was ja völlig in Ordnung ist.

Dann gibt es immer noch das Formular. Man tippt die Ziffern unter den Strichen ab oder trägt die Werte von der Packung selbst ein. Der Scan ist eine Abkürzung. Er ist nie der einzige Weg.

Einmal lag es allerdings an mir. „Der Scanner lädt gerade nicht“, meldete das iPhone. Ich hatte eine neue Version veröffentlicht, während die alte noch auf dem Home-Bildschirm offen war. Die suchte nach ihrem Scanner unter einem Namen, den es auf dem Server nicht mehr gab. Wie ein Schlüssel zu einer Tür, die gestern ausgetauscht wurde.

Heute lädt die App den Scanner kurz nach dem Start im Hintergrund, bevor ihn jemand braucht. Geht es trotzdem schief, schaut sie nach, ob es eine neuere Version gibt, und bietet „Neu laden“ an.

## Der schönste Teil kommt danach

Wer ein Produkt scannt, hat es meistens gerade in der Hand und Hunger. Deshalb fragt Teller nach dem Speichern, ob man es gleich eintragen will. Ein Tipp, und es liegt auf dem Teller.

Dass kein Bild das Handy verlässt, merkt man in dem Moment überhaupt nicht. Man muss es also sagen, am besten dort, wo die Kamera aufgeht. Bei [alterli](/blog/vertrauen-als-feature) habe ich gelernt, wie viel so ein kurzer Satz an der richtigen Stelle ausmacht.

<!-- PATRICK: Steht in Teller beim Öffnen der Kamera schon ein Satz, dass Bilder auf dem Gerät bleiben? Wenn ja, hier zitieren. Wenn nein: Den Satz einbauen, bevor der Post live geht. -->
