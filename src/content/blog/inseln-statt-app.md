---
title: "Meine Seite schläft, bis du sie brauchst"
description: "Fast alles auf dieser Seite ist fertiger Text. Nur zwei kleine Teile wachen auf. Warum das keine reine Technikfrage ist, sondern eine Design-Entscheidung."
date: 2026-12-23
tags: ["Design Engineering"]
draft: true
social: "In diesem Artikel sind genau zwei Dinge eine kleine App: die Suche und der Hell-Dunkel-Schalter. Der Rest ist fertiger Text. Welcher Teil einer Seite wach sein muss, ist eine Design-Frage, keine Technikfrage."
---

Schau dir diesen Artikel mal kurz als Möbelstück an. Überschrift, Text, ein paar Links. Das steht da und muss nichts können, außer lesbar zu sein. Wie ein Bücherregal.

Oben in der Ecke gibt es aber zwei Dinge, die etwas können: die Suche und den Schalter für Hell und Dunkel. Die sind eher wie Lampen. Da muss Strom hin.

Viele Webseiten verlegen trotzdem Strom ins ganze Regal. Jede Überschrift, jeder Absatz, jeder Link wird beim Öffnen noch mal von einem Programm angefasst, obwohl sich daran nie etwas ändert. Man merkt das auch: Die Seite sieht fertig aus, aber beim Scrollen hakt es, und der erste Klick geht ins Leere.

Diese Seite hier ist mit Astro gebaut, und Astro macht das andersherum. Erst mal ist alles aus. Wer Strom will, muss ihn einzeln bestellen. Diese Stellen heißen „Inseln“, weil sie wie kleine Inseln in einem Meer aus fertigem Text liegen.

Darüber wird meistens als Technik gesprochen. Ich finde, es ist vor allem eine Gestaltungsfrage.

## Die Frage hinter der Insel

In dem Moment, in dem man eine Insel anlegt, muss man nämlich zwei Fragen beantworten. Muss dieser Teil überhaupt etwas können? Und falls ja: ab wann?

Die erste Frage klingt banal. Aber stell sie mal in einem Projekt zu jedem Bauteil auf der Seite. Das Karussell, muss das? Das Aufklapp-Menü mit drei Punkten? Die Zahl, die hochzählt, wenn man vorbeiscrollt?

Oft ist die ehrliche Antwort: Es könnte auch einfach dastehen. Und dann hat man kein Technikproblem gelöst, man hat ein Bauteil weggelassen, das niemand gebraucht hat.

Die zweite Frage ist noch interessanter. Sie heißt ja: Was ist auf dieser Seite wichtig, und was kann warten? Das ist Hierarchie. Nur eben nicht mit Schriftgrößen, sondern mit Zeit.

## Was hier wach ist und was nicht

Auf einem normalen Blogartikel gibt es bei mir genau zwei solcher Inseln. Die Suche und den Schalter. Beide warten, bis der Browser mit dem Wichtigen fertig ist und nichts zu tun hat. Erst dann bekommen sie ihren Strom.

Das ist eine bewusste Reihenfolge. Wer einen Artikel öffnet, will lesen. Niemand kommt hierher und sucht in der ersten halben Sekunde den Schalter für Dunkel.

Das [Gradient Studio](/tools/gradient-generator) ist das Gegenteil. Das ist ein Werkzeug, mit dem man Farbverläufe baut. Da ist fast die ganze Seite eine einzige große Insel, und sie startet sofort. Auch das ist eine bewusste Reihenfolge: Wer dort landet, will an Reglern drehen. Ein hübscher Text über Regler hilft nicht.

Gleiche Seite, gleiches Menü, zwei völlig verschiedene Antworten. Man kann eine Webseite also nicht im Ganzen „schnell“ oder „interaktiv“ gestalten. Man entscheidet das pro Ecke.

In [alterli](/projects/alterli), meinem Rechner für die Altersvorsorge, ist die Grenze sogar noch klarer. Die Seiten, die erklären, was das ist, sind fertiger Text. Erst wer den Fragebogen öffnet, landet in der einen Insel, in der gerechnet wird.

## Nicht alles, was sich bewegt, ist eine Insel

Jetzt könntest du sagen: Moment, auf deiner Seite bewegt sich doch dauernd was. Die Linien über dem Artikel, das Raster auf der Startseite, der Name im Footer.

Stimmt. Aber das sind keine Inseln. Das sind kleine Skripte, die sich über ein fertiges Bild legen. Das Skript für das Raster kommt zum Beispiel mit weniger als fünf Kilobyte über die Leitung. Wenn es nie startet, sieht man eben normale Linien. Die Regel dafür habe ich in [Bewegung, die nicht nervt](/blog/bewegung-die-nicht-nervt) beschrieben: erst das Standbild, dann die Bewegung.

Bei den beiden Inseln ist das anders. Und da wird es ein bisschen peinlich.

## Was so ein Schalter wiegt

Suche und Schalter sind mit React gebaut. Das ist ein Baukasten für Oberflächen, und er ist praktisch, wenn viel gleichzeitig passiert. Er kommt aber auch immer komplett mit. Ich habe nachgemessen: Für die beiden Inseln zusammen lädt dein Browser rund 90 Kilobyte, schon zusammengepackt. Gut 55 davon sind allein der Baukasten.

Der Schalter selbst wiegt ein bis zwei Kilobyte. Der Rest ist Werkzeugkiste.

Für die Suche finde ich das in Ordnung. Die hat ein eigenes Fenster, filtert beim Tippen, lässt sich mit den Pfeiltasten bedienen und muss auch mit einem Screenreader funktionieren. Für einen Schalter, der zwischen zwei Zuständen wechselt, wäre es absurd. Er fährt nur mit, weil der Bus sowieso schon fährt.

Das ist das Ehrliche an Inseln: Man sieht den Preis. In einer Seite, die komplett eine App ist, verschwindet so ein Schalter in der großen Rechnung. Hier steht er als eigener Posten da, und ich kann mich fragen, ob er das wert ist.

Mein Urteil: Solange die Suche da ist, ja. Fliegt sie irgendwann raus oder wird schlanker, muss der Schalter auch ohne den Bus nach Hause kommen.

## Der Knopf, der schon da ist, aber noch nicht geht

Inseln haben einen Haken, über den in den Technik-Artikeln selten jemand spricht. Es gibt einen Moment, in dem man den Knopf schon sieht, er aber noch schläft.

Der Text „Suche ⌘K“ steht bei mir oben von Anfang an da, weil er Teil der fertigen Seite ist. Wach wird er erst später. Wer in der Lücke dazwischen klickt, bekommt: nichts. Keine Meldung, kein Ladekreis. Der Klick ist weg.

Auf einem flotten Rechner ist diese Lücke so kurz, dass man sie nicht trifft. Auf einem alten Handy mit schlechtem Netz kann sie länger dauern. Und ausgerechnet dort ist man schon ungeduldig.

Das ist ein Zustand, den ich in keinem Figma-Layout je gesehen habe: „sichtbar, aber noch nicht bereit“. Dabei gehört er in den Entwurf, sobald man mit Inseln arbeitet. Es gibt dafür ein paar Möglichkeiten:

- **Später zeigen.** Der Knopf erscheint erst, wenn er funktioniert. So mache ich es bei der Suche auf dem Handy. Ehrlich, aber es taucht dann etwas auf, wo vorher nichts war.
- **Ohne Strom funktionieren.** Der Knopf ist in Wahrheit ein Link auf eine normale Seite. Ist er wach, öffnet er das schicke Fenster. Schläft er noch, kommt man eben auf die einfache Variante.
- **In Kauf nehmen.** Bei Dingen, die niemand in der ersten Sekunde braucht, ist das okay. Beim Schalter für Hell und Dunkel zum Beispiel.

Am liebsten ist mir die zweite. Bei der Suche am Desktop bin ich ehrlicherweise noch bei der dritten. Ein Link auf die Blog-Übersicht, die ihre eigene Suche hat, wäre dort der nächste Schritt.

## Das Licht muss vorher an sein

Ein Detail zeigt gut, warum man sich die Reihenfolge selbst überlegen muss und nicht dem Baukasten überlassen kann.

Der Schalter für Hell und Dunkel darf ruhig später aufwachen. Die Entscheidung, ob die Seite hell oder dunkel ist, darf das auf keinen Fall. Sonst leuchtet dir nachts um eins erst mal eine weiße Seite ins Gesicht, und eine Sekunde später wird sie schwarz.

Deshalb ist das bei mir getrennt. Ein paar Zeilen ganz am Anfang der Seite schauen nach, was du zuletzt gewählt hast oder was dein Gerät eingestellt hat, und setzen die Farben, bevor irgendetwas zu sehen ist. Der Knopf zum Umschalten kommt danach in aller Ruhe.

Im Entwurf ist das ein einziges Bauteil. In der Zeit sind es zwei: eins, das sofort da sein muss, und eins, das warten kann. Solche Paare gibt es öfter, als man denkt. Beim Warenkorb wäre die Zahl am Symbol wichtig, das Fenster dahinter nicht. Beim Video das Vorschaubild, nicht der Player.

## Und wenn gar kein Strom kommt?

Die letzte Prüfung ist die einfachste: Was bleibt übrig, wenn nichts davon aufwacht?

Auf der [Blog-Übersicht](/blog) kann man nach Themen filtern, suchen und weitere Artikel ausklappen. Klappt das aus irgendeinem Grund nicht, verschwinden Suche und Filter, und die Liste steht komplett da. Länger, aber vollständig. Niemand sieht ein Suchfeld, das nicht sucht.

Diesen Zustand hätte ich in einer Seite, die ganz App ist, gar nicht. Da bliebe oft nur eine weiße Fläche. Bei Inseln bekommt man ihn fast geschenkt, weil das Meer drumherum ja schon fertig ist. Man muss nur einmal hinschauen, ob es ohne die Inseln noch Sinn ergibt.

## Was ich in den Entwurf schreiben würde

Wenn du gestaltest und jemand anderes baut, musst du von Astro nichts wissen. Es reicht, an jedes Bauteil drei kleine Notizen zu hängen:

- **Muss das etwas können?** Wenn nein, ist es Text und Bild. Fertig.
- **Ab wann?** Sofort, wenn der Rest da ist, oder erst, wenn man hinscrollt.
- **Was sieht man vorher?** Und was, wenn es nie kommt?

Beim Schalter für Hell und Dunkel stünde da zum Beispiel: ja, wenn der Rest da ist, vorher sieht man ihn schon, und die Farben stimmen auch ohne ihn. Vier halbe Sätze, kein Diagramm.

Damit kann jede Entwicklerin und jeder Entwickler etwas anfangen, egal mit welchem Werkzeug. Und du hast eine Entscheidung getroffen, die sonst nebenbei fällt.

Es gibt natürlich Sachen, die gehören ganz unter Strom. [Fusca](/projects/fusca), meine Scouting-App, muss offline speichern und später abgleichen, da ist Interaktion der ganze Sinn der Sache. Aber die meisten Webseiten sind eher Regal als Lampe. Ein Portfolio, ein Blog, eine Firmenseite, ein Magazin.

Dieser Artikel zum Beispiel. Du hast ihn jetzt gelesen, und falls du den Schalter oben nicht angefasst hast, hat er die ganze Zeit umsonst gewartet. Das ist völlig in Ordnung. Dafür ist er ja da.
