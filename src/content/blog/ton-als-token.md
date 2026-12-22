---
title: "Ton als Token: wie ein Produkt überall gleich klingt"
description: "„Freundlich und nahbar“ hilft niemandem beim Schreiben. Wie ich den Ton einer App in Situationen, Regeln und Beispiele zerlege und einen Teil davon teste."
date: 2026-12-22
tags: ["UX & Sprache"]
draft: false
social: "„Freundlich und nahbar“ steht in fast jedem Ton-Leitfaden. Beim Schreiben einer Fehlermeldung hilft das genau null. Ich behandle Ton deshalb wie Farben im Design System: feste Rollen, klare Regeln, ein Test."
---

In vielen Leitfäden steht irgendwo, wie das Produkt klingen soll. „Freundlich, nahbar, kompetent.“ Alle nicken. Dann sitzt jemand vor einem leeren Hinweisfenster, die Zahlung ist fehlgeschlagen, und fragt sich: Wie klingt jetzt „nahbar“?

Das Problem ist nicht, dass die drei Wörter falsch sind. Man kann nur nichts damit machen. Niemand würde eine Farbpalette so beschreiben. „Unsere Farben sind frisch und modern“ ist eine Stimmung. `--primary` ist ein Wert, den man benutzen kann.

Farben, Abstände und Ecken legen wir sauber fest. Den Ton nicht. Den schreibt jeder nach Gefühl, und so klingt es dann auch: Die Startseite duzt mich, das Formular siezt mich, und die Fehlermeldung redet wie ein Amt.

Ich glaube, man kann Ton so behandeln wie Farben im Design System. Nicht komplett. Aber viel weiter, als die meisten es tun.

## Stimme ist die Schrift, Ton ist das Gewicht

Erst mal zwei Wörter auseinanderhalten, die oft durcheinandergehen.

Die **Stimme** bleibt immer gleich. Sie ist, wer da spricht. Der **Ton** ändert sich mit der Situation. Ich rede mit derselben Stimme, wenn ich jemandem zum Geburtstag gratuliere und wenn ich ihm sage, dass sein Auto abgeschleppt wurde. Aber hoffentlich nicht im selben Ton.

Auf dieser Seite gibt es nur eine Schrift, Geist. Unterschiede entstehen über Größe und Gewicht. Genau so stelle ich mir das bei der Sprache vor: eine Stimme, mehrere Gewichte. Eine Überschrift darf laut sein, eine Bildunterschrift nicht. Und trotzdem sieht man, dass beide zusammengehören.

Wer nur die Stimme festlegt, hat also erst die Schriftart ausgesucht. Die Größen fehlen noch.

## Ein Token sagt, wofür etwas da ist

Ein guter Farb-Token heißt nicht „Hellgrau“, sondern „Linie“. Er beschreibt den Job, nicht das Aussehen. Beim Ton funktioniert das auch. Statt „freundlich“ brauche ich Namen für Situationen:

| Situation                | Regel                                          | So klingt es                                 |
| ------------------------ | ---------------------------------------------- | -------------------------------------------- |
| Um etwas bitten          | Sagen, was man will und was es bedeutet        | „Darf ich mitzählen?“                        |
| Stand zeigen             | Zahl nennen, nicht bewerten                    | „120 kcal über Rahmen“                       |
| Etwas ist schön gelaufen | Benennen, was neu ist, kein Applaus            | „Neu entdeckt: Tempeh“                       |
| Es gibt nichts zu sehen  | Sagen, was los ist, und einen Weg zeigen       | „Seite nicht gefunden.“ und vier Wege weiter |
| Es wird heikel           | Genau hier beruhigen, nicht im Kleingedruckten | „Keine Datenspeicherung“                     |

Die Beispiele sind echt. Das erste steht im Consent-Banner dieser Seite, das vierte auf meiner 404-Seite. Die beiden in der Mitte kommen aus [Teller](/projects/teller), meiner Ernährungs-App. Und das letzte steht in [alterli](/projects/alterli), meinem Rechner für die Altersvorsorge.

Wer jetzt einen neuen Text braucht, fragt nicht mehr „Ist das freundlich genug?“. Die Frage ist: „In welcher Situation bin ich hier?“ Die kann man beantworten. Und dann gibt es eine Regel und ein Beispiel, an dem man sich entlanghangeln kann.

## Drei Produkte, drei Töne

Was mir beim Sortieren aufgefallen ist: Meine eigenen Sachen klingen verschieden, und das ist richtig so.

**Teller** redet wie jemand, der neben dir in der Küche steht. Kurz, warm, ohne Urteil. Die App hat genau eine Nutzerin, und es geht ums Essen. Da ist jeder falsche Satz schnell persönlich. Deshalb sagt sie nur, was da war, und nie, was gefehlt hat. Hinweise blendet man mit „Kenn ich“ aus. Nicht mit „Schließen“ und schon gar nicht mit „Nein danke, ich möchte mich nicht verbessern“.

**alterli** redet nüchtern. Es geht um Rente, um Geld und um die Angst, dass beides nicht reicht. Nach den Fragen kommt deshalb zuerst kein Diagramm, sondern der Kernbefund in ganz normaler Sprache: „Deine gesetzliche Rente: ca. 442 €/Monat.“ Kein „Super gemacht!“, kein „Achtung!“. Die meisten Rechner im Netz wollen dir danach etwas verkaufen. Dieser hier nicht, und das muss man hören.

**Das Kundenportal**, an dem ich für einen [Energieversorger](/projects/kundenportal-versorger) arbeite, soll ruhig und vertrauenswürdig klingen. Es geht um Rechnungen und um Strom, nicht um Unterhaltung. Spaß machen darf es trotzdem, aber über die Gestaltung, nicht über Witze im Rechnungstext.

Dreimal derselbe Gestalter, drei verschiedene Töne. Mit „freundlich und nahbar“ könnte man alle drei beschreiben. Und genau darum taugt die Beschreibung nichts.

## Die Liste der verbotenen Wörter

Jetzt der Teil, der sich am meisten nach Design System anfühlt: Man kann Ton testen. Zumindest ein bisschen.

In Teller gibt es kein Schuldgefühl. Kein Lebensmittel ist das Problem, es geht um Menge und Kombination. Das klingt nach einem Vorsatz, den man nach drei Wochen vergisst. Deshalb gibt es dafür einen automatischen Test. Er liest alle Tipp-Texte und sucht nach Wörtern wie „schlecht“ oder „verboten“. Dazu nach Heilsversprechen, also Sätzen, die so tun, als würde ein Lebensmittel gesund machen. Findet er etwas, ist der Text nicht fertig.

Ein zweiter Test sucht nach Eiern. Die Nutzerin isst nie welche, also dürfen sie nirgends vorkommen. Nicht im Rezept, nicht im Tipp, nicht als Beispiel in einem Artikel. Klingt schräg, ist aber auch eine Ton-Frage. Eine App, die mich kennt und mir trotzdem Rührei vorschlägt, hat nicht zugehört.

Und es gibt eine Längenregel: Ein Tipp hat höchstens 140 Zeichen. Das ist für mich der einfachste Ton-Token überhaupt. Wer nur 140 Zeichen hat, belehrt nicht. Dafür ist kein Platz.

Kein Test der Welt sagt dir, ob ein Satz gut ist. Aber er kann dir sagen, dass ein Wort drin ist, das ihr nicht wolltet. Beim Kontrast ist es genauso: Der Test sagt nicht, ob die Farbe schön ist. Er sagt nur, ob man den Text lesen kann. Das ist schon viel wert, weil man über diesen Teil dann nicht mehr reden muss.

## Auch dieser Blog hat so eine Liste

Für die Texte hier gibt es eine Arbeitsanweisung. Darin stand am Anfang, der Ton solle locker und lässig sein. Reichte nicht. Die ersten Entwürfe entstehen mit KI, und locker heißt für eine KI offenbar, dass man trotzdem „deterministisch“ schreiben darf.

Mein Kommentar dazu war ungefähr: Ich kann das bauen, aber so würde ich es nie erklären. Seitdem steht in der Anweisung, was das konkret heißt. Kurze Sätze. Technik über Vergleiche aus dem Alltag. Und eine kleine Liste von Wörtern, die rausmüssen.

Das ist die eigentliche Lehre: Ein Eigenschaftswort versteht jeder anders. Ein Beispiel und ein verbotenes Wort verstehen alle gleich. Menschen übrigens genauso wie Maschinen.

## So würde ich anfangen

Man braucht dafür kein Projekt mit eigenem Namen und Kickoff. Ein Nachmittag reicht für die erste Fassung.

Sammle zwanzig Texte aus deinem Produkt, quer durch: Buttons, Fehler, leere Listen, Bestätigungen, E-Mails. Einfach untereinander in ein Dokument, ohne Screens drumherum. Dann lies sie laut vor. Du hörst sofort, wo jemand anderes spricht.

Danach sortierst du sie nach Situation. Ich tippe auf fünf bis acht Häufchen, mehr nicht. Für jedes Häufchen suchst du den besten Text aus und schreibst einen Satz dazu, warum er gut ist. Das sind deine Tokens. Eine Situation, eine Regel, ein Beispiel.

Und dann die Wortliste. Was wollt ihr nie sagen? Bei mir stehen da Wörter, die bewerten. Bei einer Bank wären es vielleicht welche, die verharmlosen. Fünf Wörter sind ein guter Anfang.

Wo das liegt, ist fast egal, solange es neben den Komponenten liegt und nicht in einer Präsentation. Figma kann neben Farben und Zahlen auch Texte als Variablen speichern. Für wiederkehrende Beschriftungen ist das praktisch. Die Regeln selbst würde ich da hinschreiben, wo auch steht, wofür welcher Button gedacht ist. Warum gerade Button-Texte ins Design System gehören, habe ich [hier schon mal aufgeschrieben](/blog/button-label-wichtiger-als-farbe).

## Wo der Vergleich aufhört

Ein bisschen hinkt das Ganze natürlich. Eine Farbe setze ich ein, und sie passt. Ein Satz ist nie fertig eingesetzt. Er steht in einem Zusammenhang, er hat eine Länge, und jemand liest ihn, der gerade gute oder schlechte Laune hat.

Auch die Sprache spielt mit. Diesen Text gibt es auf Englisch, und da ist er nicht Wort für Wort übersetzt. Der Ton soll gleich bleiben, also müssen sich die Wörter ändern. Bei einer Farbe wäre das absurd: Niemand übersetzt Gelb.

Und man kann es übertreiben. Wenn für jeden Halbsatz eine Regel existiert, klingt das Produkt zwar überall gleich, aber wie ein Automat. Tokens sind der Boden, auf dem man steht. Tanzen muss man noch selbst.

Trotzdem ist mir ein Produkt mit fünf klaren Regeln lieber als eins mit drei schönen Eigenschaftswörtern. Die Regeln kann man anwenden, wenn es schnell gehen muss. Und mal ehrlich, wann werden Fehlermeldungen geschrieben? Immer dann, wenn es schnell gehen muss.
