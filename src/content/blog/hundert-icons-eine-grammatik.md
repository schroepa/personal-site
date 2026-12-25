---
title: "Hundert Icons, eine Grammatik"
description: "Ein Versorger bringt rund hundert bunte Icons mit. Warum ich sie alle nach denselben paar Regeln neu ordne und was dabei leider auch verloren geht."
date: 2026-12-25
tags: ["Design Systems"]
draft: true
social: "Rund hundert Icons, alle bunt, jedes für sich okay. Nebeneinander reden sie wild durcheinander. Fünf kleine Regeln reichen, damit sie wie eine Familie aussehen und im Dunkelmodus nicht untergehen."
---

Der Versorger, für den ich gerade ein [Kundenportal](/projects/kundenportal-versorger) gestalte, hat schon Icons. Rund hundert Stück, mehrfarbig. Die sollen mit ins neue Portal.

Einfach einsetzen geht leider nicht. Ich gleiche sie gerade Schritt für Schritt an.

## Bunt ist ein Problem, sobald das Licht ausgeht

Ein mehrfarbiges Icon bringt seine Farben fest mit. Auf Weiß sieht das gut aus, dafür wurde es ja gezeichnet.

Das Portal hat aber auch einen Dunkelmodus. Und jede Sparte, also Strom, Gas oder Wasser, bekommt ihre eigene Farbe. Dazu gibt es Zustände: aktiv, gesperrt, Fehler. Ein Icon mit festen Farben kann da nicht mitspielen. Man müsste es für jede dieser Situationen neu einfärben. Bei hundert Icons macht das niemand freiwillig.

## Fünf Regeln

Statt jedes Icon einzeln zu reparieren, bekommen alle dieselbe Grammatik. Ich habe mir keine ausgedacht, sondern die von Lucide genommen. Das ist eine freie Icon-Sammlung, die gut zu shadcn passt, der Basis des Design Systems. Die Regeln sind schnell erklärt:

- Jedes Icon sitzt in einem Feld von 24 mal 24 Pixeln.
- Der Strich ist überall 2 Pixel dick.
- Enden und Ecken sind rund.
- Flächen werden nicht gefüllt.
- Die Farbe kommt vom Text daneben.

Die letzte Regel macht den Unterschied. Das Icon hat gar keine eigene Farbe mehr. Es nimmt einfach die, die der Text gerade hat. Wird der Text im Dunkelmodus hell, wird das Icon mit hell. Ist ein Knopf gesperrt und seine Schrift blass, ist das Icon auch blass. Darum muss sich keiner mehr kümmern.

## Wie Buchstaben

Ich komme vom Graffiti, und da lernt man schnell: Ein Alphabet erkennt man nicht am einzelnen Buchstaben. Man erkennt es daran, dass das A und das S aus derselben Hand kommen. Gleicher Druck, gleicher Schwung, gleiche Enden.

Bei Icons ist es dasselbe. Jedes für sich kann toll gezeichnet sein. Stehen dann sechs davon in einer Reihe, und eins hat dicke Striche, eins dünne und eins ist ausgemalt, wirkt die Reihe unruhig. Es sieht zusammengesucht aus.

Darum nenne ich es Grammatik. Die Regeln sagen nicht, was ein Icon erzählen soll. Sie sorgen dafür, dass alle dieselbe Sprache sprechen.

## Was dabei verloren geht

Farbe hilft beim Wiedererkennen. Ein blauer Tropfen ist sofort Wasser, ein grauer Umriss von einem Tropfen braucht einen Moment länger. Und zwei Symbole, die sich vorher vor allem durch die Farbe unterschieden haben, können als Linie plötzlich fast gleich aussehen.

Übersetzen heißt deshalb auch neu zeichnen. Einfach die Farbe rausnehmen reicht oft nicht. Man muss sich fragen, welcher Teil der Form die Bedeutung trägt, und den Rest weglassen.

<!-- PATRICK: Gibt es ein Icon, das als reine Linie nicht mehr funktioniert hat und das du ganz anders zeichnen musstest? Ohne Kundennamen wäre das ein gutes Beispiel. -->

Und wo es auf die Bedeutung ankommt, gehört ein Wort daneben. Ein Icon allein ist fast immer ein kleines Quiz.

## Nicht zu ordentlich werden

Eine Regel braucht ab und zu einen Menschen, der hinschaut. Ein Kreis und ein Quadrat mit exakt gleicher Breite wirken nicht gleich groß, der Kreis sieht kleiner aus. Bei Schriften darf ein O deshalb ein bisschen über die Linie ragen. Icons brauchen dieselbe Nachsicht.

Mein Test ist simpel: alle in eine Reihe legen, Augen zusammenkneifen. Springt eins heraus, ist es zu schwer oder zu leicht, egal was die Maße sagen.

Kommt später eine neue Sparte dazu, das Schwimmbad zum Beispiel, muss niemand mehr überlegen, wie ihr Icon aussehen soll. Nur noch, was drauf ist.
