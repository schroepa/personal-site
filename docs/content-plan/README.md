# Content-Plan ptrckschrdtr.de

**Status:** Living document. Ersetzt den Rotationsplan vom Juli 2026.
**Strategie (ausführlich):** Claude Doc „Content-Strategie ptrckschrdtr.de“
(https://claude.ai/artifact/RXSwit6DCZeg4UNBXicXja)
**Ideen:** [`backlog.md`](backlog.md)

Dieses Dokument ist die Arbeitsanweisung für alle, die Blogposts entwerfen,
auch für die geplanten Claude-Tasks (täglich Entwürfe, montags Wochen-Scan).

## Grundsatz: Werkbank statt Rotation

Neue Posts entstehen aus echter Arbeit: aus Projekten und Case Studies unter
`src/content/projects/`, aus Commits und PRs an dieser Seite, aus Patricks
Notizen. Ein Post ohne konkreten Bezug zu Patricks Arbeit ist die Ausnahme.

Claude entwirft, Patrick wählt aus und gibt frei. **Kein Entwurf wird ohne
Patricks Freigabe veröffentlicht** (`draft: false` setzt nur er oder Claude auf
seine ausdrückliche Ansage).

## Die fünf Säulen (= Tags)

Jeder Post hat als ersten (meist einzigen) Tag genau eine Säule. Das Schema in
`src/content/config.ts` lässt nur diese Werte zu. Der erste Tag steuert auch
die Dichte des Topografie-Headers.

| Tag | Worum es geht |
| --- | --- |
| `Design Systems` | Tokens, Komponenten, Variablen, Doku, Versionierung, Figma ↔ Code |
| `Design Engineering` | Wie Design im Code entsteht: CSS, Astro, Tailwind, DevTools, Workflows, KI als Werkzeug |
| `Motion & Shader` | Federn, Transitions, WebGL, generative Grafik, Reduced Motion, Performance |
| `UX & Sprache` | Usability, Microcopy, Fehler- und Leerzustände, Barrierefreiheit |
| `Werkstatt` | Eigene Tools und Side Projects: Tintfield, ProMan, alterli, Fusca, Gradient Generator, diese Seite |

Keine Säule soll länger als drei Monate leer bleiben. Motion & Shader ist die
größte Lücke und das stärkste Alleinstellungsmerkmal.

## Formate

| Format | Länge | Inhalt |
| --- | --- | --- |
| Werkstattnotiz | 300–600 Wörter | Ein Problem, eine Lösung: ein CSS-Trick, ein Figma-Fund, ein Bug |
| Essay | 1.500–2.500 Wörter | Eine These, belegt mit eigener Erfahrung, oft ein Spin-off aus einer Case Study |
| Case Study | 3.000+ Wörter | Abgeschlossenes Projekt, unter `src/content/projects/` |
| Interaktiver Beitrag | variabel | Post mit Live-Demo (Shader, Feder, Farbskala) |

## Stimme und Stil

- **Locker und lässig**, direkt, in der Ich-Form, mit Meinung. Kein
  Berater-Deutsch, keine Floskeln („In der heutigen schnelllebigen Welt …“),
  keine Aufzählungs-Wüsten. Genau dieses Profil suchen Auftraggeber.
- Geschrieben für alle: Auftraggeber, Arbeitgeber, Design-Community. Fachlich
  tief, aber ohne Insider-Abkürzungen, die nicht erklärt werden.
- **So schreiben, wie Patrick redet** (seine Ansage, 18.12.2026): einfache
  Sprache, kurze Sätze. Patrick kann die Dinge bauen, erklärt sie aber nicht
  wie ein Informatiker. Keine Fachwörter aus Mathe, Informatik oder
  Beraterdeutsch (Beispiele, die rausmüssen: „deterministisch“, „Hash“,
  „synchron“, „Domain Warping“, „Governance“, „Workstream“). Technik über
  Vergleiche aus dem Alltag erklären (Landkarte, Brot in Scheiben,
  Namensschild), nicht über Formeln. Code nur, wenn er für Leser wirklich
  nützlich ist. Design-Begriffe, die Patrick selbst benutzt (Token, Kontrast,
  Komponente, Figma-Variable), sind okay.
- Keine nummerierten Aufzählungen, die nach Vorlage aussehen; lieber
  Fließtext oder einfache Spiegelstriche.
- Konkret statt allgemein: Zahlen, Code, Screens, Dateinamen, echte Projekte.
  Wo möglich auf eigene Projekte und ältere Posts verlinken.
- **Nichts erfinden.** Persönliche Erlebnisse, Kunden, Zahlen und Zitate nur,
  wenn sie im Repo belegt sind (Posts, Case Studies, `src/pages/about.astro`,
  `src/pages/cv.astro`). Wo ein eigenes Erlebnis den Text tragen würde, aber
  keins belegt ist, steht ein Platzhalter für Patrick:
  `<!-- PATRICK: eigenes Beispiel zu … -->`
- Typografie im Text: deutsche Anführungszeichen „…“, Gedankenstrich mit
  Leerzeichen, keine Emojis.

## Zwei Sprachen

Jeder Post erscheint auf Deutsch **und** Englisch.

- Deutsch (Original): `src/content/blog/<slug>.md` → `/blog/<slug>`
- Englisch: `src/content/blog-en/<slug>.md` → `/en/blog/<slug>`
- **Gleicher Dateiname** in beiden Ordnern. Die Seiten verlinken sich dann
  gegenseitig („Read in English“ / „Auf Deutsch lesen“, hreflang) und teilen
  sich Header und OG-Bild. Eine englische Fassung ohne veröffentlichtes
  deutsches Original bricht den Build ab.
- Die englische Fassung ist keine wörtliche Übersetzung, sondern im selben
  lockeren Ton für ein internationales Publikum geschrieben (Beispiele dürfen
  angepasst werden, Fakten nicht). Der Slug bleibt der deutsche.

## Frontmatter

```yaml
---
title: "Titel"
description: "120–160 Zeichen, sagt, was man nach dem Lesen weiß oder anders macht."
date: 2027-01-12
tags: ["Design Systems"]
draft: true
social: "Optional, max. 240 Zeichen: Text für Bluesky, Mastodon und LinkedIn. Ohne ihn: Titel + Beschreibung."
---
```

Kein `coverImage`: Der Topografie-Header entsteht automatisch aus Slug und
erstem Tag.

## Ablauf

1. **Sammeln:** Ideen aus Chat, Notizen und Wochen-Scan landen in
   [`backlog.md`](backlog.md).
2. **Wochen-Scan (montags, automatisch):** liest Commits, PRs und neue Case
   Studies der letzten Woche und ergänzt 2–3 begründete Ideen im Backlog.
3. **Tägliche Entwürfe (automatisch):** 5 Erstentwürfe pro Tag, jeweils
   Deutsch und Englisch, alle mit `draft: true`, in **einem** Pull Request
   „Entwürfe <Datum>“. Themen: die obersten offenen Ideen aus dem Backlog,
   Säulen gemischt; ist der Backlog leer, neue Ideen aus Projekten und
   Repo-Historie ableiten und im Backlog ergänzen. Verwendete Ideen werden im
   selben PR im Backlog abgehakt (`- [x]`, mit Slug).
   **Zum Lesen und Bearbeiten in der Claude-App** (Patricks Wunsch,
   19.12.2026): Jeder Entwurf bekommt zusätzlich ein Claude Doc mit dem
   Titel des Posts und zwei Tabs, „Deutsch“ und „English“. Oben stehen
   Beschreibung, Social-Text, Säule und Slug, dann der Text. Platzhalter
   erscheinen dort als sichtbares Zitat „**PATRICK:** …“, interne Links als
   volle URL auf `https://www.ptrckschrdtr.de`. Die fünf Doc-Links stehen in
   der PR-Beschreibung und in der Antwort im Projekt-Thread.
4. **Auswahl (Patrick):** sagt im PR oder im Projekt, welche Entwürfe er will.
   Hat er ein Doc bearbeitet, gilt **das Doc**: Claude liest beide Tabs und
   übernimmt den Text in die Markdown-Dateien (Platzhalter-Zitate zurück in
   `<!-- PATRICK: … -->` bzw. entfernt, Links wieder relativ). Danach werden
   die Entwürfe überarbeitet; nur die ausgewählten bleiben im PR, der Rest
   fliegt raus (die Idee wandert im Backlog wieder auf offen).
5. **Veröffentlichen:** `draft: false` für beide Sprachen, Merge. Vercel
   deployt, Header und OG-Bild entstehen automatisch.
6. **Verteilen (automatisch):** `.github/workflows/social-post.yml` postet nach
   dem Deploy auf Bluesky, Mastodon und (nur englisch) dev.to mit
   Canonical-Link. Der LinkedIn-Text steht fertig in der Zusammenfassung des
   Workflow-Laufs. Hacker News und Reddit nur von Hand und nur für sehr
   technische Posts.

Ungeprüfte Entwurfs-PRs, die älter als 7 Tage sind, schließt der tägliche Task
(die Ideen gehen zurück in den Backlog).

## Social-Accounts einrichten (einmalig, Patrick)

Unter GitHub → Repo → Settings → Secrets and variables → Actions:

| Secret | Woher |
| --- | --- |
| `BLUESKY_HANDLE` | dein Handle, z. B. `ptrckschrdtr.bsky.social` |
| `BLUESKY_APP_PASSWORD` | Bluesky → Einstellungen → Datenschutz und Sicherheit → App-Passwörter |
| `MASTODON_URL` | deine Instanz, z. B. `https://mastodon.social` |
| `MASTODON_TOKEN` | Mastodon → Einstellungen → Entwicklung → Neue Anwendung, Berechtigung `write:statuses` |
| `DEVTO_API_KEY` | dev.to → Settings → Extensions → DEV Community API Keys |

Fehlt ein Secret, wird der Kanal übersprungen. Testen ohne zu posten:
Actions → „Social posts“ → Run workflow, Datei angeben, „Probelauf“ an.

## Messen

Monatlich: PostHog (Aufrufe, Lesetiefe, Referrer, Klicks auf Kontakt und
Projekte aus Posts) und Search Console. Ziel sind Kontaktanfragen und
Projektaufrufe aus dem Blog heraus, nicht Reichweite allein.
