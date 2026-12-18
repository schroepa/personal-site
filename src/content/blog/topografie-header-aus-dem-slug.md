---
title: "Ein Hash, zwei Renderer, dieselben Höhenlinien"
description: "Wie jeder Blogpost hier sein eigenes Gelände aus Höhenlinien bekommt: aus dem Slug gerechnet, im Browser per WebGL, im Build auf der CPU."
date: 2026-12-18
tags: ["Motion & Shader"]
draft: true
social: "Jeder Post auf meiner Seite hat ein eigenes Gelände aus Höhenlinien. Gerechnet aus dem Slug, live als Shader, im Build auf der CPU. Zwei Renderer, ein Bild, 1,4 von 255 Abweichung."
---

Scroll mal ganz nach oben. Die Höhenlinien über diesem Text hat niemand gezeichnet. Sie stehen auch nirgends als Bild im Repo. Sie entstehen aus dem Dateinamen dieses Posts, `topografie-header-aus-dem-slug`, und aus seinem ersten Tag. Jeder Post auf dieser Seite hat so sein eigenes Gelände, und es sieht bei jedem Build gleich aus.

Vorher hatten die Posts Halbton-Cover aus Fotos. Hübsch, aber jedes Cover war Arbeit: Bild suchen, zuschneiden, einchecken. Und sie hatten mit dem Text oft wenig zu tun. Ich wollte etwas, das von selbst entsteht, zur Seite passt und trotzdem pro Post unverwechselbar ist.

<!-- PATRICK: Warum Höhenlinien? Eigener Bezug (Karten, Wandern, Graffiti-Linien …)? -->

## Vom Slug zur Zahl

Der erste Schritt ist langweilig und genau deshalb wichtig: Aus dem Slug wird eine Zahl zwischen 0 und 1. Dafür reicht ein FNV-1a-Hash, ein paar Zeilen in `src/lib/topo-field.mjs`:

```js
export function topoSeed(slug) {
  let h = 2166136261
  for (const c of slug) {
    h ^= c.codePointAt(0)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967296
}
```

Kein Zufall, kein `Math.random()`. Derselbe Slug gibt immer denselben Startwert, auf meinem Rechner, bei Vercel und in deinem Browser. Der Startwert verschiebt das Gelände, das danach gerechnet wird. Ein Buchstabe mehr im Dateinamen, und es ist ein komplett anderer Berg.

## Vom Rauschen zur Höhenlinie

Das Gelände selbst ist ein Klassiker der generativen Grafik: Value Noise, fünfmal übereinandergelegt (fbm, „fractal Brownian motion“), und dann noch einmal mit sich selbst verzerrt. Dieses Domain Warping macht aus braven Hügeln die fließenden, leicht verdrehten Formen, die man oben sieht.

Höhenlinien bekommt man daraus mit einem Trick: Man multipliziert die Höhe mit der Anzahl der Linien und schaut nur auf den Nachkommaanteil. Wo er nah an einer ganzen Zahl liegt, ist eine Linie. Damit die Linie überall gleich dick ist, egal wie steil das Gelände an der Stelle ist, teilt der Shader den Abstand durch `fwidth()`, also durch die Änderung zum Nachbarpixel. Jede fünfte Linie wird etwas kräftiger, wie auf einer echten Wanderkarte.

Und der Tag? Der erste Tag eines Posts ist seine Themen-Säule, und die steuert die Dichte. Design Systems bekommt 1,3-mal so viele Linien wie die Basis, UX & Sprache nur 0,8-mal. Systemthemen sehen dichter aus, Sprachthemen ruhiger. Das merkt man nicht bewusst, aber die Blogliste bekommt dadurch einen Rhythmus.

<!-- PATRICK: Hier wäre die Live-Demo: Slug eintippen, Säule wählen, Gelände entsteht. Braucht eine kleine Komponente, Markdown allein kann das nicht. -->

## Das Problem: WebGL im Build

Im Browser läuft das als WebGL2-Shader, langsam animiert. Aber eine Seite braucht auch Standbilder: für die Vorschaubilder in der Blogliste, für das Bild, das bei Bluesky oder LinkedIn auftaucht, und für alle, die keine Bewegung wollen.

Der naheliegende Weg wäre, im Build einen Headless-Browser zu starten und den Shader abzufotografieren. Hab ich versucht. Chromium stürzt im Vercel-Build bei WebGL ab. Also rechnet `scripts/generate-topo-images.mjs` die Bilder ohne GPU, in reinem JavaScript.

Das heißt: Dieselbe Rechnung existiert zweimal. Einmal als GLSL in `TOPO_FRAG`, einmal als JavaScript-Funktion `renderTopoAlpha()`. Beide stehen in derselben Datei, direkt untereinander, mit einem Kommentar obendrüber: Wer das Feld ändert, ändert beide Fassungen und erhöht `TOPO_VERSION`.

## Zwei Renderer, ein Bild

Das klingt einfacher, als es ist. GPUs rechnen mit 32-Bit-Floats, JavaScript mit 64 Bit. Der übliche Shader-Hash mit `fract(sin(...) * 43758.5453)` liefert auf verschiedenen Grafikkarten schon untereinander unterschiedliche Werte, von der CPU ganz zu schweigen.

Die Lösung ist ein Integer-Hash. Der Shader rechnet mit `uvec2` und Multiplikationen auf 32-Bit-Ganzzahlen, JavaScript macht mit `Math.imul()` und `>>> 0` exakt dasselbe. Ganzzahlen laufen nicht auseinander. Was dann noch an Unterschied bleibt, kommt aus den Gleitkommaschritten danach, und der ist klein: Im Vergleich lagen GPU- und CPU-Bild im Mittel 1,4 von 255 Helligkeitsstufen auseinander. Das sieht kein Mensch.

Genau das ist der Punkt, an dem der Shader startet: Er beginnt bei `t = 0`, also exakt beim Standbild, und blendet erst dann über. Wenn beide Renderer sich nicht einig wären, würde der Header in diesem Moment springen.

## Weniger ist mehr Akku

Ein animierter Header, der jeden Besuch mit Lüfterrauschen begrüßt, ist kein Feature. Deshalb ist die Animation vorsichtig:

- Zuerst steht das Standbild, als CSS-Maske, eingefärbt mit der Textfarbe. Eine Datei reicht für Hell und Dunkel.
- Der Shader startet erst nach der ersten Interaktion (Scrollen, Maus, Touch, Taste) oder nach vier Sekunden. Der erste Eindruck kostet also keine GPU.
- Alle Flächen einer Seite teilen sich einen einzigen WebGL-Kontext. Browser erlauben nur etwa 16, und die Blogliste hat mehr Vorschaubilder.
- Gerechnet wird nur, was sichtbar ist, mit höchstens 30 Bildern pro Sekunde.
- Wer im System „Bewegung reduzieren“ eingestellt hat oder kein WebGL2 hat, sieht nur das Standbild. Nichts fehlt, es bewegt sich nur nicht.

## Was ich daraus mitnehme

Generative Grafik ist dann gut, wenn sie deterministisch ist. Ein Header, der bei jedem Laden anders aussieht, ist ein Gag. Einer, der zu genau diesem Post gehört, ist Identität.

Und: Wer Bilder auf zwei Wegen rechnet, braucht eine einzige Quelle und einen Vergleich. Ohne den Abgleich zwischen GPU und CPU hätte ich nie gewusst, ob die beiden wirklich dasselbe zeichnen. Mit ihm ist es eine Zahl.

<!-- PATRICK: Schlusssatz oder Ausblick, z. B. ob du das Prinzip auch für Projekte oder Kunden nutzen würdest. -->
