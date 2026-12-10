# DSGVO — technisches Inventar (Vorlage)

> **Kein Rechtsrat.** Diese Datei listet nur, was im Code/Deploy der Site tatsächlich eingebunden ist.
> Beim Schreiben der Datenschutzerklärung kannst du die Abschnitte unten übernehmen und mit Rechtsgrundlage, Speicherdauer und AV-Verträgen ergänzen.

**Stand der Codebasis:** automatisch aus dem Repo abgeleitet — vor Veröffentlichung prüfen.

---

## Verantwortlicher (von dir ausfüllen)

- Name: Patrick Schrödter
- Adresse: `[PLZ Ort, Straße]`
- E-Mail: kontakt@ptrckschrdtr.de

---

## 1. Hosting — Vercel Inc.

| | |
|---|---|
| **Zweck** | Auslieferung der statischen Website |
| **Daten** | IP-Adresse, Zugriffszeitpunkt, User-Agent, Referrer, angeforderte URL |
| **Quelle im Projekt** | Deployment auf Vercel; Erwähnung in `src/pages/datenschutz.astro` |
| **Drittland** | USA — EU-US Data Privacy Framework |
| **Links** | https://vercel.com/legal/privacy-policy |

**Deine Aufgabe:** Speicherdauer der Logs bei Vercel prüfen; AVV/DPA mit Vercel abschließen falls nötig.

---

## 2. Consent — eigener Banner (kein Drittanbieter)

| | |
|---|---|
| **Zweck** | Einwilligung für PostHog einholen und speichern |
| **Quelle** | `src/components/consent/ConsentScript.astro` (API `window.siteConsent`), `ConsentBanner.astro` |
| **Speicherung** | localStorage `consent.analytics.v1` = `granted` / `denied` |
| **Footer** | Button „Cookie-Einstellungen“ → `siteConsent.open()` |
| **Rechtsgrundlage (typisch)** | § 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. c |

Google Analytics, Google Tag Manager und Cookiebot sind seit Dezember 2026 entfernt.

---

## 3. PostHog (Product Analytics)

| | |
|---|---|
| **Quelle** | `src/components/posthog.astro` |
| **Env-Variablen** | `PUBLIC_POSTHOG_PROJECT_TOKEN`, `PUBLIC_POSTHOG_HOST` |
| **Consent** | Lädt nur bei `siteConsent.get() === "granted"`, Widerruf → `opt_out_capturing()` |
| **Events (Auszug)** | `project_clicked`, `blog_post_clicked`, `cv_downloaded`, `theme_toggled`, `contact_email_clicked`, `article_shared`, `ai_link_clicked` |
| **Rechtsgrundlage (typisch)** | Art. 6 Abs. 1 lit. a |

**Deine Aufgabe:** AVV mit PostHog; EU-Hosting bestätigen; Retention in PostHog-Projekt setzen; **keine E-Mail-Adressen** in Events (Code prüfen: `contact_email_clicked`).

---

## 4. Schriften (self-hosted)

| | |
|---|---|
| **Zweck** | Typografie (Geist Variable, Geist Mono) |
| **Quelle** | `public/fonts/` — kopiert via `scripts/copy-fonts.mjs` aus `@fontsource/*` |
| **Rechtsgrundlage (typisch)** | Art. 6 Abs. 1 lit. f (berechtigtes Interesse an einheitlicher Darstellung) |
| **Hinweis** | Kein Google Fonts, kein jsDelivr mehr (nach Phase-2-Update) |

---

## 5. Lokale Speicherung (localStorage)

| | |
|---|---|
| **Schlüssel** | `theme` (`dark` / `light`), `consent.analytics.v1` (siehe 2.) |
| **Quelle** | `BaseLayout.astro` — Dark-Mode-Toggle |
| **Rechtsgrundlage (typisch)** | Art. 6 Abs. 1 lit. f — UX-Präferenz, kein Tracking |

---

## 6. Externe Links (kein automatisches Tracking)

| Dienst | Wo |
|--------|-----|
| LinkedIn, Instagram, GitHub | Footer `BaseLayout.astro` |
| LinkedIn Share | `ArticleFooter.astro` |
| Claude, ChatGPT, Perplexity | `ArticleFooter.astro` — URL/Titel nur bei Klick in Query-String |

---

## 7. LLM / KI-Crawler

| Endpunkt | Inhalt |
|----------|--------|
| `/llms.txt` | Index Blog, Projekte, Seiten |
| `/llms-full.txt` | Volltexte aller veröffentlichten Beiträge |

Keine personenbezogenen Daten Dritter — nur öffentliche Inhalte.

---

## 8. Checkliste vor Go-Live

- [ ] Impressum: alle PLACEHOLDER ersetzt (`src/pages/impressum.astro`)
- [ ] Datenschutz: Abschnitte 3–4 **nicht** mehr „kein Tracking / keine Cookies“ (`src/pages/datenschutz.astro`)
- [ ] PostHog AVV + Retention
- [ ] Vercel DPA
- [ ] Stand-Datum in Datenschutz
- [ ] Optional: Aufsichtsbehörde Berlin (wenn du dort ansässig bist) in § Beschwerderecht

---

## Wie ich dir beim DSGVO-Text helfen kann

1. **Diese Inventar-Datei** beim Schreiben der Erklärung nutzen (Fakten, keine Formulierungs-Garantie).
2. **Entwurf pro Abschnitt** — du gibst Adresse/Stand an, ich formuliere einen Markdown-Entwurf für `datenschutz.astro`.
3. **Diff-Review:** du schickst deinen Text, ich prüfe gegen das Repo ob etwas fehlt oder widersprüchlich ist.

**Nicht:** Rechtsberatung, Haftung für Vollständigkeit gegenüber Behörden.
