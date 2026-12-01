import { Dna, Factory, Grid3x3, Layers, Link2, Split, type LucideIcon } from 'lucide-react';
import type { Stats } from '../lib/stats';

export const TOPIC_ICONS: Record<string, LucideIcon> = {
  dna: Dna,
  factory: Factory,
  split: Split,
  layers: Layers,
  grid: Grid3x3,
  link: Link2
};

export function ProgressBar({ s }: { s: Stats }) {
  const w = (n: number) => `${s.total ? (n / s.total) * 100 : 0}%`;
  return (
    <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={s.total} aria-valuenow={s.correct} aria-label={`${s.correct} von ${s.total} richtig`}>
      <span className="ok" style={{ width: w(s.correct) }} />
      <span className="part" style={{ width: w(s.partial) }} />
      <span className="bad" style={{ width: w(s.wrong) }} />
    </div>
  );
}

export function Legend() {
  return (
    <div className="legend">
      <span>
        <i className="dot" style={{ background: 'var(--ok)' }} />
        richtig
      </span>
      <span>
        <i className="dot" style={{ background: 'var(--warn)' }} />
        teilweise
      </span>
      <span>
        <i className="dot" style={{ background: 'var(--bad)' }} />
        falsch
      </span>
      <span>
        <i className="dot" style={{ background: 'var(--line)' }} />
        offen
      </span>
    </div>
  );
}

export function Ring({ value, size = 92, stroke = 9, color = '#fff', track = 'rgba(255,255,255,0.25)', label }: { value: number; size?: number; stroke?: number; color?: string; track?: string; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `${Math.round(value * 100)} Prozent`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill={color} fontWeight={800} fontSize={size * 0.22}>
        {Math.round(value * 100)}%
      </text>
    </svg>
  );
}
