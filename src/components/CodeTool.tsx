import { useState } from 'react';
import { AA_NAMES, BASES, CODE } from '../lib/code';

/** Interaktive Code-Sonne (gezeichnet aus der Codetabelle) */
export function CodeSun({ highlight }: { highlight?: string }) {
  const cx = 200;
  const cy = 200;
  const r1 = 46;
  const r2 = 92;
  const r3 = 132;
  const r4 = 196;
  const colors: Record<string, string> = { U: '#8fd3a8', C: '#f6e08a', A: '#f4a6c0', G: '#9ccbf2' };
  const polar = (r: number, a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const sector = (ri: number, ro: number, a0: number, a1: number) => {
    const [x0, y0] = polar(ro, a0);
    const [x1, y1] = polar(ro, a1);
    const [x2, y2] = polar(ri, a1);
    const [x3, y3] = polar(ri, a0);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return `M${x0} ${y0} A${ro} ${ro} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${ri} ${ri} 0 ${large} 0 ${x3} ${y3} Z`;
  };
  const els: JSX.Element[] = [];
  const full = Math.PI * 2;
  BASES.forEach((a, i) => {
    const a0 = (i / 4) * full;
    const a1 = ((i + 1) / 4) * full;
    const hl1 = highlight?.[0] === a;
    els.push(<path key={a} d={sector(0.01, r1, a0, a1)} fill={colors[a]} stroke="var(--bg-elev)" strokeWidth={hl1 ? 0 : 2} opacity={highlight && !hl1 ? 0.45 : 1} />);
    const [tx, ty] = polar(r1 * 0.55, (a0 + a1) / 2);
    els.push(
      <text key={a + 't'} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontWeight={800} fontSize={22} fill="#13201d">
        {a}
      </text>
    );
    BASES.forEach((b, j) => {
      const b0 = a0 + (j / 4) * (a1 - a0);
      const b1 = a0 + ((j + 1) / 4) * (a1 - a0);
      const hl2 = hl1 && highlight?.[1] === b;
      els.push(<path key={a + b} d={sector(r1, r2, b0, b1)} fill={colors[b]} stroke="var(--bg-elev)" strokeWidth={1.5} opacity={highlight && !hl2 ? 0.45 : 1} />);
      const [ux, uy] = polar((r1 + r2) / 2, (b0 + b1) / 2);
      els.push(
        <text key={a + b + 't'} x={ux} y={uy} textAnchor="middle" dominantBaseline="central" fontWeight={800} fontSize={15} fill="#13201d">
          {b}
        </text>
      );
      BASES.forEach((c, k) => {
        const c0 = b0 + (k / 4) * (b1 - b0);
        const c1 = b0 + ((k + 1) / 4) * (b1 - b0);
        const codon = a + b + c;
        const hl3 = highlight === codon;
        els.push(<path key={codon} d={sector(r2, r3, c0, c1)} fill={colors[c]} stroke="var(--bg-elev)" strokeWidth={1} opacity={highlight && !hl3 ? 0.45 : 1} />);
        const [vx, vy] = polar((r2 + r3) / 2, (c0 + c1) / 2);
        els.push(
          <text key={codon + 't'} x={vx} y={vy} textAnchor="middle" dominantBaseline="central" fontWeight={700} fontSize={9} fill="#13201d">
            {c}
          </text>
        );
      });
      // Aminosäure-Beschriftung: zusammenhängende gleiche Aminosäuren gruppieren
      let k = 0;
      while (k < 4) {
        const aa = CODE[a + b + BASES[k]];
        let e = k;
        while (e + 1 < 4 && CODE[a + b + BASES[e + 1]] === aa) e++;
        const s0 = b0 + (k / 4) * (b1 - b0);
        const s1 = b0 + ((e + 1) / 4) * (b1 - b0);
        const isHl = highlight && highlight.slice(0, 2) === a + b && CODE[highlight] === aa;
        els.push(
          <path
            key={a + b + k + 'aa'}
            d={sector(r3, r4, s0, s1)}
            fill={isHl ? 'var(--primary-soft)' : 'var(--bg-elev)'}
            stroke="var(--line)"
            strokeWidth={1}
          />
        );
        const mid = (s0 + s1) / 2;
        const [lx, ly] = polar((r3 + r4) / 2 + 4, mid);
        let deg = (mid * 180) / Math.PI;
        let rot = deg - 90;
        if (deg > 180) rot = deg + 90;
        els.push(
          <text
            key={a + b + k + 'aat'}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={12}
            fontWeight={isHl ? 800 : 600}
            fill={aa === 'Stopp' ? 'var(--bad)' : aa === 'Met' ? 'var(--ok)' : 'var(--text)'}
            transform={`rotate(${rot} ${lx} ${ly})`}
          >
            {aa === 'Stopp' ? '■ Stopp' : aa === 'Met' ? '▶ Met' : aa}
          </text>
        );
        deg = 0;
        k = e + 1;
      }
    });
  });
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Code-Sonne: von innen (5′) nach außen (3′) lesen" style={{ width: '100%', height: 'auto' }}>
      {els}
      <circle cx={cx} cy={cy} r={6} fill="var(--bg-elev)" />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize={7} fontWeight={700} fill="var(--text)">
        5′
      </text>
    </svg>
  );
}

export function CodonFinder() {
  const [c, setC] = useState(['A', 'U', 'G']);
  const codon = c.join('');
  const aa = CODE[codon];
  const set = (pos: number, b: string) => {
    const n = c.slice();
    n[pos] = b;
    setC(n);
  };
  return (
    <div>
      <div className="codon-picker">
        {['1. Base (innen, 5′)', '2. Base', '3. Base (außen, 3′)'].map((lab, pos) => (
          <div className="col" key={pos}>
            <small>{lab}</small>
            {BASES.map((b) => (
              <button key={b} type="button" className={'base-btn' + (c[pos] === b ? ' on' : '')} onClick={() => set(pos, b)} aria-pressed={c[pos] === b}>
                {b}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="codon-result" aria-live="polite">
        <b>{codon}</b>
        <div style={{ fontWeight: 700, marginTop: 4 }}>
          {aa === 'Stopp' ? 'Stoppcodon' : `${aa} – ${AA_NAMES[aa]}`}
          {codon === 'AUG' && ' · Startcodon'}
        </div>
      </div>
      <div className="sun-wrap" style={{ marginTop: 14 }}>
        <CodeSun highlight={codon} />
      </div>
    </div>
  );
}

export function CodeTable() {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="code-table">
        <thead>
          <tr>
            <th>1.</th>
            {BASES.map((b) => (
              <th key={b}>2. = {b}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {BASES.map((a) => (
            <tr key={a}>
              <th>{a}</th>
              {BASES.map((b) => (
                <td key={b}>
                  {BASES.map((c) => {
                    const aa = CODE[a + b + c];
                    return (
                      <div key={c} className={aa === 'Stopp' ? 'stop' : a + b + c === 'AUG' ? 'start' : ''}>
                        {a + b + c} {aa}
                      </div>
                    );
                  })}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
