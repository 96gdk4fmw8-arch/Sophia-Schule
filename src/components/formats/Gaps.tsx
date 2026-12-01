import { Fragment, useMemo } from 'react';
import { seededShuffle } from '../../lib/grading';
import type { GapSolution } from '../../content/types';

interface Props {
  text: string;
  bank?: string[];
  mono?: boolean;
  seed: string;
  value: string[];
  onChange: (v: string[]) => void;
  solution?: GapSolution;
  parts?: boolean[];
}

export function GapsInput({ text, bank, mono, seed, value, onChange, solution, parts }: Props) {
  const tokens = useMemo(() => text.split(/(\{\d+\})/g), [text]);
  const shuffledBank = useMemo(() => (bank ? seededShuffle(bank, seed + ':bank') : undefined), [bank, seed]);
  const checked = !!solution;

  const set = (i: number, v: string) => {
    const next = value.slice();
    next[i] = v;
    onChange(next);
  };

  return (
    <div className={'gaptext' + (mono ? ' mono' : '')}>
      {tokens.map((t, k) => {
        const m = t.match(/^\{(\d+)\}$/);
        if (!m) return <Fragment key={k}>{t}</Fragment>;
        const i = Number(m[1]);
        const state = checked ? (parts?.[i] ? ' right' : ' wrong') : '';
        const fix = checked && !parts?.[i] ? solution!.gaps[i][0] : null;
        const label = `Lücke ${i + 1}`;
        if (shuffledBank) {
          return (
            <Fragment key={k}>
              <select className={'gap' + state} value={value[i] ?? ''} onChange={(e) => set(i, e.target.value)} disabled={checked} aria-label={label}>
                <option value="">— wählen —</option>
                {shuffledBank.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              {fix && <span className="gap-fix">→ {fix}</span>}
            </Fragment>
          );
        }
        return (
          <Fragment key={k}>
            <input
              className={'gap' + state + (mono ? ' mono' : '')}
              value={value[i] ?? ''}
              onChange={(e) => set(i, e.target.value)}
              disabled={checked}
              aria-label={label}
              autoCapitalize={mono ? 'characters' : 'off'}
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              inputMode="text"
              size={mono ? undefined : Math.max(8, (value[i] ?? '').length + 2)}
            />
            {fix && <span className={'gap-fix' + (mono ? ' block' : '')}>→ {fix}</span>}
          </Fragment>
        );
      })}
    </div>
  );
}
