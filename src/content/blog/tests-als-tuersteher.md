---
title: "Du kommst hier nicht rein"
description: "Tests klingen nach Technik. Dabei bewachen sie in meiner Ernährungs-App vor allem Gestaltung: Kontraste, Abstände, Wörter. Und einmal ein Ei."
date: 2026-12-28
tags: ["Design Engineering"]
draft: true
social: "In meiner Ernährungs-App sucht ein Test nach Eiern. Ein anderer misst Kontraste, einer sucht nach verbotenen Wörtern. Warum ich Design-Entscheidungen bewachen lasse, statt sie mir zu merken."
---

In meiner Ernährungs-App gibt es einen Test, der nach Eiern sucht. Er geht durch alle Rezepte, alle Tipps und alle Artikel. Findet er irgendwo eins, geht rot die Lampe an.

[Teller](/projects/teller) habe ich für genau eine Nutzerin gebaut, und die isst keine Eier. Nie. Also darf auch keins vorkommen, nicht mal als Beispiel in einem Nebensatz. Das könnte ich mir merken. Oder ich stelle jemanden an die Tür, der es sich für mich merkt.

Von diesen Türstehern hat Teller inzwischen ziemlich viele. Und je länger ich mit ihnen arbeite, desto weniger halte ich Tests für ein Technik-Thema.

## Was so ein Test eigentlich macht

Falls du mit Code wenig zu tun hast: Ein Test ist ein kleines Programm, das ein anderes Programm kontrolliert. Es stellt eine Frage mit einer eindeutigen Antwort. Stehen auf dem Teller 150 Gramm Tofu, wenn da 150 Gramm stehen sollen? Ja oder nein.

Man lässt alle Tests laufen, sobald sich etwas geändert hat. Bleibt alles grün, geht es weiter. Wird einer rot, schaut man nach.

Bei Teller waren es Anfang Dezember 173 kleine Tests, die einzelne Regeln und Inhalte prüfen. Dazu kamen 99 große, die die App bedienen wie ein Mensch: antippen, auswählen, eintragen. Jeder davon läuft in vier Gerätegrößen.

Das klingt nach Buchhaltung. Interessant wird es, wenn man sich anschaut, was da bewacht wird.

## Der Zettel hat recht

Die App ist aus einem Küchen-Spickzettel entstanden. Drei Spalten, dahinter Mengen. Dieser Zettel ist die Wahrheit, alles andere richtet sich nach ihm.

Deshalb gibt es für jede Zahl auf dem Zettel einen Test. Will ich eine Menge ändern, muss ich zuerst den Test ändern. Das ist lästig, und das soll es auch sein. Ich kann nicht aus Versehen an einer Zahl drehen, während ich gerade an etwas anderem schraube. Ich muss einmal kurz sagen: Ja, das meine ich so.

Ein guter Türsteher hält ja auch nicht jeden auf. Er sorgt nur dafür, dass niemand reinrutscht, ohne dass es einer merkt.

## Wer da so an der Tür steht

Der Eier-Test hat ein paar Kollegen, und die meisten davon passen auf Gestaltung auf.

**Einer misst Farben.** Jede Kombination aus Schrift und Fläche in der App wird auf Kontrast geprüft, in Hell und in Dunkel. Als ich die Farben von Violett auf Mint umgestellt habe, fand er eine Textfarbe mit 4,48 : 1. Erlaubt sind mindestens 4,5 : 1. Das sieht kein Mensch. Aber die Grenze ist nun mal die Grenze, und jetzt ist die Farbe ein bisschen dunkler.

**Einer liest mit.** In den Tipps dürfen Wörter wie „schlecht“ oder „verboten“ nicht vorkommen, und Heilsversprechen auch nicht. Die App soll niemandem ein schlechtes Gewissen machen. Wie das mit dem Ton funktioniert, habe ich [hier genauer beschrieben](/blog/ton-als-token).

**Einer zieht am Fenster.** Er öffnet die App in 17 Breiten, vom kleinen Handy bis zum riesigen Monitor, und wirft extra lange deutsche Wörter hinein. Ragt etwas raus oder verrutscht eine Spalte, meldet er sich.

**Einer drückt die Tab-Taste.** Wer ohne Maus unterwegs ist, braucht einen sichtbaren Rahmen um das Element, auf dem er gerade steht. Dieser Rahmen wird gern mal am Rand abgeschnitten. Der Test geht durch alle Bildschirme und schaut, ob er überall ganz zu sehen ist.

**Einer schaut auf die Uhr.** Bewegungen haben in Teller feste Zeiten, die an einer Stelle stehen. Trägt jemand irgendwo eine eigene Zahl ein, fällt das auf.

Keiner von denen prüft, ob das Programm abstürzt. Sie prüfen, ob die App noch die ist, die ich entworfen habe.

## Erst finde ich es selbst, dann nie wieder

Ich habe mich nicht am ersten Tag hingesetzt und eine Liste mit Türstehern geschrieben. Die Wächter für Raster, Fokusrahmen, Kontrast und Bewegung sind entstanden, weil ich etwas von Hand gefunden hatte. Einmal. Und keine Lust hatte, es noch mal von Hand zu finden.

Das ist für mich der beste Zeitpunkt. Der Fehler ist frisch, ich weiß genau, wie er aussieht, und ich kann ihn beschreiben. Also schreibe ich auf, woran man ihn erkennt, und ab da passt jemand anderes auf.

Fängt man andersrum an und überlegt sich im Voraus, was alles schiefgehen könnte, bewacht man am Ende den Hintereingang eines Ladens, in den niemand will.

<!-- PATRICK: Welcher Fehler hat dich bei Teller am meisten genervt, bevor es einen Test dafür gab? Hier wäre ein echtes Beispiel mit zwei, drei Sätzen schön. -->

## Mit KI wird das wichtiger

Teller habe ich zusammen mit Claude Code gebaut, einer KI, die programmiert. Oft liefen mehrere Arbeiten gleichzeitig, jede in ihrer eigenen Sitzung. Da kann ich nicht bei jeder Änderung danebenstehen.

Und es gibt noch etwas, woran man sich gewöhnen muss: Eine KI erzählt dir von einem Fehler im selben Ton wie von einem Erfolg. „Fertig, alles sieht gut aus“ kann stimmen. Oder eben nicht. Man hört es nicht raus.

Bei Menschen merke ich, wenn jemand rumdruckst. Bei der KI brauche ich etwas, das sich von einem selbstbewussten Satz nicht beeindrucken lässt. Dem Test ist egal, wie überzeugend die Erklärung war. 4,48 ist weniger als 4,5, schönen Abend noch.

Das gibt mir auch Freiheit. Ich muss nicht mehr jede Kleinigkeit absegnen. Eine Änderung, die an allen Türstehern vorbeikommt, kann so viel nicht kaputt gemacht haben.

## Vorher und nachher müssen gleich aussehen

Mein liebster Fall ist der, bei dem gar nichts passieren soll.

Ab und zu muss man in einer App aufräumen. Dateien sortieren, Dinge umbenennen, Doppeltes zusammenlegen. Für die Nutzerin ändert sich dabei nichts. Zumindest ist das der Plan.

Die großen Tests machen unterwegs Bildschirmfotos. Bei so einem Umbau müssen die Bilder nachher genauso aussehen wie vorher. Das ist wie das Foto vom Mietwagen, bevor man losfährt. Man hofft, dass man es nicht braucht. Aber wenn hinterher ein Kratzer da ist, muss keiner diskutieren.

## Was kein Türsteher kann

Jetzt die Einschränkung, denn das Ganze hat eine Grenze, und die ist ziemlich deutlich.

Ein Test sagt dir, ob eine Regel eingehalten wurde. Ob es eine gute Regel ist, weiß er nicht. Er kann dir bestätigen, dass der Text lesbar ist, dass nichts übersteht und dass kein Ei drin ist. Und die Seite kann trotzdem langweilig sein, umständlich oder einfach hässlich. Dafür gibt es keine Lampe.

Dazu kommen Lücken, die man kennen muss. Die großen Tests in Teller laufen zum Beispiel mit reduzierter Bewegung. Das heißt: Ob eine Animation wirklich schön fließt, sehen sie gar nicht. Das schaue ich mir selbst an, auf einem echten Gerät in der Hand.

Türsteher ersetzen also das Hinschauen nicht. Sie sorgen dafür, dass ich beim Hinschauen Zeit für die Dinge habe, die nur ich sehen kann.

## Und wenn der Test nervt?

Dann gibt es zwei Möglichkeiten, und man sollte sie auseinanderhalten.

Entweder hat der Test recht, und man will es gerade nicht hören. Kennt man. Es ist spät, man will fertig werden, und wegen 0,02 Kontrast geht es nicht weiter. Da hilft nur: Farbe ändern.

Oder die Regel stimmt nicht mehr, weil ich mich anders entschieden habe. Dann ändere ich den Test, mit Absicht und bevor ich den Rest ändere. Würde die Nutzerin morgen anfangen, Eier zu essen, wäre der Eier-Test das Erste, was rausfliegt.

Was nicht geht, ist die dritte Variante: den Test kurz ausschalten und später noch mal draufschauen. Einen Türsteher, der bei Freunden ein Auge zudrückt, kann man auch nach Hause schicken.

## Lohnt sich der Aufwand?

Geschenkt gibt es das nicht. Jeder neue Bildschirm in Teller muss erst bei den Wächtern eingetragen werden, bevor er als fertig gilt. Das kostet jedes Mal ein paar Minuten.

Und ich will nicht so tun, als hätte ich das überall so. Diese Webseite hier hat zum Beispiel keinen einzigen selbst geschriebenen Test für ihre Gestaltung. Es laufen automatische Prüfungen für den Code und eine für Tempo und Barrierefreiheit, das war's. Dass alle Regeln eingehalten werden, steht nur im Styleguide, und da muss jemand reinschauen.

Für eine Seite, an der ich alleine arbeite und die ich jeden Tag sehe, geht das. Bei einer App, die sich jemand anderes auf den Teller packt, wäre es mir zu wenig.

## So würde ich anfangen

Du musst dafür nicht programmieren können. Der schwierige Teil ist nämlich nicht der Code. Schwierig ist, aus einem Gefühl eine Frage zu machen, die man mit Ja oder Nein beantworten kann.

„Die Seite soll ruhig wirken“ kann keiner prüfen. „Auf jedem Bildschirm gibt es höchstens einen Knopf in der kräftigen Farbe“ schon. „Unsere Texte sind freundlich“ geht nicht. „Diese acht Wörter kommen nicht vor“ geht.

Nimm also den letzten Fehler, über den du dich geärgert hast, und schreib einen Satz dazu: Das darf nie wieder passieren, und man erkennt es daran, dass … Wenn du den Satz zu Ende bekommst, hast du deinen ersten Türsteher. Ihn einzustellen, ist dann die leichtere Hälfte. Das macht jemand aus der Entwicklung, oder du machst es mit einer KI zusammen.

Und wenn du den Satz nicht zu Ende bekommst, ist das auch eine Auskunft. Dann war es vielleicht noch gar keine Regel, sondern Geschmack. Den darfst du behalten. Du musst nur selbst an der Tür stehen.
