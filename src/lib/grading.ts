import type {
  GapSolution,
  McSolution,
  OrderSolution,
  PairSolution
} from '../content/types';

export type Verdict = 'correct' | 'partial' | 'wrong';

export interface GradeResult {
  verdict: Verdict;
  /** Anteil richtiger Teile (0–1) */
  score: number;
  /** Bewertung je Teil (Option, Lücke, Paar, Position) */
  parts: boolean[];
}

export function verdictFromScore(score: number): Verdict {
  if (score >= 0.999) return 'correct';
  if (score >= 0.5) return 'partial';
  return 'wrong';
}

/** MC: alle Optionen müssen korrekt (an)gewählt sein. parts = je Option richtig behandelt. */
export function gradeMc(selected: number[], sol: McSolution, optionCount: number): GradeResult {
  const parts = Array.from({ length: optionCount }, (_, i) => selected.includes(i) === sol.correct.includes(i));
  const allRight = parts.every(Boolean);
  return { verdict: allRight ? 'correct' : 'wrong', score: allRight ? 1 : 0, parts };
}

/** Paare (Zuordnen, Zusammenhang, Beschriften). answer[i] = gewählter Index oder -1. */
export function gradePairs(answer: number[], sol: PairSolution): GradeResult {
  const parts = sol.pairs.map((p, i) => answer[i] === p);
  const score = parts.filter(Boolean).length / parts.length;
  return { verdict: verdictFromScore(score), score, parts };
}

/** Reihenfolge: answer = Indizes der Items in der von der Nutzerin gewählten Reihenfolge. */
export function gradeOrder(answer: number[], sol: OrderSolution): GradeResult {
  const parts = sol.order.map((idx, pos) => answer[pos] === idx);
  const score = parts.filter(Boolean).length / parts.length;
  return { verdict: verdictFromScore(score), score, parts };
}

/** Normalisiert Eingaben für den Vergleich (Groß/Klein, Leerzeichen, Bindestriche, ß, Strichpunkte). */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[‘’´`′']/g, "'")
    .replace(/ß/g, 'ss')
    .replace(/[\s\-–—_.,;:()/%]+/g, '')
    .trim();
}

/** Für Basen-/Aminosäuresequenzen: nur Buchstaben zählen (5'/3', Leerzeichen, Striche egal). */
export function normalizeSequence(s: string): string {
  return s
    .toUpperCase()
    .replace(/^\s*[35]\s*['‘’´`′]?\s*[-–]?/, '')
    .replace(/[-–]?\s*[35]\s*['‘’´`′]?\s*$/, '')
    .replace(/[^A-ZÄÖÜ]/g, '');
}

export function gradeGaps(answer: string[], sol: GapSolution, sequence = false): GradeResult {
  const norm = sequence ? normalizeSequence : normalize;
  const parts = sol.gaps.map((accepted, i) => {
    const a = norm(answer[i] ?? '');
    return a.length > 0 && accepted.some((acc) => norm(acc) === a);
  });
  const score = parts.filter(Boolean).length / parts.length;
  return { verdict: verdictFromScore(score), score, parts };
}

/** Selbstbewertung bei Freitext. */
export function gradeSelf(v: Verdict): GradeResult {
  const score = v === 'correct' ? 1 : v === 'partial' ? 0.5 : 0;
  return { verdict: v, score, parts: [] };
}

/** Deterministisches Mischen (gleiche Reihenfolge für dieselbe Aufgabe/Sitzung). */
export function seededShuffle<T>(arr: T[], seedStr: string): T[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Mischt Indizes 0..n-1 und stellt sicher, dass nicht zufällig die Lösungsreihenfolge entsteht. */
export function shuffledIndices(n: number, seed: string, avoid?: number[]): number[] {
  const base = Array.from({ length: n }, (_, i) => i);
  if (n < 2) return base;
  let attempt = 0;
  let res = seededShuffle(base, seed);
  const same = (a: number[], b: number[]) => a.every((x, i) => x === b[i]);
  while (attempt < 10 && (same(res, base) || (avoid && same(res, avoid)))) {
    attempt++;
    res = seededShuffle(base, seed + attempt);
  }
  return res;
}
