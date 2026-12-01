import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QUESTION_BY_ID } from '../content';
import { QuestionView } from '../components/QuestionView';
import { loadSession, saveSession, idsSession, type Session as S } from '../lib/session';
import { progressStore, useProgress } from '../lib/progress';
import type { Verdict } from '../lib/grading';

export default function Session() {
  const nav = useNavigate();
  const state = useProgress();
  const [session, setSession] = useState<S | null>(() => loadSession());
  const [finished, setFinished] = useState<S | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [session?.index]);

  if (finished)
    return (
      <Summary
        s={finished}
        onRestart={(ns) => {
          saveSession(ns);
          setFinished(null);
          setSession(ns);
        }}
      />
    );
  if (!session) {
    return (
      <div className="empty fadein">
        <p className="muted">Keine laufende Lerneinheit.</p>
        <Link to="/" className="btn primary">
          Zur Startseite
        </Link>
      </div>
    );
  }

  const id = session.ids[session.index];
  const q = QUESTION_BY_ID[id];
  const isLast = session.index === session.ids.length - 1;

  const graded = (v: Verdict) => {
    progressStore.record(id, v);
    const next = { ...session, results: { ...session.results, [id]: v } };
    setSession(next);
    saveSession(next);
  };

  const next = () => {
    if (isLast) {
      saveSession(null);
      setFinished(session);
      return;
    }
    const n = { ...session, index: session.index + 1 };
    setSession(n);
    saveSession(n);
  };

  const quit = () => {
    nav(session.backTo || '/');
  };

  return (
    <div>
      <div className="session-top">
        <button type="button" className="icon-btn" onClick={quit} aria-label="Lerneinheit verlassen (Fortschritt bleibt gespeichert)" title="Verlassen – du kannst später weitermachen">
          <X size={20} />
        </button>
        <div className="bar" aria-label={`Aufgabe ${session.index + 1} von ${session.ids.length}`}>
          <span style={{ width: `${(session.index / session.ids.length) * 100}%` }} />
        </div>
        <span className="small muted" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {session.index + 1}/{session.ids.length}
        </span>
      </div>
      <QuestionView
        key={session.id + id}
        q={q}
        seed={session.id + id}
        unsure={!!state.questions[id]?.unsure}
        onToggleUnsure={() => progressStore.setUnsure(id, !state.questions[id]?.unsure)}
        onGraded={graded}
        onNext={next}
        isLast={isLast}
      />
    </div>
  );
}

function Summary({ s, onRestart }: { s: S; onRestart: (ns: S) => void }) {
  const state = useProgress();
  const vals = Object.values(s.results);
  const c = vals.filter((v) => v === 'correct').length;
  const p = vals.filter((v) => v === 'partial').length;
  const w = vals.filter((v) => v === 'wrong').length;
  const wrongIds = s.ids.filter((id) => s.results[id] && s.results[id] !== 'correct');
  const unsureIds = s.ids.filter((id) => state.questions[id]?.unsure && !wrongIds.includes(id));
  const repeatIds = [...wrongIds, ...unsureIds];
  const rate = vals.length ? (c + p * 0.5) / vals.length : 0;

  const again = () => {
    onRestart(idsSession(`${s.title} – Wiederholung`, repeatIds, s.backTo));
  };

  return (
    <div className="fadein" style={{ textAlign: 'center' }}>
      <div className="confetti" aria-hidden>
        {rate >= 0.85 ? '🏆' : rate >= 0.6 ? '🎯' : '💪'}
      </div>
      <h1>Geschafft!</h1>
      <p className="muted">{s.title}</p>
      <div className="stat-grid" style={{ textAlign: 'left', marginTop: 18 }}>
        <div className="stat">
          <b style={{ color: 'var(--ok)' }}>{c}</b>
          <span>richtig</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--warn)' }}>{p}</b>
          <span>teilweise</span>
        </div>
        <div className="stat">
          <b style={{ color: 'var(--bad)' }}>{w}</b>
          <span>falsch</span>
        </div>
        <div className="stat">
          <b>{Math.round(rate * 100)} %</b>
          <span>Erfolgsquote</span>
        </div>
      </div>
      <div className="grid" style={{ marginTop: 22 }}>
        {repeatIds.length > 0 && (
          <button type="button" className="btn primary block" onClick={again}>
            {repeatIds.length} Aufgaben direkt wiederholen
          </button>
        )}
        <Link to={s.backTo || '/'} className="btn secondary block">
          Zurück zur Übersicht
        </Link>
        <Link to="/" className="btn ghost block">
          Startseite
        </Link>
      </div>
    </div>
  );
}
