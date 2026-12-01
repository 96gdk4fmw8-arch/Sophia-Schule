# Konzept – Sophia Schule (APP-Lernplattform)

Interaktive Lern-App für das Fach **APP (Anatomie, Physiologie, Pathologie), 1. Ausbildungsjahr Augenoptik**.
Ziel: Vorbereitung auf die Schulaufgabe am **9. Dezember 2026**.

## 1. Fachliche Grundlage

Einzige Quelle sind die vier Arbeitsblätter (ZIM / MNWeG, Lizenz CC BY-SA):

| Nr. | Skript | Kapitel | Seiten (Arbeitsblatt) |
|---|---|---|---|
| 1 | Epithelgewebe | II. Histologie | 1–12 |
| 2 | DNS-Struktur | I. Zytologie | 1–11 (+ Lösungen) |
| 3 | Proteinbiosynthese | I. Zytologie | 1–17 (+ Lösungsteil 1–18) |
| 4 | Zellteilung und Apoptose | I. Zytologie | 1 |

Seitenangaben in den Quellenhinweisen beziehen sich auf die Zahl „Seite x/y“ unten auf dem
Arbeitsblatt (= Seite im iPad-PDF, beim Arbeitsblatt-Teil).

## 2. Ausgeschlossene Inhalte (durchgestrichen bzw. laut Rücksprache nicht relevant)

- Skript 4: Kasten „Der Zellzyklus – Ablauf und Phasen“ (G1/S/G2, Phasentabelle)
- Skript 4: Kasten „Die Apoptose – programmierter Zelltod“ (Ablaufstufen)
- Skript 4: Kasten „Regulation – Schaltstellen“ (Checkpoints, p53)
- Skript 3: Aufgabe 3 (Beschriftung Transkription)
- Skript 3: Tabellenzeile „Zeitpunkt im Zellzyklus“ (Aufgabe 4)
- Skript 3: Aufgabe 5 (Initiation/Elongation/Termination)
- Skript 3: Aufgabe 18 komplett (Reihenfolge der Translationsbilder)
- Skript 3: Proteinbiosynthese nur als **grobe Übersicht** (keine Details zu 5'-Cap, Spleißen,
  Poly-A, Glykosylierung, tRNA-Aufbau/CCA-Ende, tRNA-Synthetase, A-/P-/E-Stelle, Chaperone)
- Skript 1, S. 2 (Grafik): nur Spalte **Epithelgewebe**; andere Grundgewebe nur dem Namen nach;
  „Vom Gewebe zum Organ“ (Parenchym, Stroma, Interstitium) entfällt
- Skript 2: Chromosomenzahlen einzelner Arten nicht als Zahlen, nur das Prinzip
- Skript 3: Aminosäuren – 3 essentielle frei wählbar (Eigenschaft + Vorkommen)

Markierungen „SchA“ (= Schulaufgabe) und „!“ werden als **prüfungswichtig** gekennzeichnet.

## 3. Lernstruktur (Modus A – nach Themen)

Didaktische Reihenfolge (nicht Skriptreihenfolge):

1. **Erbinformation – DNA & RNA** (Skript 2)
   Grundbegriffe · Nukleotid & Basen · Strang, Helix & Strukturebenen · Basenpaarung & Chargaff · RNA
2. **Von der DNA zum Protein** (Skript 3)
   Aufgaben der Proteine · Überblick · Transkription & Replikation · Genetischer Code · Translation (grob) · Aminosäuren
3. **Zellteilung & Apoptose** (Skript 4)
   Überblick · Mitose-Phasen · Vergleich & Bedeutung · Augenoptik
4. **Vom Molekül zum Gewebe** (Skript 1, S. 1–3, 11)
   Organisationsebenen · Histologie & Grundgewebe
5. **Epithelgewebe** (Skript 1)
   Merkmale & Funktionen · Klassifikation Deckepithel · Oberflächendifferenzierungen · Drüsenepithel · Sinnesepithel
6. **Zusammenhänge & Praxisfälle** (skriptübergreifend)
   Transferaufgaben und Fallbeispiele aus der Augenoptik

## 4. Modus B – gemischt

Zufällige Mischung aus allen Themen, wählbar: Anzahl, Schwierigkeit, „nur Transfer/Fälle“,
„nur prüfungswichtig“. Zusätzlich: **Wiederholen** (falsch / teilweise / unsicher markiert).

## 5. Aufgabenformate

Multiple Choice (Einfach/Mehrfach) · Freitext mit Selbstbewertung · Begriffe zuordnen ·
Reihenfolge · Lückentext (Eingabe oder Wortbank) · Zusammenhänge (Ursache → Wirkung) ·
Bild beschriften (eigene SVG-Grafiken) · Fallbeispiele (Szenario + MC/Freitext).

Jede Aufgabe: Stellung, Format, Schwierigkeit (leicht/mittel/schwer), Quellenhinweis,
Interaktion, „Antwort überprüfen“ → Auswertung, Musterlösung, Erklärung, Zusammenhang, „Weiter“.

## 6. Technik

- React + TypeScript + Vite, HashRouter, PWA (offline, Homescreen)
- Inhalte getrennt: `src/content/questions/*` (Aufgaben), `src/content/solutions/*` (Lösungen),
  `src/content/sources.ts` (Skripte/Kapitel/Seiten), `src/components/*` (UI)
- Fortschritt in `localStorage` (Export/Import als Datei möglich)
- Eigene SVG-Abbildungen statt Scans (keine Verlagsrechte berührt)
- Tests: Vitest (Datenintegrität, Bewertung), Playwright (iPhone/Android/Desktop)
- Deployment: GitHub Actions → GitHub Pages
