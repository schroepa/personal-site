---
title: "Teller — ausgewogen essen, ohne zu zählen"
description: "Eine Ernährungs-App für genau eine Nutzerin: aus einem Küchen-Spickzettel wird ein Teller-Baukasten mit eigenem Design System, Federn, WebGL-Shadern und Wissen an der richtigen Stelle."
coverImage: "/images/gallery/teller/teller-hero.jpg"
date: 2026-12-09
area: "Eigene Produkte"
pinned: 1
tags: ["Design Systems", "Motion", "Accessibility", "Astro", "WebGL", "Figma", "KI"]
url: "https://lenas-teller.vercel.app"
featured: true
---

Wer schon einmal versucht hat, mit einer Kalorien-App gesund zu essen, kennt das Muster: Man tippt ein, was man gegessen hat, und am Ende des Tages steht eine Zahl da. Grün, wenn sie klein genug ist. Rot, wenn nicht. Was die App nicht tut: helfen, bevor man isst. Sie zählt. Sie stellt nichts zusammen.

Am Kühlschrank hängt dagegen ein Zettel, der genau das kann. Ein Küchen-Spickzettel, eine Seite, drei Spalten: Protein, komplexe Kohlenhydrate, gesunde Fette. Pro Mahlzeit eine Portion aus jeder Spalte, Gemüse so viel man will. Fertig. Der Zettel funktioniert, weil er nicht rechnet, sondern kombiniert. Aber er weiß nicht, was gestern auf dem Teller war, kennt keine eigenen Lieblingsprodukte und sagt nicht, warum Linsen und Paprika ein gutes Team sind.

**Teller** ist die App zu diesem Zettel. Gebaut für genau eine Nutzerin, die sich vegan bis vegetarisch ernährt, nie Eier isst und mit einem selbst gewählten Kalorienrahmen ausgewogen essen möchte. Sie läuft als Web-App auf iPhone, iPad und Desktop, offline, mit Sync über alle Geräte. Und sie ist mein bisher konsequentestes Projekt in Sachen Design System, Motion und begründeter Entscheidungen.

Angefangen habe ich an einem Samstag, dem 5. Dezember 2026. Dieser Beitrag beschreibt den Stand vier Tage später: was die App kann, warum sie so ist, wie sie gebaut ist und wie ich sie zusammen mit KI entwickelt habe. Er ist lang, weil das Projekt in jede Richtung tief geht. Kein Framework. Kein Rot. Keine Streaks.

![Heute, Teller bauen und Teller-Check auf drei iPhones](/images/gallery/teller/teller-hero.jpg)

## Ein Zettel als Quelle der Wahrheit

Die wichtigste Entscheidung fiel vor der ersten Zeile Code: **Der Spickzettel ist die Quelle der Wahrheit.** Nicht eine Lebensmitteldatenbank, nicht eine Formel, nicht meine Meinung. Jede Menge und jedes Lebensmittel auf dem Zettel steht genauso in der App, und ein Unit-Test sichert jede einzelne Zahl. Wer eine Menge ändern will, muss erst den Test ändern. Das klingt pedantisch, ist aber der Grund, warum man der App vertrauen kann.

Die Grundregel ist einfach: Pro Mahlzeit eine Portion aus jeder der drei Säulen, dazu Volumen.

1. **Protein-Basis**, etwa 25 bis 35 g Eiweiß: Tofu, Tempeh, Soja-Skyr, Seitan, Edamame.
2. **Komplexe Kohlenhydrate und Ballaststoffe**, etwa 35 bis 55 g: Haferflocken, Vollkornbrot, Linsen, Kichererbsen, Süßkartoffeln.
3. **Gesunde Fette**, etwa 10 bis 15 g: Nüsse, Saaten, Raps- oder Olivenöl.
4. **Volumen und Geschmack**: Gemüse, Salat, Kräuter. Frei dazu, ohne Rechnung.

Dazu kommt der **Tagestyp**. An einem Ruhetag gilt die untere Menge vom Zettel, an einem normalen Tag die Mitte, an einem aktiven Tag die obere plus ein Snack. Drei Kacheln oben auf dem Heute-Screen, ein Tipp, und alle Mengen in der App passen sich an. Das ersetzt Schrittzähler und Workout-Import bewusst durch eine einzige, ehrliche Frage: Wie war dein Tag?

![Grundregel: drei Säulen plus Volumen, vom Zettel in die App](/images/gallery/teller/teller-grundregel.jpg)

### Teller bauen

Das Herz der App ist **„Teller bauen“**. Am iPhone ist es ein Flow in vier Schritten, einer pro Säule plus Volumen: Protein, Kohlenhydrate, Fett, Volumen. Danach kommt der Check. Jeder Schritt zeigt die passenden Lebensmittel vom Zettel mit Bild, Menge für den heutigen Tagestyp und kcal. Ein Tipp wählt aus, die Menge klappt direkt darunter auf und lässt sich mit Minus und Plus anpassen. Am iPad stehen die Schritte links und der Teller wächst rechts mit. Am Desktop sieht man alle Säulen auf einen Blick, nebeneinander, sobald jede Spalte mindestens 200 px bekommt.

Am Ende steht der **Teller-Check**: die Summe der Mahlzeit, ein neutraler Ziel-Check gegen die Spannen vom Zettel, jeder Posten antippbar, ein einziger Tipp. Erst wenn alle drei Säulen auf dem Teller sind, wird er eingetragen. Fehlt eine, zeigt der Check sie als offenen Posten, und ein Tipp darauf führt zurück in genau diesen Schritt.

![Teller bauen in vier Schritten am iPhone](/images/gallery/teller/teller-flow.jpg)

### Mehrere Lebensmittel, eine Portion

Im echten Leben landet selten genau ein Lebensmittel pro Säule auf dem Teller. Also sind die Optionen Checkboxen, keine Radio-Buttons. Wählt man zwei, bleibt es trotzdem **eine Portion**: Jedes bekommt seinen Anteil, gerundet auf den Minus-Plus-Schritt. Unter der Liste steht „2 gewählt · je ½ Portion“. Das funktioniert, weil jede Spickzettel-Portion ungefähr dasselbe Säulenziel liefert. Die Rechnung bleibt im Kopf nachvollziehbar, und genau das war das Ziel.

### Eigene Lebensmittel, eigene Packungen

Fehlt etwas, legt man es an: Name, Säule, Werte pro 100 g von der Packung. Die Portion wird **berechnet, nicht geschätzt**. Die App nimmt so viel, dass die Portion so viel vom tragenden Nährwert liefert wie eine Spickzettel-Portion, kalibriert auf den Median aller Portionen vom Zettel. Ein Protein-Lebensmittel bekommt also so viel Gramm, dass 25 bis 30 g Eiweiß herauskommen.

Wer sein Lieblingsprodukt kennt, kann es als **Packung** hinterlegen: Marke, Packungsgröße, Nährwerte vom Etikett. Danach lässt sich die Menge in Gramm oder in Packungen einstellen, auch halbe. Gespeichert wird immer in Gramm. Bereits eingetragene Mahlzeiten bleiben unverändert, neue rechnen mit den Etikett-Werten.

## Ausgewogen statt wenig

Eine Ernährungs-App mit Kalorienrahmen hat eine eingebaute Versuchung: Weniger sieht immer besser aus. Die Zahl wird grüner, der Balken kürzer, das Gefühl besser. Genau das wollte ich nicht bauen. Das Leitziel von Teller lautet deshalb: **gut zusammengesetzt essen, nicht möglichst wenig.** Aus diesem einen Satz sind Produktregeln geworden, die für jeden Screen, jeden Text und jede Funktion gelten.

- **Nie unter den Spickzettel drängen.** Liegt eine Mahlzeit unter dem Ziel, ermutigt die App eher zu mehr: eine größere Menge, mehr Eiweiß. Ein Vorschlag zu weniger existiert im Code schlicht nicht.
- **Keine Verbote, kein Schuldgefühl.** Kein Lebensmittel ist das Problem, Menge und Kombination zählen. Wörter wie „schlecht“ oder „verboten“ tauchen nirgends auf, und ein Test durchsucht alle Tipp-Texte nach genau solchen Wörtern und nach Heilsversprechen.
- **Kein Rot.** Über dem Rahmen steht „120 kcal über Rahmen“, in derselben ruhigen Farbe wie „Noch 680 kcal“. Ein Überschreiten ist eine Information, kein Fehler.
- **Untergrenze mit Verstand.** Liegt der selbst gewählte Rahmen unter dem, was drei Spickzettel-Mahlzeiten mindestens haben, erscheint ein sanfter Hinweis mit Verweis auf eine Ernährungsberatung. Das Defizit soll moderat bleiben.
- **Keine Dosierungen, keine Supplement-Pläne.** Bei Nährstofffragen verweist die App auf Ärztin, Arzt oder qualifizierte Beratung.

### Der Tagesrahmen

Der Rahmen selbst ist eine einzige Zahl, die man im Sheet „Dein Tagesrahmen“ festlegt. Auf Heute erscheint er als **kcal-Ring** mit zwei Werten daneben: gegessen und Rahmen. Die Zahl steht in Geist Mono und zählt beim Ändern weich hoch. Beim Teller bauen zeigt eine hellere Vorschau, wie viel mit diesem Teller noch bleibt. Gezählt wird immer das gespeicherte kcal jeder Mahlzeit, nie eine zweite eigene Rechnung, damit alle Zahlen in der App zusammenpassen. Das klingt selbstverständlich, ist aber die häufigste Fehlerquelle in solchen Apps: zwei Rechenwege, zwei Ergebnisse, kein Vertrauen.

### Vegan, aber gut versorgt

Die fachliche Basis ist das **Positionspapier der Deutschen Gesellschaft für Ernährung von 2024**. Es sagt sinngemäß: Für gesunde Erwachsene kann eine vegane Ernährung gesundheitsfördernd sein, wenn Vitamin B12 ergänzt wird, die Auswahl ausgewogen ist und die potenziell kritischen Nährstoffe gedeckt sind. Dazu zählen Protein, Jod, langkettige Omega-3-Fettsäuren, Vitamin D, Vitamin B2, Calcium, Eisen, Zink, Selen und gegebenenfalls Vitamin A.

Diese Liste ist der rote Faden durch die App. Sie bestimmt, welche Merkmale ein Lebensmittel zeigt, welche Kombi-Tipps am Teller erscheinen, worüber die Wissensartikel schreiben und was der Wochenblick als „Dabei“ feiert. Und weil die Nutzerin nie Eier isst, kommen Eier nirgends vor: nicht in Rezepten, nicht in Tipps, nicht in Beispielen. Auch das sichert ein Test, der Daten, Texte und Artikel nach Ei-Wörtern durchsucht.

## Rechnen statt behaupten

„Linsen sind reich an Eisen.“ Solche Sätze stehen in jedem Food-Blog. Die meisten stimmen ungefähr, viele stimmen für 100 g, kaum einer für die Menge, die tatsächlich auf dem Teller liegt. Ich wollte, dass jedes Merkmal in der App einer Prüfung standhält. Also pflegt niemand die Merkmale von Hand. Sie werden **berechnet**.

### Zwei Hürden pro Merkmal

Die Werte kommen aus dem **Bundeslebensmittelschlüssel 4.0** des Max Rubner-Instituts, erschienen 2025 unter der offenen Lizenz CC BY 4.0. Jedes Lebensmittel vom Zettel nennt seinen BLS-Code oder begründet im Code, warum es keinen gibt. Ein Test prüft, dass keines ohne das eine oder das andere auskommt.

Ein Merkmal wie „Eisen“ erscheint nur, wenn zwei Bedingungen erfüllt sind:

1. **Das Kriterium der EU-Verordnung 1924/2006 je 100 g.** Das ist dieselbe Regel, nach der Hersteller „Quelle von“ auf eine Packung schreiben dürfen: mindestens 15 Prozent des Tagesbezugswerts, für „reich an“ das Doppelte.
2. **Ein Portionsfilter.** Die Portion „Normal“ vom Spickzettel muss dieselbe Menge liefern. Ein Esslöffel Tahini ist keine Calcium-Quelle, auch wenn 100 g Tahini eine wären.

Das Ergebnis ist zurückhaltend, und das ist Absicht. Tofu zeigt „Omega-3 · Calcium · Eisen“, Linsen „Eiweiß · Eisen“. Sammel-Einträge wie „Oliven-, Raps- oder Sesamöl“ haben Varianten mit eigenen Werten. Gilt ein Merkmal nicht für alle, steht es dabei: „Omega-3 (mit Rapsöl)“. Und weil der BLS 4.0 kein Selen enthält, gibt es für Selen kein Merkmal, statt eines geratenen.

### Gestuft gezeigt

In der Auswahl steht höchstens ein Merkmal, damit die Liste ruhig bleibt. Auf dem Teller bis zu drei. Im Lebensmittel-Detail unter „Warum es gut ist“ alle, mit Menge je Portion, Anteil am Tagesbezugswert und Quelle. Dieselbe Information, dreimal in der Tiefe, die der Moment braucht.

![Lebensmittel-Detail mit „Warum es gut ist“, Kombi-Tipp am Teller und Artikel mit Aktion](/images/gallery/teller/teller-naehrstoffe.jpg)

### Kombi-Tipps

Am Teller erscheint unter dem Ziel-Check höchstens ein Tipp, und nur, wenn der Teller vollständig ist und das Ziel nicht unterschritten wird. Dann hat nämlich der Hinweis zur Menge Vorrang. Die Regeln sind klein und fachlich belegt:

- **Eisen ohne Vitamin C:** „Paprika oder Zitrone dazu“. Vitamin C verbessert die Aufnahme von Eisen aus Pflanzen.
- **Eisen mit Vitamin C:** eine kurze Bestätigung, dass das ein gutes Team ist.
- **Kein Omega-3 auf dem Teller:** ein Hinweis auf Abwechslung beim Fett.
- **Pflanzendrink:** die angereicherte Variante.

Jeder Tipp-Text ist höchstens 140 Zeichen lang und lässt sich mit „Kenn ich“ für 14 Tage ausblenden. Warme Gerichte bekommen in der Zubereitung den Schritt „Mit Jodsalz abschmecken“, weil Jod in der veganen Ernährung zu den kritischen Nährstoffen gehört. Das ist kein Tipp, der aufpoppt, sondern ein Satz an der Stelle, an der man ihn braucht.

## Wissen dort, wo man es braucht

Ernährungswissen hat ein Ortsproblem. Die beste Erklärung, warum Sojajoghurt weniger Eiweiß hat als Soja-Skyr, nützt nichts in einem Blogartikel, den man vor drei Wochen gelesen hat. Sie nützt in dem Moment, in dem man zwischen beiden wählt. Teller verteilt Wissen deshalb nach dem Prinzip, das die Nielsen Norman Group **Progressive Disclosure** nennt: so wenig wie möglich zuerst, mehr auf Nachfrage, alles irgendwo.

1. **Im Moment der Auswahl:** höchstens ein kurzer, passender Hinweis.
2. **Am Teller:** der Ziel-Check und ein Kombi- oder Ausgewogenheits-Tipp.
3. **Am Lebensmittel:** Menge je Tagestyp, warum es gut ist, Zubereitung, ein Hinweis gegen falsche Sicherheit, Quelle.
4. **Im Wissensbereich:** kurze Artikel für einen Bildschirm und ausführliche zum Vertiefen.
5. **Im Wochenblick:** was diese Woche gut lief, als Ermutigung.

### Hinweis-Plätze statt Pop-ups

Technisch hat jeder Bildschirm feste **Hinweis-Plätze**: Heute, Auswahl, Teller, Lebensmittel, Formular, Snack, Woche, Unterwegs und einige mehr. Jede Funktion meldet ihre Hinweise mit einer Priorität an. Pro Platz gewinnt genau einer, und derselbe Hinweis erscheint pro Bildschirm nur einmal. So können zwanzig Funktionen etwas sagen wollen, und trotzdem steht nie mehr als ein Satz im Weg. Ausgeblendetes merkt sich die App und synchronisiert es über alle Geräte, damit das iPad nicht erklärt, was das iPhone schon erklärt hat.

### Keine Tour

Es gibt kein Onboarding aus fünf Karten zum Wegwischen. Die Forschung der NN/g ist da deutlich: Tutorials vorab bringen bei einfachen Apps wenig, weil man sie vergisst, bevor man die Funktion braucht. Stattdessen gibt es drei Ebenen.

- **Willkommen** beim allerersten Start: ein Bildschirm mit der Grundregel als Teller-Bild, der Wahl des Tagestyps und „Ersten Teller bauen“. Er kommt nie wieder von selbst.
- **Erstkontakt-Hinweise:** je Funktion ein Satz, genau dann, wenn man sie zum ersten Mal sieht, mit „Mehr dazu“ und „Verstanden“. Neue Funktionen kommen mit dem Zusatz „Neu“, wenn man die App schon kennt.
- **Anleitung „So funktioniert’s“** als eigene Rubrik im Wissensbereich.

Daraus ist eine Projektregel geworden, die ich nicht mehr missen möchte: **Jede neue Funktion bringt einen Artikel und einen Erstkontakt-Hinweis mit.** Ohne beides gilt sie nicht als fertig.

### Der Wissensbereich

Der Wissensbereich unter `/wissen` besteht aus statischen Seiten, öffentlich lesbar, ohne Anmeldung. Die Artikel liegen als Markdown in einer Astro Content Collection, mit Schema für Titel, Rubrik, Umfang, Kernaussage, Quellen und Prüfdatum. Stand heute sind es 30, von „Energiedichte“ über „Eisen und Vitamin C“ bis zur Anleitung für den Barcode-Scan.

Jeder Artikel beginnt mit der Kernaussage. Ein Merksatz steht als hervorgehobene Karte, ausführliche Artikel haben ein Inhaltsverzeichnis. Der Lesetext ist 18 bis 20 px groß, mit 1,62 Zeilenhöhe und höchstens 66 Zeichen pro Zeile. Am Ende stehen Quellen mit Datum der letzten Prüfung, verwandte Artikel und oft eine **Aktion**: Der Eisen-Artikel endet mit „Teller mit Linsen bauen“, und ein Tipp öffnet einen neuen Teller, auf dem Linsen und Paprika schon ausgewählt sind. Vom Lesen zum Tun in einem Schritt.

Die Texte sind eigene Worte. Fakten kommen aus DGE, BZfE, BfR, Verbraucherzentrale, EFSA, WHO und BLS, jede Quelle steht zentral in einer Datei mit Prüfdatum, Artikel verweisen nur per ID darauf. Fremde Texte und Grafiken werden nie übernommen. Ein Test liest alle Markdown-Dateien und prüft Schema, Quellen und eine Liste von Sperrwörtern.

## Entdecken statt Leisten

Fast jede Ernährungs-App motiviert mit Serien: sieben Tage am Stück eingetragen, Flamme, Abzeichen. Das funktioniert, solange man nicht aussetzt. Danach ist die Serie weg, und mit ihr oft die Lust. Bei Essen kommt etwas Heikleres dazu: Belohnungen für weniger Kalorien oder weniger Gewicht können ein ungesundes Verhältnis zum Essen verstärken. Das passt nicht zu einer App, deren Leitziel Ausgewogenheit ist.

Ich habe mich deshalb für ein Konzept entschieden, das ich **„Entdecken statt Leisten“** nenne. Es stützt sich auf die Selbstbestimmungstheorie: Motivation hält, wenn sie aus Neugier, Kompetenz und eigener Wahl kommt, nicht aus Druck. Gefeiert werden nur vier Dinge: **Vielfalt, gute Kombis, Neues und Wissen.**

Genauso wichtig ist die Liste dessen, was es nie gibt: keine Punkte, keine Level, keine Streaks, keine Ranglisten, keine Verlust-Anzeigen, keine Soll-Quoten wie „3 von 5“, keine drängenden Erinnerungen und keine Belohnung für weniger kcal oder Gewicht. **Pausen bleiben unsichtbar.** Wer drei Tage nichts einträgt, sieht danach keine Delle, keinen Hinweis und keine verlorene Serie.

### Drei Stufen

**Stufe 1, Deine Woche.** Auf Heute zeigt eine zuklappbare Karte, was in den letzten sieben Tagen gut lief: welche Protein-Basen auf dem Teller waren, als Chips; an wie vielen Tagen Gemüse oder Salat dabei war; gute Teams wie Eisen mit Vitamin C; neu Entdecktes und zu Ende gelesene Artikel. Eine Zeile „Dabei: Eisen · Calcium · Omega-3“ nennt die kritischen Nährstoffe, die diese Woche als Merkmal auf dem Teller waren, mit der tatsächlich eingetragenen Menge gerechnet. Sie nennt nur, was dabei war, nie, was fehlt. Darunter steht, welches Gemüse gerade Saison hat, ausgewählt aus dem Saisonkalender der Verbraucherzentrale. Kommt eine Protein-Basis zum ersten Mal auf den Teller, sagt der Toast „Neu entdeckt: Tempeh“.

**Stufe 2, das Sammelalbum.** Im Spickzettel trägt jedes Lebensmittel, das schon einmal auf dem Teller war, einen kleinen Punkt. Ein Umschalter zeigt „Noch nicht probiert“. Es gibt bewusst keine Gesamtzahl und keinen Prozentwert, weil „23 von 41“ sofort wieder eine Quote wäre. Im Wissensbereich tragen gelesene Artikel ein dezentes „gelesen“.

**Stufe 3, die Wochen-Idee.** Unten in der Wochenkarte steht ein freiwilliger Vorschlag: eine Protein-Basis, die noch nie auf dem Teller war, passend zur nächsten offenen Mahlzeit und mit Zubereitung. „Ausprobieren“ legt sie auf einen neuen Teller, „Andere Idee“ blättert, „Nicht jetzt“ blendet sie für sieben Tage aus. Nichts verfällt, nichts wird nachgehalten.

![Wochenblick „Deine Woche“ mit Protein-Basen, Nährstoffen und Wochen-Idee](/images/gallery/teller/teller-woche.jpg)

## Weniger Handgriffe

Eine Ernährungs-App verliert nicht an einem schlechten Feature. Sie verliert an dreihundert kleinen Momenten, in denen Eintragen länger dauert als Essen. Deshalb habe ich den Alltag der Nutzerin als User Flows in Figma aufgezeichnet und jeden Flow auf Abkürzungen untersucht. Neun davon sind in die App gewandert.

- **Wie gestern.** Wer eine Mahlzeit antippt, sieht als erste Zeile, was gestern an diesem Platz auf dem Teller war, mit allen Zutaten. Ein Tipp, eingetragen.
- **Direkt zum Teller.** Gibt es weder eigene Gerichte noch ein Gestern, öffnet die Mahlzeit am iPhone sofort „Teller bauen“, statt eine Auswahl mit nur einer Option zu zeigen. Die Mahlzeit ist nach Tageszeit vorgewählt und im Kopf des Flows änderbar.
- **Rückgängig statt Rückfrage.** Eine eingetragene Mahlzeit öffnet ein Sheet mit Ziel-Check und Posten. Mengen lassen sich dort mit Minus und Plus ändern, „Speichern“ erscheint erst nach einer Änderung. „Mittagessen entfernen“ geht ohne Bestätigungsdialog, dafür mit „Rückgängig“ im Toast. Das ist schneller und sicherer, weil man den Fehler erst bemerkt, nachdem er passiert ist.
- **Eigene Gerichte.** Wer einen Auflauf öfter kocht, legt ihn einmal an: Zutaten fürs ganze Gericht und wie viele Portionen es ergibt. Die Zutaten kann man als Liste aus einem Rezept oder Chat einfügen. Ein Parser erkennt Brüche, Spannen, Esslöffel und „optional“ und ordnet jede Zeile dem Katalog zu. Sicheres steht als „erkannt“ da, Unsicheres als „bitte prüfen“. Die App rechnet danach immer mit eigenen Nährwerten, nie mit Zahlen aus dem Text, und rät keine Werte für Unbekanntes.
- **Reste.** Hat man gestern einen Auflauf für vier eingetragen und nur eine Portion gegessen, zeigt Heute „Rest da: 1½ Portionen“. Die App leitet das aus den letzten drei Tagen ab, weil das BZfE Reste nach zwei bis drei Tagen verbrauchen empfiehlt. Kein neuer Zustand, keine Vorratsverwaltung.
- **Wie zuletzt beim Snack.** Der letzte Snack der vergangenen 14 Tage steht ganz oben.
- **Nach dem Scan gleich eintragen.** Wer ein Produkt gescannt und gespeichert hat, wird gefragt, ob er es jetzt eintragen will. Ein Tipp öffnet einen Teller, auf dem es schon liegt.
- **Unterwegs merkt sich den Ort.** Wer gestern im Supermarkt war, wird heute gefragt: „Wieder im Supermarkt?“
- **Ändern im Toast.** Wird ein Snack unterwegs als Mahlzeit eingetragen, bietet der Toast „Ändern“ an statt nur „Rückgängig“.

### Scannen, ohne dass Bilder das Gerät verlassen

Die Pille „Produkt hinzufügen“ auf Heute öffnet direkt die Kamera. Erkannt wird im Gerät: mit der nativen `BarcodeDetector`-API, wenn der Browser EAN-13 kann, sonst mit ZXing als WebAssembly, ausgeliefert von der eigenen Domain statt von einem CDN. Die Kamerabilder verlassen das Gerät nie. Nur der Code geht an einen kleinen Proxy, der Open Food Facts fragt. Übernommen werden Werte pro 100 g „wie verkauft“, und „vegan“ nur, wenn es auf dem Packungs-Label steht, nie aus einer automatischen Zutatenanalyse. Ohne Kamera, ohne Netz oder ohne Treffer bleibt das Formular nutzbar, man tippt die Ziffern unter dem Strichcode ab.

### Unterwegs

Spontaner Hunger an der Bäckerei ist der Moment, in dem Spickzettel am wenigsten helfen. „Unterwegs“ fragt deshalb „Wo bist du gerade?“ und bietet sieben Orte: Bäckerei, Café, Supermarkt, Drogerie, Bahnhof, Imbiss und Ketten. Je Ort gibt es mindestens drei Tipps (einer sichtbar, „Noch ein Tipp“ blättert), Ideen zum direkten Eintragen und eine Liste „Schau nach“ ohne Zahlen. Am Imbiss schwanken die Werte je Laden zu stark, dort gibt es bewusst nur „Schau nach“. Ketten kommen nur mit Produkten vor, die offiziell als vegan ausgewiesen sind. Markenwerte stehen nur in der App, wenn es eine öffentliche Quelle gibt, und das prüft ein Test.

## Ein Design System, das man begründen kann

Für dieses Projekt habe ich mir eine Regel gesetzt, die anstrengend ist und sich trotzdem gelohnt hat: **Jede Entscheidung zu Farbe, Typografie und Interaktion wird vorher recherchiert und begründet dokumentiert.** Nicht „sieht gut aus“, sondern: welche Quelle, welcher Messwert, welche Alternative wurde verworfen und warum. Die Dokumentation liegt im Repo neben dem Code, damit jede spätere Änderung sie findet.

### Fünf Betonungsstufen, ein Anker

Das Farbsystem kennt fünf Stufen der Betonung:

1. **E1 Anker:** genau ein Element pro Screen, der Hauptbutton oder die nächste offene Mahlzeit. Solide Akzentfarbe.
2. **E2 Auswahl:** eine zarte Akzentfläche plus Rand oder Häkchen, damit Auswahl nie nur an der Farbe hängt.
3. **E3 Inhalt:** die Haupttextfarbe.
4. **E4 Erklärtext und Metadaten:** zwei gedämpfte Textstufen. Insgesamt also drei Textstufen, nie eine vierte.
5. **E5 Linien und Spuren.**

Die Akzentfarbe ist die einzige kräftige Farbe. Die Säulenfarben tragen Zuordnung, nicht Wichtigkeit. Karten haben weder Rahmen noch Schatten, Tiefe entsteht über Helligkeit. Gruppen entstehen über Abstand statt über Linien. Den Test dafür kennt jeder Designer: Augen zusammenkneifen, und es muss genau ein Element herausstechen.

![Heute-Screen mit den Betonungsstufen E1 bis E5, hell und dunkel](/images/gallery/teller/teller-farbe.jpg)

### Kontrast als Test, nicht als Gefühl

WCAG 2 AA ist die Untergrenze. Die Abstände zwischen den Stufen legt APCA fest, das neuere Kontrastmodell, das Schriftgröße und Polarität berücksichtigt. Ein Unit-Test misst **jedes Farbpaar der App nach beiden Verfahren, hell und dunkel.** Jedes neue Token-Paar kommt dort hinein, bevor es im UI auftaucht.

Das hat sich sofort bezahlt gemacht. Als das Layout nach Figma umzog, ersetzte ich die erste, violette Farbwelt durch ein bestehendes Design System aus einem anderen Projekt: Mint als Leitfarbe, dazu ein warmes Neutral. Der Test fand zwei Paare knapp unter der Grenze. Weiß auf dem primären Button lag bei 4,50 : 1, die sekundäre Textfarbe bei 4,48 : 1. Beide sind dunkler geworden, und die Befunde gingen als Korrektur zurück ins Design System.

### Dunkel ist kein invertiertes Hell

Der erste Dunkelmodus kam aus dem Design System und hatte einen blaugrauen Hintergrund mit gesättigtem Grün auf den Karten. Er wirkte falsch. Die zweite Version ist eine eigene Ableitung: Flächen neutral mit einem leichten Mint-Stich, Tiefe über Helligkeit (Hintergrund #141816, Karte #1c211f, erhöht #252b29), Mint nur noch für Akzent und Auswahl. In Figma existiert sie als eigene Variablen-Sammlung mit einem Modus pro Farbschema, an die alle Seiten gebunden sind.

### Typografie

Die Schrift ist **Geist Sans**, für Zahlen **Geist Mono**. Aktiviert sind die Stylistic Sets ss01, ss06, ss07 und ss08, selbst gehostet als WOFF2-Subsets mit nur den Zeichen, die die App braucht. Die Skala ist fluid, also stufenlos zwischen kleinem und großem Bildschirm, und für jede Größe in Laufweite und Zeilenhöhe einzeln abgestimmt.

Ein Detail, das mich länger beschäftigt hat als gedacht: **Ziffern stehen immer auf der Grundlinie.** Die Brüche-Funktion `frac` sieht bei „½ Portion“ schön aus, darf aber nie global laufen. Sie ist deshalb nur gezielt über eine eigene Utility-Klasse an. Zahlen stehen in Mono, rechtsbündig vor einer grauen Einheit, damit sie über Zeilen hinweg vergleichbar sind. Einzeilige Beschriftungen in Controls nutzen `text-box: trim-both cap alphabetic`, wo der Browser es kann, damit Text in Chips und Kreisen optisch exakt mittig sitzt.

### Dichte nach Eingabegerät

Nach dem ersten Durchgang wirkte die Oberfläche am Desktop klobig. Die Lösung war keine kleinere App, sondern eine zweite Dichte. Ab 1024 px Breite **und** feinem Zeiger, also Maus oder Trackpad, werden Controls 36 statt 44 px hoch, der Lesetext 15 statt 17 px, die Radien kleiner, Seitentitel 30 px in Semibold. Ein iPad im Querformat bleibt bei 44 px, weil es zwar breit ist, aber mit dem Finger bedient wird. Die Seitenleiste ist immer beschriftet, weil Icons allein schlechter erkannt werden, und liegt ohne Trennlinie auf dem Hintergrund. Hierarchie entsteht über Größe, nicht über Gewicht: nie schwerer als 600.

### Text sprengt nie das Raster

Deutsche Wörter sind lang. „Ernährungsberatung“ in einer schmalen Spaltenüberschrift versetzt schnell ein ganzes Raster. Die Regel lautet daher: Text darf umbrechen, aber nie Spalten versetzen oder aus seinem Kasten ragen. Umgesetzt mit **Subgrid**, damit alle Köpfe einer Zeile bündig bleiben, mit **Container Queries**, damit Menge und kcal unter den Namen rutschen, wenn es eng wird, und mit `overflow-wrap: anywhere` als Notbremse. Nie mit festen Höhen, nie mit abgeschnittenem Text.

### Ausprobiert und zurückgenommen

Nicht alles hat überlebt. Eine Zeit lang hatte die App ein eigenes Material namens **Metall**: ein sanfter Satin-Verlauf mit Lichtkante auf der Auswahl, ein Lichtfleck auf dem Hauptbutton, der Maus oder Finger folgt, und eine schwebende **Glas**-Tab-Leiste mit Weichzeichner, deren aktive Linse als Tropfen zum nächsten Tab floss. Technisch sauber, mit Kontrast-Tests auf der hellsten und dunkelsten Stelle. Als das Layout nach Figma umzog, habe ich beides flach gestellt. Die Tokens existieren noch, stehen aber auf null. Es war gut gemacht, aber es war nicht nötig, und die App wurde ruhiger ohne.

### Bilder statt Icons

Jedes Lebensmittel hat eine Illustration aus **Microsoft Fluent Emoji** in der Variante „Color“, als SVG und unter MIT-Lizenz. Sie machen die App freundlich, ohne verspielt zu sein. Tofu ist eine umgefärbte Butter, weil es kein Tofu-Emoji gibt. Wer will, ersetzt die Zeichnung durch ein eigenes Foto, das im Browser auf 192 px verkleinert und über alle Geräte synchronisiert wird. Stockfotos gibt es keine.

## Figma als Quelle der Wahrheit

Die ersten zwei Tage entstand das Design direkt im Code. Das war schnell, aber es hatte eine Grenze: Man diskutiert über einen Screen, den es nur in einem Browser-Tab gibt. Ab dem dritten Tag wanderten Layout und Flows in eine Figma-Datei. Seitdem gilt: **Figma ist die Quelle für Layout, Flows und Farben, der Code folgt.** Weicht beides voneinander ab, wird nicht der Code angepasst und Figma vergessen, sondern es wird geklärt, welche Seite recht hat, und die andere nachgezogen.

### Atomic Design, wörtlich genommen

Die Datei ist nach Brad Frosts **Atomic Design** gegliedert, und zwar in der Seitenstruktur selbst. Eine Übersichtsseite listet alle Komponenten mit Links. Darunter folgen Trenner für Foundations, Atoms, Molecules, Organisms, Templates und Hilfsmittel, und unter jedem Trenner eine eigene Seite pro Komponente. Jede Beschreibung beginnt mit ihrer Ebene, etwa „Atomic: Molecule.“

- **Atoms:** Button in vier Varianten (Primär, Sekundär, Text, Gefahr) und fünf Zuständen (Standard, Gedrückt, Fokus, Deaktiviert, Laden), Icon-Button, Link, Checkbox, Radio, Switch, Ladekreis, Trennlinie.
- **Molecules:** Auswahlfeld, Aufklapper mit Slot für den Inhalt, Eintrag der Seitenleiste.
- **Organisms:** Seitenleiste, Tab-Leiste in den Lagen unten und oben, Tagestyp-Wahl in den Ansichten Auswahl und Kompakt, Bottom Sheet als Sheet oder Dialog.
- **Templates:** vier Bildschirm-Gerüste mit nativen Figma-Slots.

![Vom Atom zum Screen: Checkbox, Lebensmittel-Option, Optionen-Liste, Flow-Screen, Teller bauen](/images/gallery/teller/teller-atomic.jpg)

### Templates mit Slots

Die Templates sind der Teil, auf den ich am meisten gespannt war, weil Figma native Slots noch nicht lange kann. Jedes Template hat eine Eigenschaft **Gerät** mit vier Werten: iPhone (440 × 956), iPad hoch (820 × 1180, Tab-Leiste oben), iPad quer (1180 × 820, Seitenleiste 216 px) und Desktop (1440 × 900, Seitenleiste 248 px, Inhalt höchstens 1200 px breit).

- **Tab-Screen:** Slots für Kopf, Inhalt und Nebenspalte. Für Heute, Spickzettel, Wissen.
- **Flow-Screen:** dazu eine Aktionsleiste, die am iPhone die Tab-Leiste ersetzt. Für Teller bauen.
- **Detail-Screen:** Navigationsleiste, Kopf, Inhalt, Aktion und eine Lesespalte von höchstens 680 px. Für Artikel.
- **Sheet-Screen:** ein Hintergrund-Slot, in dem ein Tab-Screen steckt, darüber Scrim mit Weichzeichner und das Bottom Sheet, ab iPad als mittiger Dialog mit 560 px.

Ein neuer Screen ist damit eine Template-Instanz plus Komponenten in den Slots. Das Gerät umzuschalten zeigt sofort, ob er auf allen vier Größen trägt.

![Ein Template, vier Geräte: iPhone, iPad hoch, iPad quer, Desktop](/images/gallery/teller/teller-geraete.jpg)

### Kein hart eingetragener Wert

In der Figma-Datei steht kein einziger Rohwert. Farben, Abstände, Radien, Schatten, Schriftrollen, App-Größen und Bewegung sind Variablen in eigenen Sammlungen. Fehlt ein Token, wird es angelegt, bevor die Komponente fertig ist. Im Code heißen dieselben Werte gleich, als CSS Custom Properties in einer generierten Datei für Primitive, Typo und Motion und einer handgepflegten für die semantische Ebene. Im UI-Code gibt es nur semantische Tokens, keine Rohfarben und keine Inline-Styles.

### Die Feld-Regel

Ein kleines Beispiel dafür, wie eine Recherche eine Regel wird: Eingabefelder waren grau hinterlegt. Die NN/g hat gezeigt, dass graue Felder auf viele wie deaktiviert wirken. Seitdem gilt: **Aktive Felder sind weiß mit einem 1-px-Rand, grau ist nur der Zustand Deaktiviert.** Der Rand erreicht mindestens 3 : 1 Kontrast, hell und dunkel. Die Regel gilt für Felder, Checkbox- und Radio-Ränder und die Spur eines ausgeschalteten Switches, in Figma als Variable und im Code als Token.

### Keine nativen Standard-Looks

Die jüngste Regel kam am fünften Tag: Kein natives HTML-Element erscheint ungestylt. Eine Checkbox ist im Code ein eigenes Atom, bei dem das echte Input unsichtbar über einer 44-px-Tippfläche liegt und das Kästchen per CSS gezeichnet wird, mit den Zuständen An, Teilweise und Deaktiviert und einem Fokusring nach innen. So bleibt die Barrierefreiheit des nativen Elements erhalten, und trotzdem sieht es überall gleich aus. Der Umbau des restlichen Codes auf Ordner je Atomic-Ebene ist geplant und als Backlog mit Akzeptanzkriterien beschrieben.

## Bewegung wie Physik

Die Regel für Motion war von Anfang an absolut: **Jede Änderung ist animiert, und sie wirkt natürlich.** Nichts springt hart um. Ein neuer Block wächst herein, ein entfernter blendet aus, ein verschobener gleitet, ein geänderter blendet über. Das ist leicht gesagt und schwer gebaut, wenn die App ihre Ansichten per `innerHTML` neu zeichnet. Die ganze Motion-Schicht ist deshalb in einem Dokument mit 13 Grundsätzen, Tokens, wiederverwendbaren Mustern und einem Inventar jeder einzelnen Animation beschrieben.

### Federn statt Kurven

Alle Wege laufen über **Federn nach dem Modell von Apple**: Statt Masse, Steifigkeit und Dämpfung beschreibt man eine Feder mit zwei Zahlen, die Designer verstehen, der wahrgenommenen Dauer und dem Bounce. Daraus rechnet ein Skript die Kurve als CSS-`linear()`-Funktion mit 40 Stützpunkten und die echte Einschwingzeit. Fünf Federn reichen für die ganze App:

| Feder | Dauer | Bounce | Einsatz |
|---|---|---|---|
| snappy | 250 ms | 0 | Druck-Feedback, Toggles, Chips |
| smooth | 400 ms | 0 | Sheet, Layout-Wechsel, Blöcke, kcal-Ring |
| lively | 450 ms | 0,15 | Auswahl-Indikator, Fortschritt |
| gooey | 550 ms | 0,25 | Tropfen, Toast |
| liquid | 700 ms | 0,35 | Reserve für stärkeres Gooey |

Dazu gibt es zwei Kurven ohne Feder: eine für Überblendungen von Deckkraft und Farbe (180 ms) und eine für das Ausblenden, das mit 126 ms bewusst kürzer ist als das Einblenden. Große Flächen schwingen nie über, nur kleine, lebendige Dinge. Für Gesten rechnet dieselbe Feder zur Laufzeit mit der Startgeschwindigkeit des Fingers, damit ein Sheet genau so weiterläuft, wie man es losgelassen hat. Ein Test prüft, dass kein Style eine Zeit oder ein `scale` hart einträgt.

![Fünf Federn als Kurven, darunter die Motion-Tokens für Dauer, Staffel und Druck](/images/gallery/teller/teller-motion.jpg)

### FLIP für eine App ohne virtuelles DOM

Weil es kein UI-Framework gibt, weiß der Browser nach jedem Neuzeichnen nicht, welcher Block welcher war. Die Lösung ist **FLIP** (First, Last, Invert, Play), erweitert um ein Gerüst aus Schlüsseln: Jeder Block einer Ansicht trägt ein `data-m`-Attribut. Vor dem Zeichnen merkt sich die Motion-Schicht Position und Inhalt jedes Schlüssels, danach vergleicht sie. Neu heißt hereinwachsen mit Feder. Weg heißt, der alte Stand blendet als „Geist“ aus. Verschoben heißt gleiten. Anderer Inhalt heißt überblenden. Ungetaggte Blöcke bekommen automatisch einen Schlüssel. Damit ist Animation keine Aufgabe pro Feature mehr, sondern eine Eigenschaft der App.

### Gooey per WebGL

Die Auswahl-Indikatoren, also die helle Fläche hinter dem aktiven Segment, dem aktiven Tab oder der aktiven Seitenleisten-Zeile, wandern nicht einfach. Sie **fließen** als Tropfen zur neuen Position und ziehen zwei kleinere Tropfen hinter sich her, die kurz mit ihnen verschmelzen. Der klassische Weg dafür ist ein SVG-Filter aus Weichzeichner und Kontrast. In Safari franste er aus. Nach einem direkten Vergleich auf einer eigenen Laborseite habe ich ihn durch einen **WebGL-Shader** ersetzt: abgerundete Rechtecke als Signed Distance Fields, verbunden mit smooth min, alles in einem geteilten Kontext.

Der Shader hat eigene Feinheiten. Die Weichheit wächst mit dem Abstand der Formen, weil smooth min nah beieinanderliegende Formen sonst aufbläht. Die Leinwand ragt 16 px über ihre Ebene, damit nichts abgeschnitten wird. Ein Tropfen bleibt immer in seiner Leiste. Ohne WebGL gibt es kein Gooey, nur der Kopf federt. Nie etwas Halbes.

### Shader-Momente

Zwei Momente sind so wichtig, dass sie eine eigene Geste bekommen haben:

- **Teller vollständig:** Sobald alle drei Säulen gewählt sind, verschmelzen drei Tropfen in den Säulenfarben über dem Ziel zu einem.
- **Eintragen:** Ein Tropfen in der Akzentfarbe fließt vom Button zum Häkchen der Mahlzeit auf Heute, und der kcal-Ring wartet, bis er angekommen ist, bevor er weiterzählt.

Bewusst abgesagt habe ich Effekte, die DOM-Pixel verbiegen, also Linsen, Warps und Verpixelungen. Sie funktionieren in Safari nicht verlässlich, und die Nutzerin hat ein iPhone.

### Der Himmel

Der Kopf von Heute zeigt einen Himmel, der zur Tageszeit passt, morgens anders als abends, mit eigenen Nachtfarben im Dunkelmodus. Er ist ein Shader aus Figma, der über WebGPU läuft, sich beim ersten Öffnen vier Sekunden lang bewegt und dann als Standbild stehen bleibt. Keine Dauer-Animation, kein Akkufresser. Ohne WebGPU zeigt die App einen statischen Verlauf aus denselben Farben.

### Reduzierte Bewegung

Wer in den Systemeinstellungen „Bewegung reduzieren“ aktiviert hat, bekommt nur Überblendungen: keine Wege, kein Gooey, keinen Himmel, keine Haptik. Die End-to-End-Tests laufen genau so, und weil man dabei die Geister nicht sieht, prüfe ich die volle Bewegung zusätzlich von Hand. Für den Fall „ich sehe keine Animationen“ gibt es eine eigene Diagnoseseite, die Bewegungseinstellung, `linear()`-Unterstützung, WebGL, Bildwiederholrate und Browser anzeigt.

## Nativ, ohne App Store

Teller ist eine Web-App. Sie soll sich trotzdem anfühlen wie eine App vom Home-Bildschirm, mit Gesten, Federn und Verhalten wie unter iOS und Android, aber ohne für ein Gerät gebaut zu sein. Das meiste davon sieht man nicht. Man merkt nur, wenn es fehlt.

### Das Sheet

Fast alles Eintragen passiert in Sheets, also in Flächen, die von unten hereinkommen. Die Basis ist ein natives `<dialog>` mit `showModal()`. Damit liegt das Sheet im Top Layer, der Rest der Seite ist automatisch inert, Escape schließt, und der Fokus kehrt danach zum Auslöser zurück. Die Barrierefreiheit kommt vom Browser statt aus eigenem Code.

Am Telefon lässt sich das Sheet **nach unten wegziehen**: am Griff immer, im Inhalt nur, wenn er ganz oben steht. Die Schwellen sind dieselben wie in der Bibliothek Vaul: 0,4 px pro Millisekunde Tempo oder ein Viertel der Höhe. Nach oben gibt es ein Gummiband. Und die Feder, die das Sheet zurückschnappen lässt oder schließt, startet mit dem Tempo des Fingers. Ab dem iPad wird das Sheet ein mittiger Dialog, der Griff ein Schließen-Kreuz.

Zwischenstufen, bei denen ein Sheet halb offen stehen bleibt, gibt es bewusst nicht. Die Sheets sind Formulare und Details, und ein halb offenes Sheet würde genau den Hauptbutton verstecken.

### Die Tastatur

Die Tastatur am Telefon ist der unterschätzteste Teil mobiler Web-Apps. Beim Öffnen eines Sheets bekommt der Titel den Fokus, nie ein Eingabefeld, sonst springt sofort die Tastatur auf. Ist sie offen, schließen ein Tipp auf den Hintergrund und ein Wischen nur die Tastatur, nicht das Sheet. Das Sheet sitzt über ihr, berechnet aus der `visualViewport`-API, auf Android zusätzlich über `interactive-widget=resizes-content`. Jedes Feld hat ein passendes `enterkeyhint`, damit die Taste unten rechts „Weiter“ oder „Fertig“ sagt.

### Die kleinen Dinge

- Kein Tap-Highlight, stattdessen eigene Druckzustände mit einer schnellen Feder. iOS braucht dafür einen leeren `touchstart`-Listener, sonst greift `:active` nicht.
- Kein Pull-to-Refresh, aber das iOS-Federn am Seitenende bleibt.
- Bedienelemente sind nicht markierbar und haben kein Long-Press-Menü. Nie auf einem `label`, weil iOS sonst Eingaben blockiert.
- Safe Areas auch links und rechts, für das Querformat.
- Haptik über die Vibration API, wo es sie gibt, etwa ein Tick an der Schließ-Schwelle des Sheets.
- PWA mit Manifest, Icons und Service Worker: Seiten netzwerk-zuerst mit drei Sekunden Rückfall auf den Cache, Skripte, Schriften und Illustrationen cache-zuerst, die API nie aus dem Cache.
- Ein Artikel und ein Hinweis erklären, wie man die App auf den Home-Bildschirm legt, aber nur im Browser-Tab auf Touch-Geräten.

### Was eine Web-App nicht kann

Ehrlich bleibt auch, was nicht geht. Eine Web-App kann Apple Health nicht lesen oder schreiben, keine Apple-Watch-App und keine Home-Bildschirm-Widgets mitbringen. Das steht nicht nur im Backlog, sondern auch in einem Artikel über die Grenzen der App. Ich behaupte nichts, was technisch nicht bestätigt ist.

## Geräteneutral

Die Nutzerin hat vor allem ihr iPhone in der Hand, benutzt aber auch iPad und Desktop. Trotzdem gilt: **nie für ein Gerät oder einen Browser optimieren.** Die Basis ist alles, was die Plattform Baseline als „Widely available“ führt, also in allen Kernbrowsern seit mindestens zweieinhalb Jahren stabil. Alles Neuere läuft nur mit `@supports` und einem Rückfall.

Die App kennt vier Layouts. Am iPhone unter 768 px geht es Schritt für Schritt. Am iPad stehen Schritte und Teller nebeneinander. Ab 1024 px gibt es eine Seitenleiste und alle Säulen auf einen Blick. Ab 1440 px wird die Seitenleiste breiter und der Inhalt bekommt mehr Luft. Der Maßstab für die Abnahme sind alle Kernbrowser, 60 und 120 Hz und ein schwaches Android-Gerät.

Der Entwicklungsserver ist bewusst im ganzen WLAN erreichbar. Jeder Zwischenstand lässt sich so sofort auf echten Geräten anfassen, statt nur im Simulator.

## Bewusst ohne UI-Framework

Der Stack ist schlank: **Astro 7** für das statische Gerüst und den Wissensbereich, **Tailwind CSS v4** mit Tokens als `@theme`, Hosting auf **Vercel** und eine **Neon-Postgres**-Datenbank in Frankfurt. Die eigentliche App ist Vanilla TypeScript. Kein React, kein Vue, kein Svelte.

Das war eine bewusste Entscheidung mit einem schriftlichen Refinement. Die App hat genau einen Screen mit wechselnden Ansichten, einen kleinen Zustand und sehr viel Motion. Ein Framework hätte vor allem eines gebracht: eine zweite Welt zwischen mir und dem DOM, genau dort, wo die Animationen leben. Ohne Framework gehört jeder Frame mir.

### Schichten, Abhängigkeiten nur nach unten

1. **Daten:** Inhalte und Typen. Spickzettel, Texte, Quellen, Kombi-Tipps, Saisonliste.
2. **Logik:** reine Funktionen, ohne DOM testbar. Teller-Rechnung, Portionen, Merkmale, Tagesrahmen, Wochenblick, Zutaten-Parser.
3. **Zustand und UI:** Store, Gerätespeicher und Sync auf der einen Seite. Render-Zyklus, Sheet, Toast, Ereignisse, Hinweise und Motion auf der anderen.
4. **Ansichten:** Heute, Teller bauen, Spickzettel, Sheets.
5. **Einstieg:** ein Skript, das alles verbindet.

HTML entsteht nur über ein Tagged Template namens `html`, das automatisch escaped. Knöpfe tragen ein Attribut wie `data-snack`, und die Ansicht meldet die passende Aktion an. Ein einziger Ereignis-Listener verteilt alle Klicks. Lebensmittel liest keine Ansicht direkt aus den Daten, sondern immer über einen Katalog, der Spickzettel, eigene Lebensmittel, Packungswerte und Fotos zusammenführt. So gibt es für jede Frage genau eine Antwort.

![Ebenen eines Screens: Hintergrund, Karten, Inhalt, Navigation, Rückmeldung](/images/gallery/teller/teller-ebenen.jpg)

### Offline zuerst

Der Zustand lebt im Gerätespeicher. Die App funktioniert ohne Netz vollständig, nur Scannen braucht eine Verbindung. Abgeglichen wird über einen einzigen Endpunkt: Jede Einstellung, jedes eigene Lebensmittel und jeder Tag trägt einen Zeitstempel, und die neuere Änderung gewinnt. Eigene Lebensmittel werden nie hart gelöscht, sondern nur markiert, damit alte Mahlzeiten lesbar bleiben. Beim Eintragen werden kcal und Eiweiß festgehalten, spätere Änderungen an einem Lebensmittel schreiben die Vergangenheit nicht um.

Die Anmeldung ist ein Passwort und ein signiertes, httpOnly-Cookie mit einem Jahr Laufzeit. Eine Middleware schützt alle API-Routen außer dem Login. „Einmal anmelden, ein Jahr Ruhe“ steht auf dem Login-Screen, und genau so ist es gemeint.

### Eine Lektion über Deployments

Früh im Projekt meldete das iPhone: „Der Scanner lädt gerade nicht.“ Die Ursache war lehrreich. Jeder Push auf main deployt automatisch, und nach jedem Deployment liefert Vercel im Hobby-Tarif die alten Dateien mit Hash nicht mehr aus. Eine App, die seit gestern auf dem Home-Bildschirm offen ist, lädt den Scanner aber noch unter dem alten Namen nach. Die Lösung: Nachgeladene Module werden kurz nach dem Start im Hintergrund vorgeladen. Schlägt das trotzdem fehl, vergleicht die App ihre Skriptnamen mit der Online-Version und bietet „Neu laden“ an. Ein zweiter Import-Versuch auf derselben Seite hilft nicht, weil Browser sich den Fehlschlag merken. Diese Regel gilt jetzt für jedes Modul, das später geladen wird.

## Tests als Vertrag

Eine App, die sich so schnell entwickelt, braucht Wächter. Die Tests sind hier weniger Qualitätskontrolle als ein Vertrag darüber, was nie wieder kaputtgehen darf.

- **173 Unit-Tests** mit Vitest für die reine Logik, dazu Tests, die Inhalte prüfen: jede Spickzettel-Zahl, jeder BLS-Code, jede Quelle, keine Ei-Wörter, keine Verbotswörter in Tipps, alle Artikel gegen ihr Schema.
- **Kontrast-Test:** jedes Farbpaar nach WCAG 2 und APCA, hell und dunkel.
- **Motion-Test:** keine hart eingetragenen Zeiten oder Druck-Skalierungen in irgendeinem Style.
- **99 End-to-End-Tests** mit Playwright, jeweils in vier Gerätegrößen, mit Screenshots. Vor jedem Umbau ohne sichtbare Änderung müssen die Screenshots gleich bleiben.
- **Raster-Wächter:** prüft 17 Breiten von 320 bis 2560 px auf Überlauf und Versatz, mit einer Belastungsprobe aus extra langen deutschen Wörtern.
- **Fokus-Wächter:** tabbt durch alle Bildschirme und Sheets und prüft, dass kein Fokusring abgeschnitten wird. Ringe in scrollenden Bereichen werden nach innen gezeichnet.

Neue Bildschirme werden in den Wächtern eingetragen, bevor sie als fertig gelten. Das kostet jedes Mal ein paar Minuten, und genau dort fallen die Fehler auf, die man im eigenen Browser nie sieht.

## Gebaut mit KI

All das in wenigen Tagen zu bauen, wäre allein nicht möglich gewesen. Teller ist mit **Claude Code** entstanden, dem Coding-Agenten von Anthropic, in einer Arbeitsweise, die sich eher wie ein kleines Studio anfühlt als wie Pair Programming. Ich war Gestalter, Produktverantwortlicher und Tester. Claude hat recherchiert, entworfen, in Figma gebaut, Code geschrieben, getestet und dokumentiert. Weil das inzwischen der interessanteste Teil des Projekts ist, beschreibe ich ihn ausführlich.

### Ein Projekt, viele Threads

Die Arbeit läuft in einem Projekt mit einem zentralen Chat und vielen **Threads**. Im zentralen Chat schreibe ich, was ich will, oft in einem Satz: „Die Tab-Labels laufen ineinander“, „Lass uns Motion dokumentieren“, „Wir müssen näher an eine große Kalorien-App heran“. Ein koordinierender Claude macht daraus einen eigenen Thread mit einem klaren Ziel. Jeder Thread ist eine eigene Sitzung in einer eigenen Cloud-Umgebung mit einem frischen Klon des Repos. Bis heute sind es 28 Threads, oft mehrere gleichzeitig: einer setzt Figma-Screens in Code um, einer schreibt Wissensartikel, einer baut Visuals, einer behält den lokalen Entwicklungsserver aktuell.

Threads, deren Arbeit voneinander abhängt, sprechen direkt miteinander. Während dieser Text entstand, hat zum Beispiel ein anderer Thread die 3D-Ebenenansicht für die Visuals gebaut und mir die Komponente zur Wiederverwendung angeboten, statt dass wir beide dasselbe bauen. Ich sehe pro Thread eine Checkliste und eine kurze Antwort mit dem Ergebnis, nicht jeden Zwischenschritt.

### Gedächtnis: CLAUDE.md und Projekt-Notizen

Eine KI-Sitzung fängt ohne Erinnerung an. Damit der zwanzigste Thread trotzdem weiß, was der erste entschieden hat, gibt es zwei Gedächtnisse.

- **CLAUDE.md im Repo** beschreibt das Projekt so, dass eine neue Sitzung sofort arbeiten kann: Ziel, Ernährungsregeln, Architektur, Stolperfallen, Design-Regeln und jede wichtige Entscheidung mit Datum und Begründung. Sie ist inzwischen das längste Dokument im Projekt.
- **Projekt-Notizen** außerhalb des Repos halten fest, was nicht in den Code gehört: meine Vorlieben, offene Fragen, Figma-IDs, wer was gerade baut.

Die wichtigste Regel dazu lautet: **Dokumentation wird sofort mitgepflegt, nie nachgeholt.** Ein Feature ist erst fertig, wenn README und CLAUDE.md es beschreiben.

### Standing Rules statt Einzelfreigaben

Am Anfang habe ich jede Entscheidung freigegeben. Das hat alles verlangsamt, weil Threads auf mich warteten. Ab einem bestimmten Punkt habe ich umgestellt: **Keine Freigaben mehr nötig.** Threads entscheiden selbst, begründen kurz und pushen nach main, wenn alles getestet ist. Gefragt werde ich nur bei echten Blockern, etwa einem Datenbankbefehl oder einem fehlenden Zugang.

Das funktioniert nur, weil die Leitplanken stattdessen als **Standing Rules** formuliert sind, also als Regeln, die für jede Arbeit gelten. Einige davon kennt man aus diesem Text: Jede Änderung ist animiert. Alles soll sich so nativ wie möglich anfühlen. Text sprengt nie das Raster. Ränder werden nie abgeschnitten. Nie für ein Gerät optimieren. Jede neue Funktion bringt Artikel und Hinweis mit. Jede Design-Entscheidung wird recherchiert und begründet. Eine gute Regel ersetzt hundert Rückfragen.

### Recherche und Refinement

Größere Themen beginnen nicht mit Code, sondern mit einem **Refinement**: Ziel, Akzeptanzkriterien, Schritte, und vorher eine Recherche. Für die Farb-Hierarchie gab es einen Vergleich von Farbsystemen und Kontrastmodellen, für die Gamification eine Auswertung zu Selbstbestimmungstheorie, Streaks und Essstörungsrisiken, für das Onboarding die NN/g-Studien zu Tutorials. Diese Dokumente liegen verlinkt in CLAUDE.md, damit jede spätere Änderung sieht, warum etwas so ist.

Der Backlog funktioniert genauso. Als ich entschied, dass die App eine große Kalorien-App im Alltag ersetzen soll, entstand zuerst eine Lückenanalyse mit 14 Punkten, Prioritäten und einer Liste dessen, was bewusst nicht kommt.

### Figma und Code im selben Gespräch

Über die Figma-Schnittstelle baut Claude direkt in der Datei: Variablen, Komponenten mit Varianten, Seiten, Templates mit Slots, ganze Flows. Ich kommentiere in Figma, ein Thread setzt die Kommentare um, ein anderer überträgt das Ergebnis in den Code und gleicht danach beide Seiten ab. Meine Anmerkungen zur laufenden App mache ich oft direkt im eingebauten Browser der Claude-App am Mac oder schreibe sie vom iPhone aus in den Chat.

### Was ich daraus gelernt habe

- **Geschwindigkeit verschiebt den Engpass.** Code ist kein Engpass mehr. Engpässe sind Urteil, Geschmack und das Testen auf echten Geräten. Deshalb ist der Entwicklungsserver immer im WLAN erreichbar.
- **Tests sind die Antwort auf Selbstsicherheit.** Eine KI formuliert Fehler im selben Ton wie Erfolge. Die Wächter für Raster, Fokusringe, Kontrast und Motion sind entstanden, weil ich Dinge einmal von Hand gefunden habe und sie nie wieder von Hand finden wollte.
- **Regeln skalieren, Anweisungen nicht.** Eine Anweisung gilt für einen Thread. Eine Regel in CLAUDE.md gilt für alle, auch die, die noch nicht existieren.
- **Kleine Fallen sind die teuersten.** Ein Beispiel: Vercel deployt im Hobby-Tarif nur Commits des Konto-Inhabers. Ein Commit mit dem falschen Autor, und das Deployment bleibt „Blocked“, ohne dass es jemand merkt. Seitdem steht das als Stolperfalle ganz oben in CLAUDE.md.
- **Ehrlichkeit muss man einfordern.** „Nichts behaupten, was technisch nicht bestätigt ist“ ist eine eigene Regel, und sie war nötig.

Auch dieser Beitrag ist so entstanden: Gliederung, Visual-Liste und Text in einem Thread, die Bilder in Figma, alles von mir gelesen, kommentiert und freigegeben.

## Was ich mitnehme

- **Eine Quelle der Wahrheit pro Frage.** Der Zettel für Mengen, der BLS für Nährstoffe, Figma für Layout und Farben, der gespeicherte kcal-Wert für jede Summe. Fast jeder Fehler, den ich gefunden habe, war eine zweite Quelle, die niemand bemerkt hatte.
- **Was eine App nicht tut, ist Teil des Designs.** Kein Rot, keine Streaks, kein Vorschlag zu weniger, keine erfundenen Werte. Diese Liste war genauso viel Arbeit wie die Features und prägt die App mindestens so stark.
- **Zurücknehmen ist eine Fähigkeit.** Violett, Metall und Glas waren gut gebaut und sind trotzdem weg. Ein Design System, das nur wächst, wird laut.
- **Motion ist Architektur.** Wer „jede Änderung ist animiert“ ernst meint, kann das nicht pro Feature lösen. Es braucht eine Schicht, die vor und nach jedem Zeichnen vergleicht.
- **Begründungen altern besser als Entscheidungen.** Eine Farbe kann sich ändern. Die Regel „ein Anker pro Screen“ hat jeden Farbwechsel überlebt.

## Was als Nächstes kommt

Das nächste Ziel ist groß: Teller soll eine große Kalorien-App im Alltag so weit wie möglich ersetzen. Dafür gibt es eine Lückenanalyse mit klarer Reihenfolge. Zuerst kommen andere Tage ansehen und nachtragen, schnelles Eintragen von nur kcal und Eiweiß, eine freie Lebensmittelsuche über den kompletten BLS und Open Food Facts, Eintragen per Text oder Diktat und eine Nährwertübersicht für Tag und Woche. Danach Trinken, Import aus Gesundheits-Apps, Export für eine Ernährungsberatung und sanfte, freiwillige Erinnerungen.

Und es gibt eine Liste dessen, was nie kommt: Streaks, Fasten-Pläne und fremde Diätpläne mit Kalorienvorgabe. Die App soll beim Essen helfen, nicht beim Weniger-Essen.

Die App läuft unter [lenas-teller.vercel.app](https://lenas-teller.vercel.app), der Wissensbereich ist ohne Anmeldung unter [lenas-teller.vercel.app/wissen](https://lenas-teller.vercel.app/wissen) lesbar.
