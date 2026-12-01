import { Check, X } from 'lucide-react';
import { useMemo } from 'react';
import { shuffledIndices } from '../../lib/grading';
import type { McSolution } from '../../content/types';

interface Props {
  options: string[];
  multi: boolean;
  seed: string;
  value: number[];
  onChange: (v: number[]) => void;
  solution?: McSolution; // gesetzt = ausgewertet
}

export function McInput({ options, multi, seed, value, onChange, solution }: Props) {
  const order = useMemo(() => shuffledIndices(options.length, seed), [options.length, seed]);
  const checked = !!solution;

  const toggle = (i: number) => {
    if (checked) return;
    if (multi) onChange(value.includes(i) ? value.filter((x) => x !== i) : [...value, i]);
    else onChange([i]);
  };

  return (
    <div className="opts" role={multi ? 'group' : 'radiogroup'}>
      {multi && !checked && <p className="small muted" style={{ margin: '0 0 2px' }}>Mehrere Antworten können richtig sein.</p>}
      {order.map((i) => {
        const sel = value.includes(i);
        const isRight = solution?.correct.includes(i);
        let cls = 'opt' + (multi ? '' : ' radio');
        let hint = '';
        if (checked) {
          if (sel && isRight) cls += ' right';
          else if (sel && !isRight) {
            cls += ' wrong';
            hint = 'falsch gewählt';
          } else if (!sel && isRight) {
            cls += ' missed';
            hint = 'wäre richtig gewesen';
          }
        } else if (sel) cls += ' sel';
        return (
          <button
            key={i}
            type="button"
            className={cls}
            onClick={() => toggle(i)}
            disabled={checked}
            role={multi ? 'checkbox' : 'radio'}
            aria-checked={sel}
          >
            <span className="mark" aria-hidden>
              {checked ? (isRight ? <Check size={15} strokeWidth={3} /> : sel ? <X size={15} strokeWidth={3} /> : null) : sel ? <Check size={15} strokeWidth={3} /> : null}
            </span>
            <span>
              {options[i]}
              {hint && (
                <span className="hint" style={{ color: hint.startsWith('falsch') ? 'var(--bad)' : 'var(--ok)' }}>
                  {hint}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
