---
title: "Der beste Artikel kommt drei Wochen zu früh"
description: "Gutes Wissen am falschen Ort hilft keinem. Wie meine App Teller Ernährungswissen in kleine Portionen teilt und erst zeigt, wenn man davor steht."
date: 2026-12-30
tags: ["UX & Sprache"]
draft: true
social: "Du hast mal gelesen, warum Soja-Skyr mehr Eiweiß hat als Sojajoghurt. Vor drei Wochen, auf dem Sofa. Jetzt stehst du davor und weißt es nicht mehr. Wissen hat ein Ortsproblem."
---

Irgendwann hast du bestimmt mal einen richtig guten Artikel über Essen gelesen. Auf dem Sofa, abends, mit dem Handy. Da stand, welches Sojaprodukt viel Eiweiß hat und welches eher nicht. Du hast genickt und dir vorgenommen, dir das zu merken.

Drei Wochen später willst du dir ein Frühstück machen. Sojajoghurt oder Soja-Skyr? Irgendwas war da doch.

Der Artikel war gut, dein Gedächtnis ist auch in Ordnung. Das Wissen war nur am falschen Ort. Es lag auf dem Sofa, gebraucht wird es in der Küche.

## Wissen hat eine Adresse

Um dieses Problem geht es oft in [Teller](/projects/teller), meiner Ernährungs-App für genau eine Nutzerin. Der übliche Weg wäre: Die App macht ihr Ding, und daneben gibt es einen Bereich mit Artikeln. Wer etwas wissen will, liest da nach.

Den Bereich gibt es wirklich, mit 30 Artikeln. Ich mag ihn. Aber allein löst er das Problem nicht, denn er setzt voraus, dass jemand mitten beim Zusammenstellen aufhört, die Seite wechselt, etwas sucht, liest, zurückkommt und dann noch weiß, was er wollte. Das macht niemand, der Hunger hat.

Also lohnt es sich, die Frage umzudrehen. Statt „Was sollte man über Ernährung wissen?“ lieber: „Was genau muss man wissen, während man auf diese Liste schaut?“ Die Antwort ist fast immer erschreckend kurz.

## Fünf Orte, fünf Größen

Herausgekommen ist kein großer Text, sondern derselbe Stoff in verschiedenen Portionsgrößen. Je näher man an einer Entscheidung ist, desto kleiner die Portion.

**In der Auswahl** steht neben einem Lebensmittel höchstens ein Merkmal. Ein Wort, zum Beispiel „Eisen“. Mehr nicht, sonst wird aus der Liste ein Beipackzettel.

**Auf dem Teller** sind es bis zu drei. Hier ist die Wahl schon getroffen, da darf es etwas mehr sein. Dazu kommt höchstens ein Tipp zur Kombination.

**Beim Lebensmittel selbst**, also wenn man es antippt, steht unter „Warum es gut ist“ alles: wie viel in einer Portion steckt, welcher Anteil vom Tag das ist und woher die Zahl kommt.

**Im Wissensbereich** liegen die Artikel. Kurze für einen Bildschirm, lange für alle, die es wirklich wissen wollen.

**Im Wochenblick** steht, was in den letzten Tagen gut lief. Da lernt man nichts Neues, man merkt nur, dass man es längst macht.

Im Design hat das Prinzip einen Namen, „Progressive Disclosure“. Klingt nach Geheimdienst, heißt aber nur: erst wenig zeigen, mehr auf Nachfrage, und nichts davon ganz verstecken.

## Paprika dazu

Am schönsten sieht man das an einem einzigen Tipp. Linsen haben Eisen. Eisen aus Pflanzen nimmt der Körper besser auf, wenn Vitamin C dabei ist. Das ist gut belegt, und es steht in jedem zweiten Ratgeber.

Im Ratgeber ist es ein Absatz. In Teller sind es ein paar Wörter: „Paprika oder Zitrone dazu“. Sie erscheinen unter dem fertigen Teller, und zwar nur, wenn etwas mit Eisen drauf liegt und nichts mit Vitamin C. Liegt die Paprika schon da, kommt stattdessen eine kurze Bestätigung, dass die beiden ein gutes Team sind.

Der Satz ist nicht schlauer als der Absatz. Er ist sogar dümmer, das Warum fehlt nämlich. Aber er kommt in dem Moment, in dem die Paprika noch im Kühlschrank liegt und man sie einfach rausholen kann.

Und manchmal ist es nicht mal ein Tipp. Jod ist bei veganer Ernährung ein Thema, auf das man achten sollte. Ich hätte dafür eine hübsche Karte mit einem Glühbirnen-Icon bauen können. Stattdessen steht bei warmen Gerichten in der Zubereitung ein Schritt mehr: „Mit Jodsalz abschmecken“. Wer nach der Anleitung kocht, macht es richtig, ohne sich belehrt zu fühlen. Von allen Hinweisen in der App ist das mein liebster, weil ihn keiner als Hinweis bemerkt.

## Ein Tipp muss auch mal still sein

Wer Wissen an die richtige Stelle setzt, landet schnell bei zu viel davon. An jeder Stelle gibt es ja irgendetwas Kluges zu sagen. Und ein Tipp, der immer da ist, wird zur Tapete.

Deshalb hat Teller ein paar ziemlich strenge Regeln:

- Unter dem Teller steht höchstens ein Tipp. Nie zwei.
- Er kommt erst, wenn der Teller vollständig ist. Vorher würde er in etwas Unfertiges hineinquatschen.
- Liegt zu wenig auf dem Teller, hat der Hinweis zur Menge Vorrang. Erst satt, dann schlau.
- Er ist höchstens 140 Zeichen lang.
- „Kenn ich“ blendet ihn für 14 Tage aus.

Der letzte Punkt ist mir wichtig. „Kenn ich“ ist kein beleidigtes Schließen-Kreuz. Es ist eine Antwort, und die App nimmt sie ernst. Wer den Trick mit der Zitrone kennt, muss ihn nicht dreimal die Woche lesen. Nach zwei Wochen darf die App dann noch mal fragen, denn „kenn ich“ und „mach ich“ sind zwei verschiedene Dinge. Da spreche ich aus Erfahrung.

<!-- PATRICK: Welchen Ernährungstipp kennst du seit Jahren und machst es trotzdem nicht? Ein Satz reicht, sonst den letzten Satz oben streichen. -->

## Was die Forschung dazu sagt

Das ist nicht nur Bauchgefühl. Die Nielsen Norman Group unterscheidet bei Hilfe im Interface [zwei Sorten](https://www.nngroup.com/articles/help-and-documentation/): Hinweise, die einfach aufgehen, egal was man gerade macht, und Hinweise, die zu dem passen, was man gerade tut. Die erste Sorte wird gern weggeklickt, weil sie stört. Die zweite hat bessere Karten, weil sie in dem Moment nützlich ist.

Das erklärt, warum ich bei „Wussten Sie schon?“-Fenstern so allergisch reagiere. Der Inhalt ist oft völlig in Ordnung. Nur hat mich niemand gefragt, was ich gerade vorhabe.

## Kurz heißt nicht ungenau

Einen Haken hat das Ganze. Je kürzer ein Hinweis ist, desto mehr muss man ihm glauben.

In einem Artikel kann ich schreiben: „Kommt darauf an, wie viel du davon isst.“ Neben einem Lebensmittel steht nur „Eisen“. Ein Wort, ohne Kleingedrucktes. Wenn das nicht stimmt, ist es schlimmer als ein ungenauer Absatz, denn niemand kann sehen, dass es ungenau ist.

Darum werden die Merkmale in Teller gerechnet, aus einer offenen Datenbank mit Nährwerten. Niemand tippt sie nach Gefühl ein. Und sie müssen für die Menge gelten, die wirklich auf dem Teller liegt, nicht bloß für 100 Gramm. Wo es keine Zahl gibt, steht nichts.

Dasselbe gilt für die Texte. Jede Quelle steht an einer zentralen Stelle, mit dem Datum, an dem sie zuletzt geprüft wurde. Ein Test schaut nach, ob jeder Artikel Quellen hat und ob sich Wörter eingeschlichen haben, die ich nicht will, „verboten“ zum Beispiel oder „schlecht“. Kurze Texte brauchen mehr Arbeit im Hintergrund als lange. Man sieht sie nur nicht.

## Der Weg geht auch zurück

Bis hierhin wandert das Wissen vom Artikel zum Teller. Es geht aber auch andersrum.

Wenn jemand doch auf dem Sofa sitzt und einen Artikel liest, ist das ja schön. Nur endet so ein Artikel normalerweise mit drei weiteren Artikeln. Man liest sich fest, und gegessen wird, was immer gegessen wird.

In Teller endet der Artikel über Eisen mit einem Knopf: „Teller mit Linsen bauen“. Ein Tipp, und man steht vor einem neuen Teller, auf dem Linsen und Paprika schon liegen. Der Weg vom Lesen zum Machen ist damit genau einen Finger lang.

Darum würde ich solche Artikel immer vom Ende her schreiben: Was soll man danach tun können? Gibt es darauf keine Antwort, ist es vielleicht ein netter Text, aber keiner für eine App. Jeder Artikel in Teller beginnt außerdem mit seiner wichtigsten Aussage. Wer nach dem ersten Satz aussteigt, hat das Entscheidende schon mitgenommen.

## Das ist mehr Arbeit

Ein Artikel ist schnell veröffentlicht. Dasselbe Wissen an fünf Stellen zu zeigen, macht Mühe, und zwar dauerhaft. Ändert sich eine Empfehlung, darf der Tipp unter dem Teller nicht noch das Alte behaupten, während der Artikel schon das Neue sagt.

Deshalb muss man aufpassen, dass die fünf Stellen nicht fünf Abschriften sind. Die Nährwerte liegen einmal da, und Auswahl, Teller und Detailseite zeigen davon unterschiedlich viel. So kann die Liste nicht „Eisen“ sagen, während die Detailseite nichts davon weiß.

Und ob das Ganze wirklich wirkt, kann ich nicht mit Zahlen belegen. Teller hat eine einzige Nutzerin. Ich kann sie fragen, aber eine Statistik wird daraus nicht.

<!-- PATRICK: Hat die Nutzerin durch einen Hinweis mal etwas anders gemacht, zum Beispiel wirklich die Paprika dazugelegt? Falls ja und falls sie einverstanden ist, gehört das hier hin. -->

## Das gilt nicht nur für Linsen

Die meisten Produkte haben irgendwo einen Hilfebereich, in dem kluge Sachen stehen. Bei einem Stromversorger steht dort, wo man die Zählernummer findet. Gebraucht wird das neben dem Feld, in das man die Zählernummer eintippt, meist im Keller und mit einer Hand am Lichtschalter. In einer Banking-App steht in der Hilfe, wie lange eine Überweisung dauert. Wissen will ich es, kurz bevor ich auf „Senden“ drücke.

Du musst dafür nichts Neues schreiben. Nimm die fünf Hilfe-Artikel, die am häufigsten gelesen werden, und such in jedem den einen Satz, auf den es ankommt. Dann überleg, auf welchem Bildschirm jemand sitzt, kurz bevor er diesen Artikel sucht. Da gehört der Satz hin. Den Artikel kannst du behalten, er ist ab jetzt der lange Weg für alle, die mehr wollen.

Manchmal kommt dabei auch heraus, dass der Satz überflüssig ist, wenn das Feld einen besseren Namen bekommt. Noch besser. Das kürzeste Stück Wissen ist das, das man gar nicht mehr erklären muss.

## Und dieser Text?

Ja, ich weiß. Das hier ist ein Artikel. Du liest ihn vermutlich auf dem Sofa oder in der Bahn, und gerade hast du gar kein Interface vor dir, in das du einen Hinweis einbauen könntest. In drei Wochen, wenn es so weit ist, hast du das meiste vergessen.

Darum hier die Fassung für den Zettel am Monitor, 41 Zeichen: „Wo steht jemand, wenn er das wissen will?“
