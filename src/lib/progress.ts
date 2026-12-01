import { useSyncExternalStore } from 'react';
import type { Verdict } from './grading';

/** Fortschritt je Aufgabe – dauerhaft im localStorage des Geräts. */
export interface QuestionProgress {
  attempts: number;
  correct: number;
  partial: number;
  wrong: number;
  last: Verdict;
  lastAt: number;
  unsure?: boolean;
}

export interface ProgressState {
  version: 1;
  questions: Record<string, QuestionProgress>;
  /** Tage mit Lernaktivität (YYYY-MM-DD) für die Serie */
  days: string[];
}

const KEY = 'sophia-schule:progress:v1';
const empty = (): ProgressState => ({ version: 1, questions: {}, days: [] });

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as ProgressState;
    if (parsed?.version !== 1 || typeof parsed.questions !== 'object') return empty();
    return { ...empty(), ...parsed };
  } catch {
    return empty();
  }
}

let state: ProgressState = typeof window === 'undefined' ? empty() : load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Speicher voll oder gesperrt – Fortschritt bleibt für diese Sitzung erhalten */
  }
}

function emit(next: ProgressState) {
  state = next;
  persist();
  listeners.forEach((l) => l());
}

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const progressStore = {
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        state = load();
        l();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(l);
      window.removeEventListener('storage', onStorage);
    };
  },
  record(id: string, verdict: Verdict) {
    const prev = state.questions[id];
    const q: QuestionProgress = {
      attempts: (prev?.attempts ?? 0) + 1,
      correct: (prev?.correct ?? 0) + (verdict === 'correct' ? 1 : 0),
      partial: (prev?.partial ?? 0) + (verdict === 'partial' ? 1 : 0),
      wrong: (prev?.wrong ?? 0) + (verdict === 'wrong' ? 1 : 0),
      last: verdict,
      lastAt: Date.now(),
      unsure: prev?.unsure
    };
    const d = today();
    const days = state.days.includes(d) ? state.days : [...state.days, d].slice(-400);
    emit({ ...state, questions: { ...state.questions, [id]: q }, days });
  },
  setUnsure(id: string, unsure: boolean) {
    const prev = state.questions[id];
    const q: QuestionProgress = prev
      ? { ...prev, unsure }
      : { attempts: 0, correct: 0, partial: 0, wrong: 0, last: 'wrong', lastAt: 0, unsure };
    emit({ ...state, questions: { ...state.questions, [id]: q } });
  },
  reset() {
    emit(empty());
  },
  exportJson(): string {
    return JSON.stringify(state, null, 2);
  },
  importJson(json: string): boolean {
    try {
      const parsed = JSON.parse(json) as ProgressState;
      if (parsed?.version !== 1 || typeof parsed.questions !== 'object') return false;
      emit({ ...empty(), ...parsed });
      return true;
    } catch {
      return false;
    }
  }
};

export function useProgress(): ProgressState {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.get);
}

/** Status einer Aufgabe für Übersichten. */
export type QStatus = 'new' | 'correct' | 'partial' | 'wrong';

export function statusOf(p?: QuestionProgress): QStatus {
  if (!p || p.attempts === 0) return 'new';
  return p.last;
}

/** Muss wiederholt werden: zuletzt falsch/teilweise oder als unsicher markiert. */
export function needsReview(p?: QuestionProgress): boolean {
  if (!p) return false;
  return !!p.unsure || (p.attempts > 0 && p.last !== 'correct');
}

export function streak(days: string[]): number {
  const set = new Set(days);
  let n = 0;
  const d = new Date();
  // Serie zählt auch, wenn heute noch nicht gelernt wurde
  const key = (x: Date) =>
    `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  if (!set.has(key(d))) d.setDate(d.getDate() - 1);
  while (set.has(key(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
