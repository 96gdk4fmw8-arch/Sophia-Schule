import type { Question, Solution } from './types';
import { dnaQuestions } from './questions/dna';
import { pbsQuestions } from './questions/pbs';
import { teilungQuestions } from './questions/teilung';
import { epithelQuestions } from './questions/epithel';
import { transferQuestions } from './questions/transfer';
import { dnaSolutions } from './solutions/dna';
import { pbsSolutions } from './solutions/pbs';
import { teilungSolutions } from './solutions/teilung';
import { epithelSolutions } from './solutions/epithel';
import { transferSolutions } from './solutions/transfer';
import { SUBTOPIC_INDEX, TOPICS } from './topics';

export const QUESTIONS: Question[] = [
  ...dnaQuestions,
  ...pbsQuestions,
  ...teilungQuestions,
  ...epithelQuestions,
  ...transferQuestions
];

const SOLUTIONS: Record<string, Solution> = {
  ...dnaSolutions,
  ...pbsSolutions,
  ...teilungSolutions,
  ...epithelSolutions,
  ...transferSolutions
};

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

/** Lösung erst bei Bedarf abrufen (nach „Antwort überprüfen“). */
export function getSolution(id: string): Solution {
  const s = SOLUTIONS[id];
  if (!s) throw new Error(`Keine Lösung für ${id}`);
  return s;
}

export function questionsForSubtopic(subId: string): Question[] {
  return QUESTIONS.filter((q) => q.topic === subId);
}

export function questionsForTopic(topicId: string): Question[] {
  return QUESTIONS.filter((q) => SUBTOPIC_INDEX[q.topic]?.topicId === topicId);
}

export { TOPICS, SOLUTIONS as _ALL_SOLUTIONS_FOR_TESTS };
