# ptrckschrdtr.de — Design Styleguide

**Status:** Living document — beschreibt den **Live-Stand** der Seite
**Letzte Aktualisierung:** 2026-12-10 (Abgleich mit `main` @ `aa8a0ad` + Lighthouse-PR)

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
| `--text-max` | `800px` | Maximale Breite für Text und Textlisten (`.prose-col`) |
| `.wide-col` | `min(100%, 1200px)` | Bilder, Tabellen, breite Listen |
| `.prose` / `.t-prose` | `65ch` | Markdown-Fließtext in Artikeln |

- Inhalte sind **linksbündig** und nicht zentriert (`.prose-col` hat bewusst kein `margin: auto`).
- Die rechte Bildschirmhälfte darf leer bleiben.

### Startseite

Fünf Vollbild-Sections (`.snap-section`, je `100dvh`) mit `scroll-snap-type: y mandatory`:
Intro · Über · Arbeit · Gedanken · Kontakt. Inhalt sitzt jeweils unten (`justify-content: flex-end`).
Mit `prefers-reduced-motion: reduce` wird Snap abgeschaltet und die Sections werden `height: auto`.

**Bekannte Abweichung:** Bei niedrigen Viewports (z. B. 390×844, 1280×720) ist der Inhalt der Über-Section höher als `100dvh` und wird abgeschnitten (siehe Design-Audit, Befund 1).

### Unterseiten

Index-Seiten (`/projects`, `/blog`) starten mit einem Hero über `100dvh`, Titel und Lead unten links (`padding-bottom: 5rem`).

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
| `t-hero` | `clamp(3.052rem, 7vw, 9rem)` (49–144 px) | 800 | 1.1 (Startseite: 0.92) | −0.03em |
| `t-h1` | `clamp(2.441rem, 4.5vw, 5rem)` (39–80 px) | 800 | 1.1 | −0.03em |
| `t-h2` | `clamp(1.953rem, 3vw, 3rem)` (31–48 px) | 800 | 1.3 | −0.03em |
| `t-h3` | `clamp(1.563rem, 2.2vw, 2.25rem)` (25–36 px) | 700 | 1.3 | −0.03em |

### Text-Klassen (fix)

| Klasse | Größe | Gewicht | Zeilenhöhe |
|---|---|---|---|
| `t-lead` | `clamp(1.125rem, 1.2vw, 1.25rem)` | 400 | 1.6 |
| `t-body` | 1rem | 400 | 1.6 |
| `t-small` | 0.8rem (12.8 px) | 400 | 1.6 |
| `t-label` | 0.64rem (10.24 px), UPPERCASE, `letter-spacing: 0.06em` | 500 | 1.6 |
| `t-mono` | 0.8rem, Geist Mono | 400 | 1.6 |
| `t-prose` | 1rem, max. 65ch | 400 | 1.8 |

### Skala (Major Third, 1.250)

Definiert in `global.css` unter `:root`:
`--text-xs` 0.64rem · `--text-sm` 0.8rem · `--text-base` 1rem · `--text-md` 1.25rem · `--text-lg` 1.563rem · `--text-xl` 1.953rem · `--text-2xl` 2.441rem · `--text-3xl` 3.052rem.

**Achtung:** Diese Namen überschreiben Tailwinds gleichnamige Variablen. Tailwind-Klassen wie `text-xs` / `text-sm` liefern auf dieser Seite 10.24 px / 12.8 px statt 12 px / 14 px.

### Artikel-Überschriften (`.prose`)

| Element | Größe | Gewicht |
|---|---|---|
| h1 | `--text-2xl` | 800 |
| h2 | `--text-xl` | 800 |
| h3 | `--text-lg` | 700 |
| h4–h6 | `--text-md` bis `--text-sm` | 700 |

### Gewichte im Einsatz

400 (Text) · 500 (UI, Listentitel, Labels) · 700 (h3–h6) · 800 (Hero, h1, h2).

### Ausrichtung

Linksbündig. Kein Blocksatz, kein zentrierter Fließtext.

### Formatierung im Fließtext

Artikel dürfen `<em>` für einzelne Begriffe und Zitate nutzen (live in mehreren Beiträgen). `<strong>` wird im Fließtext nicht eingesetzt.

---

## 3. Farbe

**Das UI ist monochrom.** Farbe kommt aus Projekt- und Artikelbildern sowie aus dem Gradient-Generator-Tool.

### Palette (OKLCH, warmer Farbton 75)

| Token | Hell | Dunkel |
|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.14 0.004 75)` |
| `--foreground` | `oklch(0.15 0.005 75)` | `oklch(0.97 0.003 75)` |
| `--muted` | `oklch(0.96 0.003 75)` | `oklch(0.24 0.005 75)` |
| `--muted-foreground` | `oklch(0.50 0.007 75)` (~6:1 auf Weiß) | `oklch(0.65 0.006 75)` |
| `--border` | `oklch(0.90 0.004 75)` | `oklch(1 0 0 / 10%)` |
| `--mesh-warm` / `--mesh-cool` | `oklch(0.91 0.005 75)` / `oklch(0.88 0.004 90)` | `oklch(0.22 0.005 75)` / `oklch(0.20 0.004 90)` |

Die übrigen shadcn-Tokens (`--primary`, `--secondary`, `--accent`, `--chart-*`, `--sidebar-*`, `--radius`) sind vorhanden, werden aber kaum oder gar nicht verwendet.

### Trennlinien

```css
border-top: 1px solid color-mix(in oklch, var(--foreground) 12%, transparent);
```

Wird direkt in den Komponenten geschrieben (kein eigenes Token). Eine Stelle nutzt 8 % (Kontakt-Footer der Startseite).

### Text-Selektion

Invertiert: `background: var(--foreground); color: var(--background)`.

### Dark Mode

Klasse `.dark` auf `<html>`. Startwert aus `localStorage.theme`, sonst `prefers-color-scheme`. FOUC-Schutz per Inline-Skript, Übernahme über View Transitions. `theme-color`: `#ffffff` / `#0a0907`.

### Graustufen per Opacity (live)

Mehrere Elemente hellen `--muted-foreground` oder `--foreground` zusätzlich über `opacity` auf (Scroll-Hinweis 0.55, Stichworte 0.6, Section-Indikator 0.25, gedimmte Listeneinträge 0.25). Diese Werte liegen unter WCAG AA (siehe Design-Audit, Befund 6).

---

## 4. Navigation

### Desktop (≥ 641 px): Corner-Navigation

```
Ecke oben links:   PTRCKSCHRDTR (Logo → Startseite)
Ecke oben rechts:  Start · Über · Blog · Projekte · Search ⌘K
Ecke unten links:  Theme-Toggle (Liquid Toggle)
```

- Fix positioniert bei `top: 2rem`, `left/right: 2.5rem`.
- Logo und Nav liegen auf einer halbtransparenten Pille: `background: color-mix(in oklch, var(--background) 55%, transparent)`, `backdrop-filter: blur(12px) saturate(160%)`, `border-radius: 999px`.
- Nav-Links: `--text-sm`, `--muted-foreground`, Hover `--foreground`, dazu Text-Scramble beim Hover (380 ms, 30 fps).
- Aktive Seite über `aria-current="page"`.
- Suche: ⌘K-Palette (`SearchPalette.tsx`) über Seiten, Projekte und Blogartikel.

### Mobil (≤ 640 px)

- Logo oben links, Suche und Hamburger (zwei Striche → X) oben rechts.
- Vollflächiges, invertiertes Overlay (`background: var(--foreground)`) mit großen Links (`--text-3xl`, min. 72 px Höhe), gestaffeltes Einblenden (60 ms pro Link).
- Im Overlay unten: Impressum, Datenschutz, Theme-Toggle.
- Geöffnet bleibt der Tastaturfokus im Overlay (Tab läuft im Kreis), Escape schließt und gibt den Fokus an den Hamburger zurück. Logik: `src/scripts/mobileMenu.ts`.

### Section-Indikator (nur Startseite, ≥ 1024 px)

Fix am rechten Rand, vertikal zentriert. Nummer + Linie, Label der aktiven Section sichtbar.

---

## 5. Links & Hover

```css
/* Fließtext-Link */
color: var(--foreground);
text-decoration: underline;
text-decoration-color: color-mix(in oklch, var(--foreground) 25%, transparent);
text-underline-offset: 3px;
/* Hover: Linie volle Deckkraft */

/* Tertiäre Links (Nav, „Alle Projekte →") */
color: var(--muted-foreground);   /* Hover: var(--foreground) */
```

Live eingesetzte Hover-Muster:

- Farbwechsel `--muted-foreground` → `--foreground`
- `opacity` auf 0.6–0.85
- Unterstrich wird kräftiger (Links, E-Mail, „Mehr über mich")
- Textlisten: Nicht gehoverte Einträge dimmen auf 0.25
- Sekundärer Projekt-Button: Rahmen wird kräftiger, Hintergrund 4 % Foreground

Keine `box-shadow`-Hover, kein Card-Lift.

---

## 6. UI-Komponenten

### Textverzeichnis (Projekte, Gedanken)

```
01    Teller — ausgewogen essen, ohne zu zählen     2026
```

- Grid `2.5rem 1fr auto`, Trennlinie 12 % oben/unten.
- Nummer und Jahr: `--text-xs`, `--muted-foreground`, Titel `--text-base`, Gewicht 500.
- **Hover-Vorschau** (Desktop ≥ 901 px, `hover: hover`): Cover-Bild erscheint fix rechts (`right: 10%`, Breite `clamp(200px, 22vw, 380px)`, 4:3), Fade 300 ms.
- Startseite: Liste auf `--text-max` begrenzt. `/projects`: volle Breite.

### Blog-Liste (`/blog`)

Filterzeile mit Tags + Anzahl, darunter Einträge mit Thumbnail links, Datum · Lesezeit, Titel, Beschreibung und Tags als Großbuchstaben-Text.

### Tags

- In Listen: plain text, `--text-xs`, UPPERCASE, `--muted-foreground`.
- Im Artikel- und Projektkopf: Pille (`.post-tag-badge`): Höhe 1.25rem, `border-radius: 9999px`, `--text-sm`, Gewicht 500, Hintergrund `--secondary`.

### Buttons

| Variante | Aussehen | Einsatz |
|---|---|---|
| Projekt primär | Hintergrund `--foreground`, Text `--background`, `border-radius: --radius-md`, min. 2.75rem hoch | „Live-Version" im Projektkopf |
| Projekt sekundär | Transparent, Rahmen 25 % Foreground | „Repository" |
| Textbutton | Unterstrichener Text, `data-magnetic` | Kontakt-E-Mail |
| shadcn `Button` | Hintergrund `--foreground`, `data-magnetic` | CTA auf der About-Seite |

### Cursor (Desktop, `pointer: fine`)

Eigener Cursor, System-Cursor ausgeblendet (`cursor: none`):

- Punkt 6 px, folgt direkt.
- Ring 28 px, 1.5 px Rahmen, 50 % Deckkraft, folgt per Lerp (0.12).
- `data-cursor="link"`: Ring 48 px, Punkt aus. `data-cursor="button"`: Ring 44 px gefüllt (15 %). `data-cursor="text"`: schmaler Balken.
- Aus bei `pointer: coarse` und `prefers-reduced-motion`.

### Footer

- **Global:** Name + „Design Engineer — Berlin" links, Social-Links und E-Mail rechts; darunter © und Impressum · Datenschutz · Cookie-Einstellungen in Großbuchstaben (`--text-xs`).
- **Startseite:** Der globale Footer liegt außerhalb des Snap-Containers und ist dort nicht erreichbar. Stattdessen gibt es eine eigene Rechtszeile in der Kontakt-Section (`t-small`).
- „Cookie-Einstellungen“ öffnet in beiden Varianten den Consent-Banner erneut (`siteConsent.open()`).

### Consent-Banner

`src/components/consent/ConsentBanner.astro`, API in `ConsentScript.astro` (`window.siteConsent`). Erscheint nur, solange keine Entscheidung gespeichert ist.

- Fix unten rechts, Abstand `--grid-pad`, max. 26rem breit; mobil volle Breite zwischen den Rändern. `z-index: 70`.
- Fläche `--background`, Rahmen 1 px `--border`, `border-radius: --radius-md`, Innenabstand 1.25rem, kein Schatten.
- Titel `--text-sm`, Gewicht 500. Text `--text-sm`, `--muted-foreground`, Link „Details“ unterstrichen (40 % → 100 % beim Hover).
- Zwei gleich gewichtete Buttons „Ablehnen“ und „Zulassen“ nebeneinander (Stil wie Projekt sekundär: Rahmen 25 % Foreground, Hover 60 % + Hintergrund 4 %), min. 2.75rem hoch, `--text-sm`, Gewicht 500.
- Erneut geöffnet bekommt „Ablehnen“ den Fokus; Escape schließt, sobald eine Entscheidung existiert.

### Weitere Komponenten

| Komponente | Datei | Live |
|---|---|---|
| `ReadingProgress` | `src/components/astro/ReadingProgress.astro` | Artikel |
| `Lightbox` | `src/components/astro/Lightbox.astro` | Artikel |
| `ArticleFooter` | `src/components/astro/ArticleFooter.astro` | Artikel (Teilen, Prev/Next) |
| `HalftoneImage` | `src/components/HalftoneImage.tsx` | Blog-Cover |
| `ConsentBanner` | `src/components/consent/ConsentBanner.astro` | Global, bis zur Entscheidung |
| `LiquidToggle` | `src/components/LiquidToggle.tsx` | Theme-Toggle |
| `SearchPalette` | `src/components/SearchPalette.tsx` | ⌘K-Suche |
| `SectionIndicator` | `src/components/astro/SectionIndicator.astro` | Startseite |
| `GradientGenerator` | `src/components/GradientGenerator.tsx` | Tool |

---

## 7. Bilder & Medien

- Bilder sind die Farbquelle der Seite.
- **Blog-Cover:** Statisches Bild als LCP, darüber Halbton-Rendering (`HalftoneImage`) mit Scroll-Effekt. Der Shader startet erst bei der ersten Interaktion (Scroll, Zeiger, Taste) oder nach 4 s und blendet dann in 700 ms ein.
- **Cover-Höhe:** `55vh`, min. 300 px, max. 600 px (mobil `40vh`, min. 200 px), `object-fit: cover`.
- **Ohne Cover:** Platzhalter mit drei driftenden, weichgezeichneten Orbs aus `--mesh-warm` / `--mesh-cool` (12–18 s).
- **Inline-Bilder:** volle Containerbreite, natürliche Proportionen.
- **Codeblöcke:** Hintergrund `--muted`, `border-radius: 0.5rem`; Inline-Code `0.25rem`.
- **OG-Bilder:** Post-Cover als 1200×630-Halbton vorgerendert, Default 1920×1080.

---

## 8. Motion & Animation

### Grundprinzipien

- Weiche Einblendungen (Opacity) mit vertikalem Versatz, keine Slide-ins von der Seite.
- Hauskurve: `cubic-bezier(0.16, 1, 0.3, 1)`.
- `prefers-reduced-motion: reduce` wird überall respektiert (globaler Reset in `animations.css`, Snap aus, Cursor aus, Reveals, Scramble und Distort prüfen die Einstellung).

### Live-Werte

| Effekt | Dauer | Easing / Details |
|---|---|---|
| Hover Farbe / Opacity | 150–250 ms | meist `ease` |
| Wort-Reveal (`reveal-word`) | 700 ms, 55 ms Versatz pro Wort | Hauskurve, `translateY(110%)` → 0 |
| Hero-Fade (Startseite) | 900 ms | Hauskurve |
| Mobiles Overlay | 280 ms, Links 450 ms gestaffelt | Hauskurve, `translateY(12px)` |
| Hover-Vorschau | 300 ms | Hauskurve |
| Scroll-Hinweis | 2.5 s, endlos | `ease-in-out`, 5 px auf und ab |
| Nav-Scramble | 380 ms | 30 fps |
| Consent-Banner | 300 ms | Hauskurve, `translateY(12px)` + Fade; aus bei Reduced Motion |
| Cover-Orbs | 12–18 s, endlos | `ease-in-out alternate` |
| Seitenwechsel | Standard | Astro `ViewTransitions`, kein eigenes `transition:name` |

Es gibt keine Motion-Tokens; Werte stehen direkt in den Komponenten.

### Signature-Effekte

- **Distort-Text (Three.js):** Hero- und Kontakt-Headline auf der Startseite, nur Desktop (`hover: hover`, `pointer: fine`).
- **Halbton-Cover:** Blogartikel.
- **Liquid Toggle:** Theme-Umschalter.
- **Magnetische Elemente:** `data-magnetic` (Logo, E-Mail).

---

## 9. Formen

Live eingesetzte Radien: `999px` / `9999px` (Nav-Pillen, Tags, Toggle), `50%` (Cursor, Orbs), `0.5rem` (Projekt-Buttons, Codeblöcke), `0.25rem` (Inline-Code), `1–2px` (Fokus-Ringe, Indikator). Inhaltsbilder und Thumbnails haben keinen Radius.

Keine Schatten im Seiten-UI. shadcn-Komponenten (Dialog, Sheet, Slider) bringen eigene Schatten mit; sie werden nur in der Suche und im Tool verwendet.

---

## 10. Barrierefreiheit (Ist-Stand)

- Skip-Link „Zum Inhalt springen".
- Sichtbare Fokus-Ringe (`outline: 2px solid var(--foreground)`).
- Theme-Toggle als `role="switch"` mit Label.
- Mobiles Menü mit `aria-expanded`, `inert` im geschlossenen Zustand, Escape schließt.

---

## 11. Do's und Don'ts

### Do

- Leerraum bewusst einsetzen.
- Linksbündig setzen.
- Nur Geist verwenden; Hierarchie über Größe, Gewicht, Laufweite und Abstand.
- Trennlinien: `1px solid color-mix(in oklch, var(--foreground) 12%, transparent)`.
- `data-cursor="link"` auf klickbare Elemente.
- `prefers-reduced-motion` bei jeder neuen Animation prüfen.
- **Diese Datei im selben Commit aktualisieren, wenn sich das Design ändert.**

### Don't

- ❌ Keine zweite Schriftfamilie (kein Font-Mix)
- ❌ Keine Google Fonts / CDN-Fonts
- ❌ Keine `box-shadow` im Seiten-UI
- ❌ Kein Card-Lift (`translateY(-Xpx)` als Hover)
- ❌ Kein zentrierter Fließtext, kein Blocksatz
- ❌ Keine hardcodierten Farben im UI — immer Tokens oder `color-mix()` mit `--foreground`
- ❌ Keine Ziele in die Regelabschnitte schreiben, die noch nicht live sind

---

## 12. Dateistruktur

```
src/
├── layouts/
│   ├── BaseLayout.astro     Globales Layout, Corner-Nav, Mobile-Overlay, Footer, Cursor
│   ├── PostLayout.astro     Artikel/Projekt mit Cover, Tags, Projekt-Buttons
│   ├── ToolLayout.astro     Tools (Gradient Generator)
│   └── PrintLayout.astro    CV / PDF
├── components/
│   ├── astro/               ArticleFooter, CustomCursor, Lightbox, ReadingProgress, SectionIndicator, …
│   ├── ui/                  shadcn-Komponenten
│   └── *.tsx                HalftoneImage, LiquidToggle, SearchPalette, GradientGenerator
├── lib/                     content (Abfragen, Slugs), format (Datum), theme (Dark Mode für React)
├── scripts/                 magnetic, mobileMenu, navScramble, contactLinks, pixelTextHover (lädt Three.js nach), textReveal, …
├── styles/
│   ├── global.css           Tokens, Skala, Grid-Utilities
│   ├── typography.css       t-* Klassen
│   ├── animations.css       Keyframes, Reveal, Reduced Motion
│   ├── prose.css            Markdown-Styling
│   └── fonts.css            @font-face Geist / Geist Mono
docs/
└── styleguide.md            Dieses Dokument
```

---

## 13. Roadmap (noch nicht live)

Hier stehen Ziele. Sobald etwas gebaut ist, wandert es in die Regelabschnitte oben.

| Ziel | Herkunft |
|---|---|
| Snap-Sections der Startseite mit `min-height` statt fester Höhe, Snap mobil/niedrig aus | Design-Audit, Befund 1–2 |
| Mindestgröße 12 px für Metatext und Labels | Design-Audit, Befund 3 |
| Ecken-Navigation an `--grid-pad` ausrichten (eine linke Kante) | Design-Audit, Befund 5 |
| Graustufen als Tokens statt gestapelter Opacity | Design-Audit, Befund 6 |
| Eigene Token-Namen statt Überschreiben von Tailwinds `--text-*` | Design-Audit, Befund 7 |
| Motion-Tokens (3 Dauern, 2 Kurven) | Design-Audit, Befund 8 |
| Laufweite je Display-Größe staffeln, h3 leichter | Design-Audit, Typografie |
| Akzentwort: ein Wort pro Headline in Geist Oblique 10° (`.accent-word`) | Styleguide alt |
| Tags überall als plain text | Styleguide alt |
| Cursor als technisches Kreuz / Punkt ohne Ring-Expansion | Styleguide alt |
| Eine Footer-Komponente für alle Seiten | Design-Audit, Befund 13 |
| Ungenutzte Komponenten und shadcn-Tokens entfernen | Design-Audit, Tokens |
