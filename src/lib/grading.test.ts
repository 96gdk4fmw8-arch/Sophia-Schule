import { describe, expect, it } from 'vitest';
import { gradeGaps, gradeMc, gradeOrder, gradePairs, normalize, normalizeSequence, shuffledIndices } from './grading';

describe('Bewertung', () => {
  it('Multiple Choice: nur vollständig richtig zählt', () => {
    const sol = { correct: [1, 3], explanation: '' };
    expect(gradeMc([1, 3], sol, 4).verdict).toBe('correct');
    expect(gradeMc([3, 1], sol, 4).verdict).toBe('correct');
    expect(gradeMc([1], sol, 4).verdict).toBe('wrong');
    expect(gradeMc([1, 2, 3], sol, 4).verdict).toBe('wrong');
  });

  it('Zuordnung: Teilpunkte', () => {
    const sol = { pairs: [2, 0, 1, 3], explanation: '' };
    expect(gradePairs([2, 0, 1, 3], sol).verdict).toBe('correct');
    expect(gradePairs([2, 0, 3, 1], sol).verdict).toBe('partial');
    expect(gradePairs([0, 1, 2, -1], sol).verdict).toBe('wrong');
  });

  it('Reihenfolge', () => {
    const sol = { order: [2, 0, 1], explanation: '' };
    expect(gradeOrder([2, 0, 1], sol).verdict).toBe('correct');
    expect(gradeOrder([0, 1, 2], sol).verdict).toBe('wrong');
  });

  it('Lückentext: tolerant bei Groß-/Kleinschreibung, Bindestrichen, ß', () => {
    const sol = { gaps: [['Blut- und Lymphgefäße'], ['Gewebehomöostase']], explanation: '' };
    expect(gradeGaps(['blut und lymphgefässe', 'gewebehomöostase'], sol).verdict).toBe('correct');
    expect(gradeGaps(['', 'Gewebehomöostase'], sol).verdict).toBe('partial');
  });

  it('Sequenzen: 5′/3′-Angaben, Leerzeichen und Kleinschreibung werden ignoriert', () => {
    expect(normalizeSequence("5'-gaa uuc ucg-3'")).toBe('GAAUUCUCG');
    expect(normalizeSequence('5′- GAA UUC UCG – 3′')).toBe('GAAUUCUCG');
    expect(normalizeSequence('Met – Tyr – Leu')).toBe('METTYRLEU');
    const sol = { gaps: [['Met-Tyr-Leu-Ile-Val', 'Met-Tyr-Leu-Ile-Val-Stopp']], explanation: '' };
    expect(gradeGaps(['Met Tyr Leu Ile Val Stopp'], sol, true).verdict).toBe('correct');
    expect(gradeGaps(['met-tyr-leu-ile-val'], sol, true).verdict).toBe('correct');
    expect(gradeGaps(['Met-Tyr-Leu-Val'], sol, true).verdict).toBe('wrong');
  });

  it('normalize entfernt Satzzeichen', () => {
    expect(normalize(' Zell-Kern. ')).toBe('zellkern');
  });

  it('Mischen erzeugt nie die Lösungsreihenfolge', () => {
    for (let i = 0; i < 200; i++) {
      const r = shuffledIndices(3, 'seed' + i, [2, 0, 1]);
      expect(r.join()).not.toBe('0,1,2');
      expect(r.join()).not.toBe('2,0,1');
    }
  });
});
