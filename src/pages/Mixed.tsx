import { Play } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mixedSession, saveSession, type MixedOptions } from '../lib/session';

export default function Mixed() {
  const nav = useNavigate();
  const [o, setO] = useState<MixedOptions>({ count: 15, difficulty: 0, transferOnly: false, importantOnly: false, focusWeak: true });

  const start = () => {
    saveSession(mixedSession(o));
    nav('/lernen');
  };

  const Switch = ({ k, label, hint }: { k: 'transferOnly' | 'importantOnly' | 'focusWeak'; label: string; hint: string }) => (
    <label className="toggle-row">
      <span>
        <b style={{ fontWeight: 650 }}>{label}</b>
        <span className="small muted" style={{ display: 'block' }}>
          {hint}
        </span>
      </span>
      <span className="switch">
        <input type="checkbox" checked={o[k]} onChange={(e) => setO({ ...o, [k]: e.target.checked })} />
        <span />
      </span>
    </label>
  );

  return (
    <div className="fadein">
      <div className="eyebrow">Modus B</div>
      <h1>Gemischtes Training</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Aufgaben aus allen vier Skripten durcheinander – so wie in der Schulaufgabe. Etwa jede vierte Aufgabe verbindet mehrere Themen (Transfer).
      </p>

      <h2>Anzahl Aufgaben</h2>
      <div className="seg" role="radiogroup" aria-label="Anzahl">
        {[10, 15, 25, 40].map((n) => (
          <button key={n} type="button" className={o.count === n ? 'on' : ''} onClick={() => setO({ ...o, count: n })} role="radio" aria-checked={o.count === n}>
            {n}
          </button>
        ))}
      </div>

      <h2>Schwierigkeit</h2>
      <div className="seg" role="radiogroup" aria-label="Schwierigkeit">
        {(
          [
            [0, 'Alle'],
            [1, 'Leicht'],
            [2, 'Mittel'],
            [3, 'Schwer']
          ] as const
        ).map(([d, l]) => (
          <button key={d} type="button" className={o.difficulty === d ? 'on' : ''} onClick={() => setO({ ...o, difficulty: d })} role="radio" aria-checked={o.difficulty === d}>
            {l}
          </button>
        ))}
      </div>

      <h2>Optionen</h2>
      <div className="card" style={{ padding: '4px 16px' }}>
        <Switch k="focusWeak" label="Schwächen bevorzugen" hint="Neue, falsche und unsichere Aufgaben kommen häufiger dran." />
        <Switch k="importantOnly" label="Nur Schulaufgaben-relevant" hint="Nur Inhalte, die im Skript mit „SchA“ oder „!“ markiert sind." />
        <Switch k="transferOnly" label="Nur Transfer & Fallbeispiele" hint="Zusammenhänge zwischen den Skripten und Praxisfälle." />
      </div>

      <button type="button" className="btn primary block" style={{ marginTop: 20 }} onClick={start}>
        <Play size={18} /> Training starten
      </button>
    </div>
  );
}
