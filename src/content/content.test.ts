import { describe, expect, it } from 'vitest';
import { QUESTIONS, _ALL_SOLUTIONS_FOR_TESTS as SOL } from './index';
import { SUBTOPIC_INDEX, TOPICS } from './topics';
import { SCRIPTS } from './sources';
import type { GapSolution, McSolution, OrderSolution, PairSolution, FreitextSolution } from './types';
import { gradeGaps, gradeMc, gradeOrder, gradePairs } from '../lib/grading';

const isPerm = (arr: number[], n: number) => arr.length === n && [...arr].sort((a, b) => a - b).every((x, i) => x === i);

describe('Inhalte – Integrität', () => {
  it('IDs sind eindeutig', () => {
    const ids = QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('jede Aufgabe hat eine Lösung und jede Lösung eine Aufgabe', () => {
    for (const q of QUESTIONS) expect(SOL[q.id], q.id).toBeDefined();
    const qIds = new Set(QUESTIONS.map((q) => q.id));
    for (const id of Object.keys(SOL)) expect(qIds.has(id), `Lösung ohne Aufgabe: ${id}`).toBe(true);
  });

  it('jede Aufgabe gehört zu einem existierenden Unterthema; jedes Unterthema hat Aufgaben', () => {
    for (const q of QUESTIONS) expect(SUBTOPIC_INDEX[q.topic], `${q.id} → ${q.topic}`).toBeDefined();
    for (const t of TOPICS) for (const s of t.subtopics) expect(QUESTIONS.some((q) => q.topic === s.id), s.id).toBe(true);
  });

  it('Quellenangaben verweisen auf existierende Skriptseiten', () => {
    for (const q of QUESTIONS) {
      for (const ref of [q.source, ...(q.source.also ?? [])]) {
        const script = SCRIPTS[ref.script];
        expect(script, q.id).toBeDefined();
        expect(ref.pages.length, q.id).toBeGreaterThan(0);
        for (const p of ref.pages) {
          expect(p, q.id).toBeGreaterThanOrEqual(1);
          expect(p, `${q.id} Seite ${p}`).toBeLessThanOrEqual(script.pages);
        }
        expect(ref.section.length, q.id).toBeGreaterThan(2);
        expect(/Skript \d/.test(ref.section), `${q.id}: Skriptnummer gehört nicht in den Abschnitt`).toBe(false);
      }
    }
  });

  it('Aufgaben und Lösungen passen strukturell zusammen', () => {
    for (const q of QUESTIONS) {
      const s = SOL[q.id];
      expect(s.explanation.length, q.id).toBeGreaterThan(10);
      switch (q.type) {
        case 'mc': {
          const m = s as McSolution;
          expect(m.correct.length, q.id).toBeGreaterThan(0);
          for (const c of m.correct) expect(c, q.id).toBeLessThan(q.options.length);
          if (!q.multi) expect(m.correct.length, `${q.id} single`).toBe(1);
          expect(gradeMc(m.correct, m, q.options.length).verdict).toBe('correct');
          break;
        }
        case 'fall': {
          if (q.mode === 'mc') {
            const m = s as McSolution;
            expect(q.options?.length, q.id).toBeGreaterThan(1);
            for (const c of m.correct) expect(c, q.id).toBeLessThan(q.options!.length);
            if (!q.multi) expect(m.correct.length, `${q.id} single`).toBe(1);
          } else {
            expect((s as FreitextSolution).model.length, q.id).toBeGreaterThan(10);
          }
          break;
        }
        case 'freitext': {
          const f = s as FreitextSolution;
          expect(f.model.length, q.id).toBeGreaterThan(10);
          expect(f.keyPoints.length, q.id).toBeGreaterThan(0);
          break;
        }
        case 'zuordnen': {
          const p = s as PairSolution;
          expect(q.left.length, q.id).toBe(q.right.length);
          expect(isPerm(p.pairs, q.left.length), `${q.id} pairs`).toBe(true);
          expect(gradePairs(p.pairs, p).verdict).toBe('correct');
          break;
        }
        case 'zusammenhang': {
          const p = s as PairSolution;
          expect(q.causes.length, q.id).toBe(q.effects.length);
          expect(isPerm(p.pairs, q.causes.length), `${q.id} pairs`).toBe(true);
          break;
        }
        case 'beschriften': {
          const p = s as PairSolution;
          expect(p.pairs.length, q.id).toBe(q.markers);
          expect(new Set(p.pairs).size, q.id).toBe(q.markers);
          for (const i of p.pairs) expect(i, q.id).toBeLessThan(q.labels.length);
          break;
        }
        case 'reihenfolge': {
          const o = s as OrderSolution;
          expect(isPerm(o.order, q.items.length), `${q.id} order`).toBe(true);
          expect(gradeOrder(o.order, o).verdict).toBe('correct');
          break;
        }
        case 'lueckentext': {
          const g = s as GapSolution;
          const gaps = [...q.text.matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1]));
          expect(gaps.length, q.id).toBe(g.gaps.length);
          gaps.forEach((n, i) => expect(n, q.id).toBe(i));
          for (const acc of g.gaps) expect(acc.length, q.id).toBeGreaterThan(0);
          if (q.bank) for (const acc of g.gaps) expect(q.bank.includes(acc[0]), `${q.id}: „${acc[0]}“ fehlt in Wortbank`).toBe(true);
          expect(gradeGaps(g.gaps.map((a) => a[0]), g, q.mono).verdict, q.id).toBe('correct');
          break;
        }
      }
    }
  });

  it('Lösungen von Mehrfachauswahl-Fragen sind nicht trivial (nicht alle Optionen richtig)', () => {
    for (const q of QUESTIONS) {
      if (q.type === 'mc') expect((SOL[q.id] as McSolution).correct.length, q.id).toBeLessThan(q.options.length);
    }
  });

  it('keine ausgeschlossenen Inhalte (durchgestrichen / laut Rücksprache nicht relevant)', () => {
    const banned = [/G1-Phase/i, /G2-Phase/i, /S-Phase/i, /Checkpoint/i, /p53/i, /Initiation, Elongation und Termination den Phasen/i, /Spleiß/i, /Poly-A/i, /5′-Cap/i, /Chaperon/i, /tRNA-Synthetase bel/i, /A-Stelle/i, /P-Stelle/i, /E-Stelle/i, /Parenchym/i, /Stroma/i, /Interstitium/i];
    for (const q of QUESTIONS) {
      const text = JSON.stringify(q);
      for (const b of banned) expect(b.test(text), `${q.id} enthält ${b}`).toBe(false);
    }
  });
});

describe('Code-Sonne – nachgerechnete Lösungen', () => {
  const T: Record<string, string> = {};
  const b = 'UCAG';
  const aa = 'Phe Phe Leu Leu Ser Ser Ser Ser Tyr Tyr Stopp Stopp Cys Cys Stopp Trp Leu Leu Leu Leu Pro Pro Pro Pro His His Gln Gln Arg Arg Arg Arg Ile Ile Ile Met Thr Thr Thr Thr Asn Asn Lys Lys Ser Ser Arg Arg Val Val Val Val Ala Ala Ala Ala Asp Asp Glu Glu Gly Gly Gly Gly'.split(' ');
  let i = 0;
  for (const x of b) for (const y of b) for (const z of b) T[x + y + z] = aa[i++];
  const translate = (m: string) => {
    const start = m.indexOf('AUG');
    const out: string[] = [];
    for (let k = start; k + 3 <= m.length; k += 3) {
      const a = T[m.slice(k, k + 3)];
      if (a === 'Stopp') break;
      out.push(a);
    }
    return out.join('-');
  };
  const comp: Record<string, string> = { A: 'U', T: 'A', G: 'C', C: 'G' };
  const tx = (dna3to5: string) => [...dna3to5].map((c) => comp[c]).join('');
  const gap = (id: string, n: number) => (SOL[id] as GapSolution).gaps[n][0];

  it('pbs-x3 (Aufgabe 10)', () => {
    const m = tx('CTTAAGAGCCACGAGACT');
    expect(gap('pbs-x3', 0)).toBe(m);
    expect(gap('pbs-x3', 1)).toBe(translate('AUG' + m).replace(/^Met-/, ''));
  });
  it('pbs-x4 (Aufgaben 12/13)', () => {
    const m = tx('TACGTGAGAACGCGGTCGCCTTTGGTACAGATT');
    expect(gap('pbs-x4', 0)).toBe(m);
    expect(gap('pbs-x4', 1)).toBe(translate(m));
  });
  it('pbs-x5 (Aufgabe 16)', () => {
    expect(gap('pbs-x5', 0)).toBe(translate('UUAGAUGAGCGACGAACCCCUAAAAUUUACCUAGUAGUAGCCGAA'));
  });
  it('pbs-x6 (Aufgabe 17)', () => {
    const m = tx('CTGGCTACTGACCCGCTTCTTCTATC');
    expect(gap('pbs-x6', 0)).toBe(m);
    expect(gap('pbs-x6', 1)).toBe(translate(m));
  });
  it('pbs-x7 (Aufgabe 15)', () => {
    const m = tx('GCACTCGAA').split('').reverse().join('');
    expect(gap('pbs-x7', 0)).toBe(m);
    expect(gap('pbs-x7', 2)).toBe(translate('AUG' + m).replace(/^Met-/, ''));
  });
  it('pbs-x1, pbs-x2', () => {
    expect(gap('pbs-x1', 0)).toBe(translate('AUGGGCAAAUGGUAG'));
    expect(gap('pbs-x2', 0)).toBe(translate('AUGUAUCUUAUUGUUUGA'));
  });
  it('pbs-c7 Leucin-Codons', () => {
    expect(['CUU', 'CUA', 'UUG'].every((c) => T[c] === 'Leu')).toBe(true);
    expect(T.AUU).toBe('Ile');
    expect(T.UCU).toBe('Ser');
  });
});
