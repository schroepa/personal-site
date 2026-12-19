---
title: "Drei Ebenen Figma-Variablen: ein Token-Modell für Sparten, die es noch nicht gibt"
description: "Wie ich Figma-Variablen in drei Ebenen ordne, damit ein Kundenportal neue Sparten verkraftet, ohne dass jemand Farben suchen und ersetzen muss."
date: 2026-12-19
tags: ["Design Systems"]
draft: true
social: "Heute drei Sparten, morgen acht. Wie ich Figma-Variablen in drei Ebenen ordne, damit ein Kundenportal mitwächst, ohne dass jemand Farben suchen und ersetzen muss."
---

Stell dir vor, du gestaltest ein Kundenportal für einen Versorger. Strom, Gas, Wasser. Drei Sparten, drei Farben, fertig. Und dann sagt jemand im Meeting: Nächstes Jahr kommen Schwimmbad, Bus, Parken, Mobilität und Internet dazu.

Genau das ist die Lage bei einem Portal, an dem ich gerade arbeite. Ich habe die ganze Geschichte in der [Case Study zum Kundenportal](/projects/kundenportal-versorger) aufgeschrieben. Hier geht es um einen Teil davon, den man nicht sieht, der aber alles trägt: wie die Figma-Variablen geordnet sind.

Kurz gesagt: in drei Ebenen. Jeder Wert zeigt auf einen anderen, bis ganz unten eine echte Farbe steht. Klingt nach Bürokratie. Ist aber der Grund, warum eine neue Sparte ein Nachmittag ist und kein Umbau.

## Das Problem mit der einen Liste

Die meisten Figma-Dateien, die ich sehe, haben eine Ebene. Eine lange Liste mit Farben: Grün 500, Grün 600, Grau 100, Grau 900. Komponenten greifen direkt darauf zu. Der Button nimmt Grün 600, die Karte Grau 100.

Das geht gut, solange sich nichts ändert. Ändert sich die Markenfarbe, sucht man alle Stellen, an denen Grün 600 steckt. Und dann fängt das Raten an. War das Grün hier Absicht, weil es die Hauptfarbe ist? Oder nur, weil es gerade gut aussah? Die Liste weiß es nicht. Sie kennt nur Farben, keine Gründe.

Bei drei Sparten kann man damit leben. Bei acht nicht mehr.

## Drei Ebenen, drei Fragen

Ich ordne die Variablen deshalb in drei Sammlungen. Jede beantwortet eine andere Frage.

**Unten: Welche Farben gibt es?** Das sind die Rohwerte. Grün in allen Stufen, Grau in allen Stufen, Rot für Fehler. Nichts davon wird direkt in einer Komponente benutzt. Das ist das Farbregal im Keller.

**In der Mitte: Wofür ist eine Farbe da?** Das sind die Rollen. „Hauptfarbe“, „Hintergrund“, „Rand“, „Text gedämpft“. Jede Rolle zeigt auf einen Rohwert aus dem Regal. Die Namen sind dieselben, die auch shadcn/ui im Code benutzt, also `primary`, `background`, `border`. Wer die Figma-Datei öffnet und vorher im Code war, muss nichts nachschlagen.

**Oben: Wo genau wird sie eingesetzt?** Das sind Komponenten-Tokens, aber nur da, wo eine Komponente wirklich eigene braucht. Ein Button, ein Eingabefeld, eine Statusmarke. Sie zeigen auf eine Rolle aus der Mitte.

Ein Vergleich, der mir geholfen hat: ein Theater. Unten stehen die Schauspieler. In der Mitte die Rollen im Stück. Oben die einzelne Szene. Wenn ein Schauspieler ausfällt, schreibt man nicht jede Szene neu. Man besetzt die Rolle um.

## Warum jeder Token eine Beschreibung braucht

Eine Regel ist mir dabei fast wichtiger als die Ebenen selbst: **Jeder Token hat eine Beschreibung.** Ein Satz, der sagt, wofür er da ist und wofür nicht.

Das klingt nach Fleißarbeit. Es ist aber der Teil, den ich am wenigsten weglassen würde. Ein Name wie `border` sagt dir, was ein Token ist. Die Beschreibung sagt dir, wann du ihn nehmen darfst.

Dazu kommt: Die Datei wird nicht nur von Menschen gelesen. Ein Skript liest alle Variablen aus und macht daraus ein Dokument, das auch eine KI versteht, die dem Entwickler beim Umsetzen hilft. Die KI sieht die Arbeitsfläche nicht. Sie sieht nur Text. Fehlt die Beschreibung, rät sie. Und eine KI, die rät, klingt dabei genauso sicher wie eine, die es weiß.

## Eine Sparte ist ein Modus, keine Ausnahme

Jetzt zu den Sparten. Figma-Variablen können Modi haben, also mehrere Werte für dieselbe Variable. Die meisten kennen das vom Hell- und Dunkelmodus. Ich benutze dasselbe für die Sparten.

Jede Sparte bekommt einen eigenen Farbmodus. Die Rollen bleiben gleich, nur was dahinter steht, wechselt. Die Rolle „Sparten-Akzent“ zeigt im Modus Strom auf eine andere Farbe als im Modus Wasser. Eine Komponente muss davon nichts wissen. Sie fragt nach der Rolle und bekommt die richtige Farbe.

<!-- PATRICK: Bitte prüfen, ob das so stimmt: Liegen die Sparten-Modi in der mittleren Sammlung (Rollen)? Und gibt es eine Rolle wie „Sparten-Akzent“, oder heißt sie anders? -->

Die Regel dazu lautet: **Eine neue Sparte darf vorhandene Farben nutzen oder neue anlegen. Aber immer als Modus, nie als Ausnahme.** Keine Sonderfarbe direkt im Ticket-Screen des Schwimmbads. Kein „nur hier mal kurz“. Sobald es eine Ausnahme gibt, gibt es bald zehn.

Das ist der eigentliche Gewinn der drei Ebenen. Wenn nächstes Jahr das Schwimmbad kommt, lege ich einen Modus an, verbinde die Rollen mit Farben aus dem Regal und prüfe den Kontrast. Jeder Screen, der schon existiert, kann sofort in der neuen Sparte angezeigt werden.

## Was an einer neuen Sparte trotzdem Handarbeit bleibt

Ganz von allein geht es natürlich nicht. Ein Modus ist schnell angelegt. Aber drei Dinge prüfe ich bei jeder neuen Sparte von Hand.

**Der Kontrast wird neu gemessen.** Immer. Meine Regel dazu ist strenger als die Norm: Nach jeder Farbänderung wird gemessen, nie aus der Doku abgeschrieben. Eine Farbe, die als Akzent auf Weiß gut funktioniert, kann als Text auf einer getönten Fläche durchfallen. Die Untergrenze ist WCAG AA, also 4,5 : 1 für Text und 3 : 1 für Rahmen und Icons. Eine Doku mit einem veralteten Wert ist schlimmer als eine ohne, weil sie Sicherheit vorgaukelt.

**Die Icons müssen mitspielen.** Das bestehende Icon-Set des Versorgers hat rund hundert mehrfarbige Icons. Ich gleiche sie Schritt für Schritt an eine einheitliche Zeichenweise an: gleiche Strichstärke, runde Enden, keine Füllung, und vor allem: Die Farbe kommt aus dem Text. Das klingt nach Kosmetik, ist aber der Grund, warum ein Icon in jeder Sparte, hell und dunkel, automatisch die richtige Farbe hat. Ein mehrfarbiges Icon dagegen bräuchte für jede Sparte eine eigene Fassung. Bei acht Sparten und zwei Farbschemata sind das sechzehn.

**Die Diagramme sind ein Sonderfall.** Auf dem Dashboard zeigt ein Diagramm den Verbrauch, immer für eine Sparte, mit Umschalter. Sechs Linien in einem Diagramm liest niemand. Die Leitfarbe ist das Grün der Marke, und bei einem Versorger, für den Ökostrom ein Thema ist, sagt ein grüner Verlauf auch etwas aus. Die endgültigen Diagrammfarben stimme ich trotzdem noch mit dem Auftraggeber ab. Das ist eine der Stellen, an denen ein Token-Modell nur den Platz schafft. Die Entscheidung selbst bleibt eine Gestaltungsfrage.

## Wo die Ebenen an ihre Grenze kommen

So weit die Theorie. In der Praxis gibt es drei Stellen, an denen es gehakt hat.

**Ein Token, zu viele Jobs.** Die Rolle `border` kam gegen die Kartenfläche auf gerade mal 1,25 : 1 Kontrast. Für eine Trennlinie egal, für ein Eingabefeld fatal. Die Lösung war eine eigene Rolle für Feldränder, die 3 : 1 schafft. Die Lehre daraus: Eine Rolle beschreibt einen Job, nicht ein Aussehen. Wenn zwei Dinge gleich aussehen, aber verschieden wichtig sind, brauchen sie zwei Rollen. Die ganze Geschichte steht in [1,25 : 1 – wenn Eingabefelder im Hintergrund verschwinden](/blog/rahmen-1-25-zu-1).

**Farben mit eigener Deckkraft.** Manche Tokens sind keine einfache Weiterleitung, sondern eine Farbe mit eigener Durchsichtigkeit. In Figma sieht das harmlos aus. Beim Auslesen per Skript löst sich so ein Wert aber nicht auf wie die anderen. Ein einfaches Skript gibt dafür schlicht nichts aus. Wer seine Variablen automatisch dokumentiert, sollte genau diese Fälle einmal von Hand prüfen.

**Schriftgrößen kennen keine Modi.** Textstile in Figma haben keine Modi. Eine Überschrift kann nicht sagen „am Handy 28 Pixel, am Desktop 44“. Mein Vorschlag dafür: Die Schriftgrößen hängen an Zahlen-Variablen in einer eigenen Sammlung mit einem Modus pro Bildschirmgröße, mit Richtwerten wie 44, 34 und 28 Pixel für die größte Stufe. Umgesetzt ist das noch nicht. Es ist der Teil des Systems, bei dem ich am meisten gespannt bin, ob er trägt.

## Kein Wert ist hart eingetragen

Damit die Ebenen überhaupt funktionieren, braucht es eine letzte, strenge Regel: **In der Datei steht kein einziger Wert direkt.** Keine Farbe, kein Abstand, kein Radius, kein Schatten. Alles hängt an einer Variable. Fehlt eine, lege ich sie an, bevor die Komponente fertig ist.

Das ist anstrengend. Jedes Mal, wenn man schnell etwas ausprobieren will, muss man erst überlegen, welche Rolle das eigentlich ist. Aber genau diese Frage ist der Punkt. Wer sie nicht beantworten kann, weiß noch nicht genau, was er da gestaltet.

Inzwischen hat das System rund 280 Tokens und 58 Komponenten. Das klingt viel. Es ist aber nur so viel, weil jeder Token genau einen Job hat.

<!-- PATRICK: Ein eigener Moment aus dem Projekt würde hier gut passen. Gab es eine Änderung (z. B. eine Farbe des Auftraggebers), die dank der Ebenen besonders schnell ging? -->

## Was ich mitnehme

Drei Ebenen sind kein Selbstzweck. Für eine Landingpage mit fünf Farben wären sie zu viel. Sie lohnen sich, sobald eine von drei Sachen zutrifft: Es gibt mehr als ein Farbschema, es kommen Varianten dazu, die man heute noch nicht kennt, oder jemand anderes als du baut nach der Datei.

Beim Kundenportal trifft alles drei zu. Und deshalb ist die Frage, die ich mir vor jeder neuen Farbe stelle, nicht mehr „Welches Grün?“, sondern „Welcher Job?“. Das Grün ergibt sich dann von selbst.
