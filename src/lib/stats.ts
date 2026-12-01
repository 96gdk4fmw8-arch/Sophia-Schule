import type { Question } from '../content/types';
import type { ProgressState } from './progress';
import { needsReview, statusOf } from './progress';

export interface Stats {
  total: number;
  done: number;
  correct: number;
  partial: number;
  wrong: number;
  newCount: number;
  review: number;
  /** Anteil zuletzt richtig beantworteter Aufgaben an allen Aufgaben (Lernstand) */
  mastery: number;
  /** Erfolgsquote über alle Versuche */
  successRate: number;
  attempts: number;
}

export function computeStats(qs: Question[], state: ProgressState): Stats {
  let done = 0,
    correct = 0,
    partial = 0,
    wrong = 0,
    review = 0,
    attempts = 0,
    attemptsCorrect = 0,
    attemptsPartial = 0;
  for (const q of qs) {
    const p = state.questions[q.id];
    const st = statusOf(p);
    if (st !== 'new') done++;
    if (st === 'correct') correct++;
    if (st === 'partial') partial++;
    if (st === 'wrong') wrong++;
    if (needsReview(p)) review++;
    if (p) {
      attempts += p.attempts;
      attemptsCorrect += p.correct;
      attemptsPartial += p.partial;
    }
  }
  const total = qs.length;
  return {
    total,
    done,
    correct,
    partial,
    wrong,
    newCount: total - done,
    review,
    mastery: total ? correct / total : 0,
    successRate: attempts ? (attemptsCorrect + attemptsPartial * 0.5) / attempts : 0,
    attempts
  };
}

export const pct = (x: number) => `${Math.round(x * 100)} %`;
