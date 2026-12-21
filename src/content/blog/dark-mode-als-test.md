---
title: "Dark Mode ist ein Härtetest für dein Design System"
description: "Ein Dunkelmodus ist kein Filter, der Farben umdreht. Er zeigt, ob deine Tokens Rollen beschreiben oder nur Farben. Beispiele von dieser Seite und aus Teller."
date: 2026-12-21
tags: ["Design Systems"]
draft: true
social: "Ein Dunkelmodus ist kein Filter, der Farben umdreht. Er ist der ehrlichste Test für dein Design System: Beschreiben deine Tokens Rollen oder nur Farben? Was ich an meiner Seite und an Teller gelernt habe."
---

Es gibt einen schnellen Weg herauszufinden, ob ein Design System wirklich eins ist. Man baut einen Dunkelmodus. Nicht als Extra-Feature, sondern als Test. Wenn das ein Nachmittag ist, war das System gut gebaut. Wenn es drei Wochen dauert und am Ende überall `if dark` im Code steht, war es eher eine Farbsammlung mit schönen Namen.

Ich sage das nicht von oben herab. Ich bin selbst in diese Falle gelaufen. Und dieser Text ist die Liste der Stellen, an denen der Dunkelmodus mir gezeigt hat, wo mein System gelogen hat.

## Ein Token ist ein Job, keine Farbe

Der wichtigste Gedanke vorweg. Ein Token sollte nicht sagen, wie etwas aussieht, sondern wofür es da ist. `--background` statt `--white`. `--foreground` statt `--black`. Klingt banal. Ist aber genau der Unterschied, der im Dunkeln zählt.

Denn ein Token namens `--white` kann im Dunkelmodus nur zwei Dinge tun: weiß bleiben, dann ist es falsch. Oder schwarz werden, dann lügt der Name. Ein Token namens `--background` darf einfach seinen Wert wechseln, und niemand muss etwas umbenennen.

Auf dieser Seite funktioniert das so: Eine Klasse `.dark` auf dem obersten Element tauscht die Werte aller Farb-Tokens auf einmal aus. Hintergrund, Text, Flächen, Linien. Die Komponenten merken davon nichts. Sie fragen nur nach `--background` und bekommen, was gerade gilt. So muss das sein. Eine Komponente, die selbst weiß, ob es hell oder dunkel ist, ist eine Komponente, die du zweimal pflegst.

## Wo es bei mir gekracht hat: Gelb

Die Primärfarbe dieser Seite ist Neon-Gelb. Auf dem dunklen Hintergrund ist das großartig. Gelb auf fast Schwarz kommt auf etwa 17,9 : 1 Kontrast. Es leuchtet, es zieht den Blick, es macht genau, was eine Signalfarbe soll.

Auf Weiß ist dasselbe Gelb eine Katastrophe. Rund 1,1 : 1. Man sieht es praktisch nicht. Ein gelber Fokusring auf weißem Grund ist kein Fokusring, sondern ein Gerücht.

Mein erster Gedanke war: Dann nehme ich auf Hell eben ein dunkleres Gelb. Das Problem: Ein dunkles Gelb ist kein Neon mehr, sondern Senf. Die Farbe verliert genau das, wofür ich sie ausgesucht habe.

Die Lösung war, die eine Farbe in zwei Rollen aufzuteilen. Es gibt jetzt `--primary` für Flächen, also gelbe Buttons und die Textauswahl. Und es gibt `--primary-ink` für alles, was als Linie oder Punkt zeichnet: Fokusringe, Unterstriche, kleine Markierungen. Auf Dunkel zeigen beide auf Gelb. Auf Hell zeigt `--primary-ink` auf die Textfarbe, also fast Schwarz. Die gelbe Fläche bekommt dort zusätzlich einen dunklen Rand, damit sie sich vom Weiß abhebt.

Das hat mir der Dunkelmodus beigebracht, eigentlich der Hellmodus: Eine Farbe kann zwei Jobs haben, die in einem Theme zusammenpassen und im anderen nicht. Dann braucht es zwei Tokens. Nicht zwei Farben, zwei Rollen.

## Leuchten gibt es nur im Dunkeln

Ein kleineres Beispiel, das in dieselbe Richtung geht. Auf Dunkel haben gelbe Linien und der Primär-Button beim Hover ein leichtes Leuchten. Ein weicher Schein in Gelb. Auf Hell gibt es das nicht. Gelb auf Weiß leuchtet nicht, es verschmiert nur.

Statt das in jeder Komponente abzufragen, gibt es zwei Tokens: `--glow-sm` und `--glow-md`. Im Hellmodus stehen sie auf `none`, im Dunkelmodus auf einen Schatten in Gelb. Die Komponente sagt nur: „Hier hätte ich gern ein kleines Leuchten.“ Ob es eins gibt, entscheidet das Theme.

Das ist für mich der Kern: Nicht nur Farben sind Tokens. Auch Effekte, die nur in einem Theme Sinn ergeben, gehören in die Token-Schicht. Sonst landet die Entscheidung doch wieder in der Komponente.

## Linien, die von selbst mitgehen

Die meisten Trennlinien auf dieser Seite haben keine eigene Farbe. Sie sind einfach die Textfarbe mit 12 Prozent Deckkraft. Im Code heißt das `color-mix(in oklch, var(--foreground) 12%, transparent)`. Auf Hell ist das ein zartes Grau auf Weiß. Auf Dunkel ein zartes Hellgrau auf Schwarz.

Ich muss für den Dunkelmodus keine einzige Linienfarbe neu festlegen. Wenn die Textfarbe wechselt, wechseln die Linien mit. Das ist die Art Token, die ich am liebsten habe: einer, der nicht nachdenken muss, weil er aus einem anderen abgeleitet ist.

## Dunkel ist kein umgedrehtes Hell

Bei [Teller](/projects/teller), meiner Ernährungs-App für genau eine Nutzerin, habe ich den Fehler gemacht, den vermutlich jeder einmal macht. Der erste Dunkelmodus kam direkt aus dem Design System, das ich übernommen hatte: ein blaugrauer Hintergrund und darauf Karten in gesättigtem Grün. Technisch korrekt. Optisch falsch. Es sah aus wie ein Bildschirm, den jemand falsch eingestellt hat.

Die zweite Version habe ich eigens abgeleitet. Die Flächen sind neutral mit einem leichten Mint-Stich. Tiefe entsteht über Helligkeit: Der Hintergrund ist am dunkelsten, Karten sind eine Stufe heller, schwebende Elemente noch eine. Die kräftige Farbe, Mint, gibt es nur noch für Akzent und Auswahl.

Das ist die zweite Lektion. Im Hellen entsteht Tiefe oft durch Schatten. Im Dunkeln sieht man Schatten kaum. Dort wird ein Element nicht „angehoben“, indem es einen Schatten wirft, sondern indem es heller wird. Wer das nicht einplant, hat im Dunkelmodus eine flache Fläche, auf der alles gleich weit weg wirkt.

In Figma existieren diese Farben bei Teller als eigene Variablen-Sammlung mit einem Modus pro Farbschema. Alle Seiten sind daran gebunden. Ein Klick auf den Modus, und die ganze Datei ist dunkel. Auch das ist ein Test: Wenn irgendwo eine Fläche hell bleibt, ist sie nicht an eine Variable gebunden, sondern hat eine fest eingetragene Farbe. Der Dunkelmodus findet solche Stellen schneller als jedes Review.

## Warum überhaupt dunkel?

Bevor es nach reiner Technik klingt: Ein Dunkelmodus ist nicht nur Geschmack. Manchmal ist er schlicht die bessere Arbeitsumgebung.

Bei [Fusca](/projects/fusca), meiner Scouting-App für den Amateurfußball, merkt sich die App den Dunkelmodus pro Gerät. Der Grund steht in der Case Study: Ein greller weißer Bildschirm in der Abenddämmerung am Spielfeldrand ist unangenehm und lenkt vom Spiel ab. Wer da steht, will aufs Feld schauen, nicht in eine Taschenlampe.

Das verändert, wie man über den Dunkelmodus nachdenkt. Er ist kein Kostüm für Leute, die Schwarz schick finden. Er ist eine Antwort auf eine echte Situation: wenig Licht, müde Augen, ein Bildschirm, der nicht der Mittelpunkt sein soll. Und wenn das so ist, muss er genauso gut funktionieren wie das helle Theme. Nicht „sieht ungefähr okay aus“, sondern lesbar, mit klarer Rangfolge, mit Fokusringen, die man sieht.

Genau deshalb ist er so ein guter Test. Ein Theme, das man nur für die Optik baut, darf ein bisschen schlampig sein. Ein Theme, das Leute in einer echten Lage brauchen, nicht.

## Lieber früh als nachträglich

Wenn ich eine Sache weitergeben könnte, dann diese: Plan den Dunkelmodus vom ersten Tag an mit, auch wenn du ihn erst viel später einschaltest. Nicht weil er so wichtig ist, sondern weil er dich zwingt, die Tokens richtig zu benennen, solange das noch billig ist.

Nachträglich wird es teuer. Dann gibt es Komponenten mit festen Farben, Bilder mit weißem Hintergrund, Schatten, die im Dunkeln verschwinden, und eine Signalfarbe, die auf einem der beiden Hintergründe nicht funktioniert. Jede dieser Stellen ist einzeln klein. Zusammen sind sie die drei Wochen vom Anfang.

Die Gelb-Frage auf dieser Seite war ein gutes Beispiel. Weil die Farbe in einem System mit sauberen Rollen landete, ging es nur um zwei neue Tokens. In einem System mit `--yellow` überall wäre es eine Suche durch jede Datei gewesen.

## Kontrast misst man zweimal

Ein Dunkelmodus verdoppelt die Arbeit beim Kontrast. Jedes Farbpaar muss in beiden Themes funktionieren. Bei Teller prüft ein automatischer Test jedes Farbpaar der App, hell und dunkel, bevor es im Interface auftaucht. Auf dieser Seite lief Anfang Dezember eine automatische Barrierefreiheits-Prüfung über alle Kernseiten, in beiden Themes, auf Desktop und Handy. Ohne Befund. Als danach das Gelb dazukam, galt für jede gelbe Linie dieselbe Messlatte: mindestens 3 : 1, hell und dunkel. Genau daran ist die erste Idee gescheitert.

Das Wichtige daran: Man misst nicht „den Kontrast der Seite“. Man misst ihn zweimal. Ein Farbpaar, das im Hellen 7 : 1 schafft, kann im Dunkeln bei 2 : 1 landen, wenn die Tokens nicht sauber getrennt sind. Und umgekehrt, siehe Gelb.

<!-- PATRICK: Gibt es ein Kundenprojekt, in dem ein Dunkelmodus nachträglich gewünscht wurde und das System dabei an seine Grenzen kam? Ohne Namen, nur was passiert ist. -->

## Die kleinen Dinge drumherum

Ein Dunkelmodus ist mehr als Farbe. Ein paar Details, die auf dieser Seite dazugehören und die man leicht vergisst:

- Beim ersten Besuch richtet sich die Seite nach der Einstellung des Betriebssystems. Wer selbst umschaltet, dessen Wahl wird gemerkt.
- Ein kleines Skript ganz oben im Code setzt das Theme, bevor die Seite gezeichnet wird. Sonst blitzt beim Laden kurz das helle Theme auf, bevor es dunkel wird. Das sieht nach Fehler aus, weil es einer ist.
- Die Farbe der Browserleiste auf dem Handy wechselt mit: Weiß im Hellen, fast Schwarz im Dunkeln.
- Die generierten Topografie-Header über den Blogposts gibt es nur einmal als Bild. Die Seite färbt sie per CSS in der jeweiligen Textfarbe ein, statt für jedes Theme eigene Dateien zu rechnen.

## Der Test, den du heute machen kannst

Wenn du wissen willst, wie gut dein System ist, mach Folgendes: Such im Code nach festen Farbwerten. Hex-Codes, `rgb()`, `white`, `black`, direkt in Komponenten. Jeder Treffer ist eine Stelle, an der ein Dunkelmodus später wehtut. Dann such nach Abfragen wie „ist es gerade dunkel?“ in Komponenten. Jeder Treffer ist eine Entscheidung, die eigentlich ins Theme gehört.

Du musst danach keinen Dunkelmodus bauen. Aber du weißt, ob du könntest. Und ein System, das einen Dunkelmodus verträgt, verträgt auch eine zweite Marke, ein Redesign oder einen Kunden, der plötzlich eine andere Hauptfarbe will. Darum ist der Dunkelmodus für mich kein Feature. Er ist der ehrlichste Test, den ein Design System bestehen kann.
