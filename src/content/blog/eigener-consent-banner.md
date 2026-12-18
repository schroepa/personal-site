---
title: "GA raus, PostHog rein: mein Consent-Banner hat 32 Zeilen API"
description: "Warum ich Cookiebot, Google Analytics und den Tag Manager rausgeworfen und mir einen kleinen Einwilligungs-Banner selbst gebaut habe. Mit Code."
date: 2026-12-18
tags: ["Design Engineering"]
draft: true
social: "Cookiebot, GA und Tag Manager sind raus. Statt drei Fremd-Scripts gibt es jetzt einen eigenen Banner: zwei gleich große Buttons, eine Frage, kein Layout-Sprung. Warum und wie."
---

Bis vor Kurzem lief auf dieser Seite der übliche Dreiklang: Google Tag Manager lädt Google Analytics, und Cookiebot fragt vorher, ob das okay ist. Drei Fremd-Scripts, damit ich weiß, wie viele Leute einen Blogpost lesen. Als ich die Seite durch Lighthouse geschickt habe, waren genau die drei die größten Bremsen.

<!-- PATRICK: Lighthouse-Werte vorher/nachher einsetzen, wenn du sie zeigen willst. -->

Also flog alles raus. Statt Google Analytics misst jetzt PostHog, in der EU-Cloud. Und statt Cookiebot gibt es einen eigenen Banner.

## Die Frage

Der Banner stellt genau eine Frage: „Darf ich mitzählen?“ Darunter zwei Sätze, was PostHog misst und dass eine Kennung im Browser gespeichert wird. Ein Link zu den Details. Und zwei Buttons: „Ablehnen“ und „Zulassen“.

Die beiden Buttons sind gleich groß, gleich gefärbt, gleich weit weg vom Daumen. Kein knalliges „Alle akzeptieren“ neben einem grauen Link „Einstellungen“. Wer ablehnen will, soll das genauso leicht können wie zustimmen. Alles andere wäre ein Dark Pattern, und davon gibt es im Netz genug.

## Die API

Die ganze Einwilligungslogik passt in eine Komponente mit 32 Zeilen, `ConsentScript.astro`. Sie läuft synchron im `<head>`, bevor irgendwas anderes nach der Einwilligung fragt:

```js
window.siteConsent = {
  get: () => localStorage.getItem("consent.analytics.v1"),
  set: (value) => {
    localStorage.setItem("consent.analytics.v1", value)
    window.dispatchEvent(new CustomEvent("site:consent", { detail: value }))
  },
  open: () => window.dispatchEvent(new Event("site:consent-open")),
}
```

(Im Original mit `try/catch`, weil Local Storage im privaten Modus manchmal streikt.)

Drei Zustände: `"granted"`, `"denied"` oder noch nichts. Gespeichert wird nur die Entscheidung selbst. Das ist technisch notwendig und braucht deshalb selbst keine Einwilligung. PostHog lädt erst, wenn `get()` „granted“ sagt, oder sobald das Event kommt. Der Link „Cookie-Einstellungen“ im Seitenfuß ruft `open()` auf, und der Banner ist wieder da, diesmal mit Fokus auf dem ersten Button.

## Kein Sprung

Der Banner wird schon auf dem Server gerendert, versteckt. Ein winziges Inline-Script zeigt ihn sofort an, wenn noch keine Entscheidung vorliegt. Er schwebt unten rechts über dem Inhalt, statt ihn zu verschieben. Dadurch gibt es keinen nachträglichen Layout-Sprung und kein Warten auf ein Script von einem anderen Server.

## Was ich dabei gelernt habe

Ein Consent-Banner ist Interface-Design, kein Rechtsanhang. Er ist oft das Erste, was jemand auf einer Seite liest. Wenn er sich wie ein Formular vom Amt anfühlt, ist der erste Eindruck schon durch. Ein Satz in normaler Sprache und zwei faire Buttons kosten nichts, außer dem Mut, ein paar Zustimmungen weniger zu bekommen.

<!-- PATRICK: Wie viele Besucher stimmen zu? Zahl aus PostHog, falls du sie teilen magst. -->

Und: Fertige Consent-Tools lösen ein Problem, das man mit nur einem Analyse-Tool gar nicht hat. Wer nur eine Sache misst, braucht nur eine Frage.
