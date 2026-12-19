---
title: "Ein Design System für genau eine Nutzerin"
description: "Teller hat eine einzige Nutzerin und trotzdem ein strenges Design System. Warum das kein Overkill ist, sondern genau das, was ein Projekt mit KI braucht."
date: 2026-12-19
tags: ["Design Systems"]
draft: true
social: "Eine App, eine Nutzerin, ein komplettes Design System mit Tests, Figma-Variablen und fünf Betonungsstufen. Overkill? Nein. Ein Design System ist kein Werkzeug für große Teams, sondern ein Gedächtnis."
---

Es gibt einen Satz, den man über Design Systems oft hört: Die lohnen sich erst ab einer gewissen Teamgröße. Für ein kleines Projekt sei das Overkill. Erst mal bauen, später aufräumen.

Ich habe lange genauso gedacht. Dann habe ich [Teller](/projects/teller) gebaut. Eine Ernährungs-App für genau eine Nutzerin. Kein Team, kein Auftraggeber, keine Roadmap-Meetings. Und trotzdem hat Teller das strengste Design System, das ich je gebaut habe. Mit Tests, Figma-Variablen, Regeln für jede Farbe und einer Dokumentation, die neben dem Code liegt.

Das war kein Spleen. Es war die einzige Art, wie das Projekt funktionieren konnte.

## Wer ist eigentlich das Team?

Die Antwort steckt in einer Zahl. Nach vier Tagen hatte Teller 28 Threads. Jeder Thread ist eine eigene Sitzung mit Claude, einer KI, die Code schreibt, in Figma baut und testet. Oft liefen mehrere gleichzeitig: einer setzte Screens aus Figma in Code um, einer schrieb Wissensartikel, einer baute Bilder.

Jeder dieser Threads fängt ohne Erinnerung an. Er weiß nicht, was der Thread davor entschieden hat. Er weiß nicht, dass ich Rot in der App nicht will. Er weiß nicht, warum der Hauptbutton genau diese Farbe hat.

Das heißt: Teller hat zwar nur eine Nutzerin. Aber das Team, das daran baut, ist größer als manches Agentur-Team. Und es vergisst jeden Abend alles.

<!-- PATRICK: Ein Satz aus deiner Agenturzeit würde hier passen. Wie groß waren die Teams, und gab es dort ein Design System? -->

Ein Design System ist in so einer Lage kein Luxus. Es ist das Gedächtnis des Projekts. Alles, was nicht aufgeschrieben ist, wird in der nächsten Sitzung neu erfunden. Meistens ein bisschen anders.

## Regel eins: begründen, bevor man baut

Die wichtigste Regel bei Teller ist anstrengend: **Jede Entscheidung zu Farbe, Schrift und Interaktion wird vorher recherchiert und mit Begründung aufgeschrieben.** Nicht „sieht gut aus“, sondern: Welche Quelle sagt das? Welcher Messwert? Welche Alternative habe ich verworfen, und warum?

Das kostet Zeit. Aber es hat einen Effekt, den ich nicht erwartet hatte: Begründungen halten länger als Entscheidungen.

Ein Beispiel. Das Farbsystem kennt fünf Stufen der Betonung. Die oberste heißt bei mir „Anker“: genau ein Element pro Screen, das in der kräftigen Akzentfarbe steht. Der Hauptbutton oder die nächste offene Mahlzeit. Alles andere ist ruhiger. Der Test dafür ist alt und einfach: Augen zusammenkneifen, und es muss genau ein Ding herausstechen.

Die Akzentfarbe selbst hat sich im Lauf des Projekts komplett geändert. Erst Violett, dann Mint. Die Regel „ein Anker pro Screen“ hat jeden Farbwechsel überlebt. Kein Thread musste neu überlegen, was hervorgehoben wird. Nur womit.

## Regel zwei: messen statt fühlen

Kontrast ist bei Teller kein Gefühl, sondern ein Test. Ein automatischer Test misst jedes Farbpaar der App, hell und dunkel, nach zwei Verfahren: nach dem bekannten WCAG-Standard und nach einem neueren Verfahren, das auch die Schriftgröße mit einrechnet. Jedes neue Farbpaar kommt in diesen Test, bevor es irgendwo in der App auftaucht.

Das klingt pingelig. Bis es etwas findet. Als ich die Farben von Violett auf Mint umgestellt habe, fand der Test zwei Paare knapp unter der Grenze. Weiß auf dem Hauptbutton lag bei 4,50 : 1, die zweite Textfarbe bei 4,48 : 1. Das sieht man mit bloßem Auge nicht. Beide sind etwas dunkler geworden.

Hätte ich das gemerkt, wenn ich allein und ohne Test gearbeitet hätte? Ehrlich gesagt: nein. Und die KI auch nicht. Die hätte die Farben umgestellt und mir gesagt, dass alles gut aussieht. Im selben Ton, in dem sie mir sagt, wenn wirklich alles gut aussieht.

## Regel drei: kein Wert, der irgendwo einfach so steht

In der Figma-Datei von Teller steht kein einziger Rohwert. Farben, Abstände, Radien, Schatten, Schriftgrößen, sogar die Dauer von Animationen: alles Variablen. Im Code heißen dieselben Werte genauso. Fehlt ein Token, wird er angelegt, bevor die Komponente fertig ist.

Für ein Ein-Personen-Projekt wirkt das übertrieben. Aber man muss es aus Sicht des zwanzigsten Threads sehen. Der kommt in eine Datei, die er noch nie gesehen hat, und soll einen neuen Screen bauen. Wenn er einen Abstand von 13 Pixeln findet, weiß er nicht, ob das Absicht war. Wenn er die Variable für den Abstand zwischen Karten findet, weiß er es.

Die Datei ist außerdem nach Atomic Design gegliedert, und zwar wörtlich: Jede Komponente hat eine eigene Seite, sortiert nach Atomen, Molekülen, Organismen und Vorlagen. Die Vorlagen haben Slots, also feste Plätze für Kopf, Inhalt und Aktion. Ein neuer Screen ist eine Vorlage, in deren Plätze man Komponenten steckt. Ein Schalter zeigt, ob er auf iPhone, iPad und Desktop trägt.

## Wie aus einer Studie eine Regel wird

Wie das mit dem Begründen im Alltag aussieht, zeigt ein kleines Beispiel. Die Eingabefelder in Teller waren am Anfang grau hinterlegt. Sah ruhig aus, passte zum Rest.

Dann kam bei einer Recherche eine Studie der Nielsen Norman Group auf den Tisch, einem der bekanntesten Forschungsinstitute für Usability. Die Kurzfassung: Graue Felder wirken auf viele Menschen wie ausgeschaltet. Man sieht sie und denkt, da kann man gerade nichts eintragen.

Daraus wurde eine Regel, die seitdem im System steht: **Aktive Felder sind weiß mit einem feinen Rand. Grau ist nur der Zustand „Deaktiviert“.** Der Rand muss mindestens 3 : 1 Kontrast schaffen, hell und dunkel. Und weil eine Regel nur hilft, wenn sie überall gilt, gilt sie nicht nur für Textfelder, sondern auch für die Ränder von Checkboxen, Radio-Buttons und die Spur eines ausgeschalteten Schalters. In Figma als Variable, im Code als Token, mit demselben Namen.

Das Schöne daran ist, was danach passiert. Kein Thread muss diese Studie je wieder lesen. Kein Thread muss neu überlegen, ob ein Feld grau sein darf. Die Regel steht da, mit Quelle, und jeder neue Screen hält sich daran. Aus einer Stunde Recherche wird eine Entscheidung, die nie wieder Zeit kostet.

Ein Design System ist für mich deshalb vor allem eine Sammlung solcher Entscheidungen, nicht eine Sammlung von Komponenten. Die Komponenten sind nur der Ort, an dem man die Entscheidungen sieht.

## Regel vier: zurücknehmen dürfen

Ein Design System für eine Person hat einen Vorteil, den große Systeme selten haben: Man darf Dinge wieder wegnehmen, ohne dass jemand protestiert.

Teller hatte eine Zeit lang ein eigenes Material, das ich „Metall“ genannt habe. Ein sanfter Glanz auf ausgewählten Elementen, ein Lichtfleck auf dem Hauptbutton, der dem Finger folgt, und eine schwebende Tab-Leiste aus Glas. Technisch sauber gebaut, mit Kontrast-Tests auf der hellsten und dunkelsten Stelle.

Als das Layout nach Figma umzog, habe ich alles flach gestellt. Die Tokens gibt es noch, sie stehen auf null. Es war gut gemacht, aber es war nicht nötig. Die App wurde ruhiger ohne.

Das ist für mich der vielleicht wichtigste Teil eines Design Systems: Es macht sichtbar, was alles drin ist. Und damit auch, was raus kann. Ein System, das nur wächst, wird laut.

## Regel fünf: aufschreiben, was die App nicht tut

Die letzte Regel klingt seltsam für ein Design System, war aber genauso viel Arbeit wie alle anderen: eine Liste von Dingen, die Teller nie macht.

Kein Rot. Keine Streaks, also keine Zähler für „so viele Tage am Stück“. Kein Vorschlag, weniger zu essen. Keine erfundenen Werte. Jeder Punkt hat eine Begründung, die meisten aus Recherchen zu Motivation und Essverhalten. Und jeder Punkt ist so wichtig wie ein Feature, weil er die App genauso stark prägt.

Gerade mit KI braucht es diese Liste. Eine KI, die eine Ernährungs-App erweitern soll, greift gern zu dem, was in Ernährungs-Apps üblich ist. Ein roter Balken, wenn das Ziel überschritten ist. Ein Flammensymbol für sieben Tage am Stück. Ohne aufgeschriebenes Nein kommt das früher oder später rein, freundlich begründet. Mit der Liste kommt es gar nicht erst auf.

## Aber eine Nutzerin? Wirklich?

Die naheliegende Frage ist: Hätte es nicht auch ohne gereicht? Die Nutzerin hätte den Unterschied zwischen 4,48 und 4,50 nie bemerkt.

Vielleicht. Aber ich glaube, die Frage geht vom falschen Bild aus. Ein Design System ist kein Produkt für die Nutzerin. Sie sieht es nie. Es ist ein Werkzeug für alle, die die App bauen. Und davon gab es bei Teller sehr viele, auch wenn nur einer davon ein Mensch war.

Die Frage ist also nicht „Wie viele Leute benutzen das?“, sondern „Wie viele Leute bauen daran, ohne voneinander zu wissen?“. Wer mit KI arbeitet, landet bei dieser Frage schneller bei einer großen Zahl, als er denkt.

<!-- PATRICK: Wie hat die Nutzerin selbst auf die App reagiert? Ein Satz oder eine kleine Szene würde den Abschnitt erden. Bitte ohne Namen, falls sie anonym bleiben soll. -->

## Was ich mitnehme

Design Systems lohnen sich nicht ab einer bestimmten Teamgröße. Sie lohnen sich ab dem Moment, in dem jemand an deinem Projekt weiterbaut, der nicht dabei war, als du entschieden hast. Das kann ein neuer Kollege sein. Das kannst du selbst in drei Monaten sein. Oder eine KI-Sitzung, die vor fünf Minuten gestartet ist.

Bei Teller war das ab Tag eins der Fall. Deshalb gab es das System ab Tag eins. Nicht als Bibliothek mit hundert Komponenten, sondern als ein paar strenge Regeln, die jede neue Sitzung zuerst liest. Eine gute Regel ersetzt hundert Rückfragen. Und sie vergisst nichts über Nacht.
