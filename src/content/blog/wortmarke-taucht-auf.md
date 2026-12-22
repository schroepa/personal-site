---
title: "Eine Wortmarke, die auftaucht wie Land aus dem Wasser"
description: "Ganz unten auf meiner Startseite sinkt der Wasserspiegel, bis mein Name dasteht. Wie das funktioniert und warum er am Anfang unlesbar sein muss."
date: 2026-12-22
tags: ["Motion & Shader"]
draft: true
social: "Scroll auf meiner Startseite ganz nach unten: Erst siehst du nur Höhenlinien, dann sinkt das Wasser und mein Name taucht als Land auf. So funktioniert der Trick, ohne Formeln erklärt."
---

Geh mal auf meine [Startseite](/) und scroll ganz nach unten. Langsam. Die Seite schiebt sich hoch wie ein Vorhang, darunter liegt ein schwarzer Footer. Und ganz unten passiert was: Erst siehst du nur dünne Linien, die durcheinanderfließen. Dann tauchen helle Flecken auf, kurz mit einem gelben Rand. Und dann steht da groß PTRCKSCHRDTR.

Der Footer ist auf den meisten Seiten der Ort, an dem Impressum und Datenschutz wohnen. Kein Mensch freut sich drauf. Ich fand, wer bis dahin scrollt, hat eine kleine Belohnung verdient.

<!-- PATRICK: Hier die Demo einbauen. Vorschlag: die Wortmarke als eigenes Feld mit einem Regler „Wasserstand“ von 0 bis 100 Prozent, damit man den Ablauf selbst vor- und zurückziehen kann. Grundlage ist src/scripts/footerWordmark.ts bzw. der Prototyp shader-header/footer-wortmarke.html. Bis dahin funktionieren auch die Standbilder aus footer-phasen. -->

## Die Buchstaben sind Berge

Über jedem Blogpost hier liegt eine [kleine Landkarte aus Höhenlinien](/blog/topografie-header-aus-dem-slug). Die Wortmarke benutzt dieselbe Idee, nur mit einem Trick: In der Landschaft sind Berge versteckt, und die haben die Form von Buchstaben.

Stell dir ein Modell aus Sand vor. Überall sanfte Hügel, und in der Mitte hat jemand meinen Namen hingeschüttet, höher als alles andere. Jetzt lässt du Wasser rein, bis nichts mehr rausschaut. Von oben siehst du nur noch die Linien, die zeigen, wie tief es darunter ist.

Und dann ziehst du den Stöpsel. Das Wasser sinkt. Zuerst schauen die höchsten Stellen raus, und das sind die Buchstaben. Kurz bevor das Wasser ganz weg ist, glätten sich auch die Hügel drumherum. Übrig bleibt nur der Name.

Der Stöpsel ist dein Scrollen. Je weiter der Footer freiliegt, desto tiefer steht das Wasser. Scrollst du zurück, steigt es wieder.

## Am Anfang darf man nichts erkennen

Das war mir am wichtigsten. Wenn man den Namen von Anfang an lesen kann, ist der Rest nur noch ein Effekt. Dann wartet man, bis er fertig ist. Wenn man aber erst nicht weiß, was das wird, schaut man hin.

Deshalb sind die Buchstaben am Anfang nicht nur unter Wasser, sondern auch stark verbogen. Als würde man sie durch eine Welle sehen. In der ersten Phase sind das Flecken, Inseln, irgendwas. Erst mit dem sinkenden Wasser ziehen sie sich gerade. Am Ende ist jede Kante sauber, da wackelt nichts mehr.

Ein zweites Detail hilft dabei. Die Wortmarke liegt zweimal bereit, einmal scharf und einmal weichgezeichnet. Am Anfang kommt die weiche zum Einsatz. So wachsen die Buchstaben als runde Hügel aus dem Wasser und nicht als Stempel mit harten Kanten. Je näher das Ende rückt, desto mehr übernimmt die scharfe.

## Eine gelbe Küste

Die Linien sind grau, der Name ist fast weiß. Nur dort, wo gerade Land aus dem Wasser kommt, leuchtet der Rand in Neon-Gelb. Das ist die einzige Signalfarbe der Seite, und hier hat sie einen Moment lang einen richtigen Job: Sie zeigt, wo gerade was passiert.

Am Ende verschwindet das Gelb wieder. Eine Wortmarke mit dauerhaft gelbem Rand wäre ein Logo mit Heiligenschein.

## Warum es sich nicht klebrig anfühlt

Das Bild hängt am Scrollen, aber nicht starr. Es läuft dem Finger ein kleines bisschen hinterher, wie ein Boot an einer Leine. Scrollst du ruckartig, bleibt die Bewegung trotzdem weich.

Die Wellen selbst bewegen sich auch, wenn du nicht scrollst. Am Anfang deutlich, am Ende kaum noch. Je mehr vom Namen da ist, desto ruhiger wird es.

Wichtig ist auch, was nicht passiert: Die Seite hält dich nicht fest. Es gibt Seiten, die das Scrollen kapern, bis ihre Animation durch ist. Hier scrollst du ganz normal, und das Bild kommt mit.

## Ein Footer, der immer da ist

Einen Haken hatte der Aufbau. Der Footer schiebt sich nicht unten rein, er liegt die ganze Zeit hinter der Seite und wird nur freigelegt. Für den Browser ist er damit immer im Bild, auch wenn du noch ganz oben bist. Die erste Version hat deshalb durchgehend gezeichnet. Für niemanden.

Jetzt wird die Grafik erst vorbereitet, wenn du in die Nähe kommst, und gezeichnet wird nur, solange der Footer wirklich freiliegt. Wer Bewegung im System reduziert hat oder ein Gerät ohne passende Grafik benutzt, bekommt die fertige Wortmarke als ruhiges Bild. Und wer sich die Seite vorlesen lässt, hört einfach den Namen.

## Warum am Schluss und nicht am Anfang?

Man hätte das auch oben einbauen können, als großen Auftritt. Ich wollte es lieber unten. Oben willst du wissen, wer ich bin und was ich mache. Da steht dir eine Animation nur im Weg. Unten hast du alles gesehen, und ich darf noch mal unterschreiben.

Denn mehr ist es eigentlich nicht. Beim Graffiti kommt der Name auch groß an die Wand. Hier braucht er halt ein bisschen, bis das Wasser weg ist.
