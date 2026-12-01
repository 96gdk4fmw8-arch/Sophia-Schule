/**
 * Eigene, schematische SVG-Abbildungen (nach den Inhalten der Skripte gezeichnet).
 * Nummerierte Markierungen werden in den Beschriftungsaufgaben verwendet.
 * Wichtig: Die Grafiken enthalten keine Beschriftungen, die die Lösung verraten.
 */
import type { ReactElement } from 'react';

function M({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className="fig-num" aria-label={`Markierung ${n}`}>
      <circle cx={x} cy={y} r={12} />
      <text x={x} y={y + 0.5} textAnchor="middle" dominantBaseline="central">
        {n}
      </text>
    </g>
  );
}

function L({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line className="fig-line" x1={x1} y1={y1} x2={x2} y2={y2} />;
}

/* ---------- Chromosom (zwei Chromatiden) ---------- */
function Chromosom() {
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label="Schema eines verdoppelten Chromosoms mit nummerierten Markierungen">
      {/* linke Chromatide */}
      <path d="M118 22 C150 60 150 100 150 130 C150 160 150 200 118 238" stroke="#6d5bd0" strokeWidth={30} strokeLinecap="round" fill="none" />
      {/* rechte Chromatide */}
      <path d="M202 22 C170 60 170 100 170 130 C170 160 170 200 202 238" stroke="#a99cf0" strokeWidth={30} strokeLinecap="round" fill="none" />
      <ellipse cx={160} cy={130} rx={16} ry={10} fill="#3f2f9e" />
      <L x1={124} y1={196} x2={62} y2={216} />
      <M n={1} x={48} y={220} />
      <L x1={170} y1={132} x2={262} y2={130} />
      <M n={2} x={276} y={130} />
    </svg>
  );
}

/* ---------- Nukleotid ---------- */
function Nukleotid() {
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label="Schema eines Nukleotids mit drei nummerierten Bestandteilen">
      <line x1={92} y1={112} x2={140} y2={118} stroke="#6b7a76" strokeWidth={4} />
      <line x1={210} y1={110} x2={250} y2={96} stroke="#6b7a76" strokeWidth={4} />
      <circle cx={66} cy={110} r={30} fill="#f5c542" stroke="#c99a12" strokeWidth={2} />
      <polygon points="175,78 214,104 200,148 150,148 136,104" fill="#5aa0e6" stroke="#2f73b8" strokeWidth={2} />
      <polygon points="282,52 312,70 312,106 282,124 252,106 252,70" fill="#66c28a" stroke="#2f8a54" strokeWidth={2} />
      <text className="fig-text" x={142} y={168}>
        5′
      </text>
      <text className="fig-text" x={198} y={168}>
        3′
      </text>
      <L x1={66} y1={140} x2={66} y2={176} />
      <M n={1} x={66} y={190} />
      <L x1={175} y1={148} x2={175} y2={176} />
      <M n={2} x={175} y={190} />
      <L x1={282} y1={124} x2={282} y2={176} />
      <M n={3} x={282} y={190} />
    </svg>
  );
}

/* ---------- DNA-Leiter ---------- */
function DnaLeiter() {
  const rows = [40, 100, 160, 220];
  const colors = [
    ['#e45b7a', '#f2a33a'],
    ['#4fa86a', '#4a8fd9'],
    ['#f2a33a', '#e45b7a'],
    ['#4a8fd9', '#4fa86a']
  ];
  const sugar = (cx: number, cy: number) => (
    <polygon
      points={`${cx},${cy - 14} ${cx + 14},${cy - 4} ${cx + 9},${cy + 12} ${cx - 9},${cy + 12} ${cx - 14},${cy - 4}`}
      fill="#5aa0e6"
      stroke="#2f73b8"
      strokeWidth={1.5}
    />
  );
  return (
    <svg viewBox="0 0 380 270" role="img" aria-label="Ausschnitt eines DNA-Doppelstrangs mit nummerierten Markierungen">
      <line x1={70} y1={14} x2={70} y2={250} stroke="#9aa7a3" strokeWidth={3} />
      <line x1={310} y1={14} x2={310} y2={250} stroke="#9aa7a3" strokeWidth={3} />
      {rows.map((y, i) => (
        <g key={y}>
          <circle cx={70} cy={y - 26} r={9} fill="#f5c542" stroke="#c99a12" strokeWidth={1.5} />
          <circle cx={310} cy={y + 26} r={9} fill="#f5c542" stroke="#c99a12" strokeWidth={1.5} />
          {sugar(70, y)}
          {sugar(310, y)}
          <rect x={86} y={y - 9} width={84} height={18} rx={4} fill={colors[i][0]} />
          <rect x={210} y={y - 9} width={84} height={18} rx={4} fill={colors[i][1]} />
          <line x1={172} y1={y} x2={208} y2={y} stroke="#6b7a76" strokeWidth={2.5} strokeDasharray="3 4" />
        </g>
      ))}
      <text className="fig-text" x={56} y={12}>
        5′
      </text>
      <text className="fig-text" x={56} y={266}>
        3′
      </text>
      <text className="fig-text" x={318} y={12}>
        3′
      </text>
      <text className="fig-text" x={318} y={266}>
        5′
      </text>
      <L x1={61} y1={74} x2={32} y2={80} />
      <M n={1} x={18} y={82} />
      <L x1={56} y1={160} x2={32} y2={160} />
      <M n={2} x={18} y={160} />
      <L x1={128} y1={169} x2={128} y2={190} />
      <M n={3} x={128} y={202} />
      <L x1={190} y1={160} x2={190} y2={128} />
      <M n={4} x={190} y={128} />
    </svg>
  );
}

/* ---------- Mitose (4 Stadien, gemischt) ---------- */
function Mitose() {
  const X = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-3.5} y={-11} width={7} height={22} rx={3.5} fill="#6d4fd1" transform="rotate(25)" />
      <rect x={-3.5} y={-11} width={7} height={22} rx={3.5} fill="#6d4fd1" transform="rotate(-25)" />
    </g>
  );
  const V = ({ x, y, flip }: { x: number; y: number; flip?: boolean }) => (
    <path d={flip ? `M${x - 8} ${y - 6} L${x} ${y} L${x - 8} ${y + 6}` : `M${x + 8} ${y - 6} L${x} ${y} L${x + 8} ${y + 6}`} stroke="#6d4fd1" strokeWidth={5} fill="none" strokeLinecap="round" />
  );
  const spindle = (cx: number, cy: number, w: number) => (
    <g stroke="#e0a43a" strokeWidth={1.2} opacity={0.9}>
      {[-30, -15, 0, 15, 30].map((d) => (
        <g key={d}>
          <path d={`M${cx - w} ${cy} Q${cx} ${cy + d} ${cx + w} ${cy}`} fill="none" />
        </g>
      ))}
      <circle cx={cx - w} cy={cy} r={4} fill="#e0a43a" />
      <circle cx={cx + w} cy={cy} r={4} fill="#e0a43a" />
    </g>
  );
  const cellFill = '#fbd5d9';
  const cellStroke = '#e48a96';
  return (
    <svg viewBox="0 0 420 320" role="img" aria-label="Vier Stadien der Mitose, nummeriert 1 bis 4">
      {/* 1 Metaphase */}
      <ellipse cx={105} cy={82} rx={88} ry={58} fill={cellFill} stroke={cellStroke} strokeWidth={2} />
      {spindle(105, 82, 70)}
      {[44, 66, 88, 110].map((y) => (
        <X key={y} x={105} y={y + 5} />
      ))}
      <M n={1} x={22} y={22} />
      {/* 2 Telophase */}
      <path d="M232 82 C232 38 292 30 312 60 C322 74 322 90 312 104 C292 134 232 126 232 82 Z" fill={cellFill} stroke={cellStroke} strokeWidth={2} />
      <path d="M392 82 C392 38 332 30 312 60 C302 74 302 90 312 104 C332 134 392 126 392 82 Z" fill={cellFill} stroke={cellStroke} strokeWidth={2} />
      <circle cx={268} cy={82} r={24} fill="#d9c8f7" stroke="#9b7fe0" strokeWidth={2} />
      <circle cx={356} cy={82} r={24} fill="#d9c8f7" stroke="#9b7fe0" strokeWidth={2} />
      <path d="M256 76 q8 10 20 2 M258 90 q10 -6 18 4" stroke="#6d4fd1" strokeWidth={3} fill="none" />
      <path d="M344 76 q8 10 20 2 M346 90 q10 -6 18 4" stroke="#6d4fd1" strokeWidth={3} fill="none" />
      <M n={2} x={232} y={22} />
      {/* 3 Prophase */}
      <ellipse cx={105} cy={242} rx={80} ry={60} fill={cellFill} stroke={cellStroke} strokeWidth={2} />
      <circle cx={105} cy={242} r={40} fill="#e9defc" stroke="#9b7fe0" strokeWidth={2} strokeDasharray="6 5" />
      <X x={88} y={228} r={20} />
      <X x={118} y={232} r={-30} />
      <X x={100} y={258} r={70} />
      <X x={124} y={256} r={10} />
      <circle cx={42} cy={214} r={4} fill="#e0a43a" />
      <circle cx={168} cy={270} r={4} fill="#e0a43a" />
      <g stroke="#e0a43a" strokeWidth={1.1}>
        <line x1={42} y1={214} x2={30} y2={206} />
        <line x1={42} y1={214} x2={34} y2={226} />
        <line x1={168} y1={270} x2={180} y2={262} />
        <line x1={168} y1={270} x2={178} y2={280} />
      </g>
      <M n={3} x={22} y={184} />
      {/* 4 Anaphase */}
      <ellipse cx={312} cy={242} rx={98} ry={54} fill={cellFill} stroke={cellStroke} strokeWidth={2} />
      {spindle(312, 242, 82)}
      {[214, 234, 254, 272].map((y) => (
        <g key={y}>
          <V x={272} y={y} />
          <V x={352} y={y} flip />
        </g>
      ))}
      <M n={4} x={232} y={184} />
    </svg>
  );
}

/* ---------- Epithel: Zahl der Schichten ---------- */
function EpithelSchichten() {
  const base = 160;
  const fill = '#cfe0f5';
  const stroke = '#7d9cc4';
  const nuc = '#8fa9cf';
  return (
    <svg viewBox="0 0 440 230" role="img" aria-label="Drei Epithelformen nebeneinander, nummeriert">
      {/* 1 einschichtig */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={14 + i * 30} y={110} width={30} height={50} fill={fill} stroke={stroke} />
          <ellipse cx={29 + i * 30} cy={135} rx={8} ry={11} fill="none" stroke={nuc} strokeWidth={1.5} />
        </g>
      ))}
      {/* 2 mehrreihig */}
      {[
        [158, 70, 0.62],
        [180, 110, 0.4],
        [196, 50, 0.7],
        [222, 96, 0.3],
        [238, 60, 0.55],
        [262, 104, 0.42]
      ].map(([x, top, f], i, arr) => {
        const next = i < arr.length - 1 ? arr[i + 1][0] : 284;
        const w = next - x;
        const h = base - top;
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={h} fill={fill} stroke={stroke} />
            <ellipse cx={x + w / 2} cy={top + h * f} rx={6} ry={9} fill="none" stroke={nuc} strokeWidth={1.5} />
          </g>
        );
      })}
      {/* 3 mehrschichtig */}
      {[0, 1, 2, 3].map((row) =>
        Array.from({ length: row === 3 ? 6 : 4 }).map((_, i) => {
          const cols = row === 3 ? 6 : 4;
          const w = 128 / cols;
          const h = row === 3 ? 24 : 26;
          const y = row === 3 ? 136 : 58 + row * 26;
          return (
            <g key={`${row}-${i}`}>
              <rect x={300 + i * w} y={y} width={w} height={h} fill={fill} stroke={stroke} />
              <ellipse cx={300 + i * w + w / 2} cy={y + h / 2} rx={5} ry={6} fill="none" stroke={nuc} strokeWidth={1.3} />
            </g>
          );
        })
      )}
      <line x1={8} y1={base + 2} x2={432} y2={base + 2} stroke="#2563eb" strokeWidth={4} />
      <rect x={8} y={base + 4} width={424} height={36} fill="#f3e4d6" opacity={0.8} />
      <M n={1} x={74} y={86} />
      <M n={2} x={220} y={26} />
      <M n={3} x={364} y={30} />
      <L x1={220} y1={base + 3} x2={220} y2={212} />
      <M n={4} x={220} y={214} />
    </svg>
  );
}

/* ---------- Drüsen: exokrin & endokrin ---------- */
function Druese() {
  const fill = '#f6d3e0';
  const stroke = '#d9849f';
  return (
    <svg viewBox="0 0 440 290" role="img" aria-label="Exokrine und endokrine Drüse, nummeriert">
      <rect x={0} y={74} width={440} height={216} fill="#fbeedd" />
      {/* Deckepithel */}
      {Array.from({ length: 14 }).map((_, i) =>
        i === 5 ? null : (
          <g key={i}>
            <rect x={i * 31.4} y={36} width={31.4} height={36} fill={fill} stroke={stroke} />
            <circle cx={i * 31.4 + 15.7} cy={56} r={5} fill="#a77bc9" />
          </g>
        )
      )}
      {/* Becherzelle */}
      <path d="M157 72 C150 60 150 36 172 30 C194 36 194 60 187 72 Z" fill="#d6ecfb" stroke="#6aa7d6" strokeWidth={1.5} />
      {[0, 1, 2, 3, 4].map((k) => (
        <circle key={k} cx={163 + (k % 3) * 8} cy={44 + Math.floor(k / 3) * 9} r={2.4} fill="#6aa7d6" />
      ))}
      <line x1={0} y1={73} x2={440} y2={73} stroke="#2563eb" strokeWidth={2} />
      {/* Ausführungsgang + Endstück */}
      <rect x={82} y={72} width={22} height={118} fill={fill} stroke={stroke} />
      <line x1={93} y1={72} x2={93} y2={190} stroke="#fff" strokeWidth={4} />
      <circle cx={93} cy={226} r={42} fill={fill} stroke={stroke} strokeWidth={2} />
      {Array.from({ length: 10 }).map((_, k) => {
        const a = (k / 10) * Math.PI * 2;
        return <line key={k} x1={93 + Math.cos(a) * 12} y1={226 + Math.sin(a) * 12} x2={93 + Math.cos(a) * 42} y2={226 + Math.sin(a) * 42} stroke={stroke} />;
      })}
      <circle cx={93} cy={226} r={10} fill="#fff" />
      {/* Endokrine Drüse */}
      <ellipse cx={330} cy={210} rx={70} ry={52} fill={fill} stroke={stroke} strokeWidth={2} />
      {Array.from({ length: 7 }).map((_, k) => (
        <circle key={k} cx={290 + (k % 4) * 26} cy={192 + Math.floor(k / 4) * 34} r={6} fill="#a77bc9" />
      ))}
      <path d="M250 270 C300 240 330 280 392 250 C410 240 426 246 440 238" stroke="#d64545" strokeWidth={14} fill="none" strokeLinecap="round" />
      {/* Markierungen */}
      <L x1={30} y1={54} x2={30} y2={18} />
      <M n={1} x={30} y={14} />
      <L x1={172} y1={32} x2={200} y2={14} />
      <M n={2} x={212} y={14} />
      <L x1={104} y1={130} x2={150} y2={130} />
      <M n={3} x={164} y={130} />
      <L x1={135} y1={226} x2={170} y2={226} />
      <M n={4} x={184} y={226} />
      <L x1={410} y1={244} x2={420} y2={206} />
      <M n={5} x={420} y={194} />
    </svg>
  );
}

/* ---------- Netzhaut (vereinfacht) ---------- */
function Netzhaut() {
  return (
    <svg viewBox="0 0 440 250" role="img" aria-label="Vereinfachter Schnitt durch die Netzhaut mit fünf nummerierten Schichten">
      <rect x={0} y={10} width={90} height={190} fill="#dbeefe" />
      <rect x={90} y={10} width={110} height={190} fill="#fff3d6" />
      <rect x={200} y={10} width={100} height={190} fill="#ffe2cc" />
      <rect x={300} y={10} width={44} height={190} fill="#7a4a2b" />
      <rect x={344} y={10} width={96} height={190} fill="#f8d5d5" />
      {/* Licht */}
      {[50, 105, 160].map((y) => (
        <path key={y} d={`M8 ${y} H58 l-8 -7 m8 7 l-8 7`} stroke="#e7a400" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {/* Nervenzellen */}
      {[40, 90, 140, 180].map((y, i) => (
        <g key={y} fill="#e6b422" stroke="#c48f0b">
          <circle cx={i % 2 ? 125 : 160} cy={y} r={9} />
          <line x1={i % 2 ? 134 : 169} y1={y} x2={200} y2={y + 6} strokeWidth={2} />
          <line x1={i % 2 ? 116 : 151} y1={y} x2={96} y2={y - 8} strokeWidth={2} />
        </g>
      ))}
      {/* Stäbchen und Zapfen */}
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 22 + i * 26;
        return i % 3 === 1 ? (
          <path key={i} d={`M210 ${y} H262 L296 ${y - 7} V${y + 7} L262 ${y} `} fill="#f08a3c" stroke="#c4621a" />
        ) : (
          <rect key={i} x={210} y={y - 5} width={86} height={10} rx={5} fill="#f2a35e" stroke="#c4621a" />
        );
      })}
      {/* Pigmentepithel */}
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={302} y={12 + i * 31.3} width={40} height={30} fill="#6b3d22" stroke="#4a2814" />
      ))}
      {/* Aderhaut */}
      <path d="M360 20 C380 70 350 120 380 200" stroke="#d64545" strokeWidth={10} fill="none" />
      <path d="M410 14 C395 80 425 130 405 200" stroke="#d64545" strokeWidth={8} fill="none" />
      <M n={1} x={45} y={226} />
      <M n={2} x={145} y={226} />
      <M n={3} x={250} y={226} />
      <M n={4} x={322} y={226} />
      <M n={5} x={392} y={226} />
    </svg>
  );
}

const FIGURES: Record<string, () => ReactElement> = {
  chromosom: Chromosom,
  nukleotid: Nukleotid,
  'dna-leiter': DnaLeiter,
  mitose: Mitose,
  'epithel-schichten': EpithelSchichten,
  druese: Druese,
  netzhaut: Netzhaut
};

export function Figure({ id }: { id: string }) {
  const F = FIGURES[id];
  if (!F) return null;
  return (
    <div className="figure">
      <F />
    </div>
  );
}

export const FIGURE_IDS = Object.keys(FIGURES);
