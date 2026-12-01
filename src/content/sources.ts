import type { SourceRef } from './types';

/** Die vier Skripte (Arbeitsblätter) – einzige fachliche Grundlage. */
export const SCRIPTS: Record<number, { title: string; chapter: string; pages: number }> = {
  1: { title: 'Epithelgewebe', chapter: 'II. Histologie – 1.', pages: 12 },
  2: { title: 'DNS-Struktur', chapter: 'I. Zytologie – 2.', pages: 11 },
  3: { title: 'Proteinbiosynthese', chapter: 'I. Zytologie – 3.', pages: 17 },
  4: { title: 'Zellteilung und Apoptose', chapter: 'I. Zytologie – 4.', pages: 1 }
};

/** Kurzschreibweise für Quellenangaben in den Aufgabendateien. */
export function src(script: SourceRef['script'], section: string, ...pages: number[]): SourceRef {
  return { script, section, pages };
}

/** Quelle mit weiteren Fundstellen in anderen Skripten. */
export function multi(main: SourceRef, ...also: SourceRef[]): SourceRef {
  return { ...main, also };
}

function one(s: SourceRef): string {
  const p = s.pages.length > 1 ? `S. ${s.pages.join(', ')}` : `S. ${s.pages[0]}`;
  return `Skript ${s.script} (${SCRIPTS[s.script].title}) · ${s.section} · ${p}`;
}

export function formatSource(s: SourceRef): string {
  return [one(s), ...(s.also ?? []).map(one)].join(' + ');
}

export const LICENSE_NOTE =
  'Fachliche Inhalte beruhen auf den Arbeitsblättern „Anatomie, Physiologie, Pathologie – APP – 1. Jahr“ (bereitgestellt von ZIM über MNWeG), lizenziert unter CC BY-SA. Aufgaben, Texte und Grafiken dieser App sind daraus abgeleitet und stehen ebenfalls unter CC BY-SA.';
