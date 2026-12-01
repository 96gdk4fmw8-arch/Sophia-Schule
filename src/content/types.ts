/**
 * Datenmodell der Lernplattform.
 * Aufgaben (questions), Lösungen (solutions) und Quellen (sources) liegen in getrennten Dateien.
 */

export type Difficulty = 1 | 2 | 3; // 1 = leicht, 2 = mittel, 3 = schwer

export type QuestionType =
  | 'mc'
  | 'freitext'
  | 'zuordnen'
  | 'reihenfolge'
  | 'lueckentext'
  | 'zusammenhang'
  | 'beschriften'
  | 'fall';

/** Verweis auf eine Stelle im Skript. */
export interface SourceRef {
  script: 1 | 2 | 3 | 4;
  /** Kapitel- oder Abschnittsbezeichnung, so wie sie im Skript steht */
  section: string;
  /** Seitenzahl(en) laut Fußzeile „Seite x/y“ des Arbeitsblatts */
  pages: number[];
  /** weitere Fundstellen in anderen Skripten (Transferaufgaben) */
  also?: SourceRef[];
}

interface BaseQuestion {
  id: string;
  topic: string; // Unterthema-ID (siehe topics.ts)
  type: QuestionType;
  difficulty: Difficulty;
  prompt: string;
  source: SourceRef;
  /** Im Skript als prüfungswichtig markiert („SchA“ / „!“) */
  important?: boolean;
  /** Verbindet Inhalte mehrerer Kapitel/Skripte */
  transfer?: boolean;
  /** Hilfsmittel (Code-Sonne) darf geöffnet werden */
  tool?: 'code';
}

export interface McQuestion extends BaseQuestion {
  type: 'mc';
  multi: boolean;
  options: string[];
}

export interface FreitextQuestion extends BaseQuestion {
  type: 'freitext';
  placeholder?: string;
}

export interface ZuordnenQuestion extends BaseQuestion {
  type: 'zuordnen';
  /** linke Spalte (Begriffe) */
  left: string[];
  /** rechte Spalte (Beschreibungen) – Reihenfolge wird in der App gemischt */
  right: string[];
  leftLabel?: string;
  rightLabel?: string;
}

export interface ReihenfolgeQuestion extends BaseQuestion {
  type: 'reihenfolge';
  /** Elemente in beliebiger (nicht korrekter) Reihenfolge; App mischt zusätzlich */
  items: string[];
  topLabel?: string;
  bottomLabel?: string;
}

export interface LueckentextQuestion extends BaseQuestion {
  type: 'lueckentext';
  /** Text mit Platzhaltern {0}, {1}, … */
  text: string;
  /** Wortbank (wenn vorhanden: Auswahl statt Eingabe) */
  bank?: string[];
  /** Eingabe in Großbuchstaben/Monospace (z. B. Basensequenzen) */
  mono?: boolean;
}

export interface ZusammenhangQuestion extends BaseQuestion {
  type: 'zusammenhang';
  causes: string[];
  effects: string[];
  causeLabel?: string;
  effectLabel?: string;
}

export interface BeschriftenQuestion extends BaseQuestion {
  type: 'beschriften';
  figure: string; // ID der SVG-Abbildung
  /** Anzahl der nummerierten Markierungen in der Abbildung */
  markers: number;
  /** Begriffe, die zugeordnet werden (inkl. Ablenker) */
  labels: string[];
}

export interface FallQuestion extends BaseQuestion {
  type: 'fall';
  scenario: string;
  mode: 'mc' | 'freitext';
  multi?: boolean;
  options?: string[];
}

export type Question =
  | McQuestion
  | FreitextQuestion
  | ZuordnenQuestion
  | ReihenfolgeQuestion
  | LueckentextQuestion
  | ZusammenhangQuestion
  | BeschriftenQuestion
  | FallQuestion;

/* ---------- Lösungen ---------- */

export interface SolutionBase {
  /** Verständliche Erklärung, wird nach dem Prüfen angezeigt */
  explanation: string;
  /** Fachlicher Zusammenhang zu anderen Themen (optional) */
  context?: string;
}

export interface McSolution extends SolutionBase {
  correct: number[];
}
export interface FreitextSolution extends SolutionBase {
  model: string;
  keyPoints: string[];
}
export interface PairSolution extends SolutionBase {
  /** pairs[i] = Index in right/effects/labels, der zu left[i]/causes[i]/Markierung i+1 gehört */
  pairs: number[];
}
export interface OrderSolution extends SolutionBase {
  /** korrekte Reihenfolge als Indizes in items */
  order: number[];
}
export interface GapSolution extends SolutionBase {
  /** je Lücke die akzeptierten Antworten (erste = Musterantwort) */
  gaps: string[][];
}
export type Solution =
  | McSolution
  | FreitextSolution
  | PairSolution
  | OrderSolution
  | GapSolution;

export type SolutionMap = Record<string, Solution>;

/* ---------- Themen ---------- */

export interface Subtopic {
  id: string;
  title: string;
  short?: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  scripts: number[];
  color: string;
  icon: string;
  subtopics: Subtopic[];
}
