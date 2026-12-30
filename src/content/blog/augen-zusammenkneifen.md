---
title: "Kneif mal die Augen zusammen"
description: "Pro Bildschirm darf genau ein Element laut sein. Wie du das in zehn Sekunden prüfst und wobei meine eigene Startseite im Dunkelmodus durchgefallen ist."
date: 2026-12-30
tags: ["Design Systems"]
draft: true
social: "Augen zusammenkneifen: Was siehst du noch? Genau das ist auf deiner Seite am lautesten. Ich habe den Test mit meiner Startseite gemacht. Hell bestanden, dunkel eher nicht."
---

Der billigste Design-Test der Welt braucht kein Tool. Schau auf deinen Bildschirm und kneif die Augen zusammen, bis die Schrift verschwimmt. Was du dann noch siehst, ist das, was auf der Seite wirklich laut ist.

Im besten Fall ist es eine Sache. Und zwar die richtige.

## Eine Sache darf schreien

In [Teller](/projects/teller), meiner Ernährungs-App, ist das eine feste Regel im Design System. Auf jedem Bildschirm gibt es genau einen Anker. Das ist der Hauptbutton oder die nächste offene Mahlzeit, und nur dieser Anker bekommt die volle kräftige Farbe.

Alles darunter wird Stufe für Stufe leiser:

- **Auswahl:** eine zarte Fläche in derselben Farbe, dazu ein Rand oder ein Häkchen.
- **Inhalt:** die normale Textfarbe.
- **Erklärungen:** zwei gedämpfte Textfarben, mehr nicht.
- **Linien:** kaum da.

Mit dem Anker sind das fünf Stufen. Klingt nach Bürokratie, spart aber viele Diskussionen. „Können wir das noch etwas hervorheben?“ heißt dann: Auf welche Stufe soll es, und was geht dafür runter? Der Platz ganz oben ist ja schon besetzt.

Und Farbe heißt nicht automatisch wichtig. Eiweiß, Kohlenhydrate und Fett haben in Teller eigene Farben. Die sagen, was zusammengehört, und müssen deshalb leiser sein als der Anker.

## Die Version für Faule

Zusammenkneifen klappt gut, aber jeder kneift anders. Im Browser geht es genauer. Öffne die Konsole und gib das hier ein:

```js
document.body.style.filter = "blur(8px)"
```

Die ganze Seite wird unscharf. Neu laden, und alles ist wieder normal. Die Nielsen Norman Group arbeitet in ihrem [Beispiel](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) mit 5 und 10 Pixeln, 8 liegt schön dazwischen.

## Meine Startseite, unscharf

Dann mal los, mit [meiner eigenen Startseite](/).

Hell sieht es gut aus. Übrig bleibt der große Satz links, „Ich entwerfe Systeme. Ich baue sie auch.“ Danach kommt der bunte Verlauf unten rechts. Passt.

Dunkel ist es eine andere Geschichte. Da ist das Vorschaubild von Teller am lautesten. Das Bild hat einen fast weißen Hintergrund, und auf einer schwarzen Seite leuchtet es wie ein offener Kühlschrank in der Nacht. Der große Satz ist noch da, aber er muss sich anstrengen.

Beim normalen Hinschauen übersieht man das leicht. Wenn alles scharf ist, liest man eben, und beim Lesen gewinnt der Text. Verschwommen gewinnt die hellste Fläche.

Das Ärgerliche daran: Jede Farbe auf der Seite hat eine dunkle Fassung. Das Bild hat keine. Mein System hat an alles gedacht, was aus Tokens besteht, und ein Bild besteht nicht aus Tokens. Vielleicht braucht es eine dunkle Version, vielleicht reicht es, das Bild im Dunkelmodus etwas abzudunkeln.

<!-- PATRICK: Soll das behoben werden? Falls ja, kann hier stehen, wie du es gelöst hast. -->

## Wann der Test nichts taugt

Er sagt dir, was laut ist. Ob das Laute auch das Richtige ist, musst du selbst wissen. Eine Seite mit einem riesigen, wunderschönen Newsletter-Button besteht ihn problemlos.

Außerdem gibt es Seiten, auf denen nichts herausstechen soll. Bei einem langen Artikel oder einer Tabelle ist ein gleichmäßiges Grau genau richtig.

Für alles andere: Brille ab oder Augen zu Schlitzen, und dann laut sagen, was du siehst. Wenn du anfängst mit „also, einmal das, und dann noch …“, weißt du Bescheid.
