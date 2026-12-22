---
title: "Kundenportal — gebaut für Sparten, die es noch nicht gibt"
description: "Strom, Wasser, Bus und Schwimmbad in einem Konto: wie ich für einen regionalen Versorger ein Kundenportal gestalte, das mit jeder neuen Sparte mitwächst. Mit Figma-Variablen in drei Aliasketten, einer Rahmenfarbe mit nur 1,25 : 1 Kontrast, bei der Eingabefelder fast mit dem Hintergrund verschmelzen, und einer Projekt-Doku, die am Ende ihre eigene Kommandozeile bekam."
date: 2026-12-09
area: "Für Unternehmen"
pinned: 2
tags: ["Design Systems", "UX Design", "Accessibility", "Figma", "Dokumentation", "KI"]
featured: false
---

## Warum man das Portal seines Versorgers nur einmal im Jahr öffnet

Ein Brief kommt. Zählerstand bitte bis Ende des Monats. Also meldet man sich im Kundenportal an, sucht das Formular, findet eine Liste von Lieferstellen, wählt die richtige und tippt eine Zahl ein. Tab zu. Bis zum nächsten Jahr.

Das Portal tut, was es muss. Mehr nicht. Und genau das ist das Problem.

Derzeit gestalte ich für einen regionalen Versorger ein neues Kundenportal. **Kein Umbau des alten, sondern ein neues Produkt.** Strom, Gas und Wasser sind der Anfang. Danach kommen Sparten, die man bei einem Versorger nicht erwartet: Tickets fürs Schwimmbad, Bus, Parken, Mobilität, Internet. Heute drei Sparten, morgen acht. Das Portal muss beides können.

Kurzer Einschub in eigener Sache. Auf dieser Seite steht ein Beitrag mit dem Titel [Warum diese Seite keine Screenshots meiner Designs zeigt](/blog/keine-screenshots-portfolio). Bei [Teller](/projects/teller) habe ich genau diese Regel gebrochen. Gründlich. Zehn Bilder. Aus Gründen. Hier halte ich mich wieder dran, und diesmal nimmt mir das Projekt die Entscheidung ab: Es läuft noch und steht unter Vertraulichkeit. Also keine Screenshots, kein Name, keine echten Daten. Das Spannende sind hier ohnehin nicht die Screens, sondern die Regeln dahinter. Und Regeln zeige ich lieber in Worten.

Drei Fragen ziehen sich durch diesen Text:

- Wie gestaltet man ein Portal für Sparten, die es noch gar nicht gibt?
- Wie sieht eine Figma-Datei aus, nach der jemand ohne eine einzige Rückfrage bauen kann?
- Und wie wird aus der Doku eines Projekts ein Werkzeug für alle weiteren?

Die Antworten kommen in dieser Reihenfolge. Was ich daraus mitnehme, steht am Ende.

## Geliefert wird keine Präsentation, sondern eine Bauanleitung

Die wichtigste Entscheidung fiel ganz am Anfang: **Das Produkt ist die Figma-Datei. Die ganze.** Kein Satz hübscher Screens fürs nächste Meeting. Kein Klickdummy. Eine Datei, aus der jemand das Portal bauen kann, ohne mich anzurufen.

Dieser Jemand ist ein Entwickler. Und die KI, mit der er arbeitet. Beide müssen jederzeit aus der Datei lesen können, was zu tun ist und warum. Daraus folgt fast alles in diesem Text: Jede Entscheidung steht in der Datei. Jeder Token hat eine Beschreibung. Jeder Screen trägt eine Karte, die sagt, wozu er da ist. Eine Datei, die nur der Designer versteht, ist nicht fertig. Sie ist ein Entwurf.

### Warum das Design System auf shadcn steht

Das Design System dazu habe ich selbst aufgebaut. Und die erste Entscheidung war gleich die wichtigste: **Basis ist shadcn/ui, also genau das, was auch die Entwicklung nutzt.** Das ist kein Zufall. Das ist Absicht.

Der klassische Weg sieht anders aus. Design baut in Figma eine schöne Komponentenbibliothek, die Entwicklung baut im Code eine zweite. Beide heißen ähnlich, sehen ähnlich aus und weichen mit jedem Sprint ein bisschen weiter voneinander ab. Am Ende übersetzt jemand ständig zwischen zwei Welten. Meistens der Entwickler. Meistens schlecht gelaunt.

Ich drehe das um. Ich gestalte nicht für den Code, ich gestalte **in der Sprache des Codes**:

1. **Gleiche Bausteine.** Jede Komponente in Figma hat ihr Gegenstück in shadcn. Ein Button in der Datei ist ein Button im Code, kein Bild davon.
2. **Gleiche Namen.** Die Tokens heißen so, wie shadcn sie im Code nennt, etwa `primary` oder `border`. Wer die Datei öffnet, muss nichts nachschlagen.
3. **Eine Quelle.** Alle Werte leben als Figma-Variablen. Keine zweite Liste in einer Tabelle, kein Token-PDF.
4. **Erweitern statt abweichen.** Wo shadcn nicht reicht, etwa bei den Farbmodi für jede Sparte, wächst das System. Neues entsteht im System, nie daneben.

Das Ergebnis: Die Übergabe ist keine Übersetzung mehr, sondern ein Abgleich. Der Entwickler sieht in Figma dieselben Bausteine, die er im Code schon hat. Und die KI, mit der er arbeitet, auch.

Klingt nach weniger Freiheit für das Design. Ist es nicht. Die Freiheit liegt woanders: in den Regeln, die ich auf dieses Fundament setze. Wie streng die sind, zeigt ein einzelner Kontrastwert von 1,25 : 1. Dazu später mehr.

## Ein Konto, alle Verträge: warum es keinen Vertrags-Switcher gibt

Die meisten Versorgerportale bilden ihr Abrechnungssystem ab. Kundenkonto, darunter Verträge, darunter Lieferstellen. Wer zwei Verträge hat, springt zwischen ihnen hin und her wie zwischen zwei Mandanten. Für das Unternehmen ist das logisch. Für den Menschen, der nur wissen will, ob noch etwas offen ist, ist es eine Hürde.

Also habe ich das umgedreht: **Das Portal ist vollständig aggregiert.** Keine Kundenkonto-Ebene. Kein Vertrags-Switcher. Alles, was jemand beim Versorger hat, steht zusammen und lässt sich nach Sparte filtern. Sechs Bereiche, mehr braucht es nicht:

1. **Dashboard**
2. **Verbrauch & Zählerstände**
3. **Verträge & Tarife**
4. **Rechnungen & Abschläge**
5. **Dokumente**
6. **Mein Konto**

Der letzte Bereich hieß früher „Service & Stammdaten“. Korrekt. Und trotzdem weiß niemand, was ihn dort erwartet. „Mein Konto“ ist weniger präzise und sofort klar. Dort stehen jetzt auch die Verträge statt der alten Lieferstellen-Liste. Eine Lieferstelle gehört zu einem Vertrag und wird dort geändert. Nicht in einer eigenen Liste.

### Eine Navigation mit eingebautem Verfallsdatum

Eine Seitenleiste lag nahe. Jedes Dashboard hat eine. Genau deshalb habe ich sie mir genauer angeschaut und mich dagegen entschieden: Die Hauptnavigation ist eine **Leiste oben**, mobil ein Menü-Button mit Vollbild-Menü. Die Gründe: Ein Versorgerportal besucht man selten und kurz. Sechs Bereiche passen sichtbar in eine Leiste. Der Kopf der Startseite bekommt die volle Breite. Und Sparten sind keine Navigation, sondern Tabs und Filter.

Das Interessante ist aber nicht die Entscheidung. Es ist, dass sie **ihr eigenes Verfallsdatum mitbringt**: mehr als sieben Bereiche, echte Untermenüs oder tägliche Nutzung. Tritt eins davon ein, wird neu entschieden. Und damit das dann nicht weh tut, liegt die komplette Seitenhülle als eine Komponente mit Slots für Kopf und Inhalt vor. Ein neues Layout betrifft genau diese eine Komponente. Nicht sechzig Screens.

## Heute drei Sparten, morgen acht: ein Layout, das mitwächst

Der einfachste Weg, ein Portal für drei Sparten zu gestalten: es für drei Sparten gestalten. Drei Kacheln, drei Farben, fertig. Das hält genau bis zur vierten Sparte.

Deshalb gilt von Anfang an: **Jedes Layout muss mit sechs und mehr Sparten funktionieren.** Bad, Mobilität, Bus, Parken und Internet denke ich jetzt schon mit, auch wenn noch keine davon gezeichnet ist.

Das hat Folgen:

- **Sparten sind Filter, keine Orte.** Man wechselt nicht in die Sparte Wasser. Man filtert nach Wasser. Die Navigation bleibt stabil, egal wie viele Sparten noch kommen.
- **Das Diagramm auf dem Dashboard zeigt eine Sparte**, mit Umschalter. Sechs Linien in einem Diagramm liest niemand.
- **Jede Sparte bekommt einen eigenen Farbmodus** im Design System. Neue Sparten dürfen vorhandene Farben nutzen oder neue anlegen. Aber immer als Modus, nie als Ausnahme.

Die Leitfarbe des Diagramms ist das Grün der Marke. Das ist mehr als Markentreue. Bei einem Energieversorger, für den Ökostrom ein Thema ist, wird Grün auf einer Verbrauchskurve zu einer kleinen Aussage. Die finalen Diagrammfarben stimme ich trotzdem noch mit dem Auftraggeber ab.

## Die Startseite beantwortet zuerst eine Frage: Was ist offen?

Für die Startseite habe ich bei null angefangen. Eine frühere Richtung habe ich bewusst liegen lassen, ohne Verweise darauf. Gewonnen hat die mutigste von mehreren Varianten, intern **„Sparten-Welt“**: ein atmosphärischer Kopf, darunter Kacheln je Sparte. Der Ton bleibt trotzdem ruhig und vertrauenswürdig. Es geht um Geld und um Versorgung, nicht um Entertainment. Bewegung und Animation sind von Tag eins an mitgedacht.

Die Reihenfolge auf der Startseite ist eine klare Ansage:

1. **Was ist offen?** Eine fällige Rechnung, eine fehlende Ablesung, eine Rückfrage.
2. **Wie ist der Verbrauch?**
3. **Zählerstand melden.**

Abschlag ändern, Umzug melden, Störung melden: alles da, aber leiser. Die Navigation bietet es weiter an. Es kämpft nur nicht mehr um denselben Platz wie die drei wichtigsten Fragen.

### Widgets machen neugierig, statt alles zu zeigen

Ein Widget auf dem Dashboard muss nicht alles zeigen. **Ein Widget ist ein Teaser.** Es führt zur Detailseite. Es soll neugierig machen, die Verweildauer erhöhen und, ja, Spaß machen. Auch in einem Versorgerportal. Der Anspruch ist trotzdem hoch. Jedes Widget muss dieselbe Liste erfüllen: alle Zustände und Grenzfälle, mobile Fassung, Dunkelmodus, Bewegung. Fehlt eins davon, ist es nicht fertig.

### Was gerade nicht geht, wird gar nicht erst angezeigt

Kleine Regel, große Wirkung: **Ergibt eine Aktion im jeweiligen Zustand keinen Sinn, wird sie nicht angezeigt.** Wer gerade keinen Zähler ablesen muss, sieht keinen Button „Zählerstand melden“. Kein ausgegrauter Button. Keine Fehlermeldung nach dem Klick. Die Oberfläche zeigt, was gerade möglich ist. Sonst nichts.

### Suche statt FAQ: Antworten, die der Kundenservice kennt

Ein FAQ-Block stand zur Diskussion. Er ist raus. Stattdessen gibt es einen **Hilfe-Bereich mit Suche und wenigen Top-Fragen.** Eine lange Liste von Fragen, die sich jemand am Schreibtisch ausgedacht hat, beantwortet selten die Frage, die man gerade hat. Eine Suche schon eher. Und die Top-Fragen kommen nicht aus meinem Kopf, sondern aus dem Kundenservice, der sie jeden Tag hört.

## Zwei Wege zur selben Aufgabe

Aktionen, die sich auf einen Vertrag oder Zähler beziehen, haben im Portal **immer zwei Einstiege.** Das gilt für Zählerstand, Abschlag, Umzug, Kündigung und Störung.

- **Generisch:** aus der Navigation oder vom Dashboard. Die Aktion startet mit einer Auswahl: Welcher Vertrag, welcher Zähler?
- **Kontextuell:** aus der Detailansicht eines Vertrags. Die Auswahl ist schon getroffen und wird übernommen. Eine Kontextzeile zeigt, worum es geht, mit einem Link „Ändern“.

Der Gedanke: Menschen kommen aus zwei Richtungen zur selben Aufgabe. Die einen wissen, was sie tun wollen, und suchen den Weg. Die anderen schauen sich einen Vertrag an und merken dabei, dass sie etwas tun müssen. Beide in denselben Trichter zu schicken, wäre bequem für mich. Nicht für sie. Umgesetzt ist das bisher für den Zählerstand. Als feste Regel im Design System kommt es als Nächstes.

## Null Verträge, hundert Verträge: Grenzfälle formen das Portal

Ein Screen, der nur den Normalfall zeigt, zeigt den Fall, der am wenigsten Arbeit macht. Das ist bequem. Es ist nur kein Design.

Vor jedem Entwurf gehe ich deshalb eine Checkliste durch. Die längste Rubrik darauf heißt **Zustände**: normal, leer, sehr voll, laden, Fehler, Erfolg. Ist etwas Vorbedingung, kommen der gesperrte und der freigegebene Zustand beide in den Entwurf. Die letzte Aktion eines Formulars zeige ich als gesperrten Button. So sieht man von Anfang an, wohin der Weg führt.

Zwei Grenzfälle haben das Portal stärker geprägt als jeder Normalfall.

**Das Konto ohne Vertrag.** Jemand hat sich registriert, aber noch nichts abgeschlossen. Oder der letzte Vertrag ist ausgelaufen. Das Dashboard darf dann nicht leer aussehen wie ein Fehler.

**Die Baugesellschaft mit Hunderten Verträgen.** Ein Wohnungsunternehmen hat nicht zwei Stromverträge. Es hat Hunderte. Dafür hat die Vertragsübersicht einen **Umschalter zwischen Karten und Liste**, dazu Suche, Filter und Seitenweise. Und damit sich gleichartige Verträge überhaupt unterscheiden lassen, tragen Vertragstitel einen Lagezusatz aus dem Abrechnungssystem. Hundertmal „Strom“ untereinander ist keine Liste. Das ist ein Rätsel.

Aus dem Kundenfeedback kam noch ein Fall dazu: Menschen haben Verträge unter verschiedenen E-Mail-Adressen abgeschlossen und wollen sie **zusammenführen.** Das Portal sieht dafür einen Weg vor. Wie die Identität dabei geprüft wird, klärt der Versorger fachlich. Nicht die Gestaltung.

### Und wenn der Akku leer ist?

Eine Frage aus der Checkliste nehme ich inzwischen in jedes Projekt mit: **Welche Geräte setzt dieser Entwurf voraus, und was passiert, wenn sie ausfallen?** Ein Schwimmbad-Ticket auf dem Handy ist praktisch. Bis der Akku leer ist. Eine Ablesung per Kamera ist bequem. Bis die Kamera den Zähler im dunklen Keller nicht erkennt. Ersatzwege dafür schlage ich vor, mit Begründung. Ob sie kommen, entscheidet der Auftraggeber. Und im Entwurf steht nichts, was technisch nicht bestätigt ist.

Eine Grenze ziehe ich bewusst: **Zählerstand melden geht nur mit Anmeldung.** Das kostet Komfort. Dafür ist jede Ablesung eindeutig einem Konto zugeordnet.

## Ein Design System, in dem jeder Wert eine Quelle hat

Das Design System lebt komplett in **Figma-Variablen**. Sie sind die einzige Quelle für Tokens. Keine zweite Liste in einer Tabelle, kein Token-Dokument nebenher. Die Aliasketten laufen über drei Sammlungen: von Rohwerten über semantische Rollen bis zu Komponenten-Tokens, wo eine Komponente sie braucht. Und **jeder Token hat eine Beschreibung**, die sagt, wofür er da ist.

Ein paar Regeln, die man dem Portal ansieht:

- **Karten sind randlos.** Tiefe kommt über Schatten, nicht über Rahmen. Rahmen gibt es nur da, wo Barrierefreiheit sie verlangt.
- **Status-Badges sind gefüllt.** Nicht dezent. Ein Status, den man suchen muss, ist kein Status.
- **Das Logo bleibt im Dunkelmodus, wie es ist.** Weiß bleibt Weiß. Den Dunkelmodus zeichne ich mobil von Anfang an mit, statt ihn am Ende nachzuziehen.
- **Kein Wert ist hart eingetragen.** Abstände, Radien, Effekte, Farben: alles an Variablen gebunden. Fehlt ein Token, lege ich ihn an.

### 1,25 : 1: ein Rahmen, den man kaum sieht

Die Untergrenze ist **WCAG AA**: 4,5 : 1 für Text, 3 : 1 für Rahmen und Icons. Meine Regel dazu ist strenger als die Norm: **Nach jeder Farbänderung wird der Kontrast neu gemessen.** Nie aus der Doku abgeschrieben. Eine Doku mit einem veralteten Wert ist schlimmer als eine ohne.

Wie nötig das ist, haben die Formularfelder gezeigt. Die allgemeine Rahmenfarbe des Systems kommt gegen die Kartenfläche auf gerade mal **1,25 : 1**. Für eine Trennlinie egal. Für ein Eingabefeld fatal. Ein Feld, dessen Rand man nicht sieht, findet man nicht. Formularfelder bekommen deshalb eine eigene Rahmenfarbe, die 3 : 1 schafft. Die steht als Nächstes auf der Liste.

### Hundert Icons, eine Grammatik

Das bestehende Icon-Set des Versorgers hat rund hundert mehrfarbige Icons. Ich gleiche sie Schritt für Schritt an eine Grammatik an, die von **Lucide**: 24-px-Raster, 2 px Strich, runde Enden und Ecken, keine Füllung, Farbe aus dem Text. Klingt nach Kosmetik. Ist es nicht. Damit trägt jedes Icon im Hell- und Dunkelmodus, in jeder Sparte und in jedem Zustand automatisch die richtige Farbe.

### Was im Design System noch fehlt

Ein Design System ist nie fertig. Alles andere zu behaupten wäre gelogen. Offen sind unter anderem semantische Textstile (Seitentitel, Abschnittstitel, Kartentitel, Label, Wert, Bildunterschrift) und **responsive Typografie.** Textstile in Figma kennen keine Modi. Mein Vorschlag: Schriftgrößen an Zahlen-Variablen einer Responsive-Sammlung binden, mit Richtwerten wie 44, 34 und 28 px für die größte Stufe. Umgesetzt und dokumentiert ist das noch nicht.

## Fünf Regeln, die eine Figma-Datei baubar machen

Eine Figma-Datei, aus der jemand ohne Rückfrage bauen soll, muss aufgeräumt sein. Nicht so ungefähr. Nach Regeln.

**1. Der Steckbrief.** Über jedem Screen liegt eine Karte: Name, Zweck, Status und die Entscheidungen, die ihn geprägt haben. Man versteht, was ein Screen ist, wozu er da ist, wie weit er ist und warum er so aussieht. Ohne ihn zu öffnen.

**2. Ein Raster für die Arbeitsfläche.** Sections haben 80 px Innenabstand. Der Steckbrief sitzt 80 px über seinem Screen. Zwischen Sections liegen immer 160 px. Screens überlagern sich nie. Vor dem Anlegen wird freier Platz berechnet, danach die ganze Section auf Überlappungen geprüft und an ihren Inhalt angepasst. Große Sections haben Untersections mit Überschriften, die man auch rausgezoomt noch lesen kann.

**3. Auto Layout statt Abstandshalter.** Abstand entsteht nur über Auto Layout nach dem Flexbox-Modell. Nie über leere Frames.

**4. Nichts wird gelöscht.** Abgeschlossene Testseiten bekommen ein Häkchen im Namen und einen Status auf ihrer Karte. Dokumentiert ist auch, welche ihrer Ideen schon umgesetzt sind. Was nach Altlast aussieht, wird im Zweifel ausgeblendet. Nicht entfernt.

**5. „Ready for dev“ als Status.** Was fertig ist, trägt Figmas Markierung dafür. Man sieht es, ohne es zu öffnen.

Und ein Detail, das erst beim Export auffällt: Schrägstriche in Layer- und Section-Namen ersetze ich durch Minuszeichen. Sonst macht der Export Ordner daraus.

## Jeder Vorschlag braucht zwei Gründe

Diese Regel hat meine Arbeit in dem Projekt am stärksten verändert: **Jeder Vorschlag wird doppelt begründet.** Einmal mit dem Nutzen für die Menschen, die das Portal benutzen. Einmal mit dem, was er für das Unternehmen bedeutet.

Ein Beispiel: Der Umschalter zwischen Karten und Liste hilft der Baugesellschaft, ihre Verträge zu finden. Für den Versorger heißt er weniger Anrufe beim Kundenservice, und zwar von genau den Kunden mit den meisten Verträgen. Erst beide Sätze zusammen sind eine Begründung, die in einer Abstimmung trägt.

Dazu kommt Regel zwei: **Vor jeder Frage an den Auftraggeber steht ein eigener Vorschlag.** „Wie wollt ihr das haben?“ gibt Arbeit zurück. „Ich schlage das vor, aus diesen zwei Gründen. Passt das?“ nimmt Arbeit ab.

Alles landet in einem **Entscheidungslog**: Datum, Entscheidung, Begründung für Nutzer und Unternehmen. Ausführlich in der Figma-Datei, knapp in einer Liste. Dort steht auch, was noch offen ist und wer es entscheidet.

### Ich schlage vor, der Auftraggeber entscheidet

Am Ende übergebe ich eine **Funktionsliste** an die Entwicklung. Daraus werden Tasks, Grooming, Sprints und Meilensteine. Die Liste enthält einen Vorschlag, welche Funktion in welche Version gehört, und einen Mindestumfang, der auf jeden Fall dabei sein muss. Was wirklich in Version 1 kommt, entscheidet der Auftraggeber. Diese Trennung ist mir wichtig. Gestaltung kann Reihenfolgen begründen. Sie kennt aber nicht jeden Zwang eines Unternehmens.

## Dokumentation, die nie nachgeholt werden muss

Die Regel ist kurz: **Dokumentation passiert sofort. Nie hinterher.** Sie hat zwei Ebenen.

1. **Beschreibungen direkt am Figma-Objekt.** Jeder Token, jede Komponente, jede Variante beschreibt sich selbst. Das ist die Quelle.
2. **Eine generierte Referenzdatei.** Ein Skript liest die Figma-Datei aus und macht daraus ein Markdown-Dokument mit allen Tokens, Komponenten und Regeln. Lesbar für Menschen, verständlich für eine KI.

Die zweite Ebene ist der Grund, warum die erste so wichtig ist. Eine KI, die beim Umsetzen hilft, liest nicht die Arbeitsfläche. Sie liest Text. Fehlt die Beschreibung am Objekt, fehlt sie in der Referenz. Und dann rät die KI. Wann die Referenz neu erzeugt wird, ist festgelegt: neuer oder geänderter Token, neue Komponente oder Eigenschaft, geänderte Farbwerte, ein erledigter Punkt aus der Liste der bekannten Schwächen.

Eine Stolperfalle beim Auslesen sollte man kennen: Manche Tokens sind keine einfachen Aliase, sondern Ausdrücke, zum Beispiel eine Farbe mit eigener Deckkraft. Die lösen sich nicht wie ein Alias auf. Ein naives Skript gibt für sie einfach nichts aus.

## Wie aus einer Projekt-Doku ein eigenes Werkzeug wurde

Am Ende soll der Versorger mehr bekommen als eine Figma-Datei. Nämlich eine **Webseite, die die Fragen der Mitarbeitenden zum Produkt beantwortet.** Was kann das Portal? Warum ist die Navigation oben? Welche Farbe hat die Sparte Wasser, und warum? Diese Seite ist inzwischen weitgehend gebaut. Und sie ist größer geworden als geplant.

Technisch ist sie eine statische Seite mit **Astro**, auf Basis von Starlight und komplett umgestylt: im Look dieser Webseite plus einer Akzentfarbe des Kunden. Drin sind die Screens aus Figma, eine filterbare Liste der Entscheidungen und Funktionen und das Design System mit rund 280 Tokens und 58 Komponenten samt Bildern. Das Kundenportal und ein internes Werkzeug für die Mitarbeitenden, das dasselbe Design System nutzt, stehen in einer gemeinsamen Doku. Bereiche und Muster sind getrennte Ebenen. Fachbegriffe erklärt ein Glossar direkt im Text.

Geprüft habe ich sie wie ein Produkt: **0 Verstöße** gegen WCAG 2.2 AA laut axe, auf 35 Seiten, hell und dunkel. Lighthouse zwischen 97 und 100 für Performance, 100 für den Rest. Ein Test mit Screenreader steht noch aus.

### Die nächste Doku in ein paar Fragen

Beim Bauen wurde schnell klar: Fast nichts an dieser Seite ist projektspezifisch. Eine Konfigurationsdatei, die Inhalte, das Logo und die Bilder aus Figma. Das war's. Alles andere ist allgemein. Also habe ich es rausgelöst: **ein eigenes Paket mit Komponenten, Stilen und Figma-Skripten, plus eine Kommandozeile.** Die stellt Fragen (Kunde, Produkte, Akzentfarbe, Sprache, Abschnitte, Figma-Datei), schreibt daraus die Konfiguration und legt fehlende Dateien an. Sie überschreibt nie Inhalte und merkt sich bestehende Antworten als Vorgabe.

Eine zweite Test-Doku hat gezeigt, dass das trägt. Das Ziel: ein Werkzeug, mit dem ich für jedes neue Projekt, jedes Produkt und jeden Kunden in kurzer Zeit eine Dokumentation aufsetze. Auch für Kunden mit mehreren Produkten. Dieses Projekt ist der erste Anwendungsfall. Nicht der letzte.

## Wie ich mit KI in Figma arbeite

Wie bei [Teller](/projects/teller) arbeite ich auch hier eng mit **Claude** zusammen. Nur mit anderem Schwerpunkt. Bei Teller ging es vor allem um Code. Hier geht es vor allem um Figma. Über die Figma-Schnittstelle legt Claude Variablen an, baut Komponenten, räumt Sections auf, schreibt Steckbriefe und Beschreibungen. Ich gestalte, prüfe, kommentiere und entscheide. Die Doku-Webseite ist mit Claude Code entstanden.

Was das Ganze zusammenhält, sind wieder **Regeln statt Einzelanweisungen.** Das Raster der Arbeitsfläche, die Checkliste vor jedem Screen, die doppelte Begründung, nichts löschen: Das alles steht in Projekt-Notizen, die jede neue Sitzung liest. Eine Regel, die einmal aufgeschrieben ist, muss ich nicht hundertmal wiederholen.

Zwei Dinge nehme ich daraus mit.

Erstens: **Eine KI räumt nicht von selbst auf.** Überlappende Screens, Abstände aus leeren Frames, hart eingetragene Werte. All das passiert, wenn es nicht verboten ist. Deshalb sind die Regeln für die Arbeitsfläche so streng und so konkret. Was als Zahl dasteht, lässt sich prüfen. Wie diese Regeln genau aussehen und wie ich sie einer KI so beibringe, dass sie in der nächsten Sitzung noch gelten, bekommt einen eigenen Beitrag hier im Blog. Der kommt bald.

Zweitens: **Doku für eine KI ist auch Doku für Menschen.** Was die KI braucht, um den Entwickler zu unterstützen, braucht auch jeder neue Mensch im Team: kurze, eindeutige Beschreibungen direkt am Objekt.

## Fünf Lektionen für jedes Portalprojekt

- **Gestalte für die Sparten, die noch nicht da sind.** Die Regel „sechs und mehr“ hat mehr Entscheidungen geprägt als jede einzelne Sparte.
- **Der Grenzfall ist der Entwurf.** Das leere Konto und die Baugesellschaft haben die Vertragsübersicht stärker bestimmt als der Haushalt mit einem Stromvertrag.
- **Entscheidungen brauchen ein Verfallsdatum.** Die Navigation oben gilt, bis eine von drei Bedingungen eintritt. Das macht die Entscheidung nicht schwächer. Es macht sie verhandelbar.
- **Zwei Gründe schlagen einen.** Nutzen für Menschen und Nutzen für das Unternehmen. Erst zusammen überzeugen sie.
- **Ordnung ist Teil der Lieferung.** Eine aufgeräumte Datei ist kein Fleiß. Sie ist der Unterschied zwischen einem Entwurf und einer Vorlage, nach der jemand bauen kann. Und, ganz ehrlich: Sie macht einfach Spaß.

## Wie es weitergeht

Das Portal wächst weiter, Screen für Screen, irgendwann mit einem Chatbot. Die Doku geht bald an den Kunden. Und das Werkzeug dahinter soll irgendwann auf npm landen. Darüber schreibe ich, wenn es so weit ist.
