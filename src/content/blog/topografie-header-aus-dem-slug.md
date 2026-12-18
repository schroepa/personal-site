---
title: "Jeder Post bekommt seine eigene Landkarte"
description: "Die Höhenlinien über meinen Blogposts zeichnet niemand von Hand. Sie entstehen aus dem Dateinamen, bewegen sich im Browser und sehen trotzdem immer gleich aus."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "Über jedem Post auf meiner Seite liegt eine kleine Landkarte aus Höhenlinien. Gezeichnet hat sie niemand, sie entsteht aus dem Dateinamen. Wie das läuft und warum es zwei Versionen davon gibt."
---

Scroll mal kurz nach oben. Die Höhenlinien über diesem Text hat niemand gezeichnet. Es gibt sie auch nicht als fertiges Bild. Sie entstehen aus dem Dateinamen dieses Posts und aus seinem Thema. Jeder Post auf meiner Seite hat so seine eigene kleine Landkarte. Und das Beste: Sie sieht jedes Mal genau gleich aus.

Vorher hatten meine Posts Titelbilder aus Fotos mit Rasterpunkten. Sahen gut aus, waren aber jedes Mal Arbeit: Foto suchen, zuschneiden, hochladen. Und oft hatte das Bild mit dem Text nicht viel zu tun. Ich wollte etwas, das von alleine entsteht, zur Seite passt und trotzdem bei jedem Post anders ist.

<!-- PATRICK: Warum Höhenlinien? Eigener Bezug (Karten, Wandern, Graffiti-Linien …)? -->

## Aus dem Namen wird eine Zahl

Jeder Post hat einen Dateinamen, zum Beispiel `topografie-header-aus-dem-slug`. Aus diesem Namen rechnet die Seite eine Zahl aus. Immer dieselbe Zahl für denselben Namen. Ändere ich einen Buchstaben, kommt eine ganz andere Zahl raus.

Diese Zahl ist der Startpunkt für die Landschaft. Man kann sich das vorstellen wie die Nummer einer Welt in einem Videospiel: Gleiche Nummer, gleiche Welt. Andere Nummer, andere Berge. Deshalb muss ich nichts speichern. Die Landkarte wird bei jedem Besuch neu gerechnet und kommt trotzdem jedes Mal genau gleich raus.

## Aus der Zahl wird eine Landschaft

Dann wird ein Gelände gebaut. Ganz grob: Erst ein paar große, weiche Hügel, darauf kleinere, darauf noch kleinere. Fünf Schichten übereinander. Dann wird das Ganze noch einmal leicht verdreht, damit es nicht aussieht wie eine Eierpappe, sondern fließt wie eine echte Landschaft.

Und dann kommen die Linien. Stell dir vor, du schneidest das Gelände in gleichmäßigen Höhen durch, wie ein Brot in Scheiben. Überall, wo ein Schnitt den Berg trifft, entsteht eine Linie. Genau so funktionieren Höhenlinien auf einer Wanderkarte. Jede fünfte Linie ist etwas dicker, auch wie auf der Wanderkarte.

Das Thema des Posts entscheidet, wie viele Linien es gibt. Posts über Design Systems bekommen mehr Linien, sie sehen dichter aus. Posts über UX und Sprache bekommen weniger, sie wirken ruhiger. Bewusst merkt man das nicht. Aber in der Blogliste entsteht dadurch ein Rhythmus.

<!-- PATRICK: Hier wäre die Live-Demo: Namen eintippen, Thema wählen, Landkarte entsteht. Braucht eine kleine Komponente, ein normaler Text kann das nicht. -->

## Das Problem: Zwei Versionen

Im Browser bewegt sich die Landkarte ganz langsam. Das macht die Grafikkarte. Aber die Seite braucht auch feste Bilder: für die kleinen Vorschaubilder in der Blogliste, für das Bild, das bei Bluesky oder LinkedIn auftaucht, und für alle, die keine Bewegung wollen.

Mein erster Gedanke war: Beim Bauen der Seite kurz einen Browser starten und ein Foto von der Landkarte machen. Hat nicht geklappt. Bei Vercel, wo meine Seite gebaut wird, stürzt der Browser dabei ab. Also rechnet ein eigenes Skript die Bilder aus, ganz ohne Grafikkarte.

Das heißt: Die Landkarte gibt es zweimal. Einmal für die Grafikkarte im Browser, einmal für den normalen Prozessor beim Bauen. Beide stehen in derselben Datei, direkt untereinander. Obendrüber ein Hinweis an mich selbst: Wer eine ändert, ändert auch die andere.

## Beide müssen genau gleich zeichnen

Und hier wird es knifflig. Eine Grafikkarte rechnet etwas ungenauer als ein normaler Prozessor. Bei den üblichen Rechentricks für Zufallsmuster kommen da schnell zwei verschiedene Bilder raus. Sogar zwei verschiedene Grafikkarten zeichnen manchmal nicht dasselbe.

Die Lösung war, nur mit ganzen Zahlen zu rechnen, wo es darauf ankommt. Ganze Zahlen rechnet jeder Computer gleich. Was danach noch an Unterschied bleibt, ist winzig: Ich habe beide Bilder verglichen, im Schnitt liegen sie 1,4 von 255 Helligkeitsstufen auseinander. Das sieht niemand.

Warum das so wichtig ist? Wenn du die Seite öffnest, siehst du zuerst das feste Bild. Erst danach übernimmt die bewegte Version, und zwar genau an derselben Stelle. Würden die beiden nicht gleich zeichnen, würde der Header in diesem Moment springen.

## Bewegung, die nicht nervt

Ein Header, der beim ersten Besuch den Lüfter anwirft, ist kein Feature. Deshalb ist die Bewegung bewusst zurückhaltend:

- Zuerst steht das feste Bild. Es ist eingefärbt in der Textfarbe, deshalb passt eine Datei für hellen und dunklen Modus.
- Die Bewegung startet erst, wenn du etwas tust (scrollen, Maus, Tippen, Taste) oder nach vier Sekunden.
- Alle Landkarten auf einer Seite teilen sich die Grafikkarte, statt jede für sich anzuklopfen. Browser erlauben nämlich nur etwa 16 gleichzeitig, und die Blogliste hat mehr Bilder.
- Gerechnet wird nur, was gerade sichtbar ist, und höchstens 30 Bilder pro Sekunde.
- Wer im System „Bewegung reduzieren“ eingestellt hat, sieht nur das feste Bild. Es fehlt nichts, es bewegt sich nur nicht.

## Was ich daraus mitnehme

Ein Bild, das bei jedem Laden anders aussieht, ist ein Gag. Eins, das immer gleich aussieht und nur zu genau diesem Post gehört, ist ein Erkennungszeichen.

Und: Wenn man dasselbe Bild auf zwei Wegen erzeugt, muss man die beiden vergleichen. Ohne den Vergleich hätte ich nur gehofft, dass beide gleich zeichnen. Mit ihm weiß ich es.

<!-- PATRICK: Schlusssatz oder Ausblick, z. B. ob du das Prinzip auch für Projekte oder Kunden nutzen würdest. -->
