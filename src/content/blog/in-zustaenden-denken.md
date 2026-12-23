---
title: "Ein Screen ist nur ein Foto: in Zuständen denken lernen"
description: "Ein Entwurf zeigt einen Moment, ein Produkt besteht aus hundert. Warum ich beim Gestalten zuerst Zustände aufschreibe und wie man das übt."
date: 2026-12-23
tags: ["Design Engineering"]
draft: true
social: "Ein Screen ist ein Foto von einem Produkt, das sich gerade bewegt. Meine Blog-Übersicht ist in meinem Kopf einer. Gezählt habe ich sieben. Warum ich zuerst Zustände aufschreibe und dann zeichne."
---

Stell dir vor, jemand soll eine Ampel nachbauen, und du gibst ihm ein Foto. Schönes Foto, gutes Licht, die Ampel ist grün. Alles drauf: das Gehäuse, die drei Lampen, sogar der Aufkleber am Mast.

Was fehlt, ist die Ampel. Dass es Rot gibt. Dass nach Grün Gelb kommt und nicht gleich Rot. Dass sie nachts vielleicht nur blinkt. Aus dem Foto kann man ein sehr hübsches Schild bauen, das für immer grün leuchtet.

So sehen viele Übergaben von Design an Entwicklung aus. Ein Stapel Fotos, alle bei bestem Wetter aufgenommen.

## Der eine Moment, in dem alles passt

Wenn ich in Figma einen Screen zeichne, suche ich mir automatisch den schönsten Moment aus. Drei Einträge in der Liste, kurze Namen, die Rechnung ist bezahlt, das Netz ist da. Das ist kein böser Wille. Es ist einfach der Moment, in dem das Layout am besten aussieht.

Nur erlebt den kaum jemand. Die echte Liste hat null Einträge oder zweihundert. Der Name ist viermal so lang. Und genau in dem Moment, in dem man auf „Speichern“ tippt, fährt der Zug in den Tunnel.

Diese anderen Momente gestaltet am Ende auch jemand. Nur eben nicht ich, sondern die Person, die es baut. Meist unter Zeitdruck und ohne dass wir darüber gesprochen haben. Und dann sitzt man im Review und wundert sich, warum da ein nackter Satz in Schwarz auf Weiß steht.

<!-- PATRICK: Fällt dir ein echter Moment ein, in dem im Review ein Zustand auftauchte, den keiner gezeichnet hatte? Ein, zwei Sätze würden hier gut passen. -->

## Was ein Zustand eigentlich ist

Klingt technisch, ist es nicht. Ein Zustand ist die Antwort auf die Frage: Was ist gerade los?

Eine Tür ist offen, zu oder abgeschlossen. Das sind drei Zustände. Dazu gehört, was man in jedem davon machen kann: Eine offene Tür kann man zumachen, aber nicht abschließen. Wer nur die geschlossene Tür zeichnet, hat zwei Drittel weggelassen. Und den Schlüssel.

Bei einem Interface ist es genauso. Es gibt eine Handvoll Situationen, und zwischen ihnen gibt es Wege. Ein Screen ist das Bild, das man in einer davon sieht. Das Bild kommt also zum Schluss. Erst muss klar sein, welche Situationen es überhaupt gibt.

## Ein Knopf ist fünf Knöpfe

Am kleinsten Bauteil sieht man es am besten. Der Button in [Teller](/projects/teller), meiner Ernährungs-App, hat fünf Zustände: Standard, gedrückt, Fokus, deaktiviert, lädt. Dazu vier Varianten. Das macht zwanzig Bilder für ein Rechteck mit Text drin.

Klingt übertrieben, ist aber noch die leichte Übung. Die fünf stehen in jeder Checkliste, und Figma hat dafür Varianten. Spannender sind die Zustände, die kein Tool vorschlägt, weil sie vom Produkt abhängen.

Beispiel: Wenn man in Teller eine eingetragene Mahlzeit öffnet, gibt es keinen „Speichern“-Knopf. Er kommt erst, wenn man etwas geändert hat. Die Mahlzeit kennt also zwei Zustände, „unverändert“ und „geändert“, und der Knopf gehört nur zu einem davon.

Auf einem Screen ist das unsichtbar. Entweder ist der Knopf drauf oder nicht. Dass sein Auftauchen die eigentliche Idee ist, steht auf keinem der beiden Bilder.

## Wie viele Bilder hat meine Blog-Übersicht?

Ich habe das mal an dieser Seite durchgezählt. Die [Blog-Übersicht](/blog) ist nichts Wildes: oben Kacheln, darunter eine Liste mit Suche. In meinem Kopf war das ein Screen. In echt sind es mindestens diese Situationen:

- **Frisch geöffnet:** alle Themen, die ersten zwölf Artikel, ein Knopf für den Rest.
- **Thema gewählt:** eine Kachel ist aktiv, die Liste ist kürzer.
- **Suche läuft:** Überschrift heißt jetzt „Treffer“, daneben steht die Anzahl, und es gibt einen Knopf zum Löschen.
- **Thema und Suche zusammen:** geht auch, und beides muss wieder abwählbar sein.
- **Nichts gefunden:** ein Satz und ein Knopf zurück zu allen Artikeln.
- **Alles ausgeklappt:** der Knopf für den Rest ist weg, weil es keinen Rest mehr gibt.
- **Ohne JavaScript:** Suche und Filter verschwinden, dafür steht die ganze Liste da.

Sieben Situationen für eine Liste. Dabei ist noch kein einziges Mal etwas kaputtgegangen.

Die interessanteste Frage steht aber zwischen den Zeilen: Was passiert, wenn ich ein Thema wähle, einen Artikel lese und dann zurückgehe? Bei mir steht die Auswahl in der Adresse der Seite. Man kann sie also auch jemandem schicken, und die andere Person sieht dieselbe gefilterte Liste. Auf einem Screen wäre diese Frage nie aufgetaucht. Sie taucht erst auf, wenn man über Wege nachdenkt.

## Erst die Liste, dann das Bild

So sieht mein Ablauf inzwischen aus: Bevor ich etwas zeichne, schreibe ich auf, was alles los sein kann. Als ganz normale Liste, ohne Figma.

Für das Kundenportal, das ich gerade für einen [Energieversorger](/projects/kundenportal-versorger) gestalte, gibt es dafür eine feste Checkliste. Die längste Rubrik heißt „Zustände“: normal, leer, sehr voll, laden, Fehler, Erfolg. Ein Widget ist dort erst fertig, wenn alle davon gezeichnet sind.

„Sehr voll“ ist mein Liebling darauf, weil es so gern vergessen wird. In dem Portal gibt es Haushalte mit einem Stromvertrag. Und es gibt Wohnungsunternehmen mit Hunderten. Wer nur den Haushalt zeichnet, baut eine Kachelansicht. Hundert Kacheln, auf denen „Strom“ steht, sind aber keine Übersicht mehr. Deshalb kann man zwischen Karten und Liste umschalten, dazu gibt es Suche und Filter.

Das ist der Punkt, an dem Zustände das Design ändern. Es geht nicht darum, am Ende noch schnell die hässlichen Fälle nachzuzeichnen. Wer sie früh genug aufschreibt, baut ein anderes Layout.

## Was gar nicht erst vorkommen darf

Es gibt noch eine zweite Liste, und die finde ich fast nützlicher: Welche Situationen soll es nie geben?

Eine Tür, die offen und abgeschlossen ist, ist ein Fehler in der Tür. In Interfaces passiert so was ständig. Der Ladekreis dreht sich, und darunter steht schon die Fehlermeldung. Der Knopf sagt „Gespeichert“, aber das Netz ist weg. Zwei Dinge, die sich widersprechen, sind gleichzeitig zu sehen, weil niemand gesagt hat, dass sie sich ausschließen.

Ein paar solcher Verbote aus meinen Projekten:

- In Teller wird ein Teller erst eingetragen, wenn alle drei Bestandteile drauf sind. Fehlt einer, steht er als offener Posten da, und ein Tipp führt genau dorthin.
- Im Kundenportal gibt es keinen Knopf „Zählerstand melden“, wenn gerade nichts zu melden ist. Auch keinen grauen.
- In [ProMan](/projects/proman), meinem Projektmanagement-Tool, kann eine Aufgabe nicht erledigt sein, solange noch Unteraufgaben offen sind.

Jeder dieser Sätze spart mindestens eine Fehlermeldung. Und keiner davon lässt sich auf einem einzelnen Screen zeigen. Man muss sie aufschreiben.

## Zwischen den Zuständen liegt die Bewegung

Wer in Fotos denkt, kommt bei Animation immer zu spät. Da wird am Ende gefragt: Soll das noch irgendwie reinfliegen?

Wer in Zuständen denkt, hat die Animation schon. Sie ist der Weg von einem zum anderen. Ein neuer Eintrag wächst rein, ein gelöschter verschwindet, ein verschobener gleitet an seinen Platz. In Teller gilt das als feste Regel für alles, was sich ändert. Bewegung erklärt dort, was gerade passiert ist. Dafür muss man aber wissen, wo etwas herkommt und wo es hingeht.

Und manchmal steckt genau in diesem Dazwischen der Fehler. Auf meiner neuen Startseite sprang bei langen Titeln ein Wort in die nächste Zeile, sobald man mit der Maus drüberfuhr. Beide Bilder, vorher und nachher, sahen einzeln super aus. Die Geschichte dazu steht in [Die neue Startseite war schon online](/blog/startseite-als-prototyp).

## Wie man das übt

Ich glaube, das ist weniger Talent als Gewohnheit. Ein paar Dinge, die mir helfen:

**Frag „und davor?“.** Bei jedem Screen. Wie bin ich hierhergekommen, und was war eine Sekunde vorher zu sehen? Meist fällt einem dabei sofort ein Ladezustand oder ein leerer Anfang ein.

**Mal Kästchen und Pfeile, bevor du Screens malst.** Papier reicht. Jedes Kästchen ist eine Situation, jeder Pfeil ist etwas, das jemand tut oder das von allein passiert. Ein Kästchen, aus dem kein Pfeil rausführt, ist eine Sackgasse. Die findet man so in fünf Minuten.

**Such dir eine App und zähl.** Nimm irgendwas vom Handy, eine Einkaufsliste oder den Wecker, und schreib alle Zustände auf, die ein einziger Screen haben kann. Beim Wecker kommt man schnell auf zehn. Aus, an, klingelt, schlummert, nur werktags.

**Mach die Dinge absichtlich voll.** Der längste Name, der dir einfällt. Zweihundert Einträge. Nichts. Wenn das Layout das aushält, hält es auch den schönen Moment aus.

**Öffne den Browser.** In echtem Code sind Zustände nicht versteckt, sie stehen da und haben Namen. Warum mir das so viel bringt, habe ich in [Nie wieder ohne DevTools](/blog/nie-wieder-ohne-devtools) beschrieben.

## Und Figma?

Figma ist nicht schuld. Man kann dort Varianten anlegen, Prototypen verbinden und Variablen umschalten. Aber die Arbeitsfläche ist eben eine Fläche mit Bildern drauf, und sie lädt dazu ein, das nächste Bild danebenzulegen.

Mir hilft es, die Zustände direkt neben den Screen zu legen statt auf eine eigene Seite, die nie jemand öffnet. Mit Namen dran, in den Worten, die auch im Code benutzt werden. Wenn der Entwickler das Ding `loading` nennt und ich „Skeleton neu v3“, reden wir ohne Not aneinander vorbei.

Und manchmal ist der ehrlichere Weg, einen kleinen Teil einfach zu bauen. Eine Liste mit Suche, Filter und Leerzustand ist im Browser schneller ausprobiert als in vierzehn verknüpften Frames.

## Nicht alles braucht zwanzig Bilder

Damit das nicht falsch ankommt: Ich zeichne nicht jeden Zustand von allem aus. Das wäre Fleißarbeit, die niemand liest. Für vieles reicht ein Satz. „Beim Laden bleibt die alte Liste stehen und wird blasser“ ist ein fertiger Entwurf, ganz ohne Bild.

Wichtig ist nur, dass die Entscheidung gefallen ist. Und zwar von jemandem, der sich fürs Gestalten interessiert, und nicht um 17 Uhr an einem Freitag, weil gerade keiner da war, den man fragen konnte.

Ein Foto von der Ampel ist ja trotzdem hübsch. Man sollte nur dazuschreiben, dass sie auch rot kann.
