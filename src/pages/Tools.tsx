import { CodeTable, CodonFinder } from '../components/CodeTool';
import { LICENSE_NOTE } from '../content/sources';
import { QUESTIONS } from '../content';

export function CodePage() {
  return (
    <div className="fadein">
      <div className="eyebrow">Hilfsmittel · Skript 3</div>
      <h1>Code-Sonne</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Die Code-Sonne wird von innen (5′) nach außen (3′) gelesen. Wähle die drei Basen eines mRNA-Codons – die passende Aminosäure wird hervorgehoben.
      </p>
      <div className="card">
        <CodonFinder />
      </div>
      <h2>Codetabelle</h2>
      <div className="card">
        <p className="small muted" style={{ marginTop: 0 }}>
          <span style={{ color: 'var(--ok)', fontWeight: 700 }}>AUG</span> = Start (Methionin) ·{' '}
          <span style={{ color: 'var(--bad)', fontWeight: 700 }}>UAA, UAG, UGA</span> = Stopp
        </p>
        <CodeTable />
      </div>
    </div>
  );
}

export function InfoPage() {
  const total = QUESTIONS.length;
  return (
    <div className="fadein">
      <div className="eyebrow">Über diese App</div>
      <h1>Info</h1>
      <div className="card">
        <h3>So funktioniert’s</h3>
        <ul className="muted" style={{ paddingLeft: 18, marginBottom: 0 }}>
          <li>
            <b>Nach Themen</b> – Schritt für Schritt durch die Lernbereiche (Modus A).
          </li>
          <li>
            <b>Gemischt</b> – Aufgaben aus allen Skripten mit Transferaufgaben (Modus B).
          </li>
          <li>
            <b>Fahne</b> – markiert eine Aufgabe als unsicher; sie landet dann im Wiederholungsmodus.
          </li>
          <li>
            <b>Hinweis</b> – jede Aufgabe nennt Skript, Abschnitt und Seite (Seitenzahl unten auf dem Arbeitsblatt).
          </li>
          <li>
            <b>Freitext</b> – erst selbst formulieren, dann mit der Musterlösung vergleichen und ehrlich bewerten.
          </li>
          <li>
            <b>Zum Homebildschirm hinzufügen</b> – dann funktioniert die App wie eine normale App, auch offline.
          </li>
        </ul>
      </div>
      <div className="card">
        <h3>Inhalt</h3>
        <p className="muted small" style={{ marginBottom: 0 }}>
          {total} Aufgaben aus den vier Skripten: Epithelgewebe, DNS-Struktur, Proteinbiosynthese, Zellteilung und Apoptose. Im Skript durchgestrichene Inhalte (z. B. Zellzyklus, Ablauf der Apoptose, Regulation, Aufgaben 3, 5 und 18 der Proteinbiosynthese) werden nicht abgefragt.
        </p>
      </div>
      <div className="card">
        <h3>Quellen & Lizenz</h3>
        <p className="muted small" style={{ marginBottom: 0 }}>
          {LICENSE_NOTE} Die Abbildungen in dieser App sind eigene, vereinfachte Zeichnungen. Es werden keine Original-Skripte veröffentlicht.
        </p>
      </div>
    </div>
  );
}
