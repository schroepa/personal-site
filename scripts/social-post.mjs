// Postet neu veröffentlichte Blogposts automatisch auf Bluesky, Mastodon und
// dev.to. Läuft in .github/workflows/social-post.yml nach jedem Push auf main.
//
// "Neu veröffentlicht" heißt: Die Datei unter src/content/blog/ (deutsch) oder
// src/content/blog-en/ (englisch) ist nach dem Push kein Entwurf mehr, war es
// vorher aber noch oder existierte nicht.
//
// Kanäle (jeder nur, wenn seine Secrets gesetzt sind):
//   Bluesky   BLUESKY_HANDLE, BLUESKY_APP_PASSWORD (optional BLUESKY_SERVICE)
//   Mastodon  MASTODON_URL (z. B. https://mastodon.social), MASTODON_TOKEN
//   dev.to    DEVTO_API_KEY  (nur englische Fassungen, mit Canonical-Link)
// LinkedIn wird nicht automatisch gepostet: Der fertige Text steht in der
// Zusammenfassung des Workflow-Laufs zum Kopieren.
//
// Aufruf:
//   node scripts/social-post.mjs --before <sha> --after <sha> [--dry-run]
//   node scripts/social-post.mjs --file src/content/blog/<slug>.md [--dry-run]

import { execFileSync } from "node:child_process"
import { appendFileSync, readFileSync } from "node:fs"

const SITE = "https://www.ptrckschrdtr.de"
const DIRS = { "src/content/blog/": "de", "src/content/blog-en/": "en" }

const args = process.argv.slice(2)
const arg = (name) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? args[i + 1] : undefined
}
const dryRun = args.includes("--dry-run")

// ── Frontmatter ─────────────────────────────────────────────────────────────

function parseValue(raw) {
  const v = raw.trim()
  if (v === "true" || v === "false") return v === "true"
  if (v.startsWith("[")) {
    try {
      return JSON.parse(v)
    } catch {
      return v
        .slice(1, -1)
        .split(",")
        .map((t) => t.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean)
    }
  }
  if (v.startsWith('"')) {
    try {
      return JSON.parse(v)
    } catch {
      return v.slice(1, -1)
    }
  }
  if (v.startsWith("'")) return v.slice(1, -1).replace(/''/g, "'")
  return v
}

export function parsePost(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const data = {}
  if (!m) return { data, body: src }
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/)
    if (kv && kv[2] !== "") data[kv[1]] = parseValue(kv[2])
  }
  return { data, body: m[2] }
}

const isPublished = (src) => src != null && parsePost(src).data.draft !== true

function gitShow(sha, file) {
  try {
    return execFileSync("git", ["show", `${sha}:${file}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    })
  } catch {
    return null
  }
}

// ── Welche Posts sind neu? ──────────────────────────────────────────────────

function langOf(file) {
  for (const [dir, lang] of Object.entries(DIRS))
    if (file.startsWith(dir) && /^[^/]+\.mdx?$/.test(file.slice(dir.length)))
      return lang
  return null
}

function newlyPublished(before, after) {
  const zero = /^0+$/.test(before ?? "")
  const files = execFileSync(
    "git",
    zero
      ? ["show", "--name-only", "--format=", after]
      : ["diff", "--name-only", before, after],
    { encoding: "utf8" }
  )
    .split("\n")
    .filter((f) => langOf(f))
  return files.filter((f) => {
    const now = gitShow(after, f)
    const prev = zero ? null : gitShow(before, f)
    return isPublished(now) && !isPublished(prev)
  })
}

// ── Post-Daten ──────────────────────────────────────────────────────────────

function loadPost(file, src = readFileSync(file, "utf8")) {
  const lang = langOf(file)
  const slug = file
    .split("/")
    .pop()
    .replace(/\.mdx?$/, "")
  const { data, body } = parsePost(src)
  const path = `${lang === "en" ? "/en" : ""}/blog/${slug}`
  return {
    file,
    lang,
    slug,
    url: `${SITE}${path}`,
    title: data.title,
    description: data.description ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    social: data.social,
    body,
    // OG-Bild hängt am deutschen Original (gleicher Slug)
    image: `${SITE}/images/og/blog-${slug}.png`,
  }
}

/** Auf n Zeichen (Grapheme) kürzen, an einer Wortgrenze. */
function clip(text, n) {
  const chars = [...new Intl.Segmenter().segment(text)].map((s) => s.segment)
  if (chars.length <= n) return text
  const cut = chars.slice(0, n - 1).join("")
  return cut.replace(/\s+\S*$/, "") + "…"
}

const socialText = (p) => p.social ?? `${p.title}\n\n${p.description}`

// ── Warten, bis der Post live ist ───────────────────────────────────────────

async function waitUntilLive(url, minutes = 15) {
  const until = Date.now() + minutes * 60_000
  while (Date.now() < until) {
    try {
      const res = await fetch(url, { redirect: "follow" })
      if (res.ok) return true
    } catch {
      /* noch nicht erreichbar */
    }
    await new Promise((r) => setTimeout(r, 20_000))
  }
  return false
}

// ── Kanäle ──────────────────────────────────────────────────────────────────

async function postBluesky(p) {
  const { BLUESKY_HANDLE: id, BLUESKY_APP_PASSWORD: pw } = process.env
  if (!id || !pw) return "übersprungen (keine Zugangsdaten)"
  const service = process.env.BLUESKY_SERVICE || "https://bsky.social"
  const xrpc = (m) => `${service}/xrpc/${m}`

  const session = await fetch(xrpc("com.atproto.server.createSession"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ identifier: id, password: pw }),
  }).then(ok)
  const auth = { authorization: `Bearer ${session.accessJwt}` }

  // Vorschaukarte mit OG-Bild; ohne Bild geht die Karte trotzdem raus
  let thumb
  try {
    const img = await fetch(p.image)
    if (img.ok) {
      const bytes = Buffer.from(await img.arrayBuffer())
      if (bytes.length < 1_000_000) {
        thumb = (
          await fetch(xrpc("com.atproto.repo.uploadBlob"), {
            method: "POST",
            headers: { ...auth, "content-type": "image/png" },
            body: bytes,
          }).then(ok)
        ).blob
      }
    }
  } catch {
    /* Karte ohne Bild */
  }

  const res = await fetch(xrpc("com.atproto.repo.createRecord"), {
    method: "POST",
    headers: { ...auth, "content-type": "application/json" },
    body: JSON.stringify({
      repo: session.did,
      collection: "app.bsky.feed.post",
      record: {
        $type: "app.bsky.feed.post",
        text: clip(socialText(p), 300),
        createdAt: new Date().toISOString(),
        langs: [p.lang],
        embed: {
          $type: "app.bsky.embed.external",
          external: {
            uri: p.url,
            title: p.title,
            description: p.description,
            ...(thumb && { thumb }),
          },
        },
      },
    }),
  }).then(ok)
  const rkey = res.uri.split("/").pop()
  return `https://bsky.app/profile/${session.handle}/post/${rkey}`
}

async function postMastodon(p) {
  const { MASTODON_URL: base, MASTODON_TOKEN: token } = process.env
  if (!base || !token) return "übersprungen (keine Zugangsdaten)"
  // 500 Zeichen; Links zählen bei Mastodon pauschal 23
  const status = `${clip(socialText(p), 440)}\n\n${p.url}`
  const res = await fetch(`${base.replace(/\/$/, "")}/api/v1/statuses`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
      // Schutz gegen doppeltes Posten bei Wiederholung (Mastodon: 1 Stunde)
      "idempotency-key": `${p.lang}-${p.slug}`,
    },
    body: JSON.stringify({ status, language: p.lang, visibility: "public" }),
  }).then(ok)
  return res.url
}

/** dev.to-Tags: max. 4, nur Kleinbuchstaben und Ziffern. */
const DEVTO_TAGS = {
  "Design Systems": ["designsystems", "design", "webdev", "frontend"],
  "Design Engineering": ["webdev", "frontend", "css", "design"],
  "Motion & Shader": ["webgl", "animation", "webdev", "design"],
  "UX & Sprache": ["ux", "design", "writing", "webdev"],
  Werkstatt: ["showdev", "webdev", "design", "tooling"],
}

async function postDevto(p) {
  if (p.lang !== "en") return "übersprungen (nur englische Fassungen)"
  const key = process.env.DEVTO_API_KEY
  if (!key) return "übersprungen (keine Zugangsdaten)"
  const headers = { "api-key": key, "content-type": "application/json" }

  // Schon dort? (z. B. bei einem wiederholten Lauf)
  const mine = await fetch("https://dev.to/api/articles/me/all?per_page=100", {
    headers,
  }).then(ok)
  const existing = mine.find((a) => a.canonical_url === p.url)
  if (existing) return `schon vorhanden: ${existing.url}`

  const body =
    p.body
      // Relative Links und Bilder auf die eigene Seite zeigen lassen
      .replace(/\]\(\//g, `](${SITE}/`)
      .replace(/src="\//g, `src="${SITE}/`) +
    `\n\n---\n\n*Originally published at [ptrckschrdtr.de](${p.url}).*\n`

  const res = await fetch("https://dev.to/api/articles", {
    method: "POST",
    headers,
    body: JSON.stringify({
      article: {
        title: p.title,
        body_markdown: body,
        published: true,
        canonical_url: p.url,
        description: p.description,
        main_image: p.image,
        tags: DEVTO_TAGS[p.tags[0]] ?? ["webdev", "design"],
      },
    }),
  }).then(ok)
  return res.url
}

async function ok(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`${res.status} ${res.url}: ${text.slice(0, 300)}`)
  }
  return res.json()
}

// ── Ablauf ──────────────────────────────────────────────────────────────────

function summary(md) {
  console.log(md)
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + "\n")
}

async function main() {
  const file = arg("file")
  const files = file ? [file] : newlyPublished(arg("before"), arg("after"))
  if (files.length === 0) {
    console.log("Keine neu veröffentlichten Blogposts.")
    return
  }

  let failed = false
  for (const f of files) {
    const p = loadPost(f)
    summary(`## ${p.title} (${p.lang.toUpperCase()})\n\n${p.url}\n`)

    if (dryRun) {
      summary(
        `Probelauf, nichts gepostet. Text:\n\n> ${socialText(p).replace(/\n/g, "\n> ")}\n`
      )
      continue
    }

    if (!(await waitUntilLive(p.url))) {
      summary(`Nach 15 Minuten nicht live erreichbar, nichts gepostet.\n`)
      failed = true
      continue
    }

    for (const [name, fn] of [
      ["Bluesky", postBluesky],
      ["Mastodon", postMastodon],
      ["dev.to", postDevto],
    ]) {
      try {
        summary(`- ${name}: ${await fn(p)}`)
      } catch (err) {
        summary(`- ${name}: Fehler, ${err.message}`)
        failed = true
      }
    }

    summary(
      `\n### LinkedIn (zum Kopieren)\n\n\`\`\`\n${socialText(p)}\n\n${p.url}\n\`\`\`\n`
    )
  }
  if (failed) process.exitCode = 1
}

main()
