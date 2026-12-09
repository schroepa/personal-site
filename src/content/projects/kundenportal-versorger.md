---
title: "Kundenportal — Strom, Wasser, Bus und Bad an einem Ort"
description: "Ein neues Kundenportal für einen regionalen Versorger: aggregiert statt verschachtelt, gebaut für sechs und mehr Sparten, mit einem Design System, in dem jede Entscheidung zwei Begründungen hat, und einer Doku, aus der ein eigenes Produkt geworden ist."
date: 2026-12-09
tags: ["Design Systems", "UX Design", "Accessibility", "Figma", "Dokumentation", "KI"]
featured: false
---

Wer schon einmal das Kundenportal seines Strom- oder Wasserversorgers geöffnet hat, kennt das Muster: Man meldet sich an, weil ein Brief verlangt, dass man den Zählerstand eingibt. Man sucht das Formular, findet eine Liste von Lieferstellen, wählt die richtige, tippt eine Zahl ein und schließt den Tab wieder. Bis zum nächsten Jahr. Das Portal tut, was es muss. Es tut nichts darüber hinaus.

Derzeit gestalte ich für einen regionalen Versorger ein neues Kundenportal. Der Auftrag war ausdrücklich **kein Umbau des bestehenden Portals, sondern ein neues Produkt.** Strom, Gas und Wasser sind der Anfang. Dazu kommen nach und nach weitere Sparten, die man bei einem Versorger nicht sofort erwartet: Tickets fürs Schwimmbad, Bus, Parken, Mobilität, Internet. Ein Portal, das heute für drei Sparten gebaut wird und morgen acht tragen muss.

Dieser Beitrag beschreibt meine Arbeit daran, Stand Dezember 2026. Das Projekt läuft noch, und es steht unter Vertraulichkeit. Deshalb gibt es hier keine Screenshots, keinen Namen und keine echten Daten. Das ist für mich kein Verlust. [Warum diese Seite grundsätzlich keine Screenshots meiner Designs zeigt](/blog/keine-screenshots-portfolio), habe ich an anderer Stelle beschrieben, und dieses Projekt ist der beste Beleg dafür: Das Interessante daran sind nicht die Bilder, sondern die Regeln, die hinter ihnen stehen.

## Die Figma-Datei ist das Produkt

Die wichtigste Festlegung kam ganz am Anfang: **Das Produkt meiner Arbeit ist die Figma-Datei in Gänze.** Nicht ein Satz schöner Screens, nicht ein Klickdummy für eine Präsentation, sondern eine Datei, aus der jemand das Portal bauen kann, ohne mich zu fragen.

Dieser Jemand ist konkret: ein Entwickler, der das Portal umsetzt, und die KI, mit der er arbeitet. Beide müssen jederzeit aus der Datei ablesen können, was zu tun ist und warum. Daraus folgt fast alles andere in diesem Text. Jede Entscheidung steht in der Datei. Jeder Token hat eine Beschreibung. Jeder Screen trägt eine Karte, die sagt, wozu er da ist. Eine Datei, die nur der Gestalter versteht, ist für diesen Auftrag nicht fertig.

Gestaltet wird auf Basis eines bestehenden Design Systems des Versorgers, das auf **shadcn/ui** aufbaut. Seine Nutzung ist Pflicht. Neue Bausteine entstehen darin, nicht daneben.

## Alles an einem Ort

Klassische Versorgerportale bilden die Struktur des Abrechnungssystems ab: Kundenkonto, darunter Verträge, darunter Lieferstellen. Wer zwei Verträge hat, wechselt zwischen ihnen wie zwischen zwei Mandanten. Für das Unternehmen ist das logisch. Für den Menschen, der wissen will, ob noch etwas offen ist, ist es eine Hürde.

Das neue Portal ist deshalb **vollständig aggregiert.** Es gibt keine Kundenkonto-Ebene und keinen Vertrags-Switcher. Alles, was jemand beim Versorger hat, erscheint gemeinsam und lässt sich nach Sparte filtern. Die Struktur besteht aus sechs Bereichen:

1. **Dashboard**
2. **Verbrauch & Zählerstände**
3. **Verträge & Tarife**
4. **Rechnungen & Abschläge**
5. **Dokumente**
6. **Mein Konto**

Der letzte Bereich hieß in einer frühen Fassung „Service & Stammdaten“. Das ist korrekt und sagt trotzdem niemandem, was ihn dort erwartet. „Mein Konto“ ist weniger präzise und sofort verständlich. Dort ersetzen inzwischen die Verträge die frühere Liste der Lieferstellen, denn eine Lieferstelle gehört zu einem Vertrag und wird dort geändert, nicht in einer eigenen Liste.

### Navigation oben, mit einem Verfallsdatum

Eine Seitenleiste lag nahe. Fast jedes Dashboard hat eine. Ich habe mich dagegen entschieden und die Hauptnavigation als **Leiste oben** gebaut, mobil mit einem Menü-Button und einem Vollbild-Menü. Die Begründung: Menschen besuchen ein Versorgerportal selten und kurz. Sechs Bereiche passen sichtbar in eine Leiste. Der Kopf der Startseite bekommt die volle Breite. Und die Sparten sind keine Navigation, sondern Tabs und Filter innerhalb der Bereiche.

Interessanter als die Entscheidung selbst ist, dass sie **ihre eigenen Bedingungen für eine Neubewertung** mitbringt: mehr als sieben Bereiche, echte Untermenüs oder tägliche Nutzung. Tritt eines davon ein, wird neu entschieden. Damit ein Wechsel dann billig ist, liegt die gesamte Seitenhülle als eine Komponente mit Slots für Kopf und Inhalt vor. Ein anderes Layout betrifft genau diese eine Komponente, nicht sechzig Screens.

## Gebaut für sechs Sparten und mehr

Die einfachste Art, ein Portal für drei Sparten zu gestalten, ist, es für drei Sparten zu gestalten. Drei Kacheln nebeneinander, drei Farben, fertig. Das hält genau bis zur vierten Sparte. Deshalb lautet eine der Grundregeln: **Jedes Layout muss mit sechs und mehr Sparten funktionieren.** Spätere Sparten wie Bad, Mobilität, Bus, Parken und Internet werden jetzt schon mitgedacht, auch wenn noch keine davon gezeichnet ist.

Das hat konkrete Folgen:

- **Sparten sind Filter, keine Orte.** Man wechselt nicht in die Sparte Wasser, man filtert nach Wasser. Dadurch bleibt die Navigation stabil, egal wie viele Sparten dazukommen.
- **Das Diagramm auf dem Dashboard zeigt nur eine Sparte**, mit einem Umschalter. Sechs Linien in einem Diagramm wären eine Grafik, die niemand liest.
- **Jede Sparte bekommt einen eigenen Farbmodus** im Design System. Neue Sparten dürfen vorhandene Farben der Palette nutzen oder neue anlegen, aber immer als Modus, nie als einzelne Ausnahme.

Die Leitfarbe des Diagramms ist das Grün der Marke. Das ist mehr als Markentreue: Bei einem Energieversorger, für den Ökostrom ein Thema ist, wird Grün auf einer Verbrauchskurve zu einer kleinen Aussage. Die endgültigen Diagrammfarben stimme ich trotzdem noch mit dem Auftraggeber ab.

## Die Startseite fragt: Was ist offen?

Für die Startseite habe ich bewusst neu angefangen. Eine frühere Richtung wurde nicht weitergeführt, ohne Verweise darauf. Aus mehreren Varianten ist die mutigere geworden, intern **„Sparten-Welt“** genannt: ein atmosphärischer Kopf, darunter Kacheln je Sparte. Der Ton bleibt trotzdem ruhig und vertrauenswürdig. Es geht um Geld und um Versorgung, nicht um Unterhaltung. Bewegung und Animation sind von Anfang an mitgeplant.

Die Reihenfolge auf der Startseite folgt einer klaren Priorität:

1. **Was ist offen?** Eine fällige Rechnung, eine fehlende Ablesung, eine Rückfrage.
2. **Wie ist der Verbrauch?**
3. **Zählerstand melden.**

Abschlag ändern, Umzug melden und Störung melden dürfen leiser werden. Sie verschwinden nicht, die Navigation bietet sie weiter an, aber sie kämpfen nicht um denselben Platz wie die drei wichtigsten Fragen.

### Widgets sind Teaser

Die Kacheln auf dem Dashboard müssen nicht alles zeigen. **Ein Widget ist ein Teaser** und führt zur Detailseite. Es soll neugierig machen, die Verweildauer erhöhen und, so ungewöhnlich das für ein Versorgerportal klingt, Spaß machen. Der Anspruch an Widgets und Diagramme ist trotzdem hoch, und jedes muss dieselbe Liste erfüllen, bevor es als fertig gilt: alle Zustände und Grenzfälle, mobile Fassung, Dunkelmodus, Bewegung. Fehlt eines davon, ist das Widget nicht fertig.

### Aktionen, die keinen Sinn ergeben, gibt es nicht

Eine kleine Regel mit großer Wirkung: **Ergibt eine Aktion im jeweiligen Zustand keinen Sinn, wird sie nicht angezeigt.** Wer gerade keinen Zähler hat, der abgelesen werden muss, sieht keinen Button „Zählerstand melden“ im Kopf. Kein ausgegrauter Button, keine Fehlermeldung nach dem Klick. Die Oberfläche zeigt nur, was gerade möglich ist.

### Hilfe statt FAQ

Ein allgemeiner FAQ-Block war im Gespräch und ist es nicht mehr. Stattdessen gibt es einen **Hilfe-Bereich mit Suche und wenigen Top-Fragen.** Die Begründung ist einfach: Eine lange Liste von Fragen, die sich jemand ausgedacht hat, beantwortet selten die Frage, die man gerade hat. Eine Suche tut es öfter. Und die Top-Fragen sollen nicht aus meinem Kopf kommen, sondern aus dem Kundenservice, der sie täglich hört.

## Zwei Einstiege für jede Aktion

Objektbezogene Aktionen wie Zählerstand, Abschlag, Umzug, Kündigung oder Störung haben im Portal **immer zwei Einstiege.**

- **Generisch:** aus der Navigation oder vom Dashboard. Die Aktion beginnt mit einem Auswahlschritt: Für welchen Vertrag, welchen Zähler?
- **Kontextuell:** aus der Detailansicht eines Vertrags. Die Auswahl ist schon getroffen und wird geerbt. Eine Kontextzeile zeigt, worum es geht, mit einem Verweis „Ändern“.

Der Gedanke dahinter: Menschen kommen aus zwei Richtungen zu derselben Aufgabe. Die eine weiß, was sie tun will, und sucht den Weg. Die andere schaut sich einen Vertrag an und merkt dabei, dass sie etwas tun muss. Beide sollen nicht durch denselben Trichter. Umgesetzt ist das Muster bisher für den Zählerstand. Als feste Regel im Design System festgeschrieben wird es als Nächstes.

## Der Normalfall ist der seltenste Fall

Ein Screen, der nur den Normalfall zeigt, zeigt den Fall, der am wenigsten Arbeit macht. Vor jedem Entwurf gehe ich deshalb eine Checkliste durch, und die längste Rubrik darauf heißt **Zustände**: normal, leer, sehr voll, laden, Fehler, Erfolg. Ist etwas Vorbedingung, kommen der gesperrte und der freigegebene Zustand beide in den Entwurf. Die letzte Aktion eines Formulars wird als gesperrter Button angeteasert, damit man sieht, wohin der Weg führt.

Zwei Grenzfälle haben das Portal stärker geprägt als jeder Normalfall.

**Das Konto ohne Vertrag.** Jemand hat sich registriert, aber noch nichts abgeschlossen, oder der letzte Vertrag ist ausgelaufen. Das Dashboard darf dann nicht leer aussehen wie ein Fehler.

**Die Baugesellschaft mit sehr vielen Verträgen.** Ein Wohnungsunternehmen hat nicht zwei Stromverträge, sondern Hunderte. Für diesen Fall hat die Vertragsübersicht einen **Umschalter zwischen Karten und Liste**, dazu Suche, Filter und Seitenweise. Damit sich gleichartige Verträge überhaupt unterscheiden lassen, tragen Vertragstitel einen Lagezusatz aus dem Abrechnungssystem. „Strom“ hundertmal untereinander ist keine Liste, sondern ein Rätsel.

Aus dem Kundenfeedback kam ein weiterer Fall dazu: Menschen haben Verträge oder Services unter verschiedenen E-Mail-Adressen abgeschlossen und wollen sie **zusammenführen.** Das Portal sieht dafür einen Weg vor. Wie die Identität dabei geprüft wird, klärt der Versorger fachlich, nicht die Gestaltung.

### Geräte, die ausfallen

Eine Frage aus der Checkliste, die ich inzwischen in jedes Projekt mitnehme: **Welche Geräte setzt dieser Entwurf voraus, und was passiert, wenn sie ausfallen?** Ein Ticket fürs Schwimmbad auf dem Handy ist praktisch, bis der Akku leer ist. Eine Ablesung per Kamera ist bequem, bis die Kamera den Zähler im dunklen Keller nicht erkennt. Solche Ersatzwege schlage ich vor, lösungsorientiert und mit Begründung. Ob sie kommen, entscheidet der Auftraggeber. Behauptet wird im Entwurf nichts, was technisch nicht bestätigt ist.

Eine bewusste Grenze gibt es auch: **Zählerstand melden geht nur mit Anmeldung.** Das ist ein Komfortverlust, den ich bewusst in Kauf nehme, damit jede Ablesung eindeutig einem Konto zugeordnet ist.

## Ein Design System mit Regeln

Das Design System lebt vollständig in **Figma-Variablen**. Sie sind die einzige Quelle für Tokens, es gibt keine zweite Liste in einer Tabelle oder einem Dokument. Die Aliasketten laufen über drei Sammlungen, von Rohwerten über semantische Rollen bis zu Komponenten-Tokens, wo eine Komponente sie braucht. **Jeder Token hat eine Beschreibung**, die sagt, wofür er da ist.

Einige Regeln, die das Erscheinungsbild prägen:

- **Karten sind randlos.** Tiefe entsteht über Schatten statt Rahmen. Rahmen gibt es nur dort, wo Barrierefreiheit sie verlangt.
- **Status-Badges sind gefüllt, nicht dezent.** Ein Status, den man suchen muss, ist kein Status.
- **Das Logo ändert sich im Dunkelmodus nicht.** Weiß bleibt Weiß. Der Dunkelmodus wird mobil von Anfang an mitgezeichnet, nicht am Ende nachgezogen.
- **Kein Wert ist hart eingetragen.** Abstände, Radien, Effekte und Farben sind immer an Variablen gebunden. Fehlt ein Token, wird er angelegt.

### Kontrast wird gemessen, nicht übernommen

Die Untergrenze ist **WCAG AA**: 4,5 : 1 für Text, 3 : 1 für Rahmen und Icons. Die Regel dazu ist strenger als die Norm: **Nach jeder Farbänderung werden die Kontrastwerte neu gemessen**, nie aus der Dokumentation übernommen. Eine Doku, die einen alten Wert nennt, ist schlimmer als eine ohne Wert.

Wie nötig das ist, zeigte sich an den Formularfeldern. Die allgemeine Rahmenfarbe des Systems erreicht gegen die Kartenfläche gerade einmal **1,25 : 1**. Für eine dekorative Trennlinie wäre das egal. Ein Eingabefeld, dessen Rand man nicht sieht, ist ein Feld, das man nicht findet. Formularfelder bekommen deshalb eine eigene Rahmenfarbe, die 3 : 1 erreicht.

### Icons nach einer Grammatik

Das bestehende Icon-Set des Versorgers umfasst rund hundert mehrfarbige Icons. Sie werden schrittweise an eine einheitliche Grammatik angeglichen, die der von **Lucide**: 24-px-Raster, 2 px Strichstärke, runde Enden und Ecken, keine Füllung, Farbe aus dem Text. Das klingt nach Kosmetik. Es bedeutet aber, dass jedes Icon im Hell- und Dunkelmodus, in jeder Sparte und in jedem Zustand automatisch die richtige Farbe trägt.

### Was noch offen ist

Ein Design System ist nie fertig, und es wäre unehrlich, das hier anders darzustellen. Offen sind unter anderem semantische Textstile (Seitentitel, Abschnittstitel, Kartentitel, Label, Wert, Bildunterschrift) und **responsive Typografie.** Textstile in Figma kennen keine Modi. Mein Vorschlag ist, die Schriftgrößen an Zahlen-Variablen einer Responsive-Sammlung zu binden, mit Richtwerten wie 44, 34 und 28 px für die größte Stufe. Umgesetzt und dokumentiert ist das noch nicht.

## Ordnung auf der Arbeitsfläche

Eine Figma-Datei, aus der jemand ohne Rückfrage bauen soll, muss aufgeräumt sein. Nicht ungefähr, sondern nach Regeln.

**Der Steckbrief.** Über jedem Screen liegt eine Karte mit Name, Zweck, Status und den Entscheidungen, die ihn geprägt haben. Man versteht damit, was ein Screen ist, wozu er da ist, wie weit er ist und warum er so aussieht, ohne ihn zu öffnen.

**Das Raster der Arbeitsfläche.** Sections haben 80 px Innenabstand, der Steckbrief sitzt 80 px über seinem Screen, zwischen Sections liegen immer 160 px. Screens überlagern sich nie. Vor dem Anlegen wird freier Platz berechnet, danach wird die ganze Section auf Überlappungen geprüft und an ihren Inhalt angepasst. Große Sections sind in Untersections gegliedert, mit Überschriften, die auch beim Herauszoomen lesbar bleiben.

**Auto Layout statt Abstandshalter.** Abstand entsteht nur durch Auto Layout nach dem Flexbox-Modell, also über Abstand zwischen Elementen, Innenabstand und Verteilung. Nie durch leere Frames.

**Nichts wird gelöscht.** Abgeschlossene Testseiten bekommen ein Häkchen im Namen und einen Status auf ihrer Karte, und es ist dokumentiert, welche ihrer Ideen schon umgesetzt sind. Was nach Altlast aussieht, wird im Zweifel ausgeblendet, nicht entfernt.

**„Ready for dev“ als Status.** Sections und Frames, die fertig sind, tragen Figmas Markierung dafür. Was fertig ist, sieht man, ohne es zu öffnen.

Dazu kommt eine Kleinigkeit, die erst beim Export auffällt: Schrägstriche in Layer- und Section-Namen werden durch Minuszeichen ersetzt, weil sie sonst als Ordnerstruktur interpretiert werden.

## Jede Entscheidung, zwei Begründungen

Die Regel, die meine Arbeit in diesem Projekt am stärksten verändert hat: **Jeder Vorschlag wird doppelt begründet.** Einmal mit dem Nutzen für die Menschen, die das Portal benutzen. Einmal mit dem, was er für das Unternehmen bedeutet.

Ein Beispiel: Der Umschalter zwischen Karten und Liste in der Vertragsübersicht hilft der Baugesellschaft, ihre Verträge zu finden. Für den Versorger heißt er weniger Anrufe beim Kundenservice von genau den Kunden, die die meisten Verträge haben. Erst beide Sätze zusammen sind eine Begründung, die in einer Abstimmung trägt.

Dazu gehört eine zweite Regel: **Vor einer Frage an den Auftraggeber steht ein eigener Vorschlag.** „Wie wollt ihr das haben?“ ist eine Frage, die Arbeit zurückgibt. „Ich schlage das vor, aus diesen zwei Gründen, passt das?“ ist eine Frage, die Arbeit abnimmt.

Alle Entscheidungen landen in einem **Entscheidungslog**: Datum, Entscheidung, Begründung für Nutzer und Unternehmen. Ausführlich in der Figma-Datei, knapp in einer Liste. Dort steht auch, was noch offen ist und wer es entscheidet.

### Vorschlagen, nicht festlegen

Ich übergebe am Ende eine **Funktionsliste** des Portals an die Entwicklung. Daraus entstehen Tasks, Grooming, Sprints und Meilensteine. Die Liste enthält einen Vorschlag, welche Funktion in welche Version gehört, und einen Mindestumfang, der in jedem Fall dabei sein muss. Was tatsächlich in die erste Version kommt, entscheidet der Auftraggeber. Diese Trennung ist mir wichtig: Gestaltung kann Reihenfolgen begründen, aber sie kennt nicht alle Zwänge eines Unternehmens.

## Dokumentation, die mitläuft

Die Regel dazu ist kurz: **Dokumentation wird sofort mitgemacht, nie nachgeholt.** Sie hat zwei Ebenen.

1. **Beschreibungen direkt am Figma-Objekt.** Jeder Token, jede Komponente, jede Variante beschreibt sich selbst. Das ist die Quelle.
2. **Eine generierte Referenzdatei.** Ein Skript liest die Figma-Datei aus und erzeugt daraus ein Markdown-Dokument mit allen Tokens, Komponenten und Regeln. Es ist so geschrieben, dass ein Mensch es lesen kann und eine KI es versteht.

Die zweite Ebene ist der Grund, warum die erste so wichtig ist. Eine KI, die beim Umsetzen hilft, liest nicht die Arbeitsfläche, sie liest Text. Wenn die Beschreibung am Objekt fehlt, fehlt sie in der Referenz, und dann rät die KI. Auslöser für ein Update sind klar festgelegt: ein neuer oder geänderter Token, eine neue Komponente oder Eigenschaft, geänderte Farbwerte, ein erledigter Punkt aus der Liste der bekannten Schwächen.

Beim Auslesen gab es eine Stolperfalle, die man kennen sollte: Manche Tokens sind keine einfachen Aliase, sondern Ausdrücke, etwa eine Farbe mit eigener Deckkraft. Sie lösen sich nicht wie ein Alias auf, und ein naives Skript gibt für sie schlicht nichts aus.

## Aus der Doku wird ein Produkt

Am Ende des Projekts soll der Versorger mehr bekommen als eine Figma-Datei: eine **Webseite, die die Fragen der Mitarbeitenden zum Produkt beantwortet.** Was kann das Portal? Warum ist die Navigation oben? Welche Farbe hat die Sparte Wasser, und warum? Diese Seite ist inzwischen weitgehend gebaut, und sie ist etwas Größeres geworden als geplant.

Technisch ist sie eine statische Seite mit **Astro**, aufgebaut auf Starlight und vollständig umgestylt, in der Gestaltung dieser Webseite plus einer Akzentfarbe des Kunden. Sie enthält die Screens aus Figma, eine filterbare Liste der Entscheidungen und Funktionen, und das Design System mit rund 280 Tokens und 58 Komponenten samt Bildern. Das Kundenportal und ein internes Werkzeug für die Mitarbeitenden des Versorgers, das dasselbe Design System nutzt, stehen in einer gemeinsamen Doku, mit Bereichen und Mustern als getrennten Ebenen und einem Glossar, das Fachbegriffe direkt im Text erklärt.

Geprüft habe ich sie wie ein Produkt: **0 Verstöße** gegen WCAG 2.2 AA laut axe auf 35 Seiten, hell und dunkel. Lighthouse-Werte zwischen 97 und 100 für Performance, 100 für den Rest. Ein Test mit einem Screenreader steht noch aus.

### Ein Werkzeug für die nächste Doku

Beim Bauen wurde schnell klar, dass fast nichts an dieser Seite projektspezifisch ist. Projektspezifisch sind eine Konfigurationsdatei, die Inhalte, das Logo und die Bilder aus Figma. Alles andere ist allgemein. Also habe ich es herausgelöst: **ein eigenes Paket mit den Komponenten, Stilen und Figma-Skripten, und eine Kommandozeile**, die Fragen stellt (Kunde, Produkte, Akzentfarbe, Sprache, Abschnitte, Figma-Datei), daraus die Konfiguration schreibt und fehlende Dateien anlegt. Sie überschreibt nie Inhalte und nimmt bestehende Antworten als Vorgabe, wenn man sie erneut startet.

Mit einer zweiten Test-Doku habe ich geprüft, dass das wirklich trägt. Das Ziel ist ein Werkzeug, mit dem ich für jedes neue Projekt, jedes Produkt und jeden Kunden in kurzer Zeit eine Dokumentation aufsetzen kann, auch für Kunden mit mehreren Produkten. Dieses Projekt ist der erste Anwendungsfall, nicht der einzige.

## Gebaut mit KI

Wie bei [Teller](/projects/teller) arbeite ich auch hier eng mit **Claude** zusammen, allerdings mit einem anderen Schwerpunkt. Bei Teller ging es vor allem um Code. Hier geht es vor allem um Figma: Über die Figma-Schnittstelle legt Claude Variablen an, baut Komponenten, ordnet Sections, schreibt Steckbriefe und Beschreibungen. Ich gestalte, prüfe, kommentiere und entscheide. Die Doku-Webseite ist mit Claude Code entstanden.

Was das Ganze trägt, sind wieder **Regeln statt Einzelanweisungen.** Das Raster der Arbeitsfläche, die Checkliste vor jedem Screen, die Pflicht zur doppelten Begründung, die Regel, nichts zu löschen: Das alles steht in Projekt-Notizen, die jede neue Sitzung liest. Eine Regel, die einmal aufgeschrieben ist, muss ich nicht hundertmal wiederholen.

Zwei Erfahrungen nehme ich daraus mit. Erstens: **Eine KI räumt nicht von selbst auf.** Überlappende Screens, Abstände aus leeren Frames, hart eingetragene Werte, all das passiert, wenn es nicht verboten ist. Deshalb sind die Regeln zur Arbeitsfläche so streng und so konkret: Was als Zahl dasteht, lässt sich prüfen. Zweitens: **Dokumentation für eine KI ist auch Dokumentation für Menschen.** Was die KI braucht, um den Entwickler zu unterstützen, braucht auch ein neuer Mensch im Team: kurze, eindeutige Beschreibungen direkt am Objekt.

## Was ich mitnehme

- **Ein Portal wird für die Sparten gebaut, die noch nicht da sind.** Die Regel „sechs und mehr“ hat mehr Entscheidungen geprägt als jede einzelne Sparte.
- **Der Grenzfall ist der Entwurf.** Das leere Konto und die Baugesellschaft haben die Vertragsübersicht stärker bestimmt als der Haushalt mit einem Stromvertrag.
- **Entscheidungen brauchen ein Verfallsdatum.** Die Navigation oben gilt, bis eine von drei Bedingungen eintritt. Das macht die Entscheidung nicht schwächer, sondern verhandelbar.
- **Zwei Begründungen sind besser als eine.** Nutzen für Menschen und Nutzen für das Unternehmen. Erst zusammen überzeugen sie.
- **Ordnung ist eine Lieferung.** Eine aufgeräumte Datei ist nicht Fleiß, sondern der Unterschied zwischen einem Entwurf und einer Vorlage, nach der jemand bauen kann.

## Was als Nächstes kommt

Die Screens der sechs Bereiche werden Abschnitt für Abschnitt an die gewählte Startseiten-Richtung und alle Entscheidungen angepasst, jeweils für Desktop und Mobil, mit möglichst vielen Zuständen. Dazu kommen das Festschreiben des Musters „zwei Einstiege“ im Design System, die responsive Typografie und ein Chatbot, der später gestaltet und in die Screens integriert wird.

Die Doku-Webseite geht nach einer fachlichen Abstimmung des Glossars in die Übergabe. Das Werkzeug dahinter bekommt ein eigenes Repository und, wenn alles gut geht, einen Platz auf npm. Darüber schreibe ich, wenn es so weit ist.
