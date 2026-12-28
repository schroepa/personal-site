---
title: "Umziehen mit Namensschild"
description: "Warum Listen in Apps oft zucken, wenn etwas dazukommt, und wie kleine Namensschilder dafür sorgen, dass in meiner App alles an seinen Platz gleitet."
date: 2026-12-28
tags: ["Motion & Shader"]
draft: true
social: "Du trägst etwas ein, und die halbe Seite springt. In meiner App gleitet stattdessen alles an seinen neuen Platz. Der Trick dahinter sind Namensschilder und ein Vorher-nachher-Vergleich."
---

Du tippst auf „Eintragen“, und zack, sieht die Seite anders aus. Oben ist etwas dazugekommen, alles andere ist nach unten gerutscht. Der Knopf, den du als Nächstes drücken wolltest, ist weg. Also, nicht weg. Er ist jetzt 80 Pixel tiefer.

Das passiert in sehr vielen Apps, und meistens nimmt man es hin. Ich finde, man merkt es trotzdem. Es fühlt sich an, als hätte jemand kurz das Licht ausgemacht und die Möbel verschoben.

In [Teller](/projects/teller), meiner Ernährungs-App, gilt deshalb: Nichts springt. Leicht gesagt.

## Die App vergisst alles

Das Problem liegt darin, wie so eine Seite entsteht. Ändert sich etwas, wirft Teller die alte Ansicht weg und zeichnet eine neue. Das ist einfach und zuverlässig. Nur hat die neue Ansicht keine Ahnung von der alten. Für den Browser ist die Karte „Mittagessen“ nach dem Zeichnen ein wildfremdes Ding, das zufällig genauso aussieht wie vorher.

Und was man nicht wiedererkennt, kann man nicht verschieben. Man kann es nur hinstellen.

## Ein Schild an jede Kiste

Beim Umzug klebt man Zettel auf die Kisten. „Küche“, „Bad“, „Kabel, keine Ahnung“. Dann ist egal, wer sie trägt und in welcher Reihenfolge sie ankommen.

Genau das macht Teller auch. Jeder Block auf der Seite hat einen Namen, den man nicht sieht. Bevor neu gezeichnet wird, merkt sich die App: Wer ist da, wo steht er, was steht drin? Danach schaut sie noch einmal hin und vergleicht. Dabei kann eigentlich nur viererlei rauskommen:

- **Der Name ist neu.** Dann wächst der Block herein.
- **Der Name fehlt.** Dann blendet der alte Block aus, wie ein kurzer Geist.
- **Der Name steht woanders.** Dann gleitet der Block von der alten Stelle zur neuen.
- **Der Name ist gleich, aber der Inhalt nicht.** Dann blendet das eine ins andere über.

Mehr Fälle gibt es nicht. Fast alles, was in der App passiert, ist eine Mischung daraus.

## Geschummelt wird beim Gleiten

Der dritte Fall ist der hübscheste, denn in Wahrheit ist der Block längst umgezogen. Er steht nach dem Zeichnen sofort am neuen Platz. Die App schiebt ihn nur ganz schnell optisch zurück an den alten, bevor man es sieht, und lässt ihn dann los. Eine [Feder](/blog/federn-statt-kurven) zieht ihn an die richtige Stelle.

Das Ganze hat sogar einen Namen: FLIP. Den Trick habe ich nicht erfunden, der ist unter Leuten, die Animationen bauen, ziemlich bekannt. In Teller passt er nur nicht auf eine einzelne Liste auf, sondern auf die ganze App.

## Einmal bauen, überall haben

Das ist nämlich der eigentliche Gewinn. Normalerweise überlegt man sich bei jeder neuen Funktion: Und wie bewegt sich das jetzt? Meistens ist es dann Freitag, und es bewegt sich gar nicht.

In Teller stellt sich die Frage kaum noch. Kommt ein neuer Block dazu, wird er mitverglichen wie alle anderen. Hat jemand vergessen, ihm einen Namen zu geben, bekommt er automatisch einen.

<!-- PATRICK: Gab es einen Moment, in dem der Vergleich danebenlag, also etwas geglitten ist, das gar nichts miteinander zu tun hatte? Das wäre hier ein schönes Beispiel. -->

## Verschwinden geht schneller

Ein Detail noch, weil man es kaum sieht. Was geht, geht schneller, als etwas kommt. Das Ausblenden dauert 126 Millisekunden, das Überblenden 180. Wer etwas gelöscht hat, will dem nicht noch lange hinterherschauen.

Und wer am Gerät „Bewegung reduzieren“ eingestellt hat, bekommt gar keine Wege zu sehen, nur sanfte Überblendungen. Manchen Leuten wird von gleitenden Flächen schlecht, da hilft auch die schönste Feder nichts.

Achte morgen mal in deiner meistbenutzten App darauf, was passiert, wenn oben etwas dazukommt. Wenn du danach kurz suchen musst, wo du warst, hat da jemand die Kisten nicht beschriftet.
