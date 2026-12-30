---
title: "Der Knopf gibt nach"
description: "Eine Glasscheibe kann man nicht drücken. Warum Knöpfe in Teller trotzdem nachgeben, was das iPhone dafür braucht und wo diese Seite selbst noch schummelt."
date: 2026-12-30
tags: ["Motion & Shader"]
draft: true
social: "Du drückst auf eine Glasscheibe, und nichts gibt nach. Dass sich ein Knopf trotzdem wie einer anfühlt, ist reine Täuschung. Eine sehr kleine, sehr schnelle."
---

Drück mal auf einen Lichtschalter. Er bewegt sich, es klackt, und dein Finger weiß Bescheid, bevor das Licht an ist.

Jetzt drück auf dein Handy. Da ist nur Glas. Es gibt nicht nach, es klackt nicht, und dein Finger weiß gar nichts. Ob der Tipp angekommen ist, muss dir der Bildschirm zeigen.

## Das kurze Loch nach dem Tippen

Zwischen „Ich habe getippt“ und „Es ist etwas passiert“ liegt immer ein Moment. Manchmal ist er winzig, manchmal muss erst etwas geladen werden. Passiert in diesem Moment nichts, tippt man noch mal. Und dann hat man zwei Mittagessen eingetragen.

In [Teller](/projects/teller), meiner Ernährungs-App, geben Knöpfe deshalb sofort nach. Sie werden beim Drücken ein klein wenig kleiner, als würden sie nach hinten wegsinken. Lässt man los, kommen sie zurück. Das sagt noch nicht „fertig“. Es sagt nur: Hab dich.

## Schnell, und ohne Wackeln

Für die Bewegung benutzt Teller eine [Feder](/blog/federn-statt-kurven), die schnellste von fünf. Sie dauert 250 Millisekunden und schwingt nicht nach.

Das Nachschwingen wegzulassen, war mir wichtig. Ein Knopf, der nach jedem Tipp wippt wie ein Pudding, ist beim ersten Mal lustig. Beim zwanzigsten Mal am selben Tag möchte man ihn festhalten. Was man ständig anfasst, darf sich nicht wichtig machen.

Wie weit ein Knopf nachgibt, steht an einer einzigen Stelle im Design System. Ein Test passt auf, dass niemand bei einem einzelnen Knopf eine eigene Zahl einträgt. Sonst fühlt sich jeder ein bisschen anders an, und man merkt es, ohne sagen zu können, was nicht stimmt.

## Das iPhone braucht eine Extra-Einladung

Auf dem iPhone reicht das allein nicht. Der Browser weiß eigentlich, wann ein Knopf gedrückt ist, in CSS heißt das `:active`. Nur kommt das auf dem iPhone erst an, wenn die Seite einmal gesagt hat, dass sie sich für Berührungen interessiert. Die Lösung ist eine Zeile, die nichts tut:

```js
document.addEventListener("touchstart", () => {}, { passive: true })
```

Dazu habe ich das graue Aufblitzen abgeschaltet, das der Browser beim Tippen von sich aus zeigt. Das darf man aber nur, wenn man selbst etwas Besseres hat. Wer es ausschaltet und nichts dafür einbaut, hat den Lichtschalter durch eine Wand ersetzt.

<!-- PATRICK: Kurz am iPhone prüfen: Ist das mit dem aktuellen iOS noch nötig? Und weißt du noch, wann es dir aufgefallen ist? -->

## Wo ich selbst noch schummle

Auf dieser Seite hier ist es leider weniger schön. Im [Gradient Studio](/tools/gradient-generator) werden die wichtigsten Knöpfe beim Drücken nur blasser. Bei den anderen passiert beim Drücken gar nichts, sie reagieren bloß, wenn die Maus drüberfährt. Und eine Maus hat am Handy niemand dabei.

Das ist ein typischer Fehler: Man entwirft am Rechner, baut einen schönen Zustand fürs Drüberfahren und vergisst das Drücken. Dabei ist das der einzige Moment, den alle erleben, egal mit welchem Gerät.

Teste es bei dir: Leg den Finger auf einen Knopf und lass ihn liegen. Sieht der Knopf jetzt anders aus als vorher? Wenn nicht, weiß dein Finger gerade nichts.
