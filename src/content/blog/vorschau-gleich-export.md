---
title: "Was du siehst, kommt auch raus: Vorschau gleich Export"
description: "Mein Farbverlauf-Tool hat zweimal gezeichnet: einmal für den Bildschirm, einmal für die Datei. Warum das nie ganz gleich aussah und was ich geändert habe."
date: 2026-12-22
tags: ["Werkstatt"]
draft: false
social: "In der Vorschau perfekt, in der exportierten Datei irgendwie anders. Mein Farbverlauf-Tool hat alles zweimal gezeichnet, auf zwei verschiedenen Wegen. Jetzt gibt es nur noch einen."
---

Du schiebst zehn Minuten an einem Farbverlauf, bis er genau richtig ist. Dann klickst du auf Export, machst die Datei auf und denkst: Hm. War das nicht weicher?

Genau so war das bei der ersten Version von meinem [Gradient Studio](/tools/gradient-generator), das damals noch Gradient Generator hieß. Kein Drama, die Bilder sahen gut aus. Nur eben nicht genau so wie in der Vorschau. Und bei einem Werkzeug, das nur dafür da ist, Bilder zu machen, ist das der eine Fehler, den es nicht haben darf.

## Zwei Köche, ein Rezept

Der Grund war simpel. Das Tool hat alles zweimal gezeichnet.

Für die Vorschau lagen vier farbige Kreise übereinander, die der Browser weichgezeichnet hat. Das geht schnell und sieht schön aus, man kann es aber nicht als Bild speichern. Also hat der Export alles noch mal gemalt, mit einer anderen Technik und in der Zielgröße.

Auch das Korn, dieses feine Rauschen über dem Verlauf, gab es doppelt. In der Vorschau war es ein Muster, das über dem Bild lag. In der Datei wurde jeder Bildpunkt einzeln ein bisschen heller oder dunkler gemacht.

Das ist wie zwei Köche mit demselben Rezept. Beide kochen ordentlich. Trotzdem schmeckt es nicht gleich.

Man kann dann anfangen nachzuwürzen. Hier ein bisschen mehr Unschärfe, da etwas weniger Korn. Bringt nur nichts. Sobald man an einer Stelle dreht, stimmt es an der nächsten nicht mehr. Und jede neue Funktion muss man zweimal bauen.

## Ein Koch

Beim großen Umbau im Dezember gab es deshalb eine Grundregel: Vorschau und Export zeichnen mit demselben Code. Den übernimmt jetzt die Grafikkarte. Sie bekommt die Farben, Positionen und Regler und malt daraus das Bild. Klein für den Bildschirm, groß für die Datei. Sonst ist nichts anders.

Bei Videos läuft es genauso. Das Tool filmt nicht den Bildschirm ab, sondern zeichnet jedes Bild des Videos einzeln in voller Größe. Deshalb ruckelt im fertigen Video nichts, auch wenn der Rechner beim Zuschauen ins Schwitzen kam.

Eine Kleinigkeit gehört noch dazu: Die Vorschau hat jetzt auch die Form, die du exportierst. Wählst du Hochformat, siehst du Hochformat. Vorher hat man den Ausschnitt erst in der Datei gesehen.

## Wo es nicht ganz stimmt

Zwei Ausnahmen gibt es trotzdem.

Ein GIF kommt ohne Korn raus. Feines Rauschen lässt sich in diesem alten Format kaum klein kriegen, die Datei wäre riesig geworden. Im Test waren es 21 MB.

Und wer den Verlauf als CSS oder SVG mitnimmt, also als Code für die eigene Seite, bekommt einen Nachbau. Die Tricks der Grafikkarte gibt es dort nicht, deshalb fehlen zum Beispiel die flüssigen Wirbel. Da kocht also doch wieder ein zweiter Koch.

## Was ich mitnehme

Die Regel gilt nicht nur für Farbverläufe. Jedes Mal, wenn eine Vorschau etwas verspricht, das woanders gebaut wird, entsteht so eine Lücke. Die Druckansicht. Die E-Mail im Editor. Der Entwurf in Figma und die fertige Seite.

Manchmal bekommt man die Lücke nicht ganz zu. Dann sollte man wenigstens dazusagen, wo sie ist. Wenn man sie aber zubekommt, dann nicht durch Nachwürzen, sondern indem man einen der beiden Köche nach Hause schickt.
