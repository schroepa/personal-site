---
title: "Eine neue Farbe ist kein kleines Update"
description: "Eine Zeile geändert, der Name bleibt gleich, und trotzdem ist auf Weiß plötzlich jeder Fokusring weg. Woran ich erkenne, wie groß eine Änderung wirklich ist."
date: 2026-12-22
tags: ["Design Systems"]
draft: true
social: "Magenta gegen Gelb getauscht. Eine Zeile Code, gleicher Name. Und auf Weiß wäre jeder Fokusring unsichtbar gewesen. Wie groß eine Änderung im Design System ist, steht nicht in der Anzahl der Zeilen."
---

Vor ein paar Tagen hat diese Seite eine Signalfarbe bekommen. Erst war es ein Neon-Magenta. Alles eingebaut, sah gut aus. Dann habe ich in Figma noch mal geschoben und mich umentschieden: Neon-Gelb.

Eigentlich ein Witz von einer Änderung. Die Farbe steht im Code an einer Stelle, sie heißt `--primary`, und alle Bausteine der Seite fragen nur nach diesem Namen. Wert austauschen, fertig. Genau dafür hat man ja ein Design System.

Es war dann doch nicht fertig. Und an dieser kleinen Geschichte kann man ziemlich gut erklären, warum Versionsnummern bei Design Systems so oft lügen.

## Drei Zahlen, drei Versprechen

Wer mit Entwicklern arbeitet, kennt Nummern wie 2.4.1. Dahinter steckt eine Abmachung, wie groß eine Änderung ist. Ich erkläre sie gern mit einer Wohnung.

Die letzte Zahl heißt: Wir haben einen tropfenden Wasserhahn repariert. Du merkst nichts, außer dass es nicht mehr tropft. Die mittlere heißt: Es gibt jetzt einen Balkon. Musst du nicht benutzen, dein Alltag bleibt derselbe. Die erste heißt: Die Küche ist jetzt woanders. Du musst umräumen.

Bei Code klappt das ganz gut. Wird eine Funktion umbenannt, knallt es sofort, und alle wissen Bescheid. Im Design knallt nichts. Da sieht nur etwas komisch aus. Oder man sieht etwas nicht mehr, und dann merkt es erst mal keiner.

## Gleicher Name, andere Farbe

Zurück zum Gelb. Auf Weiß kam das Magenta auf einen Kontrast von ungefähr 3,8 : 1. Das reicht für Linien, Punkte und Fokusringe, dort gelten 3 : 1 als Minimum. Also konnte dieselbe Farbe alles: Flächen füllen und Linien zeichnen.

Das Gelb schafft auf Weiß 1,1 : 1. Es ist praktisch unsichtbar. Als Fläche mit dunklem Text ist es super. Als Linie auf Weiß gibt es sie einfach nicht.

Hätte ich nur den Wert getauscht, wäre nichts kaputtgegangen, was ein Computer melden kann. Kein Fehler, kein roter Test, der Name stimmt ja noch. Nur wer sich mit der Tastatur durch die helle Seite bewegt, hätte nicht mehr gesehen, wo er ist.

Darum wurden aus einem Token drei. `--primary` ist jetzt nur noch für Flächen da. Für Linien und Punkte gibt es `--primary-ink`, für den Rand gelber Flächen `--primary-edge`. Auf Dunkel sind alle drei gelb. Auf Hell sind die beiden neuen fast schwarz.

Am Ende steckten in der Umstellung 16 geänderte Dateien, vom Button bis zum Styleguide. Für „nur eine Farbe“.

Der Punkt ist: Das Gelb war nicht das Problem. Das Problem war ein stilles Versprechen, das im alten Wert steckte. „Diese Farbe kann man auch auf Weiß als Linie benutzen.“ Das stand nirgends. Mit dem neuen Wert galt es nicht mehr.

## Fünf Schriftgrößen, und niemand merkt was

Das Gegenbeispiel ist acht Tage älter. Da habe ich fünf Schriftgrößen auf einmal geändert. Klingt groß, oder? Die ganze Typo-Skala!

Es ging um Kommastellen. Eine Größe war 31,248 Pixel, eine andere 39,056. Das kommt raus, wenn man jede Stufe um ein Viertel größer macht als die davor und nie rundet. Im Browser ist das egal. Aber in Figma sieht es furchtbar aus, und beim Abtippen vertut man sich.

Jetzt sind es 31 und 39. Keine der Größen hat sich um mehr als einen halben Pixel bewegt. Das sieht niemand. Das ist der tropfende Wasserhahn. Man repariert ihn, schreibt es auf, und keiner muss etwas tun.

Fünf Werte geändert: kleine Sache. Einen Wert geändert: große Sache. Die Anzahl der Zeilen sagt also gar nichts.

## Die Frage, die ich stattdessen stelle

Ich frage inzwischen nicht mehr „Wie viel haben wir geändert?“, sondern: **Muss jemand anderes noch mal hinschauen?**

Wenn nein, ist es klein. Eine Größe gerundet, einen Kontrast ein bisschen verbessert, einen Tippfehler in der Beschreibung korrigiert.

Wenn man kann, aber nicht muss, ist es eine Erweiterung. Ein neuer Token, eine neue Variante. `--primary-ink` allein wäre so ein Fall gewesen. Wer ihn nicht kennt, dessen Seite sieht aus wie vorher.

Wenn ja, ist es groß. Auch wenn es nur eine Zeile ist. Auch wenn der Name gleich geblieben ist. Gerade dann, weil man es sonst nicht mitkriegt.

Das hilft auch gegen den umgekehrten Fehler. Manche Teams haben so viel Angst vor der großen Zahl, dass sie Änderungen verstecken. „Ist doch nur eine Farbe, das machen wir im kleinen Update mit.“ Und dann fragt drei Wochen später jemand, warum die Rahmen in seinem Formular weg sind.

<!-- PATRICK: Ein „kleines Update“ aus einem Team, das doch größer war (Oetker Digital, DefShop, A Eins oder anderswo). Was ist passiert, wer hat es gemerkt? Ohne Namen reicht. -->

## Woran man eine große Änderung erkennt

Ein paar Fälle, die nach klein aussehen und es fast nie sind:

- **Eine Farbe ändert ihre Helligkeit.** Der Farbton ist meistens harmlos. Heller oder dunkler ändert den Kontrast, und am Kontrast hängt, wofür man die Farbe benutzen darf.
- **Ein Abstand wird größer.** In der Komponente sieht es besser aus. Zwei Seiten weiter bricht eine Überschrift um.
- **Ein Baustein bekommt einen anderen Standard.** Der Button war ohne Angabe immer der leise, jetzt ist er der laute. Plötzlich gibt es Seiten mit vier Hauptaktionen.
- **Etwas wird gelöscht, das „keiner mehr benutzt“.** Woher weiß man das? Hat jemand gesucht oder nur gefragt?

Im [Kundenportal](/projects/kundenportal-versorger), an dem ich gerade arbeite, gibt es deshalb zwei sture Regeln. Nach jeder Farbänderung wird der Kontrast neu gemessen, nie aus der Doku abgeschrieben. Und in der Figma-Datei wird nichts gelöscht. Was nach Altlast aussieht, wird im Zweifel ausgeblendet. Bei rund 280 Tokens weiß niemand mehr aus dem Kopf, was wo dranhängt.

## Der Name bleibt, damit nichts umfällt

Manchmal ist es genau andersrum: Alles wird neu, aber von außen soll man nichts umräumen müssen.

Mein Farbverlauf-Werkzeug hieß bis vor Kurzem Gradient Generator. Jetzt heißt es Gradient Studio, sieht anders aus und kann viel mehr. Die Adresse ist trotzdem dieselbe geblieben, `/tools/gradient-generator`. Passt nicht mehr ganz zum Namen, stört mich ein bisschen. Aber alle Links von außen funktionieren weiter.

Das ist die gleiche Überlegung wie bei einem Token. Der Name ist eine Adresse. Andere haben sie sich aufgeschrieben. Ich darf dahinter renovieren, so viel ich will, solange das, was sie dort erwarten, noch da ist. Beim Gradient Studio war es das. Beim Gelb eben nicht.

## Eine Nummer, die etwas auslöst

Diese Seite hat keine Versionsnummer für ihr Design System. Es gibt genau einen Nutzer, nämlich mich, und ich sage mir selbst Bescheid. Für ein kleines Team mit einem Produkt finde ich das völlig okay.

An einer Stelle gibt es trotzdem eine. Die [Höhenlinien über den Blogposts](/blog/topografie-header-aus-dem-slug) werden beim Bauen der Seite als Bilder abgespeichert. Ändere ich etwas daran, wie sie gezeichnet werden, zähle ich eine Zahl hoch. Gerade steht sie auf 3. Die Zahl steckt im Dateinamen, und dadurch werden alle Bilder neu gemacht, statt die alten weiterzubenutzen.

Mir gefällt daran, dass die Nummer einen Job hat. Sie ist keine Deko im Kopf eines Dokuments. Wenn sie sich ändert, passiert etwas. Das wäre auch mein Maßstab für ein großes Design System: Wenn bei einer neuen Hauptversion niemand etwas anders macht als sonst, kann man sich die Nummer sparen.

## Aufschreiben, was die anderen tun müssen

Wichtiger als die Nummer ist der Satz daneben. In vielen Änderungslisten steht, was gemacht wurde: „Primärfarbe aktualisiert.“ Das ist für die Leute geschrieben, die es gemacht haben. Die anderen brauchen etwas anderes.

Fürs Gelb hätte ich in einem Team das hier geschrieben:

> Die Primärfarbe ist jetzt Gelb. Als Fläche könnt ihr sie weiterbenutzen, Text darauf ist immer dunkel. Wenn ihr damit Linien, Punkte oder Rahmen zeichnet, nehmt ab jetzt `--primary-ink`. Sonst sieht man sie auf Weiß nicht.

Vier Sätze. Was ist anders, wen betrifft es, was ist zu tun. Wer keine Linien damit zeichnet, ist nach dem zweiten Satz durch und kann weiterarbeiten.

Dazu gehört noch das Warum, mindestens als ein Halbsatz. „Sonst sieht man sie auf Weiß nicht“ hilft in einem Jahr der Person, die sich fragt, warum es eigentlich zwei Gelb-Tokens gibt und ob man einen davon löschen kann.

## Vor dem nächsten „ist nur eine Kleinigkeit“

Ich habe früher schon mal aufgeschrieben, warum man [Tokens und Komponenten getrennt betrachten sollte](/blog/tokens-vs-komponenten-infrastruktur), auch bei den Versionen. Das finde ich immer noch richtig. Aber die Trennung hilft nur, wenn man ehrlich sagt, wie groß eine Änderung ist.

Also stell dir vor dem nächsten Update kurz vor, du wärst jemand anderes. Jemand, der dein System benutzt und heute etwas völlig anderes vorhat. Muss diese Person ihren Tag unterbrechen? Dann ist es groß. Schreib es hin, sag ihr, was zu tun ist, und sag ihr, warum.

Und wenn du dir nicht sicher bist, dann schau dir die Seite an, statt den Code zu lesen. Einmal hell, einmal dunkel, einmal nur mit der Tastatur. Das Gelb hätte im Code niemand gefunden. Auf dem Bildschirm sieht man es nach zehn Sekunden. Oder eben nicht.
