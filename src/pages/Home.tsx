import { ChevronRight, Flame, GraduationCap, Layers3, RotateCcw, Shuffle, Sparkles, Star, Sun } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { QUESTIONS } from '../content';
import { streak, useProgress } from '../lib/progress';
import { computeStats, pct } from '../lib/stats';
import { loadSession, mixedSession, newOnlySession, saveSession } from '../lib/session';
import { Ring } from '../components/ui';

export const EXAM_DATE = new Date(2026, 11, 9); // 9. Dezember 2026

function daysUntil(d: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

export default function Home() {
  const state = useProgress();
  const nav = useNavigate();
  const s = computeStats(QUESTIONS, state);
  const days = daysUntil(EXAM_DATE);
  const running = loadSession();
  const st = streak(state.days);
  const important = computeStats(
    QUESTIONS.filter((q) => q.important),
    state
  );

  const start = (session: ReturnType<typeof mixedSession> | null) => {
    if (!session) return;
    saveSession(session);
    nav('/lernen');
  };

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 11) return 'Guten Morgen';
    if (h < 18) return 'Hallo';
    return 'Guten Abend';
  })();

  return (
    <div className="fadein">
      <div className="hero">
        <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.85)' }}>
          APP · Augenoptik 1. Jahr
        </div>
        <div className="hero-row">
          <div style={{ flex: 1 }}>
            <h1>{greeting} 👋</h1>
            <div className="count">
              {days > 0 ? (
                <>
                  <b>{days}</b>
                  <span>{days === 1 ? 'Tag bis zur Schulaufgabe' : 'Tage bis zur Schulaufgabe'}</span>
                </>
              ) : days === 0 ? (
                <span style={{ fontWeight: 700 }}>Heute ist Schulaufgabe – viel Erfolg! 🍀</span>
              ) : (
                <span style={{ fontWeight: 700 }}>Weiter üben für die nächste Prüfung</span>
              )}
            </div>
          </div>
          <Ring value={s.mastery} label={`Lernstand ${pct(s.mastery)}`} />
        </div>
        <div className="hero-stats">
          <div>
            <b>{s.done}</b>/{s.total} bearbeitet
          </div>
          <div>
            <b>{s.done ? pct(s.successRate) : '–'}</b>Erfolgsquote
          </div>
          <div>
            <b>
              {st} <Flame size={16} style={{ verticalAlign: -2 }} />
            </b>
            Tage in Folge
          </div>
        </div>
      </div>

      {running && (
        <Link to="/lernen" className="action" style={{ marginTop: 16, borderColor: 'var(--primary)' }}>
          <span className="ic" style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}>
            <Sparkles size={22} />
          </span>
          <span className="tx">
            <b>Weitermachen</b>
            <small>
              {running.title} · Aufgabe {running.index + 1} von {running.ids.length}
            </small>
          </span>
          <ChevronRight className="chev" />
        </Link>
      )}

      <h2>Lernen</h2>
      <div className="grid">
        <Link to="/themen" className="action">
          <span className="ic" style={{ background: '#e0edff', color: '#2563eb' }}>
            <Layers3 size={22} />
          </span>
          <span className="tx">
            <b>Nach Themen lernen</b>
            <small>6 Lernbereiche, Schritt für Schritt</small>
          </span>
          <ChevronRight className="chev" />
        </Link>
        <Link to="/gemischt" className="action">
          <span className="ic" style={{ background: '#efe7ff', color: '#7c3aed' }}>
            <Shuffle size={22} />
          </span>
          <span className="tx">
            <b>Gemischtes Training</b>
            <small>Alle Skripte kombiniert – mit Transferaufgaben</small>
          </span>
          <ChevronRight className="chev" />
        </Link>
        <button
          type="button"
          className="action"
          onClick={() => start(mixedSession({ count: 15, difficulty: 0, transferOnly: false, importantOnly: true, focusWeak: true }))}
        >
          <span className="ic" style={{ background: 'var(--warn-soft)', color: 'var(--star)' }}>
            <Star size={22} />
          </span>
          <span className="tx">
            <b>Schulaufgaben-Fokus</b>
            <small>
              15 Aufgaben zu den markierten Inhalten · {important.correct}/{important.total} sicher
            </small>
          </span>
          <ChevronRight className="chev" />
        </button>
        <Link to="/wiederholen" className="action">
          <span className="ic" style={{ background: 'var(--bad-soft)', color: 'var(--bad)' }}>
            <RotateCcw size={22} />
          </span>
          <span className="tx">
            <b>Wiederholen</b>
            <small>{s.review ? `${s.review} Aufgaben falsch, teilweise oder unsicher` : 'Aktuell nichts zu wiederholen'}</small>
          </span>
          <ChevronRight className="chev" />
        </Link>
        {s.newCount > 0 && (
          <button type="button" className="action" onClick={() => start(newOnlySession())}>
            <span className="ic" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
              <GraduationCap size={22} />
            </span>
            <span className="tx">
              <b>Neue Aufgaben</b>
              <small>{s.newCount} noch nicht bearbeitet – die nächsten 20 starten</small>
            </span>
            <ChevronRight className="chev" />
          </button>
        )}
      </div>

      <h2>Hilfsmittel</h2>
      <Link to="/code-sonne" className="action">
        <span className="ic" style={{ background: '#fff4d6', color: '#ca8a04' }}>
          <Sun size={22} />
        </span>
        <span className="tx">
          <b>Code-Sonne & Codetabelle</b>
          <small>mRNA-Codons in Aminosäuren übersetzen</small>
        </span>
        <ChevronRight className="chev" />
      </Link>
    </div>
  );
}
