import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flag,
  Flame,
  Lightbulb,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react'
import { sprintInfo, phaseTitle as sprintTitle, route as sprintRoute } from '../sprint/plan'
import { SprintResults } from '../sprint/Results'
import { clean, unitOf, pathOf, isPrep, phaseName, sessionOf, progress, routeFor } from '../review/catalog'
import { lookup } from '../data/course'
import { recall } from '../review/recall'
import { grade, type Problem } from '../practice/answer'
import { generate, difficulty } from '../practice/bank'
import { submit } from '../practice/submit'
import {
  accuracy,
  clock,
  complete,
  earned,
  get,
  go,
  isTest,
  kinds,
  points,
  set,
  start,
  toggle,
  updateRun,
  useStudy,
  type Attempt,
  type Run,
} from '../state'
import { chime } from '../audio'
import { Bar, CardTitle, Modal, PageTitle, Ring, useNow } from '../ui'
import { MathText, Prose, InputHelp } from '../Math'
import { Printer } from 'lucide-react'

import Pace, { PaceClock } from './Pace'
import { repairPath, freshTest } from '../practice/readiness'
import { methodAt } from '../practice/methods'
import { methodKey, variations } from '../practice/weeklySets'
function Reasoning({ q }: { q: Problem }) {
  return (
    <>
      {q.gates?.map((g, i) => (
        <div key={i} className="reason">
          <b>
            {i + 1}. <Prose text={g.ask} />
          </b>
          <p>
            <MathText tex={g.shown} /> · <Prose text={g.explain} />
          </p>
        </div>
      ))}
      <p>
        <Prose text={q.why} />
      </p>
    </>
  )
}
export function Solution({ q, a }: { q: Problem; a: Attempt }) {
  const witness = a.answer ? grade(q, a.answer).witness : undefined
  return (
    <div className={'solution ' + (a.ok ? 'correct' : 'incorrect')} role="status">
      <div className="row">
        {a.ok ? <CheckCircle2 /> : <XCircle />}
        <strong>{a.ok ? 'Correct' : a.answer ? 'Not quite' : 'Unanswered'}</strong>
        {a.xp > 0 && <span className="tag">+{a.xp} XP</span>}
      </div>
      {witness && <p>{witness}</p>}
      <div className="key-answer">
        {q.choices ? <Prose text={q.result} /> : <MathText tex={q.result} block />}
      </div>
      <Reasoning q={q} />
      {a.level === 5 && (
        <button className="text solo" onClick={() => go('techniques/' + methodKey(methodAt(a)))}>
          Study the technique · {methodAt(a).title}
          <ChevronRight />
        </button>
      )}
    </div>
  )
}
export function Past({ a, i }: { a: Attempt; i: number }) {
  const q = generate(a)
  const s = useStudy()
  const [open, show] = useState(false)
  const existing = s.attempts.find(
    (x) => x.at === a.at && x.seed === a.seed && x.level === a.level && x.id === a.id,
  )
  return (
    <div className="past">
      <button className="record" aria-expanded={open} onClick={() => show(!open)}>
        {a.ok ? <CheckCircle2 className="success" /> : <XCircle className="fail" />}
        <span className="grow">
          <b>
            {i + 1}. {unitOf(a)?.title ?? lookup[a.id].title}
          </b>
          <small>
            {difficulty[a.level]} · {clock(a.ms / 1000)}
            {a.hint ? (a.timed ? ' · Help or guess' : ' · Hint used') : ''}
          </small>
        </span>
        <span className="given">{a.answer || 'Blank'}</span>
        <ChevronRight className={open ? 'down' : ''} />
      </button>
      {open && (
        <div className="past-body">
          <p>
            <Prose text={q.ask} />
          </p>
          {q.tex && <MathText tex={q.tex} block />}
          <small>Your response</small>
          <div className="raw">{a.answer || 'Blank'}</div>
          <Solution q={q} a={a} />
          <div className="actions">
            {!a.ok && existing && (
              <select
                aria-label="Mistake type"
                value={existing.tag ?? ''}
                onChange={(e) =>
                  set({
                    attempts: s.attempts.map((x) => (x === existing ? { ...x, tag: e.target.value } : x)),
                  })
                }
              >
                <option value="">Classify mistake</option>
                {[
                  'Wrong method',
                  'Algebra or sign',
                  'Domain or bounds',
                  'Formula recall',
                  'Time pressure',
                  'Other',
                ].map((tag) => (
                  <option key={tag}>{tag}</option>
                ))}
              </select>
            )}
            <button className="btn compact" onClick={() => go(repairPath(a))}>
              Rebuild solve <ArrowRight />
            </button>
            <button className="btn compact" onClick={() => go(pathOf(a))}>
              Review lesson
            </button>
            <button
              className="btn compact tint1"
              onClick={() => start('retry', a.id, a.level, 1, [{ id: a.id, level: a.level, seed: a.seed }])}
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
function Results({ r }: { r: Run }) {
  const a = r.results,
    wrong = a.filter((t) => !t.ok),
    total = earned(a)
  const secs = Math.round((Math.min(r.end ?? r.start, r.deadline || Infinity) - r.start) / 1000)
  const focus = lookup[r.focus]
  const s = useStudy()
  const u = a[0] && unitOf(a[0])
  const day = isPrep(r) ? Number(r.focus.split('-')[1]) : u ? sessionOf(u) : 0
  const next = progress(s, day).next
  const sprint = sprintInfo(r.focus)
  const review = !sprint && u && r.items.every((i) => i.level === 7)
  const phase = isPrep(r) ? r.focus.split('-')[2] : ''
  const title =
    sprint && r.kind !== 'retry'
      ? sprintTitle(sprint.d, sprint.p)
      : (r.kind === 'check' || r.kind === 'drill') && phase
        ? phaseName(phase)
        : kinds[r.kind]
  const rest = review && r.kind === 'drill' && ['split', 'circle', 'chain', 'extrema'].includes(phase)
  const slowest = a.filter((t) => t.ok && !t.hint).sort((x, y) => y.ms - x.ms)[0]
  const weak = wrong[0] ?? slowest
  return (
    <>
      <PageTitle
        title={title + ' results'}
        sub={new Date(r.start).toLocaleString()}
        action={
          sprint ? (
            <button className="btn" onClick={() => go(sprintRoute(sprint.d))}>
              Return to day {sprint.d}
              <ArrowRight />
            </button>
          ) : review ? (
            <button className="btn" onClick={() => go('review/' + (day + 1))}>
              Return to session {day + 1} <ArrowRight />
            </button>
          ) : (
            <button className="btn" onClick={() => go('practice')}>
              New set <ArrowRight />
            </button>
          )
        }
      />
      <section className="card summary">
        <Ring size={96} value={accuracy(a)} />
        <div className="grow">
          <h2>{!wrong.length ? 'All correct' : a.length - wrong.length + ' of ' + a.length + ' correct'}</h2>
          <p>
            {wrong.length
              ? 'Review the first step that went wrong, then retry without help.'
              : a.some((t) => t.hint)
                ? 'Try a new set without help. Only independent answers count toward readiness.'
                : 'Come back on another day to check retention.'}
          </p>
          <div className="actions">
            <span className="tag">+{total} XP</span>
            <span className="meta">
              <Clock3 size={16} />
              {clock(secs)} elapsed
            </span>
            <span className="meta">{Math.round(secs / a.length)} sec / problem</span>
          </div>
        </div>
      </section>
      {sprint && <SprintResults r={r} />}
      {review && phase === u.key && r.kind === 'drill' && (
        <section className="card solo prep-recall">
          <div className="eyebrow">From memory · 2 minutes</div>
          <p>
            <Prose text={recall[phase][0]} />
          </p>
          <details>
            <summary className="text">
              Compare your explanation <ChevronRight size={16} />
            </summary>
            <p>
              <Prose text={recall[phase][1]} />
            </p>
          </details>
        </section>
      )}
      {review && (
        <section className="toolbar card solo">
          <div>
            <h3>
              {a.filter(clean).length} of {a.length} unaided
            </h3>
            <small>
              {rest
                ? 'Take your scheduled 5-minute break before the next skill.'
                : phase === 'exit'
                  ? 'Use corrections for missed or assisted problems and slower solves.'
                  : phase === 'entry'
                    ? 'Missed or assisted skills are marked for review in your plan.'
                    : next
                      ? 'Next up · ' + phaseName(next)
                      : 'All sets submitted. Check your timed score before moving on.'}
            </small>
          </div>
          {!next && day === 0 && phase === 'repair' ? (
            <button className="btn primary" onClick={() => go('review/2')}>
              Open session 2 <ArrowRight />
            </button>
          ) : phase === 'exit' && r.kind === 'check' ? (
            <button
              className="btn primary"
              onClick={() => import('../review/sets').then((m) => m.launch(day, 'repair'))}
            >
              Start corrections <ArrowRight />
            </button>
          ) : (
            <button className="btn primary" onClick={() => go(routeFor(day, next))}>
              {next && routeFor(day, next) !== 'review/' + (day + 1) ? phaseName(next) : 'View session'}{' '}
              <ArrowRight />
            </button>
          )}
        </section>
      )}
      <div className="actions">
        {!!wrong.length && (
          <button
            className="btn primary"
            onClick={() =>
              start(
                'retry',
                r.focus,
                -1,
                wrong.length,
                wrong.map(({ id, seed, level }) => ({ id, seed, level })),
              )
            }
          >
            <RotateCcw />
            Retry missed ({wrong.length})
          </button>
        )}
        <button
          className="btn"
          onClick={() =>
            start(
              r.kind === 'daily' || r.kind === 'retry' ? 'drill' : r.kind,
              r.kind === 'daily' || ((isPrep(r) || sprint) && r.kind === 'retry') ? a[0].id : r.focus,
              r.items.every((i) => i.level === a[0].level) ? a[0].level : -1,
              r.items.length,
              variations(r.items),
            )
          }
        >
          New variations <ArrowRight />
        </button>
        {r.focus.startsWith('week-') && (
          <button className="text" onClick={() => go('plan')}>
            Return to week <ArrowRight />
          </button>
        )}
        {focus && (
          <button className="text" onClick={() => go('lesson/' + focus.id)}>
            Back to lesson
          </button>
        )}
      </div>
      {r.deadline > 0 && !!a.length && r.elapsed && <Pace run={r} />}
      {weak && !r.deadline && (
        <section className="card solo">
          <CardTitle title={wrong.length ? 'Repair the first miss' : 'Improve your slowest solve'} />
          <p>
            <b>{unitOf(weak)?.title ?? lookup[weak.id].title}</b> · {clock(weak.ms / 1000)} on this problem.{' '}
            {wrong.length
              ? 'Write down the clue that points to the method, then test it on fresh numbers.'
              : 'Find a second route or shorten one algebra step. Keep the result exact.'}
          </p>
          <div className="actions">
            <button className="btn compact" onClick={() => go(repairPath(weak))}>
              Rebuild solve <ArrowRight />
            </button>
            <button className="text" onClick={() => freshTest(weak)}>
              Fresh version <ArrowRight />
            </button>
            <button className="btn tint1" onClick={() => start('drill', weak.id, -1, 4)}>
              Practice this topic <ArrowRight />
            </button>
            {weak.level === 5 && (
              <button className="text" onClick={() => go('techniques/' + methodKey(methodAt(weak)))}>
                Work through this method
              </button>
            )}
            <button className="text" onClick={() => go(pathOf(weak))}>
              Revisit lesson
            </button>
          </div>
        </section>
      )}
      <section className="card solo">
        <CardTitle title="Review solutions" />
        {a.map((t, i) => (
          <Past key={i} i={i} a={t} />
        ))}
      </section>
    </>
  )
}
function SessionClock({ r }: { r: Run }) {
  const now = useNow()
  const left = r.deadline ? (r.deadline - now) / 1000 : (now - r.start) / 1000
  return (
    <span className={'counter ' + (r.deadline && left <= 60 ? 'fail' : '')}>
      <Timer size={17} />
      {clock(left)}
    </span>
  )
}
function Worksheet({ r, close }: { r: Run; close: () => void }) {
  const [answers, include] = useState(true)
  const sprint = sprintInfo(r.focus)
  const rows = r.items.map(generate)
  return (
    <div className="worksheet">
      <div className="toolbar paper-settings">
        <button className="text" onClick={close}>
          <ArrowLeft />
          Back to set
        </button>
        <label className="switch">
          Separate solution key
          <input type="checkbox" checked={answers} onChange={(e) => include(e.target.checked)} />
        </label>
        <button className="btn primary" onClick={() => window.print()}>
          <Printer />
          Print or save PDF
        </button>
      </div>
      <div className="card paper">
        <h1>
          Calculus II ·{' '}
          {sprint ? 'Sprint day ' + sprint.d + ' · ' + sprintTitle(sprint.d, sprint.p) : kinds[r.kind]}
        </h1>
        <p>
          CalcOS / MTH 1205 · Set {r.uid} · {rows.length} problems
        </p>
        {rows.map((q, i) => (
          <section key={i}>
            <b>
              {i + 1}. <Prose text={q.ask} />
            </b>
            {q.tex && <MathText tex={q.tex} block />}
            {q.choices && (
              <ol type="A">
                {q.choices.map((c) => (
                  <li key={c}>
                    <Prose text={c} />
                  </li>
                ))}
              </ol>
            )}
            <div className="work-space" />
          </section>
        ))}
        {answers && (
          <div className="paper-key">
            <h1>Worked key</h1>
            <p>CalcOS / MTH 1205 · Set {r.uid}</p>
            {rows.map((q, i) => (
              <section key={i}>
                <b>
                  {i + 1}. {lookup[r.items[i].id].title}
                </b>
                {q.choices ? (
                  <p>
                    <Prose text={q.result} />
                  </p>
                ) : (
                  <MathText tex={q.result} block />
                )}
                <Reasoning q={q} />
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
function Runner({ r }: { r: Run }) {
  const s = useStudy()
  const sprint = sprintInfo(r.focus)
  const test = isTest(r.kind),
    i = r.index,
    item = r.items[i],
    last = i === r.items.length - 1
  const p = useMemo(() => generate(item), [item])
  const val = r.replies[i] ?? '',
    result = r.results[i],
    hint = r.hints.includes(i),
    marked = r.flags.includes(i)
  const [error, message] = useState(''),
    [confirm, ask] = useState<'finish' | 'exit' | 'wrap' | ''>('')
  const [paper, printView] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const answered = r.items.filter((_, i) => r.replies[i]?.trim()).length
  const combo = r.results.reduce((c, a) => (a.ok && !a.hint ? c + 1 : 0), 0)
  const put = (v: string) => {
    if (!result) {
      message('')
      updateRun({ replies: { ...r.replies, [i]: v } })
    }
  }
  const jump = (index: number) => {
    message('')
    const now = Date.now()
    updateRun({
      index,
      entered: now,
      elapsed: { ...r.elapsed, [i]: (r.elapsed?.[i] ?? 0) + Math.max(0, now - r.entered) },
    })
    window.scrollTo(0, 0)
  }
  const insert = (v: string) => {
    const el = input.current
    if (!el) return
    const a = el.selectionStart ?? val.length,
      b = el.selectionEnd ?? a
    put(val.slice(0, a) + v + val.slice(b))
    el.focus()
    requestAnimationFrame(() => el.setSelectionRange(a + v.length, a + v.length))
  }
  const check = (skip = false) => {
    if (result || get().run?.results[i]) return
    const g = skip ? { ok: false } : grade(p, val)
    if (g.error) {
      message(g.error)
      return
    }
    const xp = points(item, g.ok, hint, s.attempts)
    const a: Attempt = {
      ...item,
      ok: g.ok,
      at: Date.now(),
      ms: Date.now() - r.entered,
      answer: skip ? '' : val.trim(),
      hint,
      xp,
    }
    set({ run: { ...r, results: [...r.results, a] }, attempts: [...s.attempts, a].slice(-8000) })
    message('')
    chime(g.ok, combo + 1)
  }
  const next = () => {
    if (!test && !result) {
      check()
      return
    }
    if (last) {
      if (test) ask('finish')
      else complete(r, r.results, false)
    } else jump(i + 1)
  }
  useEffect(() => {
    if (!result && !p.choices && window.innerWidth > 900) input.current?.focus({ preventScroll: true })
  }, [i, result, p.choices])
  useEffect(() => {
    if (result) feedback.current?.scrollIntoView({ behavior: 'instant', block: 'nearest' })
  }, [result])
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (
        confirm ||
        paper ||
        document.querySelector('dialog[open]') ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.repeat
      )
        return
      if (p.choices && !result && /^[1-6]$/.test(e.key) && p.choices[+e.key - 1]) {
        e.preventDefault()
        put(p.choices[+e.key - 1])
      }
      if (
        e.key === 'Enter' &&
        !(e.target instanceof HTMLElement && e.target.closest('button,a,summary,select,input[type=checkbox]'))
      ) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  })
  const sendToReview = () => {
    ask('')
    if (test) submit()
  }
  const mark = () => updateRun({ flags: toggle(r.flags, i) })
  if (paper) return <Worksheet r={r} close={() => printView(false)} />
  return (
    <div className="runner">
      <div className="toolbar">
        <button className="text back" onClick={() => ask('exit')}>
          <ArrowLeft size={16} />
          Leave set
        </button>
        {!test && (
          <button className="text" onClick={() => printView(true)}>
            <Printer />
            Worksheet
          </button>
        )}
        {sprint && r.kind === 'drill' && r.results.length < r.items.length && (
          <button className="text" onClick={() => ask('wrap')}>
            Wrap up
          </button>
        )}
        <SessionClock r={r} />
      </div>
      <div className="toolbar">
        <h1>
          {sprint && r.kind !== 'retry'
            ? 'Day ' + sprint.d + ' · ' + sprintTitle(sprint.d, sprint.p)
            : isPrep(r) && r.kind === 'check'
              ? phaseName(r.focus.split('-')[2])
              : kinds[r.kind]}
        </h1>
        <span className="meta">
          {i + 1} / {r.items.length}
        </span>
      </div>
      <Bar value={(100 * (test ? answered : r.results.length)) / r.items.length} />
      {test && (
        <div className="navigator">
          {r.items.map((_, j) => (
            <button
              type="button"
              key={j}
              aria-label={'Question ' + (j + 1)}
              aria-current={j === i ? 'step' : undefined}
              aria-description={[
                r.flags.includes(j) ? 'Flagged' : '',
                r.replies[j]?.trim() ? 'Answered' : 'Unanswered',
              ]
                .filter(Boolean)
                .join(', ')}
              className={
                (j === i ? 'current ' : r.replies[j]?.trim() ? 'filled ' : '') +
                (r.flags.includes(j) ? 'flagged' : '')
              }
              onClick={() => jump(j)}
            >
              {j + 1}
              {r.flags.includes(j) && <Flag size={16} aria-hidden />}
            </button>
          ))}
          <button className="text" onClick={() => ask('finish')}>
            Submit test
          </button>
        </div>
      )}
      {test && <PaceClock run={r} />}
      <section className="card question" key={i}>
        <div className="toolbar">
          <div className="eyebrow">
            {test || r.kind === 'moves' || r.kind === 'night' || item.level === 5
              ? 'Problem ' + (i + 1)
              : (unitOf(item)?.title ?? lookup[item.id].title)}{' '}
            · {difficulty[item.level]}
          </div>
          {test ? (
            <button
              className={'icon ' + (marked ? 'running' : '')}
              aria-label="Flag for review"
              aria-pressed={marked}
              onClick={mark}
            >
              <Flag fill={marked ? 'currentColor' : 'none'} size={18} />
            </button>
          ) : combo > 1 ? (
            <span className="tag gold">
              <Flame size={14} />
              {combo} in a row
            </span>
          ) : null}
        </div>
        <h2>
          <Prose text={p.ask} />
        </h2>
        {p.tex && (
          <div className="math-panel">
            <MathText tex={p.tex} block />
          </div>
        )}
        {p.choices ? (
          <div className="options">
            {p.choices.map((c, j) => (
              <button
                key={c}
                disabled={!!result}
                className={'option ' + (val === c ? 'chosen ' : '') + (result && p.key === c ? 'right' : '')}
                onClick={() => put(c)}
                aria-pressed={val === c}
              >
                <span className="small-no">{j + 1}</span>
                <span className="grow">
                  <Prose text={c} />
                </span>
                {(val === c || (result && p.key === c)) && <Check size={17} />}
              </button>
            ))}
          </div>
        ) : (
          <div className="answer-box">
            <label htmlFor="answer">{p.samples ? 'Antiderivative' : 'Your answer'}</label>
            <input
              id="answer"
              ref={input}
              value={val}
              readOnly={!!result}
              placeholder={
                p.samples ? 'Expression in x, e.g. x^2/2 + C' : 'Exact value or decimal, e.g. pi/4'
              }
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
              maxLength={240}
              onChange={(e) => put(e.target.value)}
            />
            {!result && (
              <>
                <div className="keypad">
                  {[
                    ['π', 'pi'],
                    ['√', 'sqrt('],
                    ['^', '^'],
                    ['/', '/'],
                    ['×', '*'],
                    ['−', '-'],
                    ['(', '('],
                    [')', ')'],
                    ...(p.samples ? [['+ C', '+C']] : []),
                  ].map(([label, v]) => (
                    <button key={v} onMouseDown={(e) => e.preventDefault()} onClick={() => insert(v)}>
                      {label}
                    </button>
                  ))}
                </div>
                <InputHelp primitive={!!p.samples} />
              </>
            )}
          </div>
        )}
        {error && (
          <p role="alert" className="fail">
            {error}
          </p>
        )}
        {test && !p.choices && val.trim() && grade(p, val).error && (
          <small className="fail">Check your answer format. {grade(p, val).error}</small>
        )}
        {!test && hint && !result && (
          <div className="notice">
            <Prose text={p.hint} />
          </div>
        )}
        {!test && !result && (
          <div className="toolbar solve-buttons">
            <button className="text" disabled={hint} onClick={() => updateRun({ hints: [...r.hints, i] })}>
              <Lightbulb />
              {hint ? 'Hint used' : 'Get hint'}
            </button>
            <div className="row">
              <button className="text muted" onClick={() => check(true)}>
                Reveal
              </button>
              <button className="btn primary" onClick={() => check()}>
                Check answer <ArrowRight />
              </button>
            </div>
          </div>
        )}
        {test && (
          <div className="toolbar solve-buttons">
            <button className="btn" disabled={!i} onClick={() => jump(i - 1)}>
              <ChevronLeft />
              Previous
            </button>
            <button className="btn primary" onClick={next}>
              {last ? 'Review & submit' : 'Next'}
              <ArrowRight />
            </button>
          </div>
        )}
        {test && (
          <label className="self-audit">
            <input type="checkbox" checked={hint} onChange={() => updateRun({ hints: toggle(r.hints, i) })} />
            I guessed or used help{hint && <small>Excluded from readiness and XP</small>}
          </label>
        )}
        {result && (
          <div ref={feedback} className="feedback">
            {s.settings.celebrate && result.ok && result.xp > 0 && (
              <div className="burst" aria-hidden="true">
                {['∫', 'π', '∇', 'θ', '∞', 'Σ'].map((x, i) => (
                  <span key={x} style={{ left: 15 + i * 14 + '%', animationDelay: i * 0.04 + 's' }}>
                    {x}
                  </span>
                ))}
              </div>
            )}
            <Solution q={p} a={result} />
            <div className="toolbar">
              <button className="text" onClick={() => go(pathOf(item))}>
                Review lesson
              </button>
              <button className="btn primary" autoFocus onClick={next}>
                {last ? 'See results' : 'Next problem'} <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </section>
      <small className="caption">
        {test
          ? 'Answers save automatically. The clock continues when you leave.'
          : 'Hints waive XP. Revealing a solution records a miss. Press Enter to continue.'}
      </small>
      {confirm === 'finish' && (
        <Modal title="Submit your test?" close={() => ask('')}>
          <p>
            {answered} of {r.items.length} answered · {r.flags.length} flagged. Blank answers will count as
            incorrect.
          </p>
          {!!r.hints.length && (
            <p>
              {r.hints.length} marked as guesses or assisted. Correct answers still count toward your raw
              score. Readiness uses unaided solves.
            </p>
          )}
          <div className="actions">
            <button className="btn" onClick={() => ask('')}>
              Keep working
            </button>
            <button className="btn primary" onClick={sendToReview}>
              Submit now
            </button>
          </div>
        </Modal>
      )}
      {confirm === 'wrap' && (
        <Modal title="Finish this block?" close={() => ask('')}>
          <p>
            Keep {r.results.length} checked answers and record {r.items.length - r.results.length} unchecked
            problems as misses, including any unsubmitted work. You can revisit them after the checkpoint.
          </p>
          <div className="actions">
            <button className="btn" onClick={() => ask('')}>
              Keep working
            </button>
            <button
              className="btn primary"
              onClick={() => {
                const at = Date.now()
                const blanks = r.items
                  .slice(r.results.length)
                  .map((a, j) => ({
                    ...a,
                    answer: '',
                    at,
                    ms: j === 0 && !result ? at - r.entered : 0,
                    ok: false,
                    hint: false,
                    xp: 0,
                  }))
                complete(r, [...r.results, ...blanks], r.results.length)
              }}
            >
              Finish with misses
            </button>
          </div>
        </Modal>
      )}
      {confirm === 'exit' && (
        <Modal title="Leave this set?" close={() => ask('')}>
          <p>
            Resume from your dashboard.
            {test ? ' The clock will keep running.' : ' Your checked attempts are already saved.'}
          </p>
          <div className="actions">
            <button
              className="btn"
              onClick={() => {
                set({ run: null })
                go(sprint ? sprintRoute(sprint.d) : 'practice')
              }}
            >
              Discard set
            </button>
            <button className="btn primary" onClick={() => go('dashboard')}>
              Save & leave
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
export default function Solve({ page, param }: { page: string; param: string }) {
  const s = useStudy(),
    r = page === 'solve' ? s.run : s.history.find((r) => r.uid === Number(param))
  if (!r)
    return (
      <div className="card">
        <h2>No active set</h2>
        <button className="btn solo" onClick={() => go('practice')}>
          Go to practice <ArrowRight />
        </button>
      </div>
    )
  return page === 'solve' ? <Runner key={r.uid} r={r} /> : <Results r={r} />
}
