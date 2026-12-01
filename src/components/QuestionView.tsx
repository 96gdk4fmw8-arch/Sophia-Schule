import { BookOpen, Flag, Lightbulb, Link2, Sun, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FreitextSolution, GapSolution, McSolution, OrderSolution, PairSolution, Question, Solution } from '../content/types';
import { getSolution } from '../content';
import { formatSource } from '../content/sources';
import { gradeGaps, gradeMc, gradeOrder, gradePairs, gradeSelf, shuffledIndices, type GradeResult, type Verdict } from '../lib/grading';
import { DIFF_LABEL, FORMAT_LABEL } from '../lib/session';
import { McInput } from './formats/Mc';
import { PairsInput } from './formats/Pairs';
import { OrderInput } from './formats/Order';
import { GapsInput } from './formats/Gaps';
import { Figure } from './figures/Figures';
import { CodonFinder } from './CodeTool';
import { SUBTOPIC_INDEX } from '../content/topics';

interface Props {
  q: Question;
  seed: string;
  unsure: boolean;
  onToggleUnsure: () => void;
  onGraded: (v: Verdict) => void;
  onNext: () => void;
  isLast: boolean;
}

type Answer = number[] | string[] | string;

function initialAnswer(q: Question, seed: string): Answer {
  switch (q.type) {
    case 'mc':
      return [] as number[];
    case 'fall':
      return q.mode === 'mc' ? ([] as number[]) : '';
    case 'freitext':
      return '';
    case 'zuordnen':
      return Array(q.left.length).fill(-1);
    case 'zusammenhang':
      return Array(q.causes.length).fill(-1);
    case 'beschriften':
      return Array(q.markers).fill(-1);
    case 'reihenfolge': {
      const sol = getSolution(q.id) as OrderSolution;
      return shuffledIndices(q.items.length, seed, sol.order);
    }
    case 'lueckentext':
      return Array((q.text.match(/\{\d+\}/g) ?? []).length).fill('');
  }
}

function isSelfRated(q: Question) {
  return q.type === 'freitext' || (q.type === 'fall' && q.mode === 'freitext');
}

export function QuestionView({ q, seed, unsure, onToggleUnsure, onGraded, onNext, isLast }: Props) {
  const [answer, setAnswer] = useState<Answer>(() => initialAnswer(q, seed));
  const [solution, setSolution] = useState<Solution | null>(null);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [selfVerdict, setSelfVerdict] = useState<Verdict | null>(null);
  const [ticks, setTicks] = useState<boolean[]>([]);
  const [tool, setTool] = useState(false);

  const self = isSelfRated(q);
  const revealed = solution !== null;
  const done = self ? selfVerdict !== null : result !== null;

  const canCheck = useMemo(() => {
    if (Array.isArray(answer)) {
      if (q.type === 'reihenfolge') return true;
      if (answer.length === 0) return false;
      return (answer as (number | string)[]).some((a) => (typeof a === 'number' ? a >= 0 : a.trim() !== ''));
    }
    return true; // Freitext: auch ohne Text darf die Musterlösung angesehen werden
  }, [answer, q.type]);

  const check = () => {
    const sol = getSolution(q.id);
    setSolution(sol);
    if (self) {
      setTicks(Array((sol as FreitextSolution).keyPoints?.length ?? 0).fill(false));
      return;
    }
    let r: GradeResult;
    switch (q.type) {
      case 'mc':
        r = gradeMc(answer as number[], sol as McSolution, q.options.length);
        break;
      case 'fall':
        r = gradeMc(answer as number[], sol as McSolution, q.options!.length);
        break;
      case 'zuordnen':
      case 'zusammenhang':
      case 'beschriften':
        r = gradePairs(answer as number[], sol as PairSolution);
        break;
      case 'reihenfolge':
        r = gradeOrder(answer as number[], sol as OrderSolution);
        break;
      case 'lueckentext':
        r = gradeGaps(answer as string[], sol as GapSolution, q.mono);
        break;
      default:
        r = gradeSelf('wrong');
    }
    setResult(r);
    onGraded(r.verdict);
  };

  const rate = (v: Verdict) => {
    if (selfVerdict) return;
    setSelfVerdict(v);
    setResult(gradeSelf(v));
    onGraded(v);
  };

  const sub = SUBTOPIC_INDEX[q.topic];

  return (
    <article className="card q-card" aria-labelledby={`q-${q.id}`}>
      <div className="q-meta">
        <span className="pill primary">{FORMAT_LABEL[q.type]}</span>
        <span className="pill">{DIFF_LABEL[q.difficulty]}</span>
        {q.important && (
          <span className="pill star" title="Im Skript als prüfungswichtig markiert">
            <Star size={12} fill="currentColor" /> SchA-wichtig
          </span>
        )}
        {q.transfer && (
          <span className="pill">
            <Link2 size={12} /> Transfer
          </span>
        )}
      </div>
      <div className="small muted" style={{ marginBottom: 6 }}>
        {sub?.title}
      </div>

      {q.type === 'fall' && (
        <div className="scenario">
          <b>Fallbeispiel</b>
          {q.scenario}
        </div>
      )}

      <h2 className="q-prompt" id={`q-${q.id}`}>
        {q.prompt}
      </h2>

      <div className="q-source">
        <BookOpen size={15} />
        <span>
          <b>Hinweis:</b> {formatSource(q.source)}
        </span>
      </div>

      {q.type === 'beschriften' && <Figure id={q.figure} />}

      {q.tool === 'code' && !revealed && (
        <button type="button" className="btn secondary block" style={{ marginBottom: 14 }} onClick={() => setTool(true)}>
          <Sun size={18} /> Code-Sonne öffnen
        </button>
      )}

      {/* Eingabe */}
      {(q.type === 'mc' || (q.type === 'fall' && q.mode === 'mc')) && (
        <McInput
          options={q.type === 'mc' ? q.options : q.options!}
          multi={q.type === 'mc' ? q.multi : !!q.multi}
          seed={seed}
          value={answer as number[]}
          onChange={setAnswer}
          solution={solution as McSolution | undefined}
        />
      )}
      {q.type === 'zuordnen' && (
        <PairsInput left={q.left} right={q.right} seed={seed} value={answer as number[]} onChange={setAnswer} solution={solution as PairSolution | undefined} rightLabel={q.rightLabel} />
      )}
      {q.type === 'zusammenhang' && (
        <PairsInput
          left={q.causes}
          right={q.effects}
          seed={seed}
          value={answer as number[]}
          onChange={setAnswer}
          solution={solution as PairSolution | undefined}
          rightLabel={q.effectLabel ?? 'Folge'}
          arrow
        />
      )}
      {q.type === 'beschriften' && (
        <PairsInput
          left={Array.from({ length: q.markers }, (_, i) => String(i + 1))}
          right={q.labels}
          seed={seed}
          value={answer as number[]}
          onChange={setAnswer}
          solution={solution as PairSolution | undefined}
          rightLabel="Begriff"
          numbered
        />
      )}
      {q.type === 'reihenfolge' && (
        <OrderInput items={q.items} value={answer as number[]} onChange={setAnswer} solution={solution as OrderSolution | undefined} topLabel={q.topLabel} bottomLabel={q.bottomLabel} />
      )}
      {q.type === 'lueckentext' && (
        <GapsInput text={q.text} bank={q.bank} mono={q.mono} seed={seed} value={answer as string[]} onChange={setAnswer} solution={solution as GapSolution | undefined} parts={result?.parts} />
      )}
      {self && (
        <textarea
          className="answer"
          value={answer as string}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder={(q.type === 'freitext' && q.placeholder) || 'Formuliere deine Antwort in eigenen Worten …'}
          readOnly={revealed}
          aria-label="Deine Antwort"
        />
      )}

      {/* Auswertung */}
      {revealed && (
        <div className="feedback">
          {!self && result && <VerdictBanner result={result} />}

          {self && (
            <>
              <div className="solution-box">
                <h4>Musterlösung</h4>
                <p className="model">{(solution as FreitextSolution).model}</p>
              </div>
              <div className="solution-box">
                <h4>Hast du diese Punkte genannt?</h4>
                <div className="checklist">
                  {(solution as FreitextSolution).keyPoints.map((k, i) => (
                    <label key={i}>
                      <input
                        type="checkbox"
                        checked={ticks[i] ?? false}
                        onChange={() => setTicks((t) => t.map((x, j) => (j === i ? !x : x)))}
                        disabled={!!selfVerdict}
                      />
                      <span>{k}</span>
                    </label>
                  ))}
                </div>
                <h4 style={{ marginTop: 14 }}>Wie gut war deine Antwort?</h4>
                <div className="selfrate">
                  {(
                    [
                      ['correct', '✓', 'Richtig'],
                      ['partial', '≈', 'Teilweise'],
                      ['wrong', '✗', 'Falsch']
                    ] as const
                  ).map(([v, sym, lab]) => (
                    <button key={v} type="button" className={`${v} ${selfVerdict === v ? 'on' : ''}`} onClick={() => rate(v)} disabled={!!selfVerdict && selfVerdict !== v}>
                      <span style={{ fontSize: 18 }}>{sym}</span>
                      {lab}
                    </button>
                  ))}
                </div>
                {!selfVerdict && ticks.length > 0 && (
                  <p className="small muted" style={{ margin: '8px 0 0' }}>
                    Tipp: {ticks.filter(Boolean).length} von {ticks.length} Punkten abgehakt
                    {ticks.every(Boolean) ? ' → „Richtig“' : ticks.filter(Boolean).length >= ticks.length / 2 ? ' → eher „Teilweise“' : ' → eher „Falsch“'}
                  </p>
                )}
              </div>
              {selfVerdict && <VerdictBanner result={{ verdict: selfVerdict, score: 0, parts: [] }} self />}
            </>
          )}

          {(!self || selfVerdict) && (
            <>
              <div className="solution-box">
                <h4>
                  <Lightbulb size={13} style={{ verticalAlign: -2 }} /> Erklärung
                </h4>
                <p>{solution!.explanation}</p>
              </div>
              {solution!.context && (
                <div className="solution-box context">
                  <h4>
                    <Link2 size={13} style={{ verticalAlign: -2 }} /> Zusammenhang
                  </h4>
                  <p>{solution!.context}</p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Aktionsleiste */}
      <div className="actionbar">
        <div className="inner">
          <button type="button" className={'icon-btn' + (unsure ? ' on' : '')} onClick={onToggleUnsure} aria-pressed={unsure} title="Als unsicher markieren" aria-label="Als unsicher markieren">
            <Flag size={20} fill={unsure ? 'currentColor' : 'none'} />
          </button>
          {!revealed ? (
            <button type="button" className="btn primary" onClick={check} disabled={!canCheck}>
              {self ? 'Musterlösung anzeigen' : 'Antwort überprüfen'}
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={onNext} disabled={!done}>
              {!done ? 'Erst selbst bewerten' : isLast ? 'Auswertung ansehen' : 'Nächste Aufgabe'}
            </button>
          )}
        </div>
      </div>

      {tool && (
        <>
          <div className="sheet-back" onClick={() => setTool(false)} />
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Code-Sonne">
            <div className="grab" />
            <h3>Code-Sonne</h3>
            <p className="small muted">Von innen (5′) nach außen (3′) lesen. Tippe die drei Basen eines mRNA-Codons an.</p>
            <CodonFinder />
            <button type="button" className="btn primary block" style={{ marginTop: 14 }} onClick={() => setTool(false)}>
              Schließen
            </button>
          </div>
        </>
      )}
    </article>
  );
}

function VerdictBanner({ result, self }: { result: GradeResult; self?: boolean }) {
  const map = {
    correct: { t: 'Richtig!', s: self ? 'Gut gemacht – weiter so.' : 'Alles korrekt.', e: '🎉' },
    partial: {
      t: 'Teilweise richtig',
      s: self ? 'Schau dir die fehlenden Punkte noch einmal an.' : `${Math.round(result.score * 100)} % richtig – die Korrekturen siehst du oben.`,
      e: '💪'
    },
    wrong: { t: 'Noch nicht richtig', s: self ? 'Die Aufgabe kommt in deine Wiederholung.' : 'Die richtige Lösung ist oben markiert.', e: '🔁' }
  }[result.verdict];
  return (
    <div className={`verdict ${result.verdict}`} role="status">
      <span style={{ fontSize: 26 }} aria-hidden>
        {map.e}
      </span>
      <span>
        {map.t}
        <small>{map.s}</small>
      </span>
    </div>
  );
}
