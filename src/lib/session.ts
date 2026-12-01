import type { Question, QuestionType } from '../content/types';
import { QUESTIONS, questionsForSubtopic, questionsForTopic } from '../content';
import { SUBTOPIC_INDEX } from '../content/topics';
import { needsReview, progressStore, statusOf } from './progress';
import type { Verdict } from './grading';

export interface Session {
  id: string;
  title: string;
  ids: string[];
  index: number;
  results: Record<string, Verdict>;
  createdAt: number;
  backTo: string;
}

const KEY = 'sophia-schule:session:v1';

export const FORMAT_LABEL: Record<QuestionType, string> = {
  mc: 'Multiple Choice',
  freitext: 'Freitext',
  zuordnen: 'Begriffe zuordnen',
  reihenfolge: 'Reihenfolge',
  lueckentext: 'Lückentext',
  zusammenhang: 'Zusammenhänge',
  beschriften: 'Bild beschriften',
  fall: 'Fallbeispiel'
};

export const DIFF_LABEL = { 1: 'leicht', 2: 'mittel', 3: 'schwer' } as const;

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    if (!Array.isArray(s.ids) || s.ids.length === 0) return null;
    // Nur Aufgaben behalten, die es (noch) gibt
    const valid = new Set(QUESTIONS.map((q) => q.id));
    s.ids = s.ids.filter((id) => valid.has(id));
    if (s.ids.length === 0 || s.index >= s.ids.length) return null;
    return s;
  } catch {
    return null;
  }
}

export function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* ignorieren */
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function make(title: string, qs: Question[], backTo: string): Session {
  return {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    title,
    ids: qs.map((q) => q.id),
    index: 0,
    results: {},
    createdAt: Date.now(),
    backTo
  };
}

/** Lernpfad nach Thema: leichte Aufgaben zuerst, innerhalb gleicher Schwierigkeit Skript-Reihenfolge. */
function byLearningPath(qs: Question[], random: boolean): Question[] {
  if (random) return shuffle(qs);
  return qs
    .map((q, i) => ({ q, i }))
    .sort((a, b) => a.q.difficulty - b.q.difficulty || a.i - b.i)
    .map((x) => x.q);
}

export function sessionForSubtopic(subId: string, title: string, random = false): Session {
  return make(title, byLearningPath(questionsForSubtopic(subId), random), `/themen/${SUBTOPIC_INDEX[subId]?.topicId ?? ''}`);
}

export function sessionForTopic(topicId: string, title: string, random = false): Session {
  return make(title, byLearningPath(questionsForTopic(topicId), random), `/themen/${topicId}`);
}

export interface MixedOptions {
  count: number;
  difficulty: 0 | 1 | 2 | 3; // 0 = alle
  transferOnly: boolean;
  importantOnly: boolean;
  focusWeak: boolean;
}

/** Gemischter Modus: gewichtete Zufallsauswahl, Transferaufgaben fest eingeplant. */
export function mixedSession(o: MixedOptions): Session {
  const state = progressStore.get();
  let pool = QUESTIONS.filter((q) => {
    if (o.difficulty && q.difficulty !== o.difficulty) return false;
    if (o.transferOnly && !q.transfer) return false;
    if (o.importantOnly && !q.important) return false;
    return true;
  });
  if (pool.length === 0) pool = QUESTIONS.slice();

  const weight = (q: Question) => {
    if (!o.focusWeak) return 1;
    const st = statusOf(state.questions[q.id]);
    const unsure = state.questions[q.id]?.unsure ? 2 : 0;
    return (st === 'new' ? 3 : st === 'wrong' ? 5 : st === 'partial' ? 4 : 1) + unsure;
  };

  const pickWeighted = (cands: Question[], n: number) => {
    const chosen: Question[] = [];
    const rest = cands.slice();
    while (chosen.length < n && rest.length) {
      const total = rest.reduce((s, q) => s + weight(q), 0);
      let r = Math.random() * total;
      let idx = 0;
      for (; idx < rest.length; idx++) {
        r -= weight(rest[idx]);
        if (r <= 0) break;
      }
      chosen.push(rest.splice(Math.min(idx, rest.length - 1), 1)[0]);
    }
    return chosen;
  };

  const n = Math.min(o.count, pool.length);
  let picked: Question[];
  if (o.transferOnly) {
    picked = pickWeighted(pool, n);
  } else {
    const transfer = pool.filter((q) => q.transfer);
    const other = pool.filter((q) => !q.transfer);
    const nTransfer = Math.min(transfer.length, Math.max(1, Math.round(n * 0.25)));
    picked = [...pickWeighted(transfer, nTransfer), ...pickWeighted(other, n - nTransfer)];
  }
  const title = o.transferOnly ? 'Transfer & Fälle' : o.importantOnly ? 'Schulaufgaben-Fokus' : 'Gemischtes Training';
  return make(title, shuffle(picked), '/gemischt');
}

export function reviewSession(): Session | null {
  const state = progressStore.get();
  const qs = QUESTIONS.filter((q) => needsReview(state.questions[q.id]));
  if (!qs.length) return null;
  return make('Wiederholen', shuffle(qs), '/wiederholen');
}

export function idsSession(title: string, ids: string[], backTo: string): Session {
  const qs = ids.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean) as Question[];
  return make(title, qs, backTo);
}

export function newOnlySession(): Session | null {
  const state = progressStore.get();
  const qs = QUESTIONS.filter((q) => statusOf(state.questions[q.id]) === 'new');
  if (!qs.length) return null;
  return make('Noch nicht bearbeitet', byLearningPath(qs, false).slice(0, 20), '/');
}
