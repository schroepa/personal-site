---
title: "Eine App, die „bitte prüfen“ sagt"
description: "In Teller kann man eine Zutatenliste einfach aus dem Chat einfügen. Warum die App dabei lieber nachfragt, als eine Zahl zu erfinden, die gut aussieht."
date: 2026-12-25
tags: ["Werkstatt"]
draft: true
social: "„2 EL Öl, 1 Dose Kichererbsen, etwas Salz.“ Menschen verstehen das sofort, eine App nicht unbedingt. Meine sagt bei jeder Zeile, ob sie sicher ist. Und wenn nicht, dann steht da: bitte prüfen."
---

Eine Zutatenliste aus dem Chat sieht ungefähr so aus:

```text
1 Dose Kichererbsen
2–3 EL Olivenöl
½ Zitrone
200 g Tomaten
etwas Petersilie (optional)
```

Jeder, der schon mal gekocht hat, versteht das. Eine App hat damit richtig Arbeit. Wie viel ist „eine Dose“? Zwei Esslöffel oder drei? Und was macht man mit „etwas“?

In [Teller](/projects/teller), meiner Ernährungs-App, kann man eigene Gerichte anlegen. Wer einen Auflauf öfter kocht, trägt einmal die Zutaten für die ganze Form ein und wie viele Portionen sie ergibt. Man kann jede Zutat einzeln suchen. Oder man fügt die Liste so ein, wie sie im Rezept oder im Chat steht.

## Zeile für Zeile

Die App nimmt sich jede Zeile einzeln vor. Sie kennt Brüche wie „½“, Spannen wie „2–3“, Esslöffel und das Wort „optional“. Dann sucht sie die passende Zutat in ihrem eigenen Bestand.

Das kann man sich vorstellen wie jemanden, der mit deinem Einkaufszettel vor dem Regal steht. Tomaten, klar. Olivenöl, klar. Bei „das gute Brot“ ruft er lieber noch mal an.

## Zwei Stempel

Genau dieses Anrufen fehlt vielen Apps. Sie nehmen, was am ähnlichsten klingt, und machen weiter. Man merkt es erst später, wenn eine Zahl komisch ist, und meistens merkt man es gar nicht.

Teller gibt jeder Zeile deshalb einen von zwei Stempeln: „erkannt“ oder „bitte prüfen“. Ist die App sich sicher, muss man nichts tun. Ist sie es nicht, sagt sie es genau an der Zeile, um die es geht.

Mir gefällt daran, dass die Arbeit richtig verteilt ist. Die App erledigt das Langweilige, der Mensch nur den Rest. Und er muss nicht die ganze Liste noch mal kontrollieren, um den einen Wackelkandidaten zu finden.

<!-- PATRICK: Gab es eine echte Zeile aus einem Rezept, an der Teller beim Testen hängen geblieben ist? Die wäre hier perfekt. -->

## Lieber eine Lücke als eine erfundene Zahl

Dazu gehören zwei Regeln, die ich strenger gezogen habe.

Steht im eingefügten Text schon eine Zahl, etwa „ca. 450 kcal pro Portion“, benutzt die App sie nicht. Sie rechnet immer mit ihren eigenen Nährwerten. Woher die Zahl im Chat kommt, weiß ja niemand. Vielleicht vom Etikett, vielleicht hat sie jemand geschätzt, vielleicht hat sie sich eine KI ausgedacht.

Und kennt die App eine Zutat nicht, rät sie keinen Wert. Dann ist der Mensch dran.

Das wirkt im ersten Moment weniger schlau. Eine App, die auf alles eine Antwort hat, macht mehr her. Nur sieht eine geratene Zahl genauso aus wie eine richtige. Gleiche Schrift, gleiche Größe, gleiche Farbe. Ab der ersten falschen kann man allen anderen nicht mehr trauen.

## Unsicherheit gehört auf den Bildschirm

Seit so vieles mit KI gebaut wird, begegnet mir das Thema dauernd. Programme antworten in einem Ton, der immer gleich sicher klingt, egal ob sie etwas wissen oder nur vermuten.

Dabei ist Unsicherheit eine nützliche Information. Man muss sie nur zeigen, und zwar an der richtigen Stelle und mit einem Weg weiter. Ein allgemeiner Hinweis unten auf der Seite, dass Angaben fehlerhaft sein können, hilft keinem. „Bitte prüfen“ neben der Dose Kichererbsen schon. Da weiß man, was zu tun ist.

Zwei Wörter, und die App klingt gleich viel vernünftiger. Den Auflauf muss man trotzdem noch selbst machen.
