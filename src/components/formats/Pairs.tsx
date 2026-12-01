import { Check, ChevronDown, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { shuffledIndices } from '../../lib/grading';
import type { PairSolution } from '../../content/types';

interface Props {
  /** linke Elemente (Begriffe / Ursachen / Markierungen) */
  left: string[];
  /** auswählbare Elemente */
  right: string[];
  seed: string;
  value: number[];
  onChange: (v: number[]) => void;
  solution?: PairSolution;
  leftLabel?: string;
  rightLabel?: string;
  /** Darstellung der linken Seite als Nummern-Markierung (Bild beschriften) */
  numbered?: boolean;
  arrow?: boolean;
}

export function PairsInput({ left, right, seed, value, onChange, solution, rightLabel, numbered, arrow }: Props) {
  const order = useMemo(() => shuffledIndices(right.length, seed + ':r'), [right.length, seed]);
  const [open, setOpen] = useState<number | null>(null);
  const checked = !!solution;

  const choose = (rightIdx: number) => {
    if (open === null) return;
    const next = value.slice();
    // Ein Element darf nur einmal vergeben werden → ggf. beim anderen entfernen
    const prev = next.indexOf(rightIdx);
    if (prev !== -1 && prev !== open) next[prev] = -1;
    next[open] = rightIdx;
    onChange(next);
    setOpen(null);
  };

  return (
    <div>
      {left.map((l, i) => {
        const v = value[i] ?? -1;
        const ok = checked && solution!.pairs[i] === v;
        const cls = 'pick' + (checked ? (ok ? ' right' : ' wrong') : v >= 0 ? ' filled' : '');
        return (
          <div className="pair" key={i}>
            <div className="lhs">
              {numbered ? <span className="num">{i + 1}</span> : null}
              <span>{numbered ? `Markierung ${i + 1}` : l}</span>
            </div>
            <button type="button" className={cls} onClick={() => !checked && setOpen(i)} disabled={checked} aria-label={`Zuordnung für ${numbered ? `Markierung ${i + 1}` : l} wählen`}>
              {arrow && <span style={{ flex: 'none' }}>→</span>}
              <span>{v >= 0 ? right[v] : `${rightLabel ?? 'Passendes'} wählen …`}</span>
              {checked ? ok ? <Check size={18} color="var(--ok)" /> : <X size={18} color="var(--bad)" /> : <ChevronDown size={18} />}
            </button>
            {checked && !ok && <div className="correction">Richtig: {right[solution!.pairs[i]]}</div>}
          </div>
        );
      })}

      {open !== null && (
        <>
          <div className="sheet-back" onClick={() => setOpen(null)} />
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Auswahl">
            <div className="grab" />
            <h3>{numbered ? `Markierung ${open + 1}` : left[open]}</h3>
            <p className="small muted" style={{ margin: '0 0 4px' }}>
              {rightLabel ? `${rightLabel} auswählen:` : 'Passendes auswählen:'}
            </p>
            {order.map((ri) => {
              const usedBy = value.indexOf(ri);
              const sel = value[open] === ri;
              return (
                <button key={ri} type="button" className={'opt' + (sel ? ' sel' : '')} onClick={() => choose(ri)}>
                  <span>
                    {right[ri]}
                    {usedBy !== -1 && usedBy !== open && <span className="used">bereits vergeben an: {numbered ? `Markierung ${usedBy + 1}` : left[usedBy]}</span>}
                  </span>
                </button>
              );
            })}
            {value[open] >= 0 && (
              <button
                type="button"
                className="btn ghost block"
                style={{ marginTop: 12 }}
                onClick={() => {
                  const next = value.slice();
                  next[open] = -1;
                  onChange(next);
                  setOpen(null);
                }}
              >
                Auswahl entfernen
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
