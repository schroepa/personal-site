---
title: "„Ernährungsberatung“ passt nicht in die Spalte"
description: "Achtzehn Buchstaben, kein Leerzeichen, und schon ist das Raster schief. Wie Layouts lange deutsche Wörter aushalten, mit ein paar Zeilen CSS von dieser Seite."
date: 2026-12-26
tags: ["Design Engineering"]
draft: true
social: "Im Entwurf steht „Settings“, im echten Leben steht da „Ernährungsberatung“. Achtzehn Buchstaben, kein Leerzeichen. Was ich mache, damit das Layout trotzdem stehen bleibt."
---

„Ernährungsberatung“ hat achtzehn Buchstaben und keine einzige Stelle, an der ein Browser von sich aus umbrechen würde. Setz das Wort als Überschrift in eine schmale Spalte, und eins von zwei Dingen passiert: Es ragt raus, oder es drückt die Spalte breiter und schiebt alles daneben zur Seite.

In [Teller](/projects/teller), meiner Ernährungs-App, gilt dafür eine feste Regel: Text darf umbrechen, aber er darf nie das Raster verschieben oder aus seinem Kasten ragen.

## Erst sauber trennen

Am schönsten ist es, wenn der Browser das Wort richtig trennt. Das kann er, wenn man es ihm erlaubt:

```css
.titel {
  hyphens: auto;
  overflow-wrap: break-word;
}
```

So steht es auch auf der Startseite hier, bei den Titeln in den Kacheln. Die erste Zeile erlaubt Trennstriche an den richtigen Stellen. Die zweite ist für Wörter, bei denen der Browser keine kennt.

Damit das klappt, muss der Browser wissen, welche Sprache da steht. Das sagt ihm ein kleines `lang="de"` ganz oben im Code der Seite. Fehlt es, trennt er nicht. Steht da aus Versehen `en`, versucht er es mit englischen Regeln. Wenn die Silbentrennung also nicht funktioniert, schaue ich zuerst dort nach.

## Dann die Notbremse

Eine E-Mail-Adresse soll keinen Trennstrich bekommen, sonst tippt den jemand mit ab. In der Kontakt-Kachel steht meine Adresse ziemlich groß, und auf einem schmalen Handy wird es eng. Dort steht nur die Notbremse:

```css
.mail {
  overflow-wrap: anywhere;
}
```

Das heißt: Wenn gar nichts mehr hilft, brich irgendwo um. Hübsch ist das nicht, aber die Adresse bleibt lesbar und die Seite in Form.

Der Unterschied zu `break-word` ist klein und gemein. Bei `anywhere` darf auch die Spalte selbst schmaler werden als das längste Wort. Bei `break-word` hält sie in manchen Rastern stur dagegen und wird breiter, als sie sollte.

## Der Rest darf mitwachsen

Trennen allein reicht nicht. Bricht eine Spaltenüberschrift in zwei Zeilen um und die daneben nicht, fangen die Inhalte darunter auf verschiedenen Höhen an. In Teller teilen sich die Spalten deshalb dieselben Zeilen (das nennt sich Subgrid). Wird ein Kopf höher, werden es alle.

Und wenn es neben einem langen Namen eng wird, rutschen Menge und Kalorien darunter. Das hängt an der Breite der Zeile, nicht an der vom Bildschirm. Eine schmale Spalte auf einem riesigen Monitor ist ja trotzdem schmal.

Zwei Dinge sind verboten: feste Höhen und abgeschnittener Text mit drei Pünktchen. „Ernährungsber…“ spart Platz, aber raten soll hier niemand.

## Mit den schlimmsten Wörtern testen

Schöne Beispieltexte verstecken das Problem. Teller hat deshalb einen automatischen Test, der die App in 17 Breiten durchgeht, vom kleinen Handy bis zum sehr breiten Monitor, und dabei extra lange deutsche Wörter einsetzt. Ragt etwas raus oder verrutscht, schlägt er an.

Im Kleinen geht das auch in Figma. Tausch in deinem Entwurf jede Überschrift einmal gegen „Ernährungsberatung“, „Kündigungsbestätigung“ oder „Grundstückseigentümer“. Dauert fünf Minuten.

Wer nur mit englischen Wörtern entwirft, merkt davon lange nichts. „Settings“ passt überall rein. Und dann kommt die Übersetzung, und aus acht Buchstaben werden dreizehn: „Einstellungen“.
