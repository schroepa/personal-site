---
title: "Gradient Studio"
description: "Ein Browser-Tool für weiche, körnige und animierte Farbverläufe. Export als Bild, Video, CSS oder Embed. Gebaut für diese Seite, kostenlos für alle."
date: 2026-05-07
area: "Eigene Produkte"
tags: ["React", "WebGL", "WebCodecs", "Tool"]
featured: true
url: "https://ptrckschrdtr.de/tools/gradient-generator"
---

Ich brauchte Cover-Bilder für Blog-Posts. Keine Fotos, keine Stock-Illustrationen — sondern abstrakte, weiche Farbverläufe die zur Stimmung eines Texts passen und mit dem Design dieser Seite harmonieren.

Also habe ich ein Tool gebaut.

## Was es kann

Gestartet als kleiner Grainy Gradient Generator, inzwischen ein Studio. Alles läuft im Browser, ohne Konto, ohne Limit.

- **1 bis 8 Orbs** mit Farbe, Position, Größe, Weichheit, Deckkraft und Mischmodus. Orbs lassen sich direkt in der Vorschau ziehen.
- **13 Presets** in vier Gruppen: hell, dunkel, kräftig und die Farben dieser Seite.
- **Paletten:** aus einer Grundfarbe ableiten (analog, komplementär, Triade, monochrom), aus einem Foto ziehen oder als Hex-Liste einfügen. Dazu ein Zufallsknopf mit Schloss pro Orb.
- **Animation:** Wandern, Atmen, Farbwechsel und flackerndes Filmkorn, alles als nahtloser Loop. Dazu ein Flow-Modus, der die Fläche wie flüssige Farbe verwirbelt.
- **Text-Layer** für Blog-Cover und OG-Bilder, mit Kontrastmessung nach WCAG.
- **Export:** PNG, JPG, WebP und SVG in 13 Formaten oder eigener Größe, auf Wunsch in doppelter Auflösung. MP4, WebM, GIF und PNG-Sequenz für Bewegung. CSS (statisch und animiert), Tailwind-Klasse und ein Embed als Web Component.
- **Teilen:** Der ganze Zustand steckt im Link. Favoriten bleiben im Browser, Undo und Redo gibt es auch.
- Auf Deutsch und [auf Englisch](/en/tools/gradient-generator), auf Desktop und Mobil.

## Wie es gebaut ist

Vorschau und Export zeichnen mit demselben WebGL-Shader. Was man sieht, wird exportiert, in jeder Auflösung. Jeder Orb ist ein weicher Gauß-Abfall, das Korn kommt aus einem Hash über die Pixelposition.

Bewegung ist eine reine Funktion der Loop-Phase mit ganzzahligen Frequenzen. Deshalb passt das letzte Bild exakt an das erste, und das Standbild bleibt genau so, wie die Regler stehen.

Videos entstehen Bild für Bild über WebCodecs und [Mediabunny](https://mediabunny.dev), nicht als Bildschirmaufnahme. Die Bibliotheken für Video, GIF und ZIP lädt die Seite erst beim Klick. Das Embed ist eine eigenständige Web Component von rund 13 KB, die außerhalb des Sichtbereichs pausiert und `prefers-reduced-motion` respektiert.
