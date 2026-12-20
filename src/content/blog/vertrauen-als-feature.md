---
title: "Vertrauen als Feature: ein Finanzrechner, der nichts verschickt"
description: "Mein Rentenrechner alterli schickt keine einzige Eingabe an einen Server. Warum das eine Design-Entscheidung ist, was sie kostet und wie man sie sichtbar macht."
date: 2026-12-20
tags: ["UX & Sprache"]
draft: true
social: "Mein Rentenrechner alterli schickt keine einzige Eingabe irgendwohin. Kein Server, kein Cookie, kein Tracking. Neu laden, alles weg. Warum das kein Bug ist, sondern das eigentliche Feature."
---

Kennst du das? Du willst wissen, wie viel Rente du mal bekommst. Du landest auf der Seite einer Versicherung, gibst Alter, Gehalt und Familienstand ein. Am Ende steht da eine Zahl, die verdächtig gut aussieht. Und direkt darunter ein großer Knopf: „Jetzt Beratungstermin vereinbaren“.

Spätestens da fragst du dich: Wo sind meine Daten jetzt eigentlich? Und wer ruft mich nächste Woche an?

Genau dieses Gefühl wollte ich mit [alterli](/projects/alterli) loswerden. alterli ist mein Rechner für die Altersvorsorge in Deutschland. Er vergleicht gesetzliche Rente, Pension, Riester, Rürup und das neue Altersvorsorgedepot ab 2027, je nach Berufsgruppe. Und er hat eine Eigenschaft, die man nicht sieht, aber die alles andere trägt: **Er schickt keine einzige Eingabe irgendwohin.**

## Das Misstrauen ist berechtigt

Fast jeder Rentenrechner im Netz gehört einer Versicherung, einer Bank oder einem Vergleichsportal. Das ist kein Vorwurf. Die verdienen eben an Verträgen. Aber es heißt auch: Der Rechner hat einen Job, und der Job ist nicht nur, dich zu informieren.

Wer das einmal verstanden hat, liest jede Zahl anders. Ist das Ergebnis so gut, weil es stimmt? Oder weil ich danach einen Vertrag abschließen soll? Und wenn ich jetzt mein Bruttogehalt eintippe, landet das in irgendeiner Kundenkartei?

<!-- PATRICK: Gab es einen konkreten Moment, der dich auf die Idee zu alterli gebracht hat? Ein Rechner, ein Beratungsgespräch, ein Brief von der Rentenversicherung? -->

Ich glaube, dieses Misstrauen kann man nicht mit einem Satz wegreden. „Wir nehmen Datenschutz ernst“ steht auf jeder Seite. Niemand glaubt das mehr. Man muss es bauen.

## Gebaut, nicht versprochen

alterli hat keinen Server, der irgendetwas von deinen Eingaben sieht. Das ist kein Versprechen in der Datenschutzerklärung. Es ist schlicht so gebaut.

Die Seite wird einmal fertig gebaut und dann nur noch ausgeliefert, wie ein gedrucktes Heft. Der Fragebogen läuft komplett in deinem Browser. Alles, was du eingibst, liegt nur im Arbeitsspeicher dieser einen Seite. Es gibt kein Cookie, keinen Speicher im Browser, kein Tracking auf dieser Seite. Und es gibt keine Stelle im Code, die Eingaben irgendwohin schickt. Gerechnet wird auch direkt bei dir, in zwei kleinen Dateien mit der ganzen Rechenlogik.

Ein Vergleich, der mir dabei hilft: Die meisten Rechner sind wie ein Formular, das du bei einem Amt abgibst. Du füllst es aus, gibst es über den Tresen, und jemand anderes rechnet. alterli ist wie ein Taschenrechner, den man dir in die Hand drückt. Du tippst, du siehst das Ergebnis, du legst ihn wieder hin. Niemand schaut dir dabei über die Schulter.

Und dann gibt es diesen einen Satz, der am besten zeigt, wie ernst das gemeint ist: **Wenn du die Seite neu lädst, ist alles weg.** Deine ganze Analyse. Das ist kein Fehler. Genau so soll es sein.

## Was das kostet

Ich will das nicht schönreden. Diese Entscheidung hat einen Preis, und den habe ich bewusst bezahlt.

Es gibt keinen Link, mit dem du dein Ergebnis teilen kannst. Kein Speichern, um morgen am Laptop weiterzumachen. Kein Konto, keinen Login. Wer seine Analyse in drei Monaten noch mal braucht, füllt den Fragebogen noch mal aus.

Für viele Produkte wäre das ein Problem. Für alterli ist es die logische Folge. Jede Komfortfunktion, die deine Daten länger als einen Besuch aufheben würde, bräuchte irgendeine Form von Speicher. Und sobald es einen Speicher gibt, gibt es auch die Frage, wer daran kommt. Ich habe mich entschieden, diese Frage gar nicht erst entstehen zu lassen.

Der schöne Nebeneffekt: Weil nichts gespeichert wird, gibt es auch keine Datenbank, keinen Server, keine laufenden Kosten und keine Fragen zur Datenspeicherung. Die Seite liegt einfach da, wie eine Datei.

## Unsichtbares sichtbar machen

Jetzt kommt das eigentliche UX-Problem. Dass nichts verschickt wird, sieht man nicht. Für die Person vor dem Bildschirm sieht alterli erst mal aus wie jeder andere Rechner auch. Woher soll sie wissen, dass es hier anders ist?

Meine Antwort war: Es dort sagen, wo die Sorge am größten ist. Nicht in einem Banner beim ersten Laden, das jeder wegklickt. Sondern genau in dem Moment, in dem man zögert.

Im Fragebogen steht deshalb bei jedem Schritt unten links ein kleiner Hinweis: „Keine Datenspeicherung“. Immer an derselben Stelle. Auch genau dann, wenn man gerade das Bruttogehalt eintippen soll. Das ist kein Cookie-Hinweis aus Gewohnheit, sondern eine Wiederholung mit Absicht. An der Stelle, an der die meisten Menschen am skeptischsten sind, steht die Antwort schon da.

Ich finde, das ist eine Regel, die für jedes Vertrauensversprechen gilt: Sag es nicht einmal laut am Anfang. Sag es leise, aber genau da, wo die Frage auftaucht.

## Ehrlich heißt auch: erst der Satz, dann die Grafik

Vertrauen hängt aber nicht nur an den Daten. Es hängt auch daran, wie das Ergebnis aussieht.

Viele Rechner zeigen am Ende ein Dashboard mit zehn Kacheln, drei Diagrammen und einem Punktestand. Sieht nach viel Information aus. Aber man weiß hinterher oft nicht, was man eigentlich gelernt hat.

alterli zeigt nach dem Fragebogen zuerst nur einen einzigen Satz. Ich nenne ihn den „Ehrlichen Moment“. Zum Beispiel so:

> „Deine gesetzliche Rente: ca. 442 €/Monat. Riester kommt zusätzlich mit ca. 151 € dazu — Summe 593 €. Du zahlst 1.025 €/Jahr und bekommst 175 € Zulage; das Altersvorsorgedepot 2027 könnte schneller wachsen.“

Keine Ampel, keine Punkte, keine Infografik. Nur das Wichtigste, in normaler Sprache, mit deinen Zahlen. Dieser Satz beruhigt nicht und verkauft nichts. Er sagt einfach, wie es ist. Erst danach, wenn du willst, öffnet sich das ganze Dashboard mit Diagrammen und Empfehlungen.

Intern rechnet alterli übrigens auch Punktwerte aus, für Förderung, Stabilität, Risiko und Nutzen. Die tauchen aber nirgends als nackte Zahl auf. Sie fließen in die Texte ein. Ich wollte nicht, dass sich jemand an einer 64 von 100 festbeißt, ohne zu wissen, was die bedeutet.

## Ehrlich heißt auch: zugeben, was man nicht kann

Es gibt eine Gruppe, für die alterli bewusst keine Zahl ausrechnet: Mitglieder eines Versorgungswerks, also zum Beispiel Ärztinnen, Anwälte, Architektinnen oder Steuerberater. Deren Regeln sind von Werk zu Werk so verschieden, dass ein allgemeiner Rechner nur raten könnte.

Also rät alterli nicht. Wer diese Gruppe auswählt, bekommt einen freundlichen Hinweis, dass hier eine seriöse Berechnung nicht möglich ist, statt einer Zahl, die vielleicht falsch ist. Im Code heißt das „Soft Exit“, ein sanfter Ausstieg.

Für ein Produkt fühlt sich so etwas erst mal falsch an. Man verliert ja Nutzer. Aber ich glaube, genau diese Stelle macht den Rest glaubwürdig. Ein Rechner, der auch mal „Weiß ich nicht“ sagt, wirkt bei den anderen Antworten plötzlich viel ehrlicher.

## Und die kleinen Dinge im Fragebogen

Vertrauen entsteht auch in Kleinigkeiten. Ein paar, auf die ich geachtet habe:

- **Eine Frage pro Schritt.** Sieben Schritte, und jede Frage hat einen Grund in der Rechnung. Es gibt keine Frage, die nur da ist, um mehr über dich zu erfahren.
- **Klar sagen, wofür eine Angabe gebraucht wird.** Das Geschlecht zum Beispiel fragt alterli nur ab, weil es statistisch beeinflusst, wie lange man im Schnitt Rente bezieht. Das steht auch so da.
- **Der Weiter-Knopf bleibt ausgegraut, bis die Eingabe passt.** Keine Fehlermeldung hinterher, sondern ein Zustand, den man sofort sieht.

<!-- PATRICK: Bitte prüfen, ob die Begründung beim Geschlecht im Interface wirklich so sichtbar dasteht. Laut Case Study ist es „nur für die statistische Rentenbezugsdauer relevant“; falls das nicht im Fragebogen steht, diesen Punkt streichen. -->

## Was ich daraus mitnehme

Vertrauen ist kein Text. Es ist eine Reihe von Entscheidungen, die man treffen muss, bevor man den ersten Text schreibt. Bei alterli war die wichtigste davon technisch: kein Server. Alles andere, der kleine Hinweis, der ehrliche Satz, der sanfte Ausstieg, baut darauf auf.

Drei Dinge würde ich jedem mitgeben, der etwas baut, bei dem Menschen persönliche Zahlen eintippen:

- **Frag dich zuerst, ob du die Daten überhaupt brauchst.** Die sicherste Datenbank ist die, die es nicht gibt.
- **Sag es da, wo die Sorge entsteht.** Nicht im Kleingedruckten, nicht im Banner, sondern neben dem Feld, das Bauchschmerzen macht.
- **Gib zu, was du nicht kannst.** Eine ehrliche Lücke macht den Rest glaubwürdiger als jede Grafik.

Und wenn jemand fragt, warum es keinen „Ergebnis speichern“-Knopf gibt? Dann ist das die beste Frage, die man stellen kann. Denn die Antwort ist das ganze Produkt.
