---
title: "Federn statt Kurven: wie Teller sich bewegt"
description: "Fünf Federn, zwei Kurven, null harte Zeiten: warum meine App Bewegung mit Dauer und Bounce beschreibt statt mit cubic-bezier, und wie das im CSS landet."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "Meine App Teller kennt fünf Federn und zwei Kurven. Mehr Motion-Tokens braucht sie nicht. Warum Dauer + Bounce besser funktioniert als cubic-bezier und wie die Feder ins CSS kommt."
---

Wer Interfaces animiert, kennt `cubic-bezier()`. Vier Zahlen, ein bisschen Rumschieben im Kurveneditor, fertig. <!-- PATRICK: eigener Satz, wie du bisher mit Easing gearbeitet hast --> Dann habe ich Teller gebaut, eine Ernährungs-App für genau eine Nutzerin, und mir eine Regel gesetzt, die cubic-bezier nicht mehr erfüllen konnte: **Jede Änderung ist animiert, und sie wirkt natürlich.**

„Natürlich“ ist ein schwammiges Wort. Für mich heißt es: Dinge bewegen sich, als hätten sie Masse. Sie beschleunigen, laufen aus, schwingen manchmal ein kleines bisschen nach. Und wenn ich ein Sheet mit dem Finger wegwische, läuft es mit genau dem Tempo weiter, mit dem ich es losgelassen habe. Eine Kurve mit fester Dauer kann das nicht. Eine Feder schon.

## Das Problem mit Kurven

Eine Easing-Kurve beschreibt, wie ein Wert in einer festen Zeit von A nach B kommt. Das ist super für Überblendungen. Für Bewegung hat es zwei Haken.

Erstens kennt eine Kurve keinen Anfangsschwung. Wenn ein Element schon in Bewegung ist, etwa weil der Finger es gerade zieht, startet die Kurve trotzdem bei Tempo null. Das Ergebnis ist ein kleiner Ruck, den man nicht benennen kann, aber spürt.

Ein bisschen Überschwingen geht mit cubic-bezier übrigens schon: Man zieht einen Anfasser über 1 hinaus, und die Bewegung schießt kurz übers Ziel. Aber eben nur einmal. Ein echtes Einschwingen, bei dem das Element zwei-, dreimal immer kleiner um sein Ziel pendelt, bis es ruht, kann eine einzelne Bézierkurve nicht abbilden. Genau das ist aber das, was unser Auge als „hat Gewicht“ liest.

Zweitens sind die vier Zahlen einer cubic-bezier für Menschen kaum lesbar. `cubic-bezier(0.32, 0.72, 0, 1)` – ist das jetzt schnell? Weich? Schwingt das? Man muss es ansehen, um es zu wissen. Das macht es schwer, über Bewegung zu sprechen, und noch schwerer, sie als Token in ein Design System zu schreiben.

## Zwei Zahlen, die Designer verstehen

Physikalisch beschreibt man eine Feder mit Masse, Steifigkeit und Dämpfung. Das ist präzise, aber genauso unlesbar. Steifigkeit 170, Dämpfung 26 – und?

Apple hat dafür ein schöneres Modell eingeführt, und das habe ich für Teller übernommen: Eine Feder hat **eine wahrgenommene Dauer und einen Bounce**. Die Dauer sagt, wie lange die Bewegung sich anfühlt. Der Bounce sagt, wie stark sie nachschwingt: 0 heißt kein Überschwingen, 0,3 heißt deutlich lebendig. Zwei Zahlen, über die man im Team reden kann.

Unter der Haube lässt sich das zurückrechnen. Bei Masse 1 ergibt sich die Steifigkeit aus der Dauer und die Dämpfung aus Dauer und Bounce, ungefähr so:

```js
const stiffness = (2 * Math.PI / duration) ** 2
const damping = (4 * Math.PI * (1 - bounce)) / duration
```

Damit hat man wieder eine echte Feder, die man simulieren kann. Aber man denkt in Dauer und Bounce.

## Fünf Federn für eine ganze App

Das Überraschende war, wie wenig man braucht. Teller kommt mit fünf Federn aus:

| Feder | Dauer | Bounce | Einsatz |
| --- | --- | --- | --- |
| snappy | 250 ms | 0 | Druck-Feedback, Toggles, Chips |
| smooth | 400 ms | 0 | Sheet, Layout-Wechsel, Blöcke, kcal-Ring |
| lively | 450 ms | 0,15 | Auswahl-Indikator, Fortschritt |
| gooey | 550 ms | 0,25 | Tropfen, Toast |
| liquid | 700 ms | 0,35 | Reserve für stärkeres Gooey |

Dazu kommen genau zwei Kurven ohne Feder: eine für Überblendungen von Deckkraft und Farbe mit 180 ms und eine fürs Ausblenden mit 126 ms. Das Ausblenden ist bewusst kürzer als das Einblenden. Was geht, soll nicht im Weg stehen.

Und eine Regel, die sich durch alles zieht: **Große Flächen schwingen nie über.** Ein Sheet, das am Ende nachwippt, fühlt sich nicht verspielt an, sondern wackelig. Bounce bekommen nur kleine, lebendige Dinge: der Indikator hinter dem aktiven Tab, ein Toast, ein Tropfen.

## Wie die Feder ins CSS kommt

Lange war das der Haken: CSS kannte keine Federn. Man brauchte JavaScript, das jeden Frame selbst rechnet. Inzwischen gibt es `linear()`, eine Timing-Funktion, die beliebig viele Stützpunkte annimmt. Damit lässt sich jede Kurve annähern, auch eine Feder mit Überschwingen.

In Teller rechnet ein Skript jede der fünf Federn einmal durch, legt 40 Stützpunkte auf die Kurve und schreibt sie als `linear(...)` in die Tokens. Gleichzeitig ermittelt es die echte Einschwingzeit, also wann die Feder praktisch zur Ruhe gekommen ist. Die ist bei Federn mit Bounce länger als die wahrgenommene Dauer, und genau so lang muss die CSS-Transition dann auch laufen, sonst schneidet sie das Ende ab.

Das Ergebnis: Im Stylesheet steht kein `cubic-bezier` und keine Millisekunde. Dort steht `var(--spring-smooth)` und die passende Dauer als Token. Ein Test prüft, dass kein Style eine Zeit oder ein `scale` hart einträgt. Wer eine neue Animation baut, muss sich für eine der fünf Federn entscheiden. Das ist gewollt.

<!-- PATRICK: Codebeispiel aus dem Teller-Repo einsetzen (Spring-Skript oder generierter Token), falls du es zeigen willst. -->

## Wenn der Finger mitredet

Bei Gesten reicht das vorgerechnete CSS nicht, denn da kommt der Anfangsschwung ins Spiel. Ein Sheet lässt sich am Telefon nach unten wegziehen. Lässt man los, entscheidet die App: zurückschnappen oder schließen. Die Schwellen dafür habe ich von der Bibliothek Vaul übernommen: 0,4 Pixel pro Millisekunde Tempo oder ein Viertel der Höhe.

Danach läuft dieselbe Feder, aber zur Laufzeit gerechnet und mit der Startgeschwindigkeit des Fingers. Das Sheet macht also genau da weiter, wo der Daumen aufgehört hat. Kein Ruck, kein Neustart. Genau das ist der Moment, in dem eine Web-App sich plötzlich wie eine native App anfühlt, und es ist der Moment, den eine Kurve nicht hinkriegt.

## Bewegung als Eigenschaft der App

Die Federn sind nur das Material. Die eigentliche Arbeit war, dass sie überall greifen. Teller zeichnet seine Ansichten ohne UI-Framework neu, per `innerHTML`. Der Browser weiß danach nicht, welcher Block welcher war.

Die Lösung ist FLIP (First, Last, Invert, Play) mit einem Gerüst aus Schlüsseln. Jeder Block trägt ein `data-m`-Attribut. Vor dem Neuzeichnen merkt sich die Motion-Schicht Position und Inhalt jedes Schlüssels, danach vergleicht sie: Neu heißt hereinwachsen, weg heißt als „Geist“ ausblenden, verschoben heißt gleiten, anderer Inhalt heißt überblenden. Alles mit den passenden Federn.

Damit ist Animation keine Aufgabe pro Feature mehr. Wer ein neues Feature baut, bekommt die Bewegung geschenkt. Das ist für mich der größte Unterschied zu meinen früheren Projekten, in denen jede Animation einzeln gebaut, einzeln getunt und irgendwann einzeln vergessen wurde.

<!-- PATRICK: Vergleich mit einem früheren Projekt, in dem Motion pro Feature gebaut wurde, falls du ein konkretes Beispiel nennen magst. -->

## Wenn eine Feder nicht reicht: Gooey

Ein Element in Teller ist mehr als eine Feder: die helle Fläche hinter dem aktiven Segment, dem aktiven Tab oder der aktiven Zeile in der Seitenleiste. Sie wandert nicht einfach zur neuen Position. Sie fließt als Tropfen hinüber und zieht zwei kleinere Tropfen hinter sich her, die kurz mit ihr verschmelzen.

Der klassische Weg für diesen Effekt ist ein SVG-Filter aus Weichzeichner und Kontrast. In Safari franste er aus. Nach einem direkten Vergleich auf einer eigenen Laborseite habe ich ihn durch einen WebGL-Shader ersetzt: abgerundete Rechtecke als Signed Distance Fields, verbunden mit „smooth min“, einer Funktion, die zwei Formen weich ineinanderlaufen lässt. Alles in einem geteilten Kontext.

Auch hier steckt die Feinarbeit in Details. Die Weichheit wächst mit dem Abstand der Formen, weil smooth min nah beieinanderliegende Formen sonst aufbläht. Die Leinwand ragt 16 Pixel über ihre Ebene, damit nichts abgeschnitten wird. Und ohne WebGL gibt es kein Gooey, nur der Kopf federt. Lieber eine saubere einfache Fassung als eine halbe aufwendige.

## Federn benennen

Ein kleines Detail, das mehr ausmacht, als man denkt: Die Federn heißen nicht nach ihren Werten, sondern nach ihrem Charakter. „snappy“, „smooth“, „lively“, „gooey“, „liquid“. Wer eine Animation baut, fragt sich nicht „400 oder 450 Millisekunden?“, sondern „Soll das ruhig sein oder lebendig?“. Das ist eine Designfrage, und die kann man beantworten, ohne die Zahlen zu kennen.

Gleichzeitig verhindert die kleine Auswahl, dass sich über die Zeit ein Zoo aus Fast-gleich-Werten ansammelt. Fünf Federn kann man sich merken. Fünfundzwanzig nicht. Und wenn eine Feder mal angepasst werden muss, ändert sich das Verhalten überall gleichzeitig, wo sie benutzt wird. Genau dafür sind Tokens da.

## Und wer keine Bewegung will?

Wer in den Systemeinstellungen „Bewegung reduzieren“ aktiviert hat, bekommt in Teller nur Überblendungen. Keine Wege, kein Gooey, keine Haptik. Die Information bleibt, die Bewegung geht. Die End-to-End-Tests laufen genau in diesem Modus. Weil man dabei die Geister und Federn nicht sieht, prüfe ich die volle Bewegung zusätzlich von Hand.

Für den Fall „Ich sehe gar keine Animationen“ gibt es außerdem eine kleine Diagnoseseite. Sie zeigt die Bewegungseinstellung, ob der Browser `linear()` kann, ob WebGL läuft, die Bildwiederholrate und den Browser. Spart viel Rätselraten.

## Was ich anders machen würde, wenn ich neu anfange

Nichts Grundsätzliches. Aber ich würde früher aufschreiben. Die ganze Motion-Schicht von Teller ist inzwischen in einem Dokument mit 13 Grundsätzen, Tokens, wiederverwendbaren Mustern und einem Inventar jeder einzelnen Animation beschrieben. Das Dokument kam erst, als die App schon voller Bewegung war. Hätte ich es vorher gehabt, hätte ich mir ein paar Runden Nachjustieren gespart.

Und ich würde jedem raten, es mal auszuprobieren: Nimm deine drei häufigsten Animationen, ersetz die Kurven durch eine Feder mit Dauer und Bounce, und schau, ob du zurückwillst. Ich wollte nicht.
