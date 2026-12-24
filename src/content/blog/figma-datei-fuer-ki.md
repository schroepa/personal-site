---
title: "Räum deine Figma-Datei auf, als käme morgen eine KI"
description: "Eine KI baut genau das nach, was in deiner Figma-Datei steht, auch das Chaos. Welche Regeln bei mir dafür sorgen, dass sie nicht mehr raten muss."
date: 2026-12-24
tags: ["Design Systems"]
draft: true
social: "Ein Mensch fragt nach, wenn deine Figma-Datei unklar ist. Eine KI rät und klingt dabei sehr sicher. Meine Regeln für eine Datei, aus der beide bauen können. Fast alle davon sind Zahlen."
---

Stell dir vor, du leihst jemandem deine Küche. Einem Freund kannst du sagen: Die Pfannen sind irgendwo unten, und das eine Fach klemmt. Er kommt klar. Und wenn nicht, ruft er an.

Eine KI ruft nicht an. Sie macht das erste Fach auf, findet einen Topf, nennt ihn Pfanne und kocht los. Das Ergebnis sieht sogar nach Essen aus.

So ungefähr geht es zu, wenn eine KI aus einer Figma-Datei bauen soll, die nur der versteht, der sie gemacht hat. Ich gestalte gerade ein [Kundenportal für einen regionalen Versorger](/projects/kundenportal-versorger). Geliefert wird dort keine Präsentation, geliefert wird die Figma-Datei. Bauen soll daraus ein Entwickler, und zwar zusammen mit der KI, die er benutzt. In der Case Study hatte ich versprochen, die Regeln dafür mal in Ruhe aufzuschreiben. Hier sind sie.

## Wer liest da eigentlich mit?

Bisher hatte eine Figma-Datei zwei Sorten Leser. Mich, und Menschen, die mich fragen können. Darum kam man mit erstaunlich viel Unordnung durch. „Screen final 3“ neben „Screen final neu“ ist kein Problem, solange jemand im Raum weiß, welcher gilt.

Mit der KI kommt ein Leser dazu, der drei Eigenheiten hat. Sie liest vor allem Text und Struktur, also Namen, Beschreibungen, Werte und was in was steckt. Dass ein Rahmen schief daneben liegt und deshalb bestimmt nur ein alter Versuch ist, sieht ein Mensch sofort. Die KI sieht einen Rahmen.

Sie erinnert sich außerdem an nichts. Jede Sitzung fängt bei null an. Was du ihr gestern erklärt hast, ist heute weg, wenn es nirgends steht.

Und sie rät, ohne rot zu werden. Fehlt eine Angabe, bekommst du keine Rückfrage. Du bekommst eine plausible Antwort im selben Ton wie alles andere.

Damit ist die Aufgabe ziemlich klar: Alles, was sonst in meinem Kopf wohnt, muss in die Datei umziehen.

## Gleiche Wörter auf beiden Seiten

Das fängt bei den Namen an. Das Design System des Portals steht auf shadcn/ui, also auf dem Baukasten, den auch die Entwicklung benutzt. Ein Button in Figma hat sein Gegenstück im Code. Und die Farben heißen in Figma so, wie sie im Code heißen: `primary`, `border` und so weiter.

Das klingt nach einer Kleinigkeit. Aber jeder abweichende Name ist eine Stelle, an der jemand übersetzen muss. Heißt die Farbe in Figma „Markengrün Standard“ und im Code `primary`, dann weiß ein Mensch nach einer Woche Bescheid. Die KI muss es in jeder Sitzung neu herausfinden. Und irgendwann legt sie freundlich eine zweite Farbe an, die fast genauso heißt.

Wenn du nur eine einzige Sache aus diesem Text übernimmst, dann bitte die: Lauf einmal mit jemandem aus der Entwicklung durch eure Namen und macht sie gleich.

## Jeder Wert sagt, wofür er da ist

Ein Name allein reicht trotzdem nicht. Im Portal hat jeder Token eine Beschreibung. Nicht „Grau 200“, sondern einen Satz, der erklärt, wofür er gedacht ist.

Wie wichtig das ist, zeigt der Rahmen der Eingabefelder. Die allgemeine Rahmenfarbe kommt dort auf einen Kontrast von 1,25 : 1. Als feine Trennlinie ist das völlig okay. Als Rand eines Formularfelds verschwindet sie, und das Feld gleich mit. Die [ganze Geschichte dazu](/blog/rahmen-1-25-zu-1) habe ich schon mal erzählt.

Wer nur den Namen `border` sieht, nimmt ihn für alles, was einen Rand hat. Ist ja auch logisch. Erst der Satz daneben sagt: für Trennlinien, nicht für Felder. Ein Mensch würde beim Hinschauen vielleicht stutzig. Die KI hat den Satz oder sie hat ihn nicht.

Dazu gehört auch, dass nirgends nackte Werte herumliegen. Abstände, Ecken, Schatten, Farben hängen alle an Variablen. Findet die KI irgendwo 13 Pixel, kann sie nicht wissen, ob das Absicht war oder ein verrutschter Mauszeiger. Sie baut 13 Pixel.

## Ein Steckbrief über jedem Screen

Über jedem Screen liegt im Portal eine kleine Karte. Darauf stehen der Name, der Zweck, der Status und die Entscheidungen, die den Screen geprägt haben.

Ursprünglich war das für Menschen gedacht. Man zoomt raus und versteht trotzdem, was da liegt. Inzwischen ist der Steckbrief das, was ich am wenigsten hergeben würde, wenn eine KI mitliest. Ein Screen zeigt ja immer nur, was da ist. Er zeigt nie, was fehlt und warum.

Ein Beispiel: Wer gerade keinen Zähler ablesen muss, sieht im Portal keinen Button „Zählerstand melden“. Auch keinen grauen. Das ist eine Regel. Auf dem Screen sieht man davon aber nur eine Lücke. Ohne den Satz auf der Karte füllt eine hilfsbereite KI die Lücke wieder auf, weil so ein Button dort ja nützlich wäre.

Lücken muss man beschriften. Das gilt übrigens auch für neue Leute im Team.

## Ordnung in Zahlen

Jetzt zur Arbeitsfläche selbst. Claude arbeitet bei mir direkt in der Figma-Datei mit. Legt Variablen an, baut Komponenten, schreibt Beschreibungen, räumt auf. Und dabei habe ich gelernt: Von allein räumt da niemand auf.

Screens lagen übereinander. Abstände bestanden aus leeren Rahmen, die jemand dazwischengeschoben hatte. Werte waren fest eingetragen. „Bitte ordentlich arbeiten“ hilft dagegen gar nichts. Unter ordentlich versteht jeder etwas anderes, und eine KI versteht darunter das, was gerade passt.

<!-- PATRICK: ein konkreter Moment, in dem Claude die Arbeitsfläche verwüstet hat. Was lag da übereinander, und wie hast du es gemerkt? Ein, zwei Sätze reichen. -->

Was hilft, sind Zahlen:

- Ein Bereich hat innen 80 Pixel Luft.
- Der Steckbrief sitzt 80 Pixel über seinem Screen.
- Zwischen zwei Bereichen liegen 160 Pixel.
- Kein Screen überlagert einen anderen. Vor dem Anlegen wird freier Platz gesucht, danach wird nachgeprüft.
- Abstand entsteht nur über Auto Layout, nie über leere Rahmen.

Ob es nun 80 oder 100 Pixel sind, ist egal. Entscheidend ist, dass man es nachmessen kann. „Genug Abstand“ kann niemand prüfen. 160 kann man prüfen, und die KI kann es sogar selbst tun, bevor sie sagt, dass sie fertig ist.

Der Trick ist im Grunde alt. In jeder guten Küche steht nicht „Bitte sauber halten“ an der Wand. Da steht, welches Brett für Fleisch ist.

## Was fertig ist, muss man sehen können

Eine Datei wächst. Es gibt Versuche, verworfene Ideen, halbe Varianten. Für mich ist das wertvoll, weil ich darin blättern kann. Für jemanden, der bauen soll, ist es ein Minenfeld.

Deshalb hat jeder Screen einen Status, und was fertig ist, trägt Figmas eigene Markierung „Ready for dev“. Alte Testseiten bekommen ein Häkchen im Namen und einen Vermerk, welche ihrer Ideen schon umgesetzt sind.

Gelöscht wird bei mir nichts. Das hat einen simplen Grund: Eine KI, die löschen darf, löscht irgendwann das Falsche. Was nach Altlast aussieht, wird im Zweifel ausgeblendet. Das kann man in einer Sekunde zurückdrehen.

Und noch eine Kleinigkeit, die man erst merkt, wenn es zu spät ist: Schrägstriche in Namen. Beim Export macht Figma daraus Ordner. Aus „Rechnung/Detail“ wird ein Ordner „Rechnung“ mit einer Datei „Detail“. Ich nehme deshalb Minuszeichen.

## Die Datei, die sich selbst abschreibt

Aus all den Namen und Beschreibungen entsteht am Ende ein zweites Dokument. Ein Skript liest die Figma-Datei aus und schreibt alles in eine Textdatei: jede Farbe, jede Komponente, jede Regel. Menschen können sie lesen, eine KI sowieso.

Das ist der Moment, in dem sich zeigt, ob man vorher sauber war. Fehlt an einer Komponente die Beschreibung, fehlt sie auch in der Textdatei. Dann klafft da ein Loch, und wo ein Loch ist, wird geraten.

Eine Falle dabei: Manche Farben sind in Figma keine einfachen Verweise, sondern kleine Rechnungen, etwa eine Farbe mit eigener Deckkraft. Ein simples Skript gibt für die einfach gar nichts aus. Keine Fehlermeldung, nur eine leere Stelle. Einmal quer durch das Ergebnis lesen lohnt sich also.

Und das Dokument muss neu geschrieben werden, wenn sich etwas ändert. Wann genau, ist bei mir festgelegt: neuer Token, neue Komponente, geänderte Farbe. Sonst hat man nach zwei Monaten eine sehr ordentliche Beschreibung von etwas, das es nicht mehr gibt.

## Regeln, die am nächsten Tag noch gelten

Bleibt das Problem mit dem Gedächtnis. Alle Regeln aus diesem Text könnte ich der KI jeden Morgen neu erzählen. Das habe ich nicht vor.

Sie stehen deshalb in Projekt-Notizen, die jede neue Sitzung als Erstes liest. Das Raster der Arbeitsfläche, die Prüfliste vor jedem Screen, nichts löschen. Der beste Zeitpunkt für eine neue Regel ist, wenn gerade etwas schiefging. Erst den Fehler korrigieren, dann den Satz aufschreiben, der ihn verhindert hätte.

Ob ein Satz als Regel taugt, zeigt ein kleiner Test: Könnte jemand, der mich nicht kennt, mit Ja oder Nein beantworten, ob die Regel eingehalten wurde? Bei „schöne, luftige Anordnung“ geht das nicht. Bei „Screens überlagern sich nie“ schon.

## Und wo bleibt das Chaos?

Zugegeben, das klingt alles sehr aufgeräumt. Beim Entwerfen darf es das Gegenteil sein. Da dürfen Varianten kreuz und quer liegen, und nichts muss richtig heißen. Wer beim Skizzieren schon an Abstände zwischen Bereichen denkt, skizziert nicht.

Die Regeln gelten für den Teil der Datei, aus dem gebaut wird. Dazwischen liegt ein Schritt, den man bewusst machen muss: rüberziehen, benennen, beschreiben, Status setzen. Früher hat man sich diesen Schritt gern gespart und stattdessen ein Übergabe-Meeting gemacht.

Eine KI kommt nicht ins Meeting. Das ist eigentlich das Beste an ihr. Sie zwingt mich, aufzuschreiben, was ich sonst nur gesagt hätte.

## Der Fünf-Minuten-Test

Falls du wissen willst, wie es um deine eigene Datei steht: Nimm einen Screen, den du für fertig hältst. Gib ihn einer KI, ohne ein Wort dazu, und lass dir beschreiben, was der Screen macht, was passiert, wenn es keine Daten gibt, und welche Farbe der Rand der Felder hat.

Überall, wo die Antwort falsch ist, fehlt ein Satz in deiner Datei. Überall, wo sie richtig ist, hätte auch die neue Kollegin am ersten Tag niemanden fragen müssen.

Für die macht man es nämlich eigentlich. Die KI beschwert sich nur schneller. Beziehungsweise eben nicht, und das ist ja das Problem.
