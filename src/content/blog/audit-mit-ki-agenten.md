---
title: "Fünf Audits an einem Tag: was KI-Agenten an meiner eigenen Seite gefunden haben"
description: "Sicherheit, Code, Ladezeit, Design und UX: Ich habe meine Seite von KI-Agenten prüfen lassen. Was sie gefunden haben und was ich über Audits gelernt habe."
date: 2026-12-19
tags: ["Design Engineering"]
draft: true
social: "Ich habe meine eigene Seite von KI-Agenten prüfen lassen. Fünf Audits, ein Tag. Mein Name war an 33 Stellen falsch geschrieben, und die Datenschutzerklärung hat gelogen. Was sonst noch rauskam."
---

Als Designer prüfe ich ständig die Arbeit anderer Leute. Meine eigene Seite habe ich dagegen jahrelang so behandelt wie die eigene Wohnung: Man sieht die Macken irgendwann nicht mehr. Der Riss in der Fliese gehört halt dazu.

Im Dezember habe ich das geändert. Ich habe meine Seite an einem einzigen Tag fünf Prüfungen unterzogen, und zwar nicht selbst, sondern mit KI-Agenten. Jeder Agent bekam ein eigenes Thema: Sicherheit, Code, Ladezeit, Design und UX. Jeder hat einen Bericht geschrieben, und aus jedem Bericht wurde ein Pull Request. Am Abend waren die meisten Befunde behoben und live.

Das klingt nach Werbung für KI. Ist es nur halb. Spannender als das Tempo fand ich, was gefunden wurde. Und vor allem, was ich selbst nie gefunden hätte.

<!-- PATRICK: Warum gerade jetzt? Gab es einen Anlass für die Audits (neue Anfragen, Bewerbungen, einfach Neugier)? Ein, zwei Sätze. -->

## Wie das ablief

Die Arbeit lief in einem Projekt mit mehreren Threads. Jeder Thread ist eine eigene Sitzung mit einer frischen Kopie des Codes. Ich habe in einem Satz gesagt, was ich will, etwa „Mach ein Sicherheitsaudit“. Der Thread hat gelesen, gemessen, einen Bericht geschrieben und mir die Befunde vorgelegt. Was ohne Rückfrage lösbar war, hat er direkt umgesetzt. Was eine Entscheidung brauchte, kam als Frage zu mir.

Das Wichtigste daran: Die fünf Prüfungen liefen nebeneinander, nicht nacheinander. Der UX-Thread wusste, dass sich der Design-Thread um Farben und der Lighthouse-Thread um Ladezeit kümmert, und hat diese Punkte bewusst dort gelassen. So hat keiner dem anderen die Arbeit kaputtgemacht.

## Sicherheit: Meine Datenschutzerklärung hat gelogen

Der unangenehmste Befund kam gleich zuerst. In meiner Datenschutzerklärung stand sinngemäß: kein Tracking. Gleichzeitig liefen auf der Seite Google Analytics, der Google Tag Manager und Cookiebot. Und die Google-Skripte haben teilweise schon geladen, bevor jemand überhaupt zugestimmt hatte.

Das war keine Absicht. Das war Altlast. Irgendwann hatte ich Analytics eingebaut und die Datenschutzerklärung nicht angefasst. Genau so entstehen solche Fehler: nicht durch eine schlechte Entscheidung, sondern durch eine vergessene.

Dazu kamen fehlende Sicherheits-Header, also kleine Anweisungen an den Browser, wie er mit der Seite umgehen soll. Und 61 Warnungen zu veralteten Paketen. Nach dem Aufräumen waren es noch 5. Die hängen alle an einem großen Update von Astro, das einen eigenen Umbau braucht.

Ein Befund hat mich überrascht: Im Repo lag noch die Datei einer Schrift, die die Seite gar nicht mehr gebraucht hat. Bei Schriften ist das nicht egal, weil fast jede Lizenz regelt, wo die Datei liegen darf. Die Seite benutzt seitdem nur noch Geist, und die ist frei. Eine Schrift, eine Lizenz, kein Kopfzerbrechen.

## Code: 130 Kilobyte für eine Startseite

Der Code-Thread hat gezählt. 33 Fehler bei der Typprüfung, 13 beim Linter, also bei dem Werkzeug, das auf schlampigen Code achtet. Danach: null und null.

Die schönste Zahl betrifft die Startseite. Ihr Skript war 130 Kilobyte groß, komprimiert. Danach waren es 1,6. Der Grund war eine 3D-Bibliothek, die jedes Gerät geladen hat, auch Handys, die den Effekt gar nicht zeigen. Jetzt lädt sie nur noch auf Geräten mit Maus.

Und dann der Dachboden. Im Repo lagen 88 Megabyte Videos, die nirgends verwendet wurden. Dazu Titelbilder als Kamera-Originale, zusammen 27 Megabyte. Nach dem Verkleinern: 2,5. Das sieht niemand, der die Seite besucht. Aber es zeigt, wie viel Ballast sich ansammelt, wenn keiner hinschaut.

Zwei echte Fehler waren auch dabei. „Link kopieren“ unter Artikeln ging nicht mehr, wenn man vorher von einem Artikel zum nächsten geklickt hatte. Und ein Notfall-Timer hat bei langsamer Verbindung die Seite einfach ein zweites Mal geladen. Beides fällt beim eigenen Testen nie auf, weil man selbst eine schnelle Leitung hat und immer frisch startet.

## Ladezeit: die drei größten Bremsen waren fremd

Lighthouse ist das Prüfwerkzeug von Google für Ladezeit, Barrierefreiheit und ein paar andere Dinge. Meine Artikelseite kam auf dem Handy auf 81 von 100 Punkten, am Desktop auf 66. Das ist für eine Seite, die hauptsächlich Text zeigt, peinlich.

Die größten Bremsen waren genau die drei Fremd-Skripte aus dem Sicherheitsaudit. Also flogen sie raus. Statt Google Analytics misst jetzt PostHog, und statt Cookiebot gibt es einen [eigenen Consent-Banner](/blog/eigener-consent-banner). Dazu kam ein Shader im Artikelkopf, der beim Start den Browser bis zu 2,3 Sekunden blockiert hat. Er startet jetzt erst, wenn man mit der Seite etwas macht.

Danach: 99 auf dem Handy, 100 am Desktop. Damit das so bleibt, prüft jetzt bei jeder Änderung automatisch ein Lighthouse-Lauf mit. Fällt ein Wert, wird der Pull Request rot.

## Design: 16 Befunde, die ich alle hätte sehen können

Der Design-Thread hat die Seite in vielen Größen fotografiert und nebeneinandergelegt. Heraus kamen 16 Befunde. Keiner davon war spektakulär. Alle zusammen waren der Unterschied zwischen „sieht gut aus“ und „ist sauber“.

Ein Beispiel: Der Abschnitt „Über“ auf der Startseite wurde auf dem Handy und auf einem kleinen Laptop mit 1280 × 720 Pixeln einfach abgeschnitten. Auf meinem Bildschirm sah er perfekt aus. Ein anderes: Logo, Navigation, Menü-Button und Footer standen an leicht verschiedenen linken Kanten. Jetzt hängen sie an einer Linie. Und an mehreren Stellen lag halbdurchsichtiger Text auf halbdurchsichtigem Text. Jede Ebene für sich war okay, zusammen war der Kontrast zu schwach.

Das ist der Befund, der mich am meisten getroffen hat, weil er mein Fach ist. Ich hätte das alles sehen können. Ich habe es nicht, weil ich meine Seite immer auf denselben zwei Geräten anschaue.

<!-- PATRICK: Welcher Design-Befund hat dich persönlich am meisten geärgert oder überrascht? -->

## UX: mein Name war 33-mal falsch

Der UX-Thread hat die Seite so gelesen, wie sie jemand liest, der mich nicht kennt. Und gleich am Anfang festgestellt: Mein Nachname stand an 33 Stellen falsch da. „Schröder“ statt „Schrödter“. Nur die Lebenslauf-Seite war richtig. Im Seitentitel, im Impressum, in den Daten für Suchmaschinen: überall der falsche Name.

Das ist lustig, bis man darüber nachdenkt, wie oft jemand meinen Namen in eine Suchmaschine getippt hat.

Der Rest war klassische UX-Arbeit. Ein Prüfwerkzeug für Barrierefreiheit fand 6 Verstöße, danach 0, in Hell und Dunkel, am Desktop und auf dem Handy. Am Ende jeder Case Study fehlte ein Weg, mich zu kontaktieren. Der kommt jetzt. Und mein neuestes, größtes Projekt, das Kundenportal, stand in der Projektliste auf Platz 13. Die Liste war nach einer Reihenfolge sortiert, die nur ich kannte. Jetzt steht das Neueste oben.

## Wo ich gebraucht wurde

So viel die Agenten selbst lösen konnten, an ein paar Stellen ging es nicht ohne mich. Und genau diese Stellen fand ich am lehrreichsten.

Der Sicherheits-Thread hätte die Datenschutzerklärung einfach umschreiben können. Hat er auch, mit einem dicken Hinweis: kein Rechtsrat, bitte gegenlesen. Die eigentliche Frage war aber eine andere. Will ich Google Analytics überhaupt noch? Das kann kein Agent für mich entscheiden. Ich habe Nein gesagt, und erst dadurch wurde aus einem Flicken eine echte Lösung. Statt Google-Skripte hinter einen Banner zu sperren, sind sie ganz verschwunden.

Ähnlich bei den Schriften. Der Agent hat gefragt: Behalten oder aufräumen? Ich habe entschieden: nur noch Geist, alles andere raus. Seitdem gibt es diese Frage nicht mehr. Nicht für mich, und nicht für den nächsten Thread, der an der Seite arbeitet.

Und dann gab es Punkte, die liegen geblieben sind, weil sie mehr brauchen als einen Nachmittag. Die Anschrift im Impressum zum Beispiel. Ich will meine Privatadresse nicht ins Netz stellen und musste erst eine andere Lösung finden. Oder das große Update von Astro, an dem die letzten fünf Paket-Warnungen hängen. Die Agenten haben diese Punkte nicht verschwiegen, sondern in jedem Bericht unter „Braucht deine Eingabe“ gesammelt. Das ist eine Kleinigkeit, aber eine wichtige: Ein gutes Audit sagt nicht nur, was es gemacht hat, sondern auch, was es nicht gemacht hat.

Daraus ist bei mir eine Arbeitsteilung entstanden, die sich gut anfühlt. Die Agenten finden, messen und bauen. Ich entscheide, was die Seite sein soll. Das klingt nach wenig Arbeit für mich. Ist es nicht. Aber es ist die Arbeit, die nur ich machen kann.

## Was ich daraus mitnehme

**Ein Audit ist ein fremder Blick, kein schlauer.** Keiner der Befunde war besonders clever. Fast alles hätte ich mit genug Zeit und Abstand selbst finden können. Der Punkt ist: Ich hatte den Abstand nicht. Die Agenten hatten nichts anderes.

**Mehrere kleine Audits schlagen ein großes.** Hätte ich „prüf mal meine Seite“ gesagt, hätte ich eine Liste mit Allem bekommen. Fünf Threads mit je einem Thema gingen tiefer, weil jeder nur auf eine Sache geschaut hat. Wie fünf Handwerker statt eines Hausmeisters.

**Ein Befund ist erst fertig, wenn er nicht wiederkommen kann.** Lighthouse läuft jetzt bei jeder Änderung mit, Barrierefreiheit inklusive. Ein Fehler, den ich einmal von Hand gefunden habe, soll ich nie wieder von Hand finden müssen.

**KI formuliert Fehler im selben Ton wie Erfolge.** Jeder Bericht klang überzeugt. Deshalb habe ich jede Zahl gegen den Code gehalten und jede Änderung im Browser angeschaut, bevor sie live ging. Das hat Zeit gekostet. Weniger als die Audits gespart haben.

Und eine Sache ist geblieben: Die Seite ist kein fertiges Ding mehr, das ich einmal im Jahr anfasse. Sie ist ein Produkt, das regelmäßig geprüft wird. Wie die Seite eines Kunden. Nur dass der Kunde diesmal ich bin.

<!-- PATRICK: Was hast du seitdem anders gemacht? Planst du die Audits regelmäßig, etwa einmal im Quartal? -->
