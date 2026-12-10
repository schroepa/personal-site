# ptrckschrdtr.de — persönliche Website

Statische Site von Patrick Schrödter: Portfolio, Blog und kleine Tools. Gebaut mit **Astro 5**, **React 19**, **TypeScript**, **Tailwind CSS 4** und **shadcn/ui**.

## Voraussetzungen

- Node.js (LTS empfohlen)
- npm

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Der Dev-Server startet unter der URL, die Astro in der Konsole ausgibt (üblicherweise `http://localhost:4321`).

## Scripts

| Befehl | Beschreibung |
|--------|----------------|
| `npm run dev` | Entwicklungsserver mit Hot Reload |
| `npm run build` | Produktions-Build nach `dist/` |
| `npm run preview` | Lokales Preview des Builds |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (TS, TSX, Astro) |
| `npm run typecheck` | `astro check` + TypeScript (`@astrojs/check` muss installiert sein) |

## Qualitätschecks

Jeder Pull Request und jeder Push auf `main` durchläuft die GitHub Action unter `.github/workflows/ci.yml`: Lint, Typecheck, Prettier-Check (`.ts`/`.tsx`) und Build. Lokal dieselben Checks:

```bash
npm run lint && npm run typecheck && npm run build
```

## Build

`npm run build` erzeugt die statische Site in `dist/` (dauert wenige Sekunden). Danach laufen automatisch zwei Skripte mit Playwright: `scripts/generate-cv-pdf.mjs` (CV als PDF) und `scripts/generate-og-images.mjs` (OG-Bilder pro Artikel und Projekt).

Tailwind 4 läuft über **`@tailwindcss/postcss`** statt über den Vite-Plugin, und die UI nutzt gezielte **`@radix-ui/react-…`**-Pakete statt des Meta-Pakets `radix-ui`. Beides hält den Build schnell.

## Inhalt

- **Blog:** Markdown unter `src/content/blog/` (Frontmatter siehe `src/content/config.ts`, Feld `draft: true` blendet Beiträge aus der öffentlichen Liste aus).
- **Projekte:** Markdown unter `src/content/projects/` (u. a. `featured` für die Startseite).

Routen entstehen aus den Dateinamen (ohne `.md`): z. B. `mein-beitrag.md` → `/blog/mein-beitrag`.

## Deployment

Die Site ist als **statischer Export** konfiguriert (`output: 'static'` in `astro.config.mjs`). `npm run build` erzeugt deploybare Dateien in `dist/`. Die kanonische Domain ist in der Astro-Config als `site` gesetzt.

## UI-Komponenten (shadcn)

Neue shadcn-Komponenten z. B. so hinzufügen:

```bash
npx shadcn@latest add button
```

Komponenten landen unter `src/components/ui/`.

## Projektstruktur (Kurz)

- `src/pages/` — Routen und dynamische Segmente (`blog/[slug].astro`, `projects/[slug].astro`)
- `src/layouts/` — `BaseLayout`, `PostLayout`, …
- `src/styles/` — globale CSS-Layer, Typo, Prose, Animationen
- `src/components/` — Astro- und React-Komponenten
- `src/lib/` — Helfer: Content-Abfragen (`content.ts`), Datumsformate (`format.ts`), Theme (`theme.ts`)
- `src/scripts/` — Client-Scripts, initialisiert in `astro:page-load` (wegen View Transitions)
