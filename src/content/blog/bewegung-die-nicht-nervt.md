---
title: "Bewegung, die nicht nervt: erst das Standbild, dann der Shader"
description: "Auf meiner Seite bewegt sich einiges. Warum jede Animation zuerst als ruhiges Bild funktionieren muss und wann sie gar nicht erst startet."
date: 2026-12-20
tags: ["Motion & Shader"]
draft: true
social: "Auf meiner Seite bewegen sich Höhenlinien, das Kachelraster und die Wortmarke im Footer. Jede davon ist zuerst ein ruhiges Bild. Die Bewegung ist nur obendrauf. Meine Regeln dafür."
---

Auf meiner Seite bewegt sich ziemlich viel. Die Höhenlinien über jedem Blogpost fließen langsam. Das Kachelraster auf der Startseite weicht deiner Maus aus. Im Footer taucht meine Wortmarke auf wie eine Insel aus dem Wasser. Dazu Kleinigkeiten: Überschriften, die Wort für Wort hereingleiten, Navigationslinks, deren Buchstaben kurz durcheinanderwürfeln.

Das macht Spaß. Aber es kann auch nerven. Wenn der Lüfter anspringt, der Akku leer wird oder dir beim Lesen schwindelig wird, ist die schönste Animation ein Ärgernis.

Deshalb gibt es für alles, was sich bei mir bewegt, eine einfache Regel: **Zuerst muss es als ruhiges Bild funktionieren. Die Bewegung kommt obendrauf.**

## Das Standbild ist das Design

Bei jeder bewegten Fläche habe ich mich gefragt: Wie sieht das aus, wenn es stillsteht? Und ist das dann trotzdem fertig?

Die Höhenlinien über einem Post sind zuerst ein festes Bild, das beim Bauen der Seite berechnet wird. Das Kachelraster der Startseite hat ganz normale Linien aus CSS. Die Wortmarke im Footer gibt es auch als fertig gezeichnetes Bild. Und die Überschriften, die hereingleiten, stehen sonst einfach als ganz normaler Text da.

Die bewegte Version ist also nie die einzige. Sie ist eine Schicht, die sich über ein fertiges Bild legt, und zwar genau deckungsgleich. Wenn sie übernimmt, springt nichts.

## Wann es gar nicht erst losgeht

Wer in seinem Gerät „Bewegung reduzieren“ eingestellt hat, bekommt bei mir überall das ruhige Bild. Ohne Ausnahme. Jedes Skript, das etwas bewegt, fragt das als Allererstes ab und hört sofort auf, wenn die Antwort ja ist. Der eigene Mauszeiger verschwindet, die Überschriften stehen sofort da, die Buchstaben würfeln nicht, das Raster bleibt gerade.

Wichtig dabei: Es fehlt nichts. Es bewegt sich nur nicht. Kein Inhalt hängt an einer Animation.

Dasselbe gilt, wenn ein Gerät die Grafik gar nicht kann. Dann bleibt es auch beim Standbild, ohne Fehlermeldung.

## Und wenn sie läuft, dann sparsam

Für alle anderen startet die Bewegung trotzdem nicht sofort. Ein paar Regeln, die überall gelten:

- **Erst nach dem ersten Lebenszeichen.** Die Höhenlinien fangen an zu fließen, wenn du scrollst, die Maus bewegst oder tippst. Spätestens nach vier Sekunden.
- **Nur was man sieht.** Gerechnet wird nur, was gerade im Bild ist. Das Raster und der Footer holen sich die Grafikkarte erst, wenn sie sichtbar sind, und geben sie danach wieder ab.
- **Nur solange sich etwas tut.** Das Raster rechnet nur, solange es sich wirklich bewegt. Steht die Maus still, steht auch die Schleife.
- **Nicht schneller als nötig.** Die Höhenlinien laufen mit höchstens 30 Bildern pro Sekunde und nie in mehr als doppelter Bildschirmschärfe. Für langsames Fließen reicht das völlig.
- **Auf dem Handy einmal statt immer.** Ohne Maus legt sich das Raster einmal pro Besuch glatt, danach gibt es nur noch eine kleine Welle, wenn du tippst.

<!-- PATRICK: Hast du die Seite mal mit „Bewegung reduzieren“ angeschaut oder Feedback dazu bekommen? Ein Satz dazu würde den Abschnitt erden. -->

## Die Frage, die ich mir jetzt immer stelle

Früher habe ich bei einer Animation gefragt: Wie sieht sie in Bewegung aus? Heute frage ich zuerst: Wie sieht sie aus, wenn sie nie startet? Wenn die Antwort „kaputt“ oder „leer“ ist, ist die Animation noch nicht fertig.

Ein Header, der beim ersten Besuch den Lüfter anwirft, ist kein Feature. Ein Header, der auch still gut aussieht und sich nur bewegt, wenn es passt, schon. Wie die Höhenlinien selbst entstehen, habe ich in [Jeder Post bekommt seine eigene Landkarte](/blog/topografie-header-aus-dem-slug) aufgeschrieben.
