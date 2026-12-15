import { useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { chime } from '../audio'
import { InputHelp, Prose, MathText } from '../Math'
import { fresh, kit, shuffle, rng } from '../practice/base'
import { grade, type Problem } from '../practice/answer'
import { get, go, useStudy, set } from '../state'
import { lookup } from '../data/course'
import { PageTitle } from '../ui'
import type { PairFactory } from './pair'
import { elective, updKey, destination } from './catalog'
import { shared } from './shared'
import './upd.css'

export function initialSeed(id: string) {
  return Array.from(id).reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0, 617)
}
function Input({
  p,
  submit,
  action,
}: {
  p: Problem
  submit: (value: string, ok: boolean) => void
  action: string
}) {
  const [raw, write] = useState(''),
    [message, say] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const result = grade(p, raw)
        if (result.error) {
          say(result.error)
          return
        }
        say('')
        chime(result.ok, 1)
        submit(raw, result.ok)
      }}
    >
      <div className="upd-question">
        <Prose text={p.ask} />
      </div>
      <MathText block tex={p.tex} />
      {p.choices ? (
        <div className="upd-choices">
          {p.choices.map((c) => (
            <button key={c} type="button" className="btn" aria-pressed={raw === c} onClick={() => write(c)}>
              <Prose text={c} />
            </button>
          ))}
        </div>
      ) : null}
      <div className="gate-input">
        {!p.choices && (
          <input
            aria-label="UPD answer"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={240}
            placeholder="Exact value or decimal"
            value={raw}
            onChange={(e) => write(e.target.value)}
          />
        )}
        <button type="submit" className="btn primary" data-silent disabled={!raw.trim()}>
          {action} <ArrowRight />
        </button>
      </div>
      {message && (
        <div role="alert" className="gate-error">
          {message}
        </div>
      )}
      {!p.choices && <InputHelp primitive={false} />}
    </form>
  )
}
function Solution({ p }: { p: Problem }) {
  return (
    <div className="upd-solution">
      <strong>{p.choices ? <Prose text={p.key} /> : <MathText tex={p.result} />}</strong>
      <p>
        <Prose text={p.why} />
      </p>
    </div>
  )
}

// The low bit records assistance or an incorrect try. The two higher bits
// count completed steps. This stays monotone for same-seed sync merges.
export function PairExercise({ id, make }: { id: string; make: PairFactory }) {
  const code = updKey(id)
  const s = useStudy(),
    saved = s.guided[code]
  const seed = saved?.seed ?? initialSeed(id),
    step = Math.min(5, saved?.step ?? 0)
  const index = Math.floor(step / 2),
    assisted = step % 2 === 1
  const pair = make(kit(seed)),
    p = pair[index]
  const [feedback, report] = useState(''),
    [hint, displayHint] = useState(false)
  const save = (next: number, start = seed) => {
    const state = get()
    const blocks = next === 4 && !state.blocks.includes(code) ? [...state.blocks, code] : state.blocks
    set({ guided: { ...state.guided, [code]: { step: next, seed: start } }, blocks })
  }
  function advance(assistance: boolean) {
    report('')
    displayHint(false)
    save((index + 1) * 2 + Number(assisted || assistance))
  }
  function next() {
    const fingerprint = (pair: Problem[]) => pair.map((q) => q.ask + q.tex).join()
    let choice = fresh()
    for (let i = 0; i < 80 && fingerprint(make(kit(choice))) === fingerprint(pair); i++) choice = fresh()
    report('')
    displayHint(false)
    save(0, choice)
  }
  return (
    <section aria-label="UPD practice pair" className="upd-pair example-slate">
      <div className="toolbar">
        <span className="eyebrow">{p ? 'Question ' + (index + 1) + ' of 2' : 'Both steps complete'}</span>
        {s.blocks.includes(code) && (
          <small className="success">
            <Check size={14} /> Unaided check earned
          </small>
        )}
      </div>
      <div aria-live="polite">
        {pair.slice(0, index).map((q, i) => (
          <div key={i} className="upd-solved">
            <div className="upd-question">
              <Prose text={q.ask} />
            </div>
            {((i === 0 && pair[1].tex !== q.tex) || (i === index - 1 && !p)) && (
              <MathText tex={q.tex} block />
            )}
            <Solution p={q} />
          </div>
        ))}
      </div>
      {p ? (
        <div key={seed + '-' + index} className="upd-current">
          <Input
            p={p}
            action="Check answer"
            submit={(_, ok) => {
              if (ok) advance(false)
              else {
                save(index * 2 + 1)
                report('Try again. ' + p.hint)
              }
            }}
          />
          {feedback ? (
            <div className="gate-error" role="alert">
              <Prose text={feedback} />
            </div>
          ) : hint ? (
            <div className="notice">
              <Prose text={p.hint} />
            </div>
          ) : null}
          <div className="actions">
            {!feedback && !hint && (
              <button
                className="text"
                onClick={() => {
                  displayHint(true)
                  save(index * 2 + 1)
                }}
              >
                Show hint
              </button>
            )}
            <button className="text subtle" onClick={() => advance(true)}>
              Reveal this step
            </button>
          </div>
        </div>
      ) : (
        <div className="upd-end" role="status">
          <span className={assisted ? '' : 'success'}>
            {assisted
              ? 'Try a fresh pair without help to earn a check.'
              : 'Both answers correct on the first try.'}
          </span>
        </div>
      )}
      <div className="toolbar upd-foot">
        <button className="text" onClick={next}>
          <RotateCcw /> New numbers
        </button>
        <small>UPD progress only</small>
      </div>
    </section>
  )
}

export function Review({ pool, kind }: { pool: Record<string, PairFactory>; kind: 'shared' | 'optional' }) {
  const s = useStudy(),
    code = 'upd-mix:' + kind
  const [initial] = useState(fresh)
  const seed = s.guided[code]?.seed ?? initial
  const ids = shuffle(Object.keys(pool), rng(seed)).slice(0, 6)
  const papers = ids.map((id, i) => {
    const g = kit(seed + i * 1117)
    const p = pool[id](g)[g.pick([0, 1])]
    const answer = s.guided[code + ':' + i]
    return { id, p, score: answer?.seed === seed ? answer.step : 0 }
  })
  const index = papers.findIndex((item) => item.score === 0)
  const score = papers.filter((it) => it.score === 2).length
  const item = papers[index]
  const back = kind === 'shared' ? 'upd/shared' : 'upd'
  const [last, report] = useState('')
  function mark(value: string, ok: boolean) {
    report(item.p.choices ? '' : value)
    set({
      guided: {
        ...get().guided,
        [code]: { seed, step: index + 1 },
        [code + ':' + index]: { seed, step: ok ? 2 : 1 },
      },
    })
    window.scrollTo(0, 0)
  }
  function retry() {
    set({ guided: { ...get().guided, [code]: { seed: fresh(), step: 0 } } })
    report('')
    window.scrollTo(0, 0)
  }
  return (
    <div className="upd-review">
      <PageTitle
        title={kind === 'shared' ? 'Shared problems' : 'UPD mixed review'}
        back={['UPD Math 22', back]}
        sub="Six questions, one try each. This review saves separately from graded sessions."
      />
      <div className="toolbar">
        <strong>{index < 0 ? 'Review complete' : 'Question ' + (index + 1) + ' of 6'}</strong>
        <span className="success">{score} correct</span>
      </div>
      <div className="upd-track">
        {papers.map(({ score }, i) => (
          <span key={i} className={score === 2 ? 'right' : score === 1 ? 'wrong' : ''}>
            {score === 2 ? '✓' : score === 1 ? '×' : i + 1}
          </span>
        ))}
      </div>
      {item ? (
        <section className="example-slate">
          <Input key={index + '-' + seed} p={item.p} action="Submit" submit={mark} />
        </section>
      ) : (
        <div className="actions">
          <button className="btn primary" onClick={retry}>
            <RotateCcw />
            New review
          </button>
          <button className="btn" onClick={() => go(back)}>
            Back to UPD
          </button>
        </div>
      )}
      <div aria-live="polite">
        {papers
          .filter((it) => it.score)
          .reverse()
          .map(({ id, score, p }, i) => (
            <section key={id} className="upd-past">
              <div className="toolbar">
                <strong className={score === 2 ? 'success' : 'fail'}>
                  {score === 2 ? 'Correct' : 'Revisit'} · {elective(id)?.title ?? lookup[id].title}
                </strong>
                <button className="text" onClick={() => go(destination(id))}>
                  Open lesson <ArrowRight />
                </button>
              </div>
              <div className="upd-question">
                <Prose text={p.ask} />
              </div>
              <MathText block tex={p.tex} />
              {i === 0 && last && <small>Your answer was {last}</small>}
              <Solution p={p} />
            </section>
          ))}
      </div>
    </div>
  )
}
