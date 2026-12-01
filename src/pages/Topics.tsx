import { ChevronRight, Play, Shuffle } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TOPICS, questionsForSubtopic, questionsForTopic } from '../content';
import { useProgress } from '../lib/progress';
import { computeStats, pct } from '../lib/stats';
import { saveSession, sessionForSubtopic, sessionForTopic } from '../lib/session';
import { Legend, ProgressBar, TOPIC_ICONS } from '../components/ui';

export function TopicList() {
  const state = useProgress();
  return (
    <div className="fadein">
      <div className="eyebrow">Modus A</div>
      <h1>Nach Themen</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Empfohlene Reihenfolge: von der DNA über die Proteine bis zum Gewebe. Jedes Thema baut auf dem vorherigen auf.
      </p>
      {TOPICS.map((t, i) => {
        const s = computeStats(questionsForTopic(t.id), state);
        const Icon = TOPIC_ICONS[t.icon];
        return (
          <Link key={t.id} to={`/themen/${t.id}`} className="card topic-card">
            <div className="topic-head">
              <span className="topic-icon" style={{ background: t.color }}>
                <Icon size={24} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="small muted">
                  {i + 1}. Lernbereich · Skript {t.scripts.join(', ')}
                </div>
                <h3>{t.title}</h3>
                <div className="small muted">{t.subtitle}</div>
              </div>
              <ChevronRight color="var(--text-3)" />
            </div>
            <div style={{ marginTop: 14 }}>
              <ProgressBar s={s} />
              <div className="small muted" style={{ marginTop: 6 }}>
                {s.correct} von {s.total} sicher · {s.done} bearbeitet
              </div>
            </div>
          </Link>
        );
      })}
      <Legend />
    </div>
  );
}

export function TopicDetail() {
  const { topicId } = useParams();
  const nav = useNavigate();
  const state = useProgress();
  const t = TOPICS.find((x) => x.id === topicId);
  if (!t) return <p>Thema nicht gefunden.</p>;
  const all = computeStats(questionsForTopic(t.id), state);
  const Icon = TOPIC_ICONS[t.icon];

  const go = (s: ReturnType<typeof sessionForTopic>) => {
    if (!s.ids.length) return;
    saveSession(s);
    nav('/lernen');
  };

  return (
    <div className="fadein">
      <Link to="/themen" className="small" style={{ textDecoration: 'none' }}>
        ← Alle Themen
      </Link>
      <div className="topic-head" style={{ marginTop: 12 }}>
        <span className="topic-icon" style={{ background: t.color }}>
          <Icon size={24} />
        </span>
        <div>
          <div className="small muted">Skript {t.scripts.join(', ')}</div>
          <h1 style={{ margin: 0 }}>{t.title}</h1>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <ProgressBar s={all} />
        <div className="small muted" style={{ marginTop: 8 }}>
          {all.correct}/{all.total} sicher · Erfolgsquote {all.attempts ? pct(all.successRate) : '–'} · {all.review} zu wiederholen
        </div>
        <div className="grid two" style={{ marginTop: 14 }}>
          <button type="button" className="btn primary" onClick={() => go(sessionForTopic(t.id, t.title))}>
            <Play size={18} /> Alles lernen
          </button>
          <button type="button" className="btn secondary" onClick={() => go(sessionForTopic(t.id, t.title, true))}>
            <Shuffle size={18} /> Zufällig
          </button>
        </div>
      </div>

      <h2>Unterthemen</h2>
      <div className="card" style={{ padding: '4px 16px' }}>
        {t.subtopics.map((sub) => {
          const qs = questionsForSubtopic(sub.id);
          const s = computeStats(qs, state);
          return (
            <button key={sub.id} type="button" className="sub-row" onClick={() => go(sessionForSubtopic(sub.id, sub.title))}>
              <div className="meta">
                <div style={{ fontWeight: 650 }}>{sub.title}</div>
                <div className="small muted">
                  {qs.length} Aufgaben · {s.correct} sicher{qs.some((q) => q.important) ? ' · ★ SchA' : ''}
                </div>
                <ProgressBar s={s} />
              </div>
              <ChevronRight color="var(--text-3)" />
            </button>
          );
        })}
      </div>
      <Legend />
    </div>
  );
}
