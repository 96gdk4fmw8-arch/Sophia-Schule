import { Download, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { QUESTIONS, TOPICS, questionsForSubtopic, questionsForTopic } from '../content';
import { progressStore, statusOf, useProgress } from '../lib/progress';
import { computeStats, pct } from '../lib/stats';
import { FORMAT_LABEL } from '../lib/session';
import { Legend, ProgressBar, Ring } from '../components/ui';
import type { QuestionType } from '../content/types';

export default function Stats() {
  const state = useProgress();
  const s = computeStats(QUESTIONS, state);
  const [open, setOpen] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const byFormat = Object.keys(FORMAT_LABEL).map((t) => {
    const qs = QUESTIONS.filter((q) => q.type === t);
    return { t: t as QuestionType, s: computeStats(qs, state) };
  });

  const exportFile = () => {
    const blob = new Blob([progressStore.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sophia-schule-fortschritt-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importFile = async (f: File) => {
    const ok = progressStore.importJson(await f.text());
    setMsg(ok ? 'Fortschritt wurde importiert.' : 'Die Datei konnte nicht gelesen werden.');
  };

  return (
    <div className="fadein">
      <div className="eyebrow">Lernfortschritt</div>
      <h1>Statistik</h1>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <Ring value={s.done / s.total} color="var(--primary)" track="var(--bg-soft)" label={`${pct(s.done / s.total)} bearbeitet`} />
        <div>
          <div style={{ fontWeight: 700, fontSize: 18 }}>Fortschritt insgesamt</div>
          <div className="muted small">
            {s.done} von {s.total} Aufgaben bearbeitet
            <br />
            {s.correct} sicher richtig · Lernstand {pct(s.mastery)}
          </div>
        </div>
      </div>

      <div className="stat-grid" style={{ marginTop: 12 }}>
        <div className="stat">
          <b>{s.attempts ? pct(s.successRate) : '–'}</b>
          <span>Erfolgsquote</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--ok)' }}>{s.correct}</b>
          <span>zuletzt richtig</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--bad)' }}>{s.wrong + s.partial}</b>
          <span>falsch / teilweise</span>
        </div>
        <div className="stat">
          <b>{s.newCount}</b>
          <span>noch offen</span>
        </div>
      </div>

      <h2>Fortschritt pro Themengebiet</h2>
      {TOPICS.map((t) => {
        const ts = computeStats(questionsForTopic(t.id), state);
        const isOpen = open === t.id;
        return (
          <div className="card" key={t.id}>
            <button type="button" onClick={() => setOpen(isOpen ? null : t.id)} style={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%' }} aria-expanded={isOpen}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'baseline' }}>
                <h3>{t.title}</h3>
                <span className="small muted">
                  {ts.correct}/{ts.total}
                </span>
              </div>
              <div style={{ marginTop: 8 }}>
                <ProgressBar s={ts} />
              </div>
              <div className="small muted" style={{ marginTop: 6 }}>
                Erfolgsquote {ts.attempts ? pct(ts.successRate) : '–'} · {ts.newCount} offen · {ts.review} zu wiederholen · {isOpen ? 'weniger' : 'Details'}
              </div>
            </button>
            {isOpen && (
              <div style={{ marginTop: 10 }}>
                {t.subtopics.map((sub) => {
                  const qs = questionsForSubtopic(sub.id);
                  const ss = computeStats(qs, state);
                  return (
                    <div key={sub.id} style={{ marginTop: 14 }}>
                      <div className="small" style={{ fontWeight: 650, display: 'flex', justifyContent: 'space-between' }}>
                        <span>{sub.title}</span>
                        <span className="muted">
                          {ss.correct}/{ss.total}
                        </span>
                      </div>
                      <ul className="qlist" style={{ marginTop: 4 }}>
                        {qs.map((q) => {
                          const p = state.questions[q.id];
                          return (
                            <li key={q.id}>
                              <span className={`status-dot ${statusOf(p)}`} />
                              <span style={{ flex: 1 }}>
                                {q.prompt.length > 90 ? q.prompt.slice(0, 87) + '…' : q.prompt}
                                <span className="small muted" style={{ display: 'block' }}>
                                  {FORMAT_LABEL[q.type]}
                                  {p?.attempts ? ` · ${p.attempts}× bearbeitet` : ' · noch offen'}
                                  {p?.unsure ? ' · unsicher' : ''}
                                </span>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
      <Legend />

      <h2>Nach Aufgabenformat</h2>
      <div className="card">
        {byFormat.map(({ t, s: fs }) => (
          <div key={t} style={{ marginBottom: 12 }}>
            <div className="small" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 650 }}>{FORMAT_LABEL[t]}</span>
              <span className="muted">
                {fs.correct}/{fs.total}
              </span>
            </div>
            <ProgressBar s={fs} />
          </div>
        ))}
      </div>

      <h2>Daten</h2>
      <div className="card">
        <p className="small muted" style={{ marginTop: 0 }}>
          Dein Fortschritt wird nur auf diesem Gerät gespeichert (kein Konto, keine Cloud). Mit „Sichern“ kannst du ihn als Datei exportieren und z. B. auf ein neues Handy übertragen.
        </p>
        <div className="grid two">
          <button type="button" className="btn secondary" onClick={exportFile}>
            <Download size={18} /> Sichern
          </button>
          <button type="button" className="btn secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={18} /> Laden
          </button>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
        <button
          type="button"
          className="btn ghost block"
          style={{ marginTop: 10, color: 'var(--bad)' }}
          onClick={() => {
            if (window.confirm('Wirklich den gesamten Lernfortschritt löschen? Das kann nicht rückgängig gemacht werden.')) {
              progressStore.reset();
              setMsg('Fortschritt zurückgesetzt.');
            }
          }}
        >
          <Trash2 size={18} /> Fortschritt zurücksetzen
        </button>
        {msg && (
          <p className="small" role="status" style={{ marginBottom: 0 }}>
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}
