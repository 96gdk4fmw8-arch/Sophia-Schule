import { CheckCircle2, Flag, Play } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { QUESTIONS } from '../content';
import { SUBTOPIC_INDEX } from '../content/topics';
import { needsReview, progressStore, statusOf, useProgress } from '../lib/progress';
import { idsSession, reviewSession, saveSession } from '../lib/session';

export default function Review() {
  const state = useProgress();
  const nav = useNavigate();
  const list = QUESTIONS.filter((q) => needsReview(state.questions[q.id]));
  const wrong = list.filter((q) => statusOf(state.questions[q.id]) === 'wrong');
  const partial = list.filter((q) => statusOf(state.questions[q.id]) === 'partial');
  const unsure = list.filter((q) => state.questions[q.id]?.unsure);

  const start = (ids?: string[]) => {
    const s = ids ? idsSession('Wiederholen', ids, '/wiederholen') : reviewSession();
    if (!s) return;
    saveSession(s);
    nav('/lernen');
  };

  if (!list.length) {
    return (
      <div className="empty fadein">
        <CheckCircle2 size={56} />
        <h1>Alles sauber!</h1>
        <p className="muted">
          Hier landen Aufgaben, die du falsch oder nur teilweise richtig beantwortet hast – und alle, die du mit der Fahne <Flag size={14} style={{ verticalAlign: -2 }} /> als unsicher markierst.
        </p>
        <Link to="/gemischt" className="btn primary">
          Gemischt trainieren
        </Link>
      </div>
    );
  }

  return (
    <div className="fadein">
      <div className="eyebrow">Wiederholungsmodus</div>
      <h1>Wiederholen</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Eine Aufgabe verschwindet von hier, sobald du sie richtig beantwortest und nicht mehr als unsicher markiert hast.
      </p>
      <div className="stat-grid">
        <div className="stat">
          <b style={{ color: 'var(--bad)' }}>{wrong.length}</b>
          <span>falsch</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--warn)' }}>{partial.length}</b>
          <span>teilweise</span>
        </div>
        <div className="stat">
          <b>{unsure.length}</b>
          <span>unsicher markiert</span>
        </div>
        <div className="stat">
          <b>{list.length}</b>
          <span>gesamt</span>
        </div>
      </div>
      <button type="button" className="btn primary block" style={{ marginTop: 16 }} onClick={() => start()}>
        <Play size={18} /> Alle {list.length} wiederholen
      </button>
      {unsure.length > 0 && (
        <button type="button" className="btn secondary block" style={{ marginTop: 10 }} onClick={() => start(unsure.map((q) => q.id))}>
          <Flag size={18} /> Nur unsichere ({unsure.length})
        </button>
      )}

      <h2>Aufgaben</h2>
      <div className="card">
        <ul className="qlist">
          {list.map((q) => {
            const p = state.questions[q.id];
            const st = statusOf(p);
            return (
              <li key={q.id}>
                <span className={`status-dot ${st}`} />
                <span style={{ flex: 1 }}>
                  {q.prompt.length > 110 ? q.prompt.slice(0, 107) + '…' : q.prompt}
                  <span className="small muted" style={{ display: 'block' }}>
                    {SUBTOPIC_INDEX[q.topic]?.title}
                    {p?.unsure ? ' · unsicher' : ''}
                  </span>
                </span>
                {p?.unsure && (
                  <button type="button" className="icon-btn on" style={{ width: 36, height: 36 }} onClick={() => progressStore.setUnsure(q.id, false)} aria-label="Markierung „unsicher“ entfernen" title="Markierung entfernen">
                    <Flag size={16} fill="currentColor" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
