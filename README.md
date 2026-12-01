# Sophia Schule – APP lernen

Interaktive Lern-App für das Fach **APP (Anatomie, Physiologie, Pathologie)** im 1. Ausbildungsjahr Augenoptik.
Optimiert für das Smartphone, funktioniert auch offline und lässt sich zum Homebildschirm hinzufügen.

**Website:** https://96gdk4fmw8-arch.github.io/Sophia-Schule/

## Inhalte

184 Aufgaben aus vier Skripten, in sechs Lernbereichen:

| Lernbereich | Skript | Aufgaben |
|---|---|---|
| Erbinformation: DNA & RNA | 2 – DNS-Struktur | 38 |
| Von der DNA zum Protein | 3 – Proteinbiosynthese | 54 |
| Zellteilung & Apoptose | 4 – Zellteilung und Apoptose | 21 |
| Vom Molekül zum Gewebe | 1 – Epithelgewebe | 10 |
| Epithelgewebe | 1 – Epithelgewebe | 40 |
| Zusammenhänge & Praxisfälle | alle | 21 |

Acht Aufgabenformate: Multiple Choice, Freitext (mit Musterlösung und Selbstbewertung), Begriffe zuordnen,
Reihenfolge, Lückentext, Zusammenhänge, Bild beschriften (eigene SVG-Grafiken) und Fallbeispiele.
Jede Aufgabe nennt eine Fundstelle (Skript, Abschnitt, Seite). Im Skript durchgestrichene Inhalte werden nicht abgefragt
(Details: [`docs/KONZEPT.md`](docs/KONZEPT.md)).

## Funktionen

- **Modus A – nach Themen** mit Unterthemen und empfohlenem Lernpfad
- **Modus B – gemischt** mit Transferaufgaben, wählbarer Anzahl/Schwierigkeit, Schulaufgaben-Fokus
- **Wiederholen**: falsch, teilweise oder als unsicher markierte Aufgaben
- **Statistik**: Fortschritt gesamt, pro Thema und Format, Erfolgsquote, offene Aufgaben
- **Code-Sonne** als interaktives Hilfsmittel
- Fortschritt bleibt im `localStorage` des Geräts; Export/Import als Datei
- Countdown bis zur Schulaufgabe, Dunkelmodus, offline nutzbar (PWA)

## Projektstruktur

```
src/content/questions/   Aufgabenstellungen (ohne Lösungen)
src/content/solutions/   Lösungen, Erklärungen, Zusammenhänge
src/content/sources.ts   Skripte, Quellenformat, Lizenzhinweis
src/content/topics.ts    Lernstruktur (Themen/Unterthemen)
src/components/          Oberfläche, Aufgabenformate, Abbildungen
src/lib/                 Bewertung, Fortschritt, Lerneinheiten, Code-Tabelle
```

## Entwicklung

```bash
npm install
npm run dev      # lokale Vorschau
npm test         # Inhalts- und Bewertungstests
npm run build    # Produktions-Build nach dist/
```

Ein Push auf `main` testet und baut die Seite und veröffentlicht sie über GitHub Actions im Branch `gh-pages` (Quelle von GitHub Pages).

Neue Aufgaben werden in `src/content/questions/*.ts` ergänzt, die zugehörige Lösung unter derselben ID in
`src/content/solutions/*.ts`. Die Tests prüfen automatisch, ob Aufgabe und Lösung zusammenpassen.

## Lizenz

Die fachlichen Inhalte beruhen auf den Arbeitsblättern „Anatomie, Physiologie, Pathologie – APP – 1. Jahr“
(bereitgestellt von ZIM über MNWeG), lizenziert unter **CC BY-SA**. Die daraus abgeleiteten Aufgaben, Texte und
Grafiken stehen ebenfalls unter CC BY-SA. Die Original-Skripte sind nicht Teil dieses Repositorys.
