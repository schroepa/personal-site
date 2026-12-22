# ptrckschrdtr.de — Design Styleguide

**Status:** Living document — beschreibt den **Live-Stand** der Seite
**Letzte Aktualisierung:** 2026-12-22 (Über, 404, Impressum und Datenschutz im Kachelraster, Startseiten-Footer auf allen Seiten, Vor/Zurück als Kacheln; davor Projekt-Übersicht: Kachelraster wie im Blog, drei angepinnte Projekte, Liste nach Bereichen mit Vorschaubild; davor Blog-Übersicht: Kachelraster wie auf der Startseite mit Titel, drei angepinnten Beiträgen und Themen; davor Blog-Übersicht: Themen-Kacheln als Filter, Suche, drei neueste Artikel groß, Rest kompakt nach Monat; Footer-Rechtszeile bricht mobil um; davor Startseite: Bento-Reihe mit zweitem Projekt, Graffiti, weiteren Artikeln und Werkzeugen, Artikel-Kachel mit Topografie; davor Jetzt-Kachel zeigt bis zum 3D-Tag eine Topografie-Fläche statt des grauen Platzhalters; davor 2026-12-19 Gradient-Tool wird „Gradient Studio“: WebGL-Renderer für Vorschau und Export, Animation, Text-Layer, Exportformate, englische Fassung unter `/en/tools/gradient-generator`; davor 2026-12-18 Startseite „Werkstatt“ live, alte Startseite unter `/archiv/startseite-2026`; davor Projekt- und Artikellisten ohne Nummerierung; davor Prototyp Startseite: Rahmenlinien im Topo-Feld; davor Listenzeilen: Neon-Dot und Unterstrich beim Hover; Roadmap: Prototyp der neuen Startseite unter `/prototypes/startseite`; davor Topografie: Gipfel-Highlight in Neon-Gelb; davor Primärfarbe Neon-Gelb `--primary` für Auswahl, Primär-Buttons und (auf Dunkel) Fokus und aktive Zustände; davor Blog: fünf Themen-Säulen als Tags, englische Fassungen unter `/en/blog` mit Sprachwechsel-Link; davor Footer: RSS-Link in der Rechtszeile; Basis `main` @ `5153b65`)

> **Regel:** Dieses Dokument muss immer dem entsprechen, was live ist.
> Jede Änderung an Design, Tokens, Typografie, Layout, Komponenten oder Motion
> aktualisiert diese Datei im selben Commit bzw. Pull Request.
> Ziele, die noch nicht gebaut sind, stehen ausschließlich im Abschnitt
> [Roadmap](#13-roadmap-noch-nicht-live) — nie in den Regelabschnitten.

---

## Kernphilosophie

**Eine radikale Symbiose aus drei Strömungen:**

1. **Schweizer Typografie** — Präzision, Raster, Sachlichkeit. Typografie als primäres Gestaltungsmittel.
2. **Japanisches Design (Ma / 間)** — Leerraum ist kein Hintergrund, sondern das bestimmende Element.
3. **Extremer Minimalismus** — Jedes UI-Element muss eine klare Funktion erfüllen.

> **Leitfrage:** Ist dieses Element notwendig — oder dekorativ?

### Design-Prinzip: „Be bold but never be regular"

Sei mutig — aber nie gewöhnlich. Habe Haltung — aber nie Aufsehen.
Mut zeigt sich nicht durch Lautstärke, sondern durch eine klare, unverwechselbare Stimme.
Jede Entscheidung ist bewusst — nie der bequeme Mittelweg, nie Effekt um des Effekts willen.

---

## 1. Raum & Layout

### Raster

| Token / Klasse | Wert | Verwendung |
|---|---|---|
| `--grid-pad` | `clamp(20px, 5vw, 96px)` | Horizontales Seiten-Padding (`.page-grid`) |
| `--text-max` | `800px` | Maximale Breite für Text, Textlisten und Listen-Beschreibungen (`.prose-col`) |
| `--nav-clearance` | `7rem` | Abstand oben, damit Inhalte nicht unter der fixen Navigation liegen |
| `--hit-min` / `.hit-target` | `1.5rem` (24 px) | Mindest-Trefferhöhe kleiner Text-Links und -Buttons (WCAG 2.5.8): `display: inline-flex; align-items: center; min-height: var(--hit-min)` |
| `.wide-col` | `min(100%, 1200px)` | Bilder, Tabellen, breite Listen |
| `.prose` / `.t-prose` | `65ch` | Markdown-Fließtext in Artikeln |

- Inhalte sind **linksbündig** und nicht zentriert (`.prose-col` hat bewusst kein `margin: auto`).
- Die rechte Bildschirmhälfte darf leer bleiben.

### Startseite „Werkstatt“ (`src/pages/index.astro`)

Figma „Startseite · Neu“ (Variante C). Reihenfolge: Kachelraster · Über mich · Alle Inhalte · Footer.

- **Kachelraster:** 12 Spalten, 1 px Linien in `--rule-strong` (Gap + Hintergrund), Kacheln `padding: 1.5rem`. Reihe 1: Haltung (8, Label + Headline `clamp(2.4375rem, 4.5vw, 4.0625rem)`/800/`--tracking-display-2`) und Jetzt (4, bis zum 3D-Tag eine Topografie-Fläche `TopoField slug="jetzt" variant="thumb"` mit Gipfel-Highlight in `--primary`, Standbild aus `scripts/generate-topo-images.mjs` (Liste `EXTRA`); Zeilen „Entwerfen“/„Bauen“). Reihe 2: Projekt (6, Cover), Artikel (3, Topografie-Vorschau des Posts), Tool (3). Reihe 3 (Bento, je 3, `min-height: 24rem`): zweites Projekt mit Bild (nicht schon oben oder in „Jetzt“), Graffiti-Kachel (Bild vollflächig, dunkler Verlauf `--sp-inv-bg`, Titel `--fs-lg`/800, CTA in `--primary`, Link auf /projects/digital-art), „Weitere Artikel“ (die zwei nächsten Posts, getrennt durch `--rule`), „Womit ich arbeite“ (Werkzeug-Chips mit 1 px `--rule-strong`, beim Hover `--primary-edge`, Link /about). Reihe 4: Zähler Projekte und Artikel (je 3, `--fs-3xl`/800) und Kontakt (6, dunkle Fläche, E-Mail groß, „E-Mail kopieren · Lebenslauf (PDF)“). Bis 1024 px stapeln die großen Kacheln, die Bento-Kacheln stehen zu zweit; bis 640 px stapeln auch Artikel, Tool und alle Bento-Kacheln (Graffiti `min-height: 22rem`).
- **Rahmenlinien im Topo-Feld** (`src/scripts/gridWarp.ts`): Die 1-px-Linien des Rasters zeichnet WebGL2 als Geometrie und verschiebt sie mit dem Topografie-Rauschen (`TOPO_GLSL_NOISE` aus `topo-field.mjs`); nur Linien bewegen sich, nie Text oder Flächen. Maus mit Hover: Linse um den Cursor (Radius 180 px, max. 10 px Auslenkung, Position und Stärke gefedert). Touch: einmal pro Sitzung ein Intro (volle Auslenkung, in ~1,4 s glatt), danach eine Welle beim Tippen (1,6 s). Ausgelenkte Stellen gehen von `--rule-strong` nach `--primary-ink`. Der Kontext existiert nur, solange das Raster sichtbar ist. Reduced Motion oder kein WebGL2: CSS-Linien.
- **Über mich:** 12 Spalten, Statement links (5 Spalten, `clamp(1.9375rem, 3vw, 3rem)`/800), Bio rechts (ab Spalte 7, max. 40rem), Link „Mehr über mich →“. Linie `--rule-strong` oben, 6rem Abstand.
- **Alle Inhalte:** Projekte, Artikel und Tool nach Datum, Filter Alle · Projekte · Artikel · Tools (`aria-pressed`, aktiv mit Unterstrich `--primary-ink`), 12 Zeilen, dann „+ n weitere anzeigen“. Spalten Titel · Typ · Thema · Jahr (bis 1024 px ohne Thema, bis 640 px ohne Typ), keine Nummerierung, Zeilen-Hover aus „Links & Hover“.
- **Footer:** siehe Footer.

### Archiv: alte Startseite (`/archiv/startseite-2026`)

Die Startseite bis 18.12.2026 liegt unverändert unter `/archiv/startseite-2026` (noindex, nicht verlinkt, nicht in der Sitemap). `/prototypes/startseite` leitet auf `/` um. Regeln dieser Fassung:

Fünf Sections (`.snap-section`, `min-height: 100dvh`, keine feste Höhe, `overflow-x: clip`):
Intro · Projekte · Artikel · Über · Kontakt. Inhalt sitzt jeweils unten (`justify-content: flex-end`).
Projekte und Artikel stehen direkt nach dem Intro, damit Besucher die Inhalte finden, ohne erst die Bio zu lesen.
Ist der Inhalt höher als der Viewport, wächst die Section mit; nichts wird abgeschnitten.

- `scroll-snap-type: y mandatory` gilt nur ab `min-width: 768px` **und** `min-height: 800px`. Darunter (Mobil, niedrige Laptops wie 1280×720) wird frei gescrollt.
- Mit `prefers-reduced-motion: reduce` ist Snap immer aus.
- Inhalt: `padding-top: calc(var(--nav-clearance) + 3rem)` (mobil 7.5rem). Eyebrows sitzen bei `top: var(--nav-clearance)` (mobil 5rem).
- Hero- und Kontakt-Headline mobil mit `line-height: 1`.
- **Einstieg im Hero** (`.intro-entry`, `<nav aria-label="Einstieg">`): unter der Headline zwei Links „Projekte <Anzahl> →“ und „Artikel <Anzahl> →“ zu `/projects` und `/blog`, daneben der Scroll-Hinweis. Links `--fs-base`/500, `--tracking-snug`, `--foreground`, Unterstrich als 1 px `border-bottom` in `--rule-strong` (Hover `--foreground`), Pfeil rückt beim Hover 3 px nach rechts (`--dur-fast`). Anzahl `--fs-xs`, `--tracking-wide`, `--muted-foreground`, tabellarische Ziffern. Abstand 2.5rem über der Zeile, 2rem zwischen den Links; Mindesthöhe `--hit-min`.
- Label-Zeilen: „Ausgewählte Projekte“ / „Alle <n> Projekte →“ und „Neueste Artikel“ / „Alle <n> Artikel →“.

### Unterseiten

`/projects` und `/blog` beginnen ohne Hero direkt mit einem Kachelraster unter `--nav-clearance`. Das gemeinsame Gerüst (Raster, angepinnte Kacheln, Themen- bzw. Bereichskacheln, gruppierte Zeilen) steht in `src/styles/index-page.css` und gilt innerhalb von `.index-page`; Details unter Projekt-Liste und Blog-Liste. Über, 404, Impressum und Datenschutz nutzen dasselbe Gerüst (Linien ebenfalls `data-grid-warp="lazy"`).

### Über (`/about`)

- **Kachelraster:** Name (4 Spalten, Label, `t-h1`, Lead unten), Porträt randlos (5, oben ausgerichtet, zwei Reihen), aktuelle Station (3) über Graffiti-Kachel (3, Link auf `/projects/digital-art`). Darunter vier Sprungmarken mit „↓“: Haltung · Werdegang · Werkzeuge · Kontakt. Bis 1100 px je zwei nebeneinander, bis 640 px gestapelt (Porträt 1:1), Sprungmarken zweispaltig ohne Satz.
- **Haltung und Kontakt:** 12 Spalten wie „Über mich“ auf der Startseite: Statement links (5 Spalten, `clamp(1.9375rem, 3vw, 3rem)`/800), Text (max. 40rem) bzw. Buttons ab Spalte 7, Linie `--rule-strong` oben.
- **Werdegang:** Zeilen wie in den Übersichten, Zeitraum links (12rem, sticky), Station `--fs-md`/500 mit Rolle `--fs-sm` muted, daneben die Punkte in `--fs-sm`, getrennt durch `--rule`.
- **Womit ich arbeite:** je Gruppe eine Zeile mit Werkzeug-Chips wie auf der Startseite.
- Abschnitte mit 6rem Abstand (mobil 4rem).

### 404

Kachelraster füllt den ersten Bildschirm (`100svh`): Titel (6 Spalten) und Topografie (6, `TopoField slug="404" variant="card"`, ohne Fläche). Darunter vier Wege als Kacheln: Startseite · Projekte · Blog (mit Anzahl) · Suche (öffnet ⌘K).

### Impressum, Datenschutz (`LegalLayout.astro`)

Kopfkachel über die volle Breite (min. 15rem, mobil 12rem) mit `t-h1` und Lead. Darunter Inhaltsverzeichnis links (4 Spalten, sticky, `--fs-sm` muted), Text ab Spalte 5 in `.prose` mit h2 `--fs-lg` und h3 `--fs-md`. Bis 1100 px steht das Verzeichnis über dem Text, bis 640 px zweispaltig.

---

## 2. Typografie

### Schrift

**Nur Geist.** Kein Schriftmix.

| Familie | Einsatz | Bezug |
|---|---|---|
| Geist Variable (100–900) | Alles: Headlines, Text, UI | `@fontsource-variable/geist`, self-hosted (`/fonts/geist-latin.woff2`) |
| Geist Mono (400) | Code und technische Notation | `@fontsource/geist-mono`, self-hosted |

Kein CDN, keine Google Fonts. `--font-heading` und `--font-sans` zeigen beide auf Geist Variable.
Kontrast entsteht über **Größe, Gewicht, Laufweite und Weißraum** — nicht über eine zweite Schrift.

### Display-Klassen (fluid)

| Klasse | Größe | Gewicht | Zeilenhöhe | Laufweite |
|---|---|---|---|---|
| `t-hero` | `clamp(3.0625rem, 7vw, 9rem)` (49–144 px) | 800 | 1.1 (Startseite: 0.92, mobil 1) | −0.04em (`--tracking-display-1`) |
| `t-h1` | `clamp(2.4375rem, 4.5vw, 5rem)` (39–80 px) | 800 | 1.1 | −0.03em (`--tracking-display-2`) |
| `t-h2` | `clamp(1.9375rem, 3vw, 3rem)` (31–48 px) | 800 | 1.3 | −0.02em (`--tracking-display-3`) |
| `t-h3` | `clamp(1.5625rem, 2.2vw, 2.25rem)` (25–36 px) | 600 | 1.3 | −0.01em (`--tracking-display-4`) |

Laufweite wird mit der Größe enger: je größer die Schrift, desto stärker negativ.

### Text-Klassen (fix)

| Klasse | Größe | Gewicht | Zeilenhöhe |
|---|---|---|---|
| `t-lead` | `clamp(1.125rem, 1.2vw, 1.25rem)` | 400 | 1.6 |
| `t-body` | 1rem | 400 | 1.6 |
| `t-small` | `--fs-sm` 0.8125rem (13 px) | 400 | 1.6 |
| `t-label` | `--fs-xs` 0.75rem (12 px), UPPERCASE, `--tracking-wide` 0.08em | 500 | 1.6 |
| `t-mono` | `--fs-sm` 0.8125rem (13 px), Geist Mono | 400 | 1.6 |
| `t-prose` | 1rem, max. 65ch | 400 | 1.8 |

### Skala (Major Third, 1.250, auf ganze Pixel gerundet, Untergrenze 12 px)

Definiert in `global.css` unter `:root`, mit eigenem Präfix `--fs-*`:
`--fs-xs` 0.75rem (12 px) · `--fs-sm` 0.8125rem (13 px) · `--fs-base` 1rem (16 px) · `--fs-md` 1.25rem (20 px) · `--fs-lg` 1.5625rem (25 px) · `--fs-xl` 1.9375rem (31 px) · `--fs-2xl` 2.4375rem (39 px) · `--fs-3xl` 3.0625rem (49 px).

Alle Stufen sind auf ganze Pixel gerundet (Entscheidung 2026-12-10), damit Tokens in Code und Figma ohne Nachkommastellen lesbar sind. Die Abweichung von der exakten Skala liegt unter 0,5 px.

- **Mindestgröße 12 px** (`--fs-xs`) für Metatext, Labels, Nummern und Rechtslinks.
- Tailwinds `--text-*` werden nicht mehr überschrieben; `text-xs` / `text-sm` liefern wieder 12 px / 14 px.
- Weitere Typo-Tokens: `--leading-tight|snug|normal|loose` (1.1 / 1.3 / 1.6 / 1.8), `--tracking-tight|snug|normal|wide` (−0.03 / −0.01 / 0 / 0.08em), `--tracking-display-1…4` (s. o.).

### Artikel-Überschriften (`.prose`)

| Element | Größe | Gewicht |
|---|---|---|
| h1 | `--fs-2xl` | 800 |
| h2 | `--fs-xl` | 800 |
| h3 | `--fs-lg` | 600 |
| h4–h6 | `--fs-md` bis `--fs-sm` | 600 |

Alle Artikel-Überschriften mit `--tracking-display-3`.

### Gewichte im Einsatz

400 (Text) · 500 (UI, Listentitel, Labels) · 600 (h3–h6) · 800 (Hero, h1, h2).

### Ausrichtung

Linksbündig. Kein Blocksatz, kein zentrierter Fließtext.

### Formatierung im Fließtext

Artikel dürfen `<em>` für einzelne Begriffe und Zitate nutzen (live in mehreren Beiträgen). `<strong>` wird im Fließtext nicht eingesetzt.

---

## 3. Farbe

**Das UI ist monochrom, mit einer einzigen Signalfarbe.** Flächen, Text und Linien bleiben in der warmen Graustufen-Palette. Die Primärfarbe (Neon-Gelb, `--primary`) markiert nur: Fokus, Auswahl, „hier bist du“ und die eine Hauptaktion. Sonst kommt Farbe aus Projektbildern, Bildern im Artikeltext und dem Gradient Studio. Blog-Header (Topografie): Linien in `--foreground`, im Header direkt auf dem Seitenhintergrund, in Vorschaubildern auf `--muted`; einzige Farbe ist ein Gipfel-Highlight in Neon-Gelb (siehe Abschnitt 7).

### Palette (OKLCH, warmer Farbton 75)

| Token | Hell | Dunkel |
|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.14 0.004 75)` |
| `--foreground` | `oklch(0.15 0.005 75)` | `oklch(0.97 0.003 75)` |
| `--muted` | `oklch(0.96 0.003 75)` | `oklch(0.24 0.005 75)` |
| `--muted-foreground` | `oklch(0.50 0.007 75)` (~6:1 auf Weiß) | `oklch(0.65 0.006 75)` |
| `--border` | `oklch(0.90 0.004 75)` | `oklch(1 0 0 / 10%)` |
| `--mesh-warm` / `--mesh-cool` | `oklch(0.91 0.005 75)` / `oklch(0.88 0.004 90)` | `oklch(0.22 0.005 75)` / `oklch(0.20 0.004 90)` |

### Primärfarbe: Neon-Gelb

| Token | Hell | Dunkel | Hinweis |
|---|---|---|---|
| `--primary` (sRGB) | `oklch(0.954 0.187 117)` ≈ `#E9FF58` | gleich | an der sRGB-Grenze |
| `--primary` (P3) | `oklch(0.95 0.22 117)` | gleich | nur bei `@media (color-gamut: p3)` — das „Neon“ |
| `--primary-foreground` | `oklch(0.15 0.005 75)` | gleich | Text auf Gelb immer fast schwarz (≈ 17:1) |
| `--primary-ink` | `var(--foreground)` | `var(--primary)` | Linien, Punkte, Unterstriche |
| `--primary-edge` | `var(--foreground)` | `var(--primary)` | 1 px Rand gelber Flächen |
| `--focus-color` | `var(--primary-ink)` | ← | alle Fokus-Ringe, auch `--ring` / `--sidebar-ring` |
| `--primary-glow` | `color-mix(in oklch, var(--primary) 55%, transparent)` | ← | Basis für das Leuchten |
| `--glow-sm` | `none` | `0 0 6px var(--primary-glow)` | Linien und Punkte |
| `--glow-md` | `none` | `0 0 20px var(--primary-glow)` | Primär-Buttons beim Hover |

**Warum zwei Rollen:** Gelb auf Weiß hat nur ≈ 1.1:1 Kontrast, auf dem dunklen Hintergrund ≈ 17.9:1. Auf Hell ist Gelb deshalb nur **Fläche** (Buttons, Selektion, aktiver Link im dunklen Mobil-Overlay) mit fast schwarzem Text und Rand; Linien, Punkte und Fokus zeichnen in `--foreground`. Auf Dunkel leuchtet alles in Gelb, mit Glow.

Einsatz (live):

- Text-Selektion: Hintergrund `--primary`, Text `--primary-foreground` (beide Themes)
- Primär-Buttons („Live-Version“, „Projekt anfragen“): Fläche `--primary`, Text `--primary-foreground`, Rand `--primary-edge`, Hover `--glow-md`
- Fokus-Ringe überall (`--focus-color`)
- Aktiver Nav-Punkt: Unterstrich 2 px in `--primary-ink`; im mobilen Overlay der Link selbst in `--primary` (helles Theme, dunkles Overlay), im dunklen Theme gedimmt wie die übrigen Hover-Zustände
- Fließtext-Links im Artikel: Unterstrich wird beim Hover `--primary-ink`
- Lesefortschritt, aktive Linie im Section-Indikator, Cursor-Punkt: `--primary-ink`, mit `--glow-sm`
- Gradient Studio: Slider, Schalter (an), aktiver Tab-Unterstrich, Fortschrittsbalken und Zeitleiste in `--primary-ink`; ausgewählter Orb-Griff mit Ring in `--primary`
- Topografie: eine Gipfel-Höhenlinie in `--primary-ink`, die Fläche darüber in `--primary` mit `--topo-fill` (Hell 0.6, Dunkel 0.14)

Nicht für: Text auf hellem Grund, Überschriften, Trennlinien, Flächen außer Buttons, Selektion und Topografie-Gipfel, Consent-Buttons (beide Optionen bleiben gleichwertig).

`--mesh-*` färbt nur noch die Platzhalter-Verläufe ohne Bild in der Blog-Liste und im Artikel-Footer.

Die übrigen shadcn-Tokens (`--secondary`, `--accent`, `--chart-*`, `--sidebar-*`, `--radius`) sind vorhanden, werden aber kaum oder gar nicht verwendet.

Radien (nur in shadcn-Bausteinen wie Kbd und im Tool genutzt; die Suchpalette ist eckig) sind ganze Pixel: `--radius-sm` 4 px · `--radius-md` 6 px · `--radius-lg` = `--radius` 8 px · `--radius-xl` 10 px · `--radius-2xl` 12 px · `--radius-3xl` 16 px · `--radius-4xl` 20 px.

### Trennlinien

| Token | Wert | Einsatz |
|---|---|---|
| `--rule` | `color-mix(in oklch, var(--foreground) 12%, transparent)` | Alle Trennlinien (`border: 1px solid var(--rule)`) |
| `--rule-strong` | `color-mix(in oklch, var(--foreground) 25%, transparent)` | Rahmen sekundärer Buttons, Unterstreichungen |

Listen haben **eine** Linie oben (an der Liste, nicht an der Label-Zeile) und eine Linie unter jedem Eintrag; keine doppelten Linien.

### Text-Selektion

Neon-Gelb: `background: var(--primary); color: var(--primary-foreground)`.

### Dark Mode

Klasse `.dark` auf `<html>`. Startwert aus `localStorage.theme`, sonst `prefers-color-scheme`. FOUC-Schutz per Inline-Skript, Übernahme über View Transitions. `theme-color`: `#ffffff` / `#0a0907`.

### Graustufen per Opacity (live)

Lesbarer Text nutzt nur `--foreground` oder `--muted-foreground`, ohne zusätzliche `opacity` (Scroll-Hinweis, Stichworte, Section-Indikator-Nummern, Zähler in den Themen-Kacheln). Opacity bleibt nur für Hover-Zustände: nicht gehoverte Listeneinträge dimmen auf 0.4, die Linie im Section-Indikator liegt bei 0.2.

---

## 4. Navigation

### Desktop (≥ 641 px): Corner-Navigation

```
Ecke oben links:   PTRCKSCHRDTR (Logo → Startseite)
Ecke oben rechts:  Projekte · Blog · Über · CV · Suche ⌘K · Theme-Toggle
```

- Fix positioniert bei `top: 2rem`, `left/right: var(--grid-pad)`: Logo und Nav stehen auf derselben Kante wie der Inhalt.
- Logo und Nav liegen auf einer halbtransparenten Pille: `background: color-mix(in oklch, var(--background) 80%, transparent)`, `backdrop-filter: blur(12px) saturate(160%)`, `border-radius: 999px`.
- Der Theme-Toggle (Liquid Toggle) sitzt in der Nav-Pille rechts neben der Suche.
- Inhalte zuerst: Projekte und Blog stehen vorn. „Start“ steht nicht in der Leiste (das Logo führt zur Startseite), bleibt aber als Treffer in der Suche.
- Nav-Links: `--fs-sm`, `--foreground`, Hover `opacity: 0.6`, dazu Text-Scramble beim Hover (380 ms, 30 fps).
- Logo, Nav, Hamburger und Overlay stehen in einem `<header class="site-header">` (Landmark). Das Logo heißt für Screenreader „PTRCKSCHRDTR – zur Startseite“ (sichtbarer Text ist Teil des Namens).
- „CV“ öffnet `/cv.pdf` mit `data-astro-reload` (am View-Transition-Router vorbei).
- Aktiver Bereich über `aria-current="page"`, auch auf Unterseiten (`/blog/<slug>` markiert „Blog“). Sichtbar als 2 px Unterstrich in `--primary-ink` mit `text-underline-offset: 6px`; im mobilen Overlay steht der aktive Link in `--primary` (nur helles Theme, im dunklen gedimmt).
- Suche: ⌘K-Palette (`SearchPalette.tsx`) über Seiten, Projekte und Blogartikel; durchsucht Titel, Beschreibung und Tags. Andere Seitenteile öffnen sie mit `window.dispatchEvent(new Event("open-search"))` (z. B. Kachel „Suche“ auf der 404-Seite). Leermeldung schlägt kürzere Begriffe und Themen vor.

### Mobil (≤ 640 px)

- Logo oben links (`left: var(--grid-pad)`), Suche und Hamburger (zwei Striche → X) oben rechts, Hamburger optisch auf `--grid-pad` ausgerichtet; Such-Button mit `bg-background/80`.
- Vollflächiges, invertiertes Overlay (`background: var(--foreground)`) mit großen Links (`--fs-3xl`, min. 72 px Höhe), gestaffeltes Einblenden (60 ms pro Link).
- Im Overlay unten: Impressum, Datenschutz, Theme-Toggle.
- Geöffnet bleibt der Tastaturfokus im Overlay (Tab läuft im Kreis), Escape schließt und gibt den Fokus an den Hamburger zurück. Logik: `src/scripts/mobileMenu.ts`.

### Section-Indikator (nur Archiv-Startseite, ≥ 1024 px)

Fix bei `right: var(--grid-pad)`, vertikal zentriert, rechtsbündig. Zugänglicher Name „Springe zu: <Label>“ über einen `sr-only`-Präfix (kein `aria-label`). Nummer (`--muted-foreground`, aktiv/Hover `--foreground`) + Linie (aktiv: 28 px, `--primary-ink`, `--glow-sm`); das Label steht absolut links daneben und verschiebt nichts.

---

## 5. Links & Hover

```css
/* Fließtext-Link */
color: var(--foreground);
text-decoration: underline;
text-decoration-color: color-mix(in oklch, var(--foreground) 25%, transparent);
text-underline-offset: 3px;
/* Hover: Linie volle Deckkraft */

/* Hauptnavigation */
color: var(--foreground);         /* Hover: opacity 0.6 */

/* Tertiäre Links („Alle 12 Projekte →") */
color: var(--muted-foreground);   /* Hover: var(--foreground) */
```

Live eingesetzte Hover-Muster:

- Farbwechsel `--muted-foreground` → `--foreground`
- `opacity` auf 0.6–0.85
- Unterstrich wird kräftiger (Links, E-Mail, „Mehr über mich"); in Artikeln wird er `--primary-ink` (Dunkel: Neon-Gelb)
- Textlisten: Nicht gehoverte Einträge dimmen auf 0.4
- Listenzeilen (Startseite, `/projects`, `/blog`), `src/styles/row-hover.css`: Link trägt `.row-hover`, der Titel kommt über `RowTitle.astro` (`.row-title` mit `.row-marker`/`.row-dot` und dem Titeltext in `.row-line`). Beim Hover rückt der Titel per `transform: translateX(24px)` in `--dur-slow`/`--ease-out` ein, ohne neu umzubrechen; der Dot (8 px, `--primary`, 1 px Rand `--primary-edge`) sitzt im frei werdenden Platz, skaliert ein und leuchtet nach 150 ms einmal 600 ms lang mit `--primary-glow` auf. Der Unterstrich (1 px, `currentColor`, als Hintergrund, trägt auch umbrochene Titel) zeichnet sich in `--dur-slow`/`--ease-out` von links ein; nach dem Verlassen bleibt er 200 ms stehen und zieht in `--dur-base`/`--ease-in-out` nach rechts ab. Tastatur-Fokus zeigt denselben Zustand. Nur bei `(hover: hover)`, bei reduzierter Bewegung ohne Übergänge.
- Sekundärer Projekt-Button: Rahmen wird kräftiger, Hintergrund 4 % Foreground

Keine `box-shadow`-Hover zur Hebung, kein Card-Lift. Einzige Ausnahme ist das Leuchten `--glow-md` auf Primär-Buttons (siehe Farbe).

---

## 6. UI-Komponenten

### Textverzeichnis (Archiv-Startseite)

```
Teller — ausgewogen essen, ohne zu zählen     2026
Eine Ernährungs-App für genau eine Nutzerin: …
```

- Grid `1fr auto` ohne Nummerierung (Nummern wirken KI-entworfen, Patrick Dez. 2026), Trennlinie `--rule` oben an der Liste und unter jedem Eintrag.
- Jahr: `--fs-xs`, `--muted-foreground`, Titel `--fs-base`, Gewicht 500.
- Unter dem Titel steht die Beschreibung als einzeiliger Teaser (`.home-list-desc`, `--fs-sm`, `--muted-foreground`, mit Auslassungspunkten gekürzt).
- Liste und Label-Zeile sind gleich breit, auf `--text-max` begrenzt.

### Projekt-Liste (`/projects`)

Gleiches Gerüst wie die Blog-Liste (`src/styles/index-page.css`), Unterschiede:

- **Kachelraster:** Titel (4 Spalten), Platz 1 (5), Platz 2 und 3 (3), darunter die Bereiche. Angepinnt wird per Frontmatter `pinned: 1` bis `3`, freie Plätze füllen die neuesten Projekte. Statt Topografie das Projekt-Cover, `object-fit: cover`, Platz 1 randlos und links ausgerichtet; beim Hover `scale(1.02)` in `--dur-slow`. Projekte ohne Cover (vertraulich) zeigen nur Text: Bereich oben, Name unten. Platz 1 mit Beschreibung und „Ansehen →“, Platz 2 und 3 mit Unterzeile.
- **Bereiche:** Jedes Projekt gehört per Frontmatter `area` zu genau einem: Für Unternehmen · Eigene Produkte · Graffiti & Lettering (`AREAS`, feste Reihenfolge). Die Kacheln sind Sprungmarken mit Anzahl und „↓“, kein Filter: bei rund einem Dutzend Projekten bleibt alles sichtbar, daher auch keine Suche.
- **Alle Projekte:** nach Bereich gruppiert, darin neueste zuerst. Zeile: Name `--fs-base`/500, Unterzeile `--fs-sm` `--muted-foreground`, zwei Stichworte und Jahr (18rem, Tag-Stil), Vorschaubild 7.5rem breit, 3:2 (bis 1100 px 6rem, bis 640 px 80 px rechts neben dem Text). Ohne Cover bleibt der Platz leer.
- **Name und Unterzeile** kommen aus dem Titel, geteilt am „ — “ (`splitTitle()`); ohne Unterzeile steht die Beschreibung.
- **Vorschaubilder:** `scripts/generate-project-thumbs.mjs` verkleinert die Cover beim Build auf 320 und 960 px (WebP, nicht eingecheckt).

### Blog-Liste (`/blog`, `/en/blog`)

Komponente `BlogIndex.astro`, Gerüst in `src/styles/index-page.css`, auf Deutsch und Englisch identisch (englisch: Lead, Filter- und Listen-Labels übersetzt, Datum `en-GB`). Ohne englische Fassungen zeigt `/en/blog` nur den Hero mit Link zum deutschen Blog und ist `noindex`.

Ziel: Orientierung auch bei 100+ Artikeln. Aufbau von oben nach unten:

- **Kachelraster** (`.tiles`, `data-grid-warp`) wie auf der Startseite: 12 Spalten, 1 px Linien in `--rule-strong`, Kacheln `padding: 1.5rem`, Beginn unter `--nav-clearance`, Linien im Topo-Feld (`gridWarp.ts`, `data-grid-warp="lazy"`: ohne Intro, startet erst mit der ersten Mausbewegung oder Berührung; Kachelgruppen mit `data-warp-group` zählen mit ihren einzelnen Kacheln). Zwei Reihen à min. 15rem: Titel (4 Spalten, `t-h1` oben, Lead unten), Platz 1 (5 Spalten), Platz 2 und 3 übereinander (3 Spalten). Darunter die Themen. Bis 1100 px je zwei Kacheln nebeneinander, bis 640 px gestapelt (`padding: 1rem`), Platz 2 und 3 als Zeile mit 80 px Vorschaubild.
- **Angepinnte Beiträge:** Frontmatter `pinned: 1` bis `3` im deutschen Original, die englische Fassung zieht mit. Freie Plätze füllen die neuesten Artikel. Alle im Topografie-Stil, unterschieden über Größe und Ausschnitt: Platz 1 randlos (`variant="header"`, läuft zum Text aus), Titel `clamp(--fs-lg, 2.4vw, --fs-2xl)`/800, Beschreibung und „Lesen →“; Platz 2 nah (190 % Breite), Platz 3 weit (100 %), beide `variant="card"`, Titel `--fs-base`/500. Hover: Fläche 3 % `--foreground`.
- **Themen-Kacheln** (`.topics`), zugleich der Filter: „Alle“ plus die fünf Säulen in fester Reihenfolge (`PILLARS`), Themen ohne Artikel fehlen (die letzte Kachel füllt dann die Reihe). 1 px Linien in `--rule-strong` (Gap + Hintergrund wie im Kachelraster der Startseite), `padding: 1rem`. Name `--fs-base`/500, Anzahl `--fs-xs`, ein Satz dazu in `--fs-sm`, `--muted-foreground`. Aktiv (`aria-pressed`): 2 px Linie oben in `--primary-ink`, zeichnet sich in `--dur-base` von links ein. Klick auf das aktive Thema führt zurück zu „Alle“. Eine Reihe ab 1101 px (Name bis 1400 px in `--fs-sm`), darunter drei Spalten, bis 640 px zwei Spalten ohne Satz.
- **Suche** (`.finder`): Eingabe mit Lupe (16 px) über Titel, Beschreibung und Thema, Linie unten in `--rule-strong`, bei Fokus 2 px `--primary-ink`. Rechts die Trefferzahl (`role="status"`), bei Eingabe „Löschen“. Groß/klein und Akzente egal, mehrere Wörter müssen alle vorkommen, wirkt zusammen mit dem Thema.
- **Alle Artikel** (gefiltert: „Treffer“): kompakte Zeilen ohne Bild, nach Monat gruppiert. Monat links (12rem, `position: sticky` auf `--nav-clearance`), Zeile mit Titel `--fs-base`/500, Beschreibung und rechts Thema und Lesezeit. Linie je Monat `--rule-strong`, je Zeile `--rule`. Bis 1100 px steht der Monat über seinen Zeilen, bis 640 px entfällt die Beschreibung. 12 Zeilen, dann „+ n weitere anzeigen“ in Zwölferschritten.
- **Leer:** „Nichts gefunden. Probier ein anderes Wort oder Thema.“ mit „Alle Artikel zeigen“.

Der Zustand steht in der URL (`?tag=…&q=…&n=…`), ist teilbar und bleibt nach „Zurück“ aus einem Artikel erhalten. Ohne JS erscheinen alle Artikel, Filter und Suche sind ausgeblendet.

### Tags

Überall plain text: `--fs-xs`, UPPERCASE, `--tracking-wide`, `--muted-foreground`. Keine Pillen, kein Hintergrund (auch nicht im Artikel- und Projektkopf, `.post-tag-badge`).

Blogposts tragen genau eine der fünf Themen-Säulen als Tag (Schema erzwingt das): Design Systems · Design Engineering · Motion & Shader · UX & Sprache · Werkstatt. Auf englischen Seiten erscheinen „UX & Sprache“ als „UX & Writing“ und „Werkstatt“ als „Workshop“. Projekte behalten freie Tags.

### Sprachwechsel (Blogpost)

Gibt es zu einem Post die andere Sprachfassung, steht in der Metazeile nach den Tags ein Link „Read in English →“ bzw. „Auf Deutsch lesen →“ (`.lang-switch`): `--fs-sm`, `--foreground`, unterstrichen (1 px, Abstand 0.2em), Hover `--muted-foreground` mit `--dur-fast`. Beide Fassungen verweisen per `hreflang` aufeinander, x-default ist die deutsche. Navigation und Footer bleiben auf englischen Seiten deutsch; Artikel-Footer (KI-Links, Teilen, Vor/Zurück) ist übersetzt.

### Buttons

| Variante | Aussehen | Einsatz |
|---|---|---|
| Projekt primär | Hintergrund `--primary`, Text `--primary-foreground`, Rand `--primary-edge`, `border-radius: 0`, min. 2.75rem hoch, Hover `--glow-md` | „Live-Version" im Projektkopf |
| Projekt sekundär | Transparent, Rahmen `--rule-strong`, `border-radius: 0` | „Repository" |
| Textbutton | Unterstrichener Text, `data-magnetic` | Kontakt-E-Mail |
| „Über“-Kontakt | `<a>` im Stil Projekt primär (`data-magnetic`) bzw. sekundär, eckig, min. 2.75rem hoch, mobil volle Breite | „Projekt anfragen“, „Lebenslauf (PDF)“, „Projekte ansehen“ |

### Cursor (Desktop, `pointer: fine`)

Eigener Cursor, System-Cursor ausgeblendet (`cursor: none`):

- Punkt 6 px in `--primary-ink` mit `--glow-sm`, folgt direkt.
- Ring 28 px, 1.5 px Rahmen, 50 % Deckkraft, folgt per Lerp (0.12).
- `data-cursor="link"`: Ring 48 px, Punkt aus. `data-cursor="button"`: Ring 44 px gefüllt (15 %). `data-cursor="text"`: schmaler Balken.
- Aus bei `pointer: coarse` und `prefers-reduced-motion`.

### Footer

- **Alle Seiten:** `SiteFooter.astro`, von `BaseLayout` direkt nach `<main>` eingebunden (Ausnahmen: Tool, CV, Archiv). Fast schwarz (`oklch(0.15 0.005 75)`, auf Dunkel `oklch(0.1 0.004 75)`), liegt `position: sticky; bottom: 0` unter der Seite und wird beim Scrollen freigelegt (Fenster bis 700 px Höhe: ohne sticky, damit nichts verdeckt bleibt). 10rem Luft oben, vier Spalten Kontakt · Seiten · Folgen · Rechtliches mit 1-px-Linien (Links `--fs-base`, bis 1024 px `--fs-sm`, bis 640 px zwei Spalten), Meta-Zeile (© / Design Engineer — Berlin). Darunter die Wortmarke PTRCKSCHRDTR, randlos und absichtlich angeschnitten (links/rechts je ~5 %, unten 22 %), Topo-Reveal per WebGL2 (`src/scripts/footerWordmark.ts`): Buchstaben als Höhenfeld unter Höhenlinien, Pegel sinkt mit dem freigelegten Anteil, Küste kurz Neon-Gelb; am Anfang stark verzerrt, am Ende sauber. Läuft nur, solange der Footer sichtbar ist; ohne WebGL2 oder bei Reduced Motion statisch.
- **Archiv-Startseite:** behält den alten hellen Footer (`ArchiveFooter.astro`, `BaseLayout` mit `hideFooter`). Er liegt außerhalb des Snap-Containers. Die Rechtszeile in der Kontakt-Section (`.kontakt-footer-link`) ist gestylt wie die im alten Footer (`--fs-xs`, UPPERCASE, `--tracking-wide`, `--muted-foreground`).
- „Cookie-Einstellungen“ öffnet in beiden Varianten den Consent-Banner erneut (`siteConsent.open()`).

### Consent-Banner

`src/components/consent/ConsentBanner.astro`, API in `ConsentScript.astro` (`window.siteConsent`). Erscheint nur, solange keine Entscheidung gespeichert ist.

- Fix unten rechts, Abstand `--grid-pad`, max. 26rem breit; mobil volle Breite zwischen den Rändern. `z-index: 70`.
- Fläche `--background`, Rahmen 1 px `--rule`, `border-radius: 0`, Innenabstand 1.25rem, kein Schatten.
- Titel `--fs-sm`, Gewicht 500. Text `--fs-sm`, `--muted-foreground`, Link „Details“ unterstrichen (40 % → 100 % beim Hover).
- Zwei gleich gewichtete Buttons „Ablehnen“ und „Zulassen“ nebeneinander (Stil wie Projekt sekundär: Rahmen `--rule-strong`, eckig, Hover 60 % + Hintergrund 4 %), min. 2.75rem hoch, `--fs-sm`, Gewicht 500.
- Erneut geöffnet bekommt „Ablehnen“ den Fokus; Escape schließt, sobald eine Entscheidung existiert.

### Tracking-Hinweis (Opt-out pro Gerät)

Inline in `src/components/posthog.astro`. Erscheint nur nach Aufruf mit `?ps-notrack` bzw. `?ps-track` für 4 s, `role="status"`.

- Fix unten mittig, Abstand `--grid-pad`, `z-index: 80`, Innenabstand 0.75rem 1.25rem.
- Fläche `--background`, Rahmen 1 px `--rule`, eckig, kein Schatten, keine Animation.
- Text `--fs-sm`, Gewicht 500, `--foreground`.

### Suchpalette (⌘K)

`src/components/SearchPalette.tsx`, Stil in `src/styles/search.css`. Gleiche Sprache wie Consent-Banner und Textverzeichnis.

- Overlay: `--background` 72 % mit `backdrop-filter: blur(12px)`, keine Abdunklung.
- Fläche: `top: 14vh`, Breite `min(40rem, 100% − 2 × --grid-pad)`, max. `min(36rem, 76vh)` hoch, `--background`, Rahmen 1 px `--rule`, `border-radius: 0`, kein Schatten.
- Eingabe: ohne Icon, `--fs-md`, `--tracking-tight`, Platzhalter „Suchen“ in `--muted-foreground`; rechts „Esc“ als Label. Innenabstand 1.25rem × 1.5rem, Linie `--rule` darunter.
- Gruppen „Seiten“, „Projekte“, „Blog“: Label-Zeile in Großbuchstaben (`--fs-xs`, `--tracking-wide`, `--muted-foreground`) mit Trefferzahl rechts. Liste mit Linie oben und unter jedem Eintrag (keine Gruppen-Icons).
- Treffer: Titel `--fs-base`/500, Beschreibung `--fs-sm` muted, einzeilig gekürzt. Aktiver Treffer (Pfeiltasten oder Hover): Hintergrund 4 % Foreground und Pfeil „→“ rechts (blendet mit `--dur-fast` ein). Fokus-Ring innen (`outline-offset: -2px`), damit der Scrollbereich ihn nicht abschneidet.
- Fußzeile: „↑↓ Wählen · ↵ Öffnen · Esc Schließen“ als Labels, Tasten in `--foreground`/500. Auf Touch-Geräten (`hover: none`) ausgeblendet, ebenso „Esc“ in der Eingabe.
- Leermeldung links, `--fs-sm` muted, schlägt kürzere Begriffe und Themen vor.

### Gradient Studio (`/tools/gradient-generator`)

Tool-Layout (`ToolLayout.astro`): 48 px Kopfzeile mit Zurück-Link, H1 „Gradient Studio“ (`t-label`) und Sprachwechsel `EN`/`DE` (`hreflang`). Darunter füllt das Tool die Höhe (`100dvh`).

- **Aufbau:** Desktop (≥ 768 px) links die Vorschau, rechts ein Bedienfeld 22rem (`bg-card`, Linie links). Mobil oben die Vorschau (46 % Höhe), darunter das Bedienfeld.
- **Vorschau:** Fläche `bg-muted/40`; das Bild steht im gewählten Exportformat zentriert darin (Abstand 32 px, mobil 12 px), mit leichtem Schatten. Gerendert mit `devicePixelRatio` bis 2, längste Kante max. 1600 px.
- **Orb-Griffe:** 20 px Kreise in Orb-Farbe, 2 px weißer Rand; ausgewählt 125 % mit Ring in `--primary`. Ziehen mit Maus oder Finger, Pfeiltasten verschieben um 1 % (mit Shift 5 %). Ein- und ausblendbar („Griffe“).
- **Zeitleiste:** unter der Vorschau, runder Play-Knopf 32 px (`bg-foreground`), Regler für den Zeitpunkt, Zeit in `t-mono`. Leertaste spielt ab.
- **Bedienfeld:** Kopf mit Name (editierbar), Rückgängig/Wiederholen (⌘Z / ⇧⌘Z) und Zufall-Knopf (`bg-foreground`); Schalter „Neue Farben“. Vier Tabs (Gestalten, Bewegung, Text, Export), aktiver Tab mit 2 px Unterstrich in `--primary-ink`. Abschnitte mit `t-label`-Überschrift in Versalien und Linie unten, Reihen als Raster Label 6.75rem / Regler / Wert.
- **Presets:** 13 Kacheln (16:10, Radius `md`) in Gruppen Hell, Dunkel, Kräftig, Diese Seite; aktiv mit 2 px Ring in `--foreground`.
- **Buttons:** Primär `bg-foreground` / `text-background`, sekundär Rand + `bg-muted`; `t-small`, Radius `md`.
- **Renderer:** ein WebGL-Shader für Vorschau, Bild-, Video- und Embed-Export (Fallback Canvas 2D). Orbs als weicher Gauß-Abfall (σ = Weichheit / 1100 der längeren Kante), Mischmodi Normal, Aufhellen, Multiplizieren, Weiches Licht. Korn als Overlay, Zellgröße wächst ab 1080 px kürzerer Kante mit der Ausgabegröße.
- **Text-Layer:** Geist, Titel 600 mit −0.025 em Laufweite, Untertitel 400 mit 82 % Deckkraft; Größe relativ zur kürzeren Kante, Rand 7 %. Textfarbe automatisch Schwarz oder Weiß nach höherem WCAG-Kontrast; der Wert steht im Text-Tab.
- **Export:** 13 Formate in vier Gruppen plus eigene Größe (16–8192 px) und 2×. Bild: PNG, JPG, WebP, SVG. Bewegung: MP4, WebM (WebCodecs + Mediabunny, Fallback MediaRecorder), GIF (max. 640 px, 15 fps, ohne Korn), PNG-Sequenz als ZIP. Code: CSS, CSS animiert, Tailwind, SVG, Embed. Video-, GIF- und ZIP-Bibliotheken laden erst beim Klick.

### Weitere Komponenten

| Komponente | Datei | Live |
|---|---|---|
| `ReadingProgress` | `src/components/astro/ReadingProgress.astro` | Artikel: 2 px Linie oben in `--primary-ink` mit `--glow-sm` |
| `Lightbox` | `src/components/astro/Lightbox.astro` | Artikel |
| `ArticleFooter` | `src/components/astro/ArticleFooter.astro` | Artikel: KI-Links, Teilen, Vor/Zurück als zwei Kacheln (1 px `--rule-strong`, `padding: 1.5rem`, Hover 3 % `--foreground`, mobil gestapelt) |
| `ContactCta` | `src/components/astro/ContactCta.astro` | Ende jeder Case Study: Überschrift `--fs-xl`/600, Text `--fs-base` muted (42ch), E-Mail als `mailto:`-Link (`--fs-lg`, Unterstrich `--rule-strong`, 2.75rem hoch), „E-Mail kopieren“ und „Lebenslauf (PDF)“ als Textbuttons; Linie `--rule` oben |
| Kopieren-Buttons | `src/scripts/copyButtons.ts` | Jedes `[data-copy]` kopiert den Wert und zeigt 2 s „Kopiert“ im `[data-copy-label]` (Archiv-Startseite Kontakt, `ContactCta`) |
| `TopoField` | `src/components/astro/TopoField.astro` + `src/scripts/topoField.ts` | Blog-Header (`variant="header"`), angepinnte Kacheln in der Blog-Übersicht (`variant="header"` und `"card"`), Vorschaubilder mobil in der Blog-Übersicht und in Prev/Next (`variant="thumb"`) |
| `ConsentBanner` | `src/components/consent/ConsentBanner.astro` | Global, bis zur Entscheidung |
| `LiquidToggle` | `src/components/LiquidToggle.tsx` | Theme-Toggle |
| `SearchPalette` | `src/components/SearchPalette.tsx` | ⌘K-Suche |
| `SectionIndicator` | `src/components/astro/SectionIndicator.astro` | Archiv-Startseite |
| `GradientStudio` | `src/components/gradient-studio/` + `src/lib/gradient/` | Tool `/tools/gradient-generator` und `/en/tools/gradient-generator` (Abschnitt „Gradient Studio“) |
| `<gradient-studio>` | `src/lib/gradient/embed.ts` → `/embed/gradient-studio.js` | Web Component zum Einbetten auf fremden Seiten |

---

## 7. Bilder & Medien

- Bilder sind die Farbquelle der Seite.
- **Blog-Header (Topografie):** Blogposts haben kein Cover-Foto mehr. Jeder Post bekommt automatisch ein eigenes Gelände aus Höhenlinien, berechnet aus dem Slug (Form) und dem ersten Tag (Dichte: Design Systems 1.3, Design Engineering 1.2, Motion & Shader 1.1, Werkstatt 1, UX & Sprache 0.8). Gleicher Slug ergibt immer dasselbe Bild.
  - Linien `--foreground`, jede fünfte Linie kräftiger. Header: keine eigene Fläche, Linien liegen auf dem Seitenhintergrund und laufen nach unten aus (Maske `linear-gradient(to bottom, #000 40%, transparent)`). Vorschaubilder: auf `--muted`. Header: 18 Linien × Dichte, 0.6 / 1.1 px. Vorschaubild: 9 Linien × Dichte, 0.5 / 0.9 px.
  - **Standbild:** Der Build rechnet pro Post Header-, Vorschau- und OG-Standbild auf der CPU (`scripts/generate-topo-images.mjs`, kein WebGL) als Alpha-Masken (Linien, Gipfel-Linie, Gipfel-Fläche) nach `public/images/topo/` (nicht eingecheckt). Die Seite färbt sie per CSS-Maske ein, daher ein Satz Dateien für Hell und Dunkel.
  - **Animation:** Ein WebGL2-Shader (`src/lib/topo-field.mjs`, dieselbe Rechnung wie das Standbild) lässt die Linien langsam wandern. Er startet erst nach der ersten Interaktion (Scroll, Zeiger, Taste) oder nach 4 s, beginnt beim Standbild (t = 0) und blendet in `--dur-slow` / `--ease-out` über. Alle Flächen einer Seite teilen sich einen WebGL-Kontext; gezeichnet wird nur, was sichtbar ist, mit max. 30 fps.
  - Bei `prefers-reduced-motion` oder ohne WebGL2 bleibt das Standbild stehen.
  - **Gipfel-Highlight:** Pro Fläche ist genau eine Höhenlinie markiert, die oberste, über der nur ~4 % des Feldes liegen (96. Perzentil bei t = 0, `topoHiLevel()`, je Variante eigenes Seitenverhältnis). Die Linie zeichnet in `--primary-ink` (Hell Schwarz, Dunkel Neon-Gelb), die Fläche darüber in `--primary` mit `--topo-fill` (Hell 0.6 wie ein Textmarker, Dunkel 0.14). Standbild = drei Masken pro Variante (`…-fill`, Linien, `…-hi`), der Shader setzt dieselben drei Ebenen zusammen. Bewegt sich das Feld, wandert der Gipfel mit und kann kleiner werden oder verschwinden.
  - Wer das Feld ändert, ändert Shader und CPU-Fassung in `topo-field.mjs` gemeinsam und erhöht `TOPO_VERSION`.
- **Cover-Höhe (Header):** `55vh`, min. 300 px, max. 600 px (mobil `40vh`, min. 200 px).
- **Projekt-Cover:** statisches Bild, `object-fit: cover`. Projekte ohne Cover: ruhige Fläche in `--muted`, keine Animation.
- **Inline-Bilder:** volle Containerbreite, natürliche Proportionen.
- **Codeblöcke und Inline-Code:** Hintergrund `--muted`, `border-radius: 0`.
- **OG-Bilder:** Blog: Topografie-Standbild 1200×630 (14 Linien × Dichte, 1.1 / 2 px, Hell, mit gelbem Gipfel 0.6). Projekte: Cover in Graustufen mit Korn. Default 1920×1080.

---

## 8. Motion & Animation

### Grundprinzipien

- Weiche Einblendungen (Opacity) mit vertikalem Versatz, keine Slide-ins von der Seite.
- Hauskurve: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`).

### Motion-Tokens (`global.css`)

| Token | Wert | Einsatz |
|---|---|---|
| `--dur-fast` | 150 ms | Hover Farbe/Opacity, kleine Zustandswechsel |
| `--dur-base` | 250 ms | Overlays, Linien, Vorschauen |
| `--dur-slow` | 450 ms | Reveals, größere Einblendungen |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Standard für alles, was erscheint |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Hin-und-her-Bewegungen (Scroll-Hinweis) |

Alle Transitions in Astro-Komponenten und CSS-Dateien nutzen diese Tokens; keine freien Dauern oder `ease`. Die Suche nutzt die Tokens ebenfalls (`src/styles/search.css`); übrige React-Komponenten (shadcn im Tool, Toggle) bringen eigene Werte mit.
- `prefers-reduced-motion: reduce` wird überall respektiert (globaler Reset in `animations.css`, Snap aus, Cursor aus, Reveals, Scramble und Distort prüfen die Einstellung).

### Live-Werte

| Effekt | Dauer | Easing / Details |
|---|---|---|
| Hover Farbe / Opacity | `--dur-fast` / `--dur-base` | `--ease-out` |
| Wort-Reveal (`reveal-word`) | `--dur-slow`, 35 ms Versatz pro Wort | `--ease-out`, `translateY(110%)` → 0 |
| Hero-Fade (Archiv-Startseite) | 600 ms | `--ease-out` |
| Mobiles Overlay | 280 ms, Links 450 ms gestaffelt | Hauskurve, `translateY(12px)` |
| Scroll-Hinweis | 2.5 s, 3 Durchläufe, dann Ruhe | `--ease-in-out`, 5 px auf und ab |
| Nav-Scramble | 380 ms | 30 fps |
| Consent-Banner | `--dur-base` | `--ease-out`, `translateY(12px)` + Fade; aus bei Reduced Motion |
| Suchpalette | Öffnen `--dur-base`, Schließen `--dur-fast` | Öffnen `--ease-out`, `translateY(8px)` + Fade, Overlay Fade; Schließen `--ease-in-out` Fade; aus bei Reduced Motion |
| Topografie-Header | `--dur-slow` Überblendung, danach Dauerbewegung (sehr langsam), max. 30 fps | `--ease-out`; Start nach erster Interaktion oder 4 s; aus bei Reduced Motion |
| Gradient Studio: Animation | Loop 2–20 s (Standard 8 s), Vorschau mit `requestAnimationFrame` | Wandern (Lissajous, Frequenz 1–2), Atmen (Größe bis ±24 %), Farbwechsel (OKLCH-Farbton), Filmkorn pro Bild, Flow (Domain Warp). Bei t = 0 gelten die Reglerwerte; startet pausiert, Reduced Motion zeigt einen Hinweis |
| Gradient Studio: Embed | wie eingestellt | pausiert außerhalb des Sichtbereichs, steht still bei Reduced Motion oder `static`; `interactive`: Orbs folgen der Maus (Dämpfung 0.08 pro Bild) |
| Gradient Studio: UI | 150 ms | Tabs, Schalter, Preset-Ringe (Tailwind `duration-150`) |
| Seitenwechsel | Standard | Astro `ViewTransitions`, kein eigenes `transition:name` |

Ausnahmen mit festen Werten: Hero-Fade, Scroll-Hinweis, Nav-Scramble (JS) und Overlay-Staffelung.

### Signature-Effekte

- **Distort-Text (Three.js):** Hero- und Kontakt-Headline auf der Archiv-Startseite, nur Desktop (`hover: hover`, `pointer: fine`).
- **Topografie:** Blog-Header und Vorschaubilder.
- **Liquid Toggle:** Theme-Umschalter.
- **Gradient Studio:** WebGL-Verläufe mit Korn, nahtlos loopend.
- **Magnetische Elemente:** `data-magnetic` (Logo, E-Mail).

---

## 9. Formen

Grundsatz: **eckig**. Radius `0` für Buttons, Code, Bilder und Thumbnails. Runde Formen nur für schwebende UI: `999px` (Nav-Pillen, Toggle), `50%` (Cursor), `1–2px` (Fokus-Ringe, Indikator).

Keine Schatten im Seiten-UI. shadcn-Komponenten (Sheet, Slider) bringen eigene Schatten mit; sie werden nur im Tool verwendet. Die Suche nutzt den shadcn-Dialog nur als Technik und überschreibt Radius und Schatten.

---

## 10. Barrierefreiheit (Ist-Stand)

- Skip-Link „Zum Inhalt springen".
- Sichtbare Fokus-Ringe: `outline: var(--focus-width) solid var(--focus-color)` (2 px, Hell `--foreground`, Dunkel Neon-Gelb, ≥ 3:1) mit Abstand zum Inhalt. `--focus-offset` 4 px für Links und Buttons, `--focus-offset-row` 8 px für ganze Listenzeilen (Startseite, Projekte, Blog), die links und rechts keinen Innenabstand haben. Ein Grundstil auf `:where(a, button, [tabindex]):focus-visible` deckt alle Elemente ohne eigenen Fokus-Stil ab.
- Theme-Toggle als `role="switch"` mit Label.
- Mobiles Menü mit `aria-expanded`, `inert` im geschlossenen Zustand, Escape schließt.
- Kleine Text-Links und -Buttons mindestens 24 px hoch (`--hit-min`): Footer, Textbuttons der Blog-Übersicht, Teilen/KI-Links, Kontaktzeilen.
- Sichtbarer Text ist immer Teil des zugänglichen Namens (WCAG 2.5.3): keine abweichenden `aria-label`s auf Logo, Section-Indikator und Vor/Zurück-Links; Pfeile sind `aria-hidden`.
- Externe PDF-Links nennen „(PDF)“ und tragen einen `sr-only`-Hinweis „öffnet in neuem Tab“.
- Gradient Studio: H1 im Tool-Header, Abschnittsüberschriften als `h2`, Tabs mit `role="tab"`/`tabpanel`, Schalter als `role="switch"`, Regler, Farbfelder und Auswahlfelder mit Namen, Orb-Griffe per Tastatur verschiebbar, Export-Fortschritt als `role="status"`, Kontrastanzeige für den Text-Layer.
- Stand 2026-12-10: axe-core (WCAG 2.1 A/AA + Best Practices) ohne Befund auf allen Kernseiten, Hell und Dunkel, 1440 und 390 px.

---

## 11. Do's und Don'ts

### Do

- Leerraum bewusst einsetzen.
- Linksbündig setzen.
- Nur Geist verwenden; Hierarchie über Größe, Gewicht, Laufweite und Abstand.
- Trennlinien: `1px solid var(--rule)`.
- Schriftgrößen über `--fs-*`, Dauern über `--dur-*`, Kurven über `--ease-*`.
- `data-cursor="link"` auf klickbare Elemente.
- `prefers-reduced-motion` bei jeder neuen Animation prüfen.
- **Diese Datei im selben Commit aktualisieren, wenn sich das Design ändert.**

### Don't

- ❌ Keine zweite Schriftfamilie (kein Font-Mix)
- ❌ Keine Google Fonts / CDN-Fonts
- ❌ Keine `box-shadow` im Seiten-UI (Ausnahme: `--glow-*` in `--primary`)
- ❌ Kein Gelb auf hellem Grund als Text, Linie oder Punkt (≈ 1.1:1); keine Überschriften, keine großen Flächen; keine zweite Akzentfarbe
- ❌ Kein Card-Lift (`translateY(-Xpx)` als Hover)
- ❌ Kein zentrierter Fließtext, kein Blocksatz
- ❌ Keine hardcodierten Farben im UI — immer Tokens oder `color-mix()` mit `--foreground` bzw. `--primary`
- ❌ Kein Text unter 12 px, keine zusätzliche `opacity` auf lesbarem Text
- ❌ Keine Ziele in die Regelabschnitte schreiben, die noch nicht live sind

---

## 12. Dateistruktur

```
src/
├── layouts/
│   ├── BaseLayout.astro     Globales Layout, Corner-Nav, Mobile-Overlay, Footer, Cursor
│   ├── PostLayout.astro     Artikel/Projekt mit Cover, Tags, Projekt-Buttons
│   ├── LegalLayout.astro    Impressum, Datenschutz mit Inhaltsverzeichnis
│   ├── ToolLayout.astro     Tools (Gradient Studio), mit lang und hreflang
│   └── PrintLayout.astro    CV / PDF
├── components/
│   ├── astro/               ArticleFooter, CustomCursor, Lightbox, ReadingProgress, SectionIndicator, SiteFooter, …
│   ├── ui/                  shadcn-Komponenten
│   ├── gradient-studio/     Gradient Studio (UI: Stage, Tabs, Controls, i18n)
│   └── *.tsx                LiquidToggle, SearchPalette
├── lib/                     content (Abfragen, Slugs), format (Datum), theme (Dark Mode für React), topo-field (Topografie: Shader + CPU-Fassung), gradient/ (Zustand, Renderer, Bewegung, Export, Embed)
├── scripts/                 magnetic, mobileMenu, navScramble, contactLinks, pixelTextHover (lädt Three.js nach), textReveal, …
├── styles/
│   ├── global.css           Tokens (fs, leading, tracking, rule, motion), Grid-Utilities
│   ├── typography.css       t-* Klassen
│   ├── animations.css       Keyframes, Reveal, Reduced Motion
│   ├── prose.css            Markdown-Styling
│   ├── index-page.css       Gerüst von /blog, /projects, /about, 404 und Rechtstexten
│   └── fonts.css            @font-face Geist / Geist Mono
docs/
├── content-plan/            Content-Plan (README) und Ideen-Backlog
└── styleguide.md            Dieses Dokument
```

---

## 13. Roadmap (noch nicht live)

Hier stehen Ziele. Sobald etwas gebaut ist, wandert es in die Regelabschnitte oben.

| Ziel | Herkunft |
|---|---|
| Akzentwort: ein Wort pro Headline in Geist Oblique 10° (`.accent-word`) | Styleguide alt |
| Cursor als technisches Kreuz / Punkt ohne Ring-Expansion | Styleguide alt |
| Ungenutzte shadcn-Tokens (`--chart-*`, `--sidebar-*` …) entfernen | Design-Audit, Tokens |
| Eigene `view-transition-name`s für Seitenwechsel | Design-Audit, Motion |
| Englische Navigation und Footer auf `/en/`-Seiten | Content-Strategie (Dez. 2026) |
