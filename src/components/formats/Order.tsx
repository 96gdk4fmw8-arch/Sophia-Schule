import { ArrowDown, ArrowUp, Check, X } from 'lucide-react';
import { useState } from 'react';
import type { OrderSolution } from '../../content/types';

interface Props {
  items: string[];
  value: number[]; // aktuelle Anordnung (Indizes in items)
  onChange: (v: number[]) => void;
  solution?: OrderSolution;
  topLabel?: string;
  bottomLabel?: string;
}

export function OrderInput({ items, value, onChange, solution, topLabel, bottomLabel }: Props) {
  const checked = !!solution;
  const [flash, setFlash] = useState<number | null>(null);

  const move = (pos: number, dir: -1 | 1) => {
    const t = pos + dir;
    if (t < 0 || t >= value.length) return;
    const next = value.slice();
    [next[pos], next[t]] = [next[t], next[pos]];
    onChange(next);
    setFlash(next[t]);
    window.setTimeout(() => setFlash(null), 350);
  };

  return (
    <div>
      <div className="order-label">↑ {topLabel ?? 'zuerst'}</div>
      {value.map((idx, pos) => {
        const ok = checked && solution!.order[pos] === idx;
        const cls = 'order-item' + (checked ? (ok ? ' right' : ' wrong') : flash === idx ? ' flash' : '');
        return (
          <div className={cls} key={idx}>
            <span className="num">{pos + 1}</span>
            <span className="txt">
              {items[idx]}
              {checked && !ok && (
                <span className="correction" style={{ display: 'block', marginTop: 4 }}>
                  Richtig an Position {pos + 1}: {items[solution!.order[pos]]}
                </span>
              )}
            </span>
            {checked ? (
              ok ? <Check size={20} color="var(--ok)" /> : <X size={20} color="var(--bad)" />
            ) : (
              <span className="arrows">
                <button type="button" onClick={() => move(pos, -1)} disabled={pos === 0} aria-label={`${items[idx]} nach oben`}>
                  <ArrowUp size={18} />
                </button>
                <button type="button" onClick={() => move(pos, 1)} disabled={pos === value.length - 1} aria-label={`${items[idx]} nach unten`}>
                  <ArrowDown size={18} />
                </button>
              </span>
            )}
          </div>
        );
      })}
      <div className="order-label" style={{ marginTop: 8 }}>↓ {bottomLabel ?? 'zuletzt'}</div>
    </div>
  );
}
