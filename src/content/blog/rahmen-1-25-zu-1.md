---
title: "1,25 : 1 – wenn Eingabefelder im Hintergrund verschwinden"
description: "Ein Rahmen, der als Trennlinie perfekt ist, macht Formularfelder unsichtbar. Warum Felder eine eigene Rahmenfarbe brauchen und was WCAG 1.4.11 dazu sagt."
date: 2026-12-18
tags: ["UX & Sprache"]
draft: true
social: "1,25 : 1. So viel Kontrast hatte der Rand meiner Eingabefelder gegen die Karte. Als Trennlinie super, als Feld unsichtbar. Warum ein Token nicht für alles reicht."
---

Es gibt Zahlen, die man sich merkt. Eine von meinen ist 1,25 : 1. Das ist der Kontrast, den die allgemeine Rahmenfarbe im Design System eines Kundenportals gegen die Kartenfläche erreicht hat, an dem ich gerade für einen regionalen Versorger arbeite. Für eine Trennlinie zwischen zwei Listeneinträgen ist das völlig okay. Für ein Eingabefeld ist es eine Katastrophe.

Ein Feld, dessen Rand man nicht sieht, findet man nicht. Man sieht ein Label, darunter eine leicht gräuliche Ahnung von einem Kasten, und man fragt sich, ob man da jetzt reinklicken soll. Manche klicken. Manche scrollen weiter. Manche rufen an.

Das Spannende daran ist nicht, dass so etwas passiert. Das Spannende ist, warum.

## Ein Token, zwei Jobs

Das Portal baut auf shadcn/ui auf. Die Tokens heißen in Figma so wie im Code: `primary`, `muted`, `border`. Das ist eine bewusste Entscheidung, damit die Übergabe kein Übersetzen ist, sondern ein Abgleich. Ich halte sie nach wie vor für richtig.

Aber `border` ist ein gefährlich allgemeiner Name. In shadcn färbt dieser eine Token alles, was irgendwie ein Rand ist: Trennlinien, Tabellenzeilen, Karten, Popover und eben auch Eingabefelder. Ein Token, viele Jobs. Und diese Jobs haben unterschiedliche Anforderungen.

Eine Trennlinie ist Dekoration. Sie gliedert, aber wenn man sie nicht sieht, passiert nichts Schlimmes. Der Weißraum drumherum macht die Arbeit meistens sowieso. Hier ist ein zarter Rand sogar besser, weil er die Fläche ruhig hält.

Ein Feldrand ist dagegen Information. Er sagt: Hier ist ein Ding, mit dem du etwas machen kannst. Er markiert die Klickfläche, er zeigt, wo der Text landet. Wenn er verschwindet, verschwindet das Feld.

Wer beides mit derselben Farbe zeichnet, muss sich entscheiden: Entweder die Trennlinien werden zu laut, oder die Felder zu leise. Bei mir waren es die Felder.

## Was die Norm sagt

Die WCAG sind hier erfreulich klar. Text braucht 4,5 : 1. Für alles andere, was man erkennen muss, um eine Oberfläche zu bedienen, gilt seit WCAG 2.1 das Kriterium 1.4.11, „Non-text Contrast“: 3 : 1 gegen die angrenzenden Farben. Das betrifft Icons, Fokusringe, Checkboxen und eben die visuellen Merkmale, an denen man ein Bedienelement erkennt.

Es gibt eine Feinheit, die oft untergeht: 1.4.11 verlangt nicht zwingend einen Rand. Wenn ein Feld sich auf andere Weise klar abhebt, etwa durch eine Füllung mit genug Kontrast zum Hintergrund, kann der Rand auch dezent sein. Aber dann muss eben die Füllung die 3 : 1 schaffen. Irgendwas muss es tun. Bei mir tat es nichts: Feld und Karte hatten dieselbe Fläche, und der Rand kam auf 1,25.

Die 3 : 1 sind übrigens eine Untergrenze, kein Ziel. Niemand hat je gesagt: „Das Feld ist mir zu gut zu sehen.“

## Grau ist nicht die Lösung

Der Reflex wäre jetzt: Feld grau hinterlegen, dann hebt es sich ab. Den Fehler hatte ich in einem anderen Projekt schon gemacht. In Teller, einer Ernährungs-App, die ich für genau eine Nutzerin gebaut habe, waren Eingabefelder anfangs grau gefüllt.

Die Nielsen Norman Group hat untersucht, wie Menschen graue Felder lesen: Viele halten sie für deaktiviert. Grau heißt im Interface-Alltag „geht gerade nicht“. Ein Feld, das bedienbar aussehen soll, darf also genau das nicht sein.

Seitdem gilt in Teller eine einfache Regel: Aktive Felder sind weiß mit einem 1-px-Rand. Grau ist nur der Zustand „Deaktiviert“. Und der Rand erreicht mindestens 3 : 1, im hellen wie im dunklen Modus. Die Regel gilt nicht nur für Textfelder, sondern auch für die Ränder von Checkboxen und Radio-Buttons und für die Spur eines ausgeschalteten Switches. Sie steht in Figma als Variable und im Code als Token.

Das ist für mich der eigentliche Lerneffekt: Eine Erkenntnis aus der Forschung wird erst dann nützlich, wenn sie eine Regel im System wird. Sonst hängt sie davon ab, dass sich bei jedem neuen Formular jemand daran erinnert.

## Die Lösung: ein eigener Token

Für das Kundenportal heißt das: Formularfelder bekommen eine eigene Rahmenfarbe. Kein Umfärben von `border` für alle, sondern ein zusätzlicher Token, nur für Bedienelemente, der gegen die Kartenfläche 3 : 1 schafft. Trennlinien bleiben zart, Felder werden sichtbar. Jeder Job bekommt seinen eigenen Wert.

Ehrlich gesagt: Das steht im Portal als Nächstes auf der Liste, es ist noch nicht umgesetzt. Ich schreibe trotzdem schon darüber, weil der Weg dahin lehrreicher ist als das Ergebnis.

<!-- PATRICK: Stand im Kundenportal ergänzen, falls der Feld-Rahmen inzwischen gebaut ist (Name des Tokens, gemessener Wert hell/dunkel). -->

In der Praxis ist das eine kleine Erweiterung, die gut zum Grundsatz des Systems passt: erweitern statt abweichen. Shadcn kennt `border` und `input` sogar schon als getrennte Variablen. Oft zeigen beide auf denselben Wert, weil das im Standard-Theme eben so ist. Genau da lohnt es sich hinzuschauen.

## Messen, nicht abschreiben

Warum fällt so etwas nicht früher auf? Weil Kontrastwerte gern einmal gemessen und dann abgeschrieben werden. In die Doku, in die Token-Beschreibung, in den Styleguide. Dann ändert jemand den Kartenhintergrund um zwei Prozent Helligkeit, und der Wert in der Doku stimmt nicht mehr. Keiner merkt es, weil die Doku ja sagt, dass alles passt.

Meine Regel dafür ist strenger als die Norm: Nach jeder Farbänderung wird der Kontrast neu gemessen. Nie aus der Doku übernommen. Eine Doku mit einem veralteten Wert ist schlimmer als eine ohne, weil sie Sicherheit vortäuscht.

Messen ist dabei keine große Sache. Die DevTools in Chrome zeigen beim Farbwähler direkt das Kontrastverhältnis an, in Figma gibt es Plugins dafür, und wer Tokens im Code hat, kann die Prüfung sogar automatisieren: Rahmenfarbe und Fläche aus den Tokens lesen, Verhältnis berechnen, bei unter 3 : 1 den Build rot werden lassen. Der Aufwand ist klein. Teuer wird es nur, wenn man es nicht macht und das Problem erst im Test mit echten Menschen auffällt, oder gar nicht.

Und gemessen wird gegen die Fläche, auf der das Element tatsächlich liegt. Nicht gegen den Seitenhintergrund, wenn das Feld auf einer Karte steht. Die 1,25 : 1 im Portal galten gegen die Kartenfläche. Gegen den Seitenhintergrund hätte es vielleicht anders ausgesehen, aber da steht nun mal kein Formular.

## Der Dunkelmodus rechnet neu

Ein Rand, der im hellen Modus 3 : 1 schafft, schafft das im dunklen noch lange nicht. Die Abstände zwischen dunklen Grautönen fühlen sich für das Auge anders an als zwischen hellen, und die Kontrastformel der WCAG bildet das ab. Ein Rand, der auf Weiß ordentlich aussieht, kann auf Anthrazit fast verschwinden, obwohl im Token „derselbe“ Abstand steht.

Deshalb zeichne ich den Dunkelmodus inzwischen von Anfang an mit, im Kundenportal mobil zuerst, statt ihn am Ende nachzuziehen. Und deshalb steht in der Teller-Regel ausdrücklich „hell und dunkel“. Ein Token hat zwei Werte, also gibt es zwei Messungen. Wer nur eine macht, hat die Hälfte geprüft.

## Fokus ist ein zweiter Rand

Wenn man einmal anfängt, auf Ränder zu achten, fällt einem der nächste auf: der Fokusring. Wer mit der Tastatur durch ein Formular geht, sieht das aktive Feld nur am Fokusring. Auch der fällt unter 1.4.11, und auch er muss sich gegen das abheben, worauf er liegt.

Hier lauert derselbe Fehler in einer anderen Form. Ist der Fokusring nur eine etwas dunklere Variante des Feldrands, sieht man den Unterschied zwischen „Feld“ und „Feld mit Fokus“ kaum. Auf dieser Seite hier hat der Fokus deshalb eigene Tokens für Breite und Abstand, damit er nicht am Rand des Elements klebt, sondern als eigener Ring mit etwas Luft erscheint. Ein Fokusring, der aussieht wie ein dickerer Rahmen, ist kein Fokusring.

## Gleiches Prinzip, anderes Element

Im Kundenportal gibt es eine verwandte Regel, die auf den ersten Blick nichts mit Formularen zu tun hat: Status-Badges sind gefüllt. Nicht dezent umrandet, nicht in Pastell. Ein Status, den man suchen muss, ist kein Status.

Dahinter steckt derselbe Gedanke wie beim Feldrand. Es gibt Elemente, die die Oberfläche ruhig halten sollen, und Elemente, die etwas mitteilen. Die ersten dürfen leise sein. Die zweiten nicht. Karten im Portal sind deshalb randlos, Tiefe kommt über Schatten. Rahmen gibt es nur da, wo Barrierefreiheit sie verlangt. Und genau dort müssen sie dann auch wirklich zu sehen sein.

## Eine kleine Checkliste

Wenn du in deinem eigenen System nachschauen willst, ob du dasselbe Problem hast:

1. Such alle Stellen, an denen ein Rand die einzige Grenze eines Bedienelements ist: Textfelder, Selects, Checkboxen, Radios, Switches im Aus-Zustand.
2. Miss den Rand gegen die Fläche, auf der das Element wirklich sitzt, in beiden Farbmodi.
3. Liegt er unter 3 : 1 und hebt sich auch die Füllung nicht ab, bekommt das Element einen eigenen Token.
4. Prüf, ob deine deaktivierten Felder sich klar von den aktiven unterscheiden. Und ob deine aktiven nicht versehentlich aussehen wie deaktivierte.
5. Schreib den Wert in die Token-Beschreibung, aber miss ihn bei jeder Änderung neu.

## Warum das ein UX-Thema ist und kein Farbthema

Man könnte diesen Text unter „Farbe“ abheften. Ich sehe ihn eher als Frage der Lesbarkeit eines Interfaces. Ein Formular ist ein Gespräch: Das System fragt, der Mensch antwortet. Wenn man nicht erkennt, wo die Antwort hingehört, scheitert das Gespräch, bevor es angefangen hat. Kein noch so gutes Label, kein noch so freundlicher Hilfetext rettet ein Feld, das man nicht findet.

<!-- PATRICK: Eigene Beobachtung aus einem Test oder Gespräch, in dem jemand ein Feld übersehen hat, falls du eine hast. Sonst Absatz streichen. -->

Die 1,25 : 1 haben mir noch etwas anderes gezeigt: Tokens mit allgemeinen Namen sind bequem, bis zwei Aufgaben unter einem Namen landen, die nichts miteinander zu tun haben. Dann ist ein zusätzlicher Token kein Wildwuchs, sondern Ehrlichkeit. Er sagt: Das hier ist ein anderer Job.
