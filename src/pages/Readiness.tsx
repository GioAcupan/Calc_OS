import { useState, useEffect, useMemo } from 'react'
import { ArrowRight, ChevronRight, Clock3, Gauge, BookOpen, Timer, GraduationCap, Trophy } from 'lucide-react'
import { clock, go, start, useStudy, type State } from '../state'
import { lookup, num } from '../data/course'
import { methodKey } from '../practice/weeklySets'
import { papers } from '../practice/papers'
import {
  labels,
  ledger,
  scopes,
  beginCheck,
  beginPaper,
  cap,
  reason,
  prioritized,
  benchmark,
  isMethod,
  repairPath,
  freshTest,
  type Evidence,
  type Status,
} from '../practice/readiness'
import { PageTitle } from '../ui'
import ExamPlan from './ExamPlan'
import { daysLeft, names } from '../practice/goal'

const formatDate = (date: number) =>
  new Date(date).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
const statusOrder: Status[] = ['repair', 'due', 'new', 'wait', 'ready']
const path = (r: Evidence) =>
  isMethod(r.skill) ? 'techniques/' + methodKey(r.skill) : 'lesson/' + r.skill.id
const scopePath = (key: string) => 'readiness/' + key
function useLedger(s: State) {
  const [tick, refresh] = useState(0)
  useEffect(() => {
    const update = () => refresh((n) => n + 1)
    const id = setInterval(update, 30000)
    window.addEventListener('focus', update)
    return () => {
      window.removeEventListener('focus', update)
      clearInterval(id)
    }
  }, [])
  return useMemo(() => ledger(s), [s.attempts, s.history, tick])
}

export function ReadinessLine() {
  const s = useStudy(),
    table = useLedger(s)
  const [current] = scopes(s, table)
  const objective = s.objective
  const active = [...table.values()].filter((r) => r.status === 'repair' || r.status === 'due')
  const covered = current.skills.filter((m) => table.get(m)?.status === 'ready').length
  const next = [...table.values()].filter((e) => e.due > Date.now()).sort((a, b) => a.due - b.due)[0]
  return (
    <button
      className="readiness-line"
      onClick={() => go(scopePath(objective ? 'goal' : active.length ? 'due' : 'current'))}
    >
      <Gauge size={20} />
      <strong>Readiness</strong>
      <span>
        {objective
          ? names[objective.key] + ' · ' + daysLeft(objective.date)
          : active.length
            ? active.length + ' to revisit across your training'
            : covered + ' of ' + current.skills.length + ' retained · ' + current.title}
      </span>
      <span className="rl-side">
        {objective
          ? 'Exam plan'
          : active.length
            ? 'Review queue'
            : next
              ? 'Next check · ' + formatDate(next.due)
              : 'Try a blind check'}{' '}
        <ArrowRight size={16} />
      </span>
    </button>
  )
}

// The two concentric tracks use the same angle for the same skill.
function Dial({ rows }: { rows: Evidence[] }) {
  const n = rows.length,
    done = rows.filter((e) => e.status === 'ready').length
  const point = (r: number, t: number) => [130 + r * Math.sin(t), 130 - r * Math.cos(t)]
  const arc = (r: number, i: number) => {
    const gap = Math.min(0.038, 0.8 / Math.max(1, n)),
      a = (2 * Math.PI * i) / n + gap / 2,
      b = (2 * Math.PI * (i + 1)) / n - gap / 2
    return `M ${point(r, a)} A ${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${point(r, b)}`
  }
  return (
    <div
      className="proof-dial"
      role="img"
      aria-label={
        done +
        ' out of ' +
        n +
        ' retained. ' +
        rows.filter((e) => e.count > 0).length +
        ' with a timed success.'
      }
    >
      <svg viewBox="0 0 260 260" aria-hidden="true">
        <defs>
          <radialGradient id="dial-light">
            <stop stopColor="#143451" stopOpacity=".65" />
            <stop offset="1" stopColor="#0b192b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="130" cy="130" r="130" fill="url(#dial-light)" />
        {[72, 107, 121].map((r) => (
          <circle key={r} cx="130" cy="130" r={r} fill="none" stroke="#22374d" strokeWidth=".8" />
        ))}
        {Array.from({ length: 100 }, (_, i) => (
          <path
            key={i}
            d={
              'M' +
              point(i % 5 === 0 ? 110 : 114, (Math.PI * i) / 50) +
              ' L' +
              point(i % 5 === 0 ? 120 : 118, (Math.PI * i) / 50)
            }
            stroke={i % 5 === 0 ? '#53748f' : '#2f485f'}
            strokeWidth="1"
          />
        ))}
        {rows.map((r, i) => (
          <g key={i} className={'proof-' + r.status}>
            <title>{r.skill.title + ' · ' + labels[r.status]}</title>
            <path
              d={arc(84, i)}
              fill="none"
              stroke={r.count ? 'var(--brand)' : r.status === 'repair' ? 'var(--red)' : '#253950'}
              strokeWidth="8"
            />
            <path
              d={arc(96, i)}
              fill="none"
              stroke={r.status === 'ready' ? 'var(--green)' : r.status === 'due' ? 'var(--gold)' : '#253950'}
              strokeWidth="8"
            />
          </g>
        ))}
        <path d="M126 5h8l-4 6Z" fill="var(--brand)" />
      </svg>
      <div>
        <b>
          {done}
          <i> / {n}</i>
        </b>
        <small>Retained</small>
      </div>
    </div>
  )
}

function Record({ row, scope }: { row: Evidence; scope: string }) {
  const { skill: m, last, status, due, count, failure } = row
  const sample = failure ?? last
  return (
    <details className={'proof-row proof-' + status}>
      <summary>
        <span className="proof-dot" />
        <span className="grow">
          <b>{m.title}</b>
          <small>
            {lookup[m.id].title}
            {!isMethod(m) && ' · Synthesis'}
          </small>
        </span>
        <span className="proof-state">
          {labels[status]}
          <small>{failure ? reason(failure) : due ? formatDate(due) : cap(m) + ' min target'}</small>
        </span>
        <ChevronRight size={16} />
      </summary>
      <div className="proof-body">
        {sample ? (
          <p>
            {failure ? 'Last setback' : 'Latest attempt'} · {formatDate(sample.at)} ·{' '}
            {clock(sample.ms / 1000)} · {sample.ok && !sample.hint ? 'Correct' : reason(sample)}.{' '}
            {failure
              ? 'A different timed solve will restart this technique.'
              : count
                ? 'Qualifying solves in this sequence · ' + count + '.'
                : 'Take a timed check to start the sequence.'}
          </p>
        ) : (
          <p>
            Learn the technique, then test it with the method hidden. The time target is {cap(m)} minutes.
          </p>
        )}
        <div className="actions">
          {failure && (
            <button className="btn compact" onClick={() => go(repairPath(failure))}>
              Rebuild this solve <ArrowRight />
            </button>
          )}
          <button className="text" onClick={() => (sample ? freshTest(sample) : beginCheck([row], scope, 1))}>
            Timed variant · {cap(m)} min <Timer />
          </button>
          <button className="text" onClick={() => go(path(row))}>
            <BookOpen />
            {isMethod(m) ? 'Guided example' : 'Review lesson'}
          </button>
        </div>
      </div>
    </details>
  )
}

function Benchmark({ scope, s }: { scope: string; s: State }) {
  const score = benchmark(s, scope)
  if (!score) return null
  const { kind, needed, streak, recent, minimum, length } = score
  const paper = papers.find((p) => scope === 'paper-' + p.key)
  const last = recent[0]
  const label = kind === 'race' ? 'FTC rounds' : kind === 'paper' ? 'Synthesis papers' : 'Full mock exams'
  const launch = () => (paper ? beginPaper(paper) : start(kind, 'all', -1, length))
  return (
    <div className="exam-proof">
      <div className="toolbar">
        <h2>{label}</h2>
        {kind === 'race' ? <Trophy /> : <GraduationCap />}
      </div>
      <div className="proof-days">
        {Array.from({ length: needed }, (_, i) => (
          <span key={i} className={i < streak ? 'passed' : ''} />
        ))}
      </div>
      <b>
        {Math.min(streak, needed)} of {needed} qualifying days
      </b>
      <p>
        Score at least {minimum}/{length} on {needed} different days.{' '}
        {kind !== 'race' && !paper ? 'This uses your ' + s.settings.goal + '% grade planner target. ' : ''}
        Only the latest full attempt on each day counts. A score below target breaks the streak. Guesses and
        assisted answers earn no credit here.
      </p>
      <small>Last 30 days · Saved sessions only</small>
      {last && (
        <button className="link-row" onClick={() => go('results/' + last.uid)}>
          <span className="grow">
            Unaided score · {last.results.filter((a) => a.ok && !a.hint).length}/{length}
          </span>
          <ChevronRight />
        </button>
      )}
      {!paper && (
        <button className="btn solo" onClick={launch}>
          {kind === 'race' ? 'Start FTC round' : 'Take full mock'}
          <ArrowRight />
        </button>
      )}
    </div>
  )
}

export default function Readiness({ param }: { param: string }) {
  const s = useStudy(),
    table = useLedger(s)
  const lists = scopes(s, table)
  const chosen = lists.find((v) => v.key === param) ?? lists[0]
  const { key, skills, title, paper } = chosen
  const rows = skills.map((m) => table.get(m)!)
  const [filter, pick] = useState<Status | 'all'>('all')
  if (param === 'goal') return <ExamPlan table={table} />
  const visible = rows.filter((e) => filter === 'all' || e.status === filter)
  const pending = rows.filter((e) => !['wait', 'ready'].includes(e.status))
  const batch = prioritized(pending, () => 0.999).slice(0, 4)
  const [first] = batch
  const next = rows.filter((r) => r.due > Date.now()).sort((a, b) => a.due - b.due)[0]
  const count = Math.min(4, pending.length)
  const mins = batch.reduce((n, e) => n + cap(e.skill), 0)
  const due = lists.find((l) => l.key === 'due')!.skills.length
  const rebuild = first?.failure
  const canCheck = !!count
  const begin = () => (paper ? beginPaper(paper) : beginCheck(key === 'due' ? batch : pending, key, count))
  const click = () => {
    if (s.run) return go('solve')
    if (!paper && rebuild) return go(repairPath(rebuild))
    if (!paper && !canCheck) return go(scopePath(due ? 'due' : 'paper-mid'))
    return begin()
  }
  return (
    <div className="readiness">
      <PageTitle
        title="Readiness"
        action={
          <div className="scope-actions">
            <button className="text" onClick={() => go('readiness/goal')}>
              {s.objective ? 'Exam plan' : 'Set exam date'}
              <ArrowRight />
            </button>
            <select
              aria-label="Readiness coverage"
              value={key}
              onChange={(e) => go(scopePath(e.target.value))}
            >
              <optgroup label="Training">
                {lists
                  .filter((l) => !l.paper)
                  .map((l) => (
                    <option key={l.key} value={l.key}>
                      {l.title}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Synthesis papers">
                {lists
                  .filter((l) => l.paper)
                  .map((l) => (
                    <option key={l.key} value={l.key}>
                      {l.title}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>
        }
      />
      <div className="proof-main">
        <Dial rows={rows} />
        <div className="proof-copy">
          <div className="eyebrow">
            {paper
              ? 'Synthesis · ' + (paper.key === 'ftc' ? '18' : '36') + ' min'
              : title + ' · ' + rows.length + ' ' + (rows.length === 1 ? 'technique' : 'techniques')}
          </div>
          <h2>
            {paper
              ? paper.title
              : rebuild
                ? 'Rebuild a missed step'
                : canCheck
                  ? first.status === 'due'
                    ? 'Time for a recheck'
                    : 'Take a blind check'
                  : next
                    ? 'Let it rest'
                    : 'Queue clear'}
          </h2>
          <p>
            {paper
              ? paper.description +
                ' Six problems from eight families. Solve on paper, then enter each final answer.'
              : rebuild
                ? lookup[rebuild.id].title +
                  ' · ' +
                  reason(rebuild) +
                  '. Rework the intermediate steps, then solve a different version under time.'
                : canCheck
                  ? 'Work without notes or hints. The methods stay hidden until submission. Solve a different version at least 24 hours later to earn retention.'
                  : next
                    ? 'Your next check opens ' +
                      formatDate(next.due) +
                      '. An early repeat will not move that date forward.'
                    : 'No missed or overdue techniques. Test a broader selection or try a synthesis paper.'}
          </p>
          <div className="actions">
            <button className="btn primary" onClick={click}>
              {s.run
                ? 'Resume active set'
                : paper
                  ? 'Start synthesis paper'
                  : rebuild
                    ? 'Rebuild this solve'
                    : canCheck
                      ? 'Start blind check'
                      : due
                        ? 'Open review queue'
                        : 'Explore synthesis'}
              <ArrowRight />
            </button>
            {!s.run && !!rebuild && !paper && (
              <button className="text" onClick={begin}>
                Check again · {mins} min <Timer />
              </button>
            )}
            {!s.run && (!rebuild || paper) && (paper || canCheck) && (
              <span className="meta">
                <Clock3 size={16} />
                {paper ? 6 : count} {paper || count !== 1 ? 'problems' : 'problem'} ·{' '}
                {paper ? (paper.key === 'ftc' ? 18 : 36) : mins} min
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="proof-rules">
        <details>
          <summary>How retention works</summary>
          <p>
            One segment per technique. The inner ring records a correct timed solve within the pace target.
            The outer ring lights after a different timed solve at least 24 hours later. Recheck after 3, 7
            and then 14 days. An overdue technique leaves the retained total until you pass again. A gap over
            30 days restarts the sequence.
          </p>
          <p>
            Nightmare problems allow 5 minutes each. Synthesis allows 6, or 3 for FTC. A miss, hint or timed
            answer over pace resets the sequence. Untimed wins, early repeats and the last six versions cannot
            advance it. Times are practice goals. The checks measure final answers, so verify your written
            reasoning too.
          </p>
        </details>
        {key !== 'due' && due > 0 && (
          <button className="text" onClick={() => go(scopePath('due'))}>
            {due} due or missed <ArrowRight />
          </button>
        )}
      </div>
      <section className="paper-list">
        <div className="toolbar">
          <h2>Synthesis papers</h2>
          <small>32 problem families</small>
        </div>
        <p>Combine techniques without being told which ones to use. Start here after individual drills.</p>
        <div className="paper-choices">
          {papers.map((p, i) => (
            <button key={p.key} aria-pressed={paper === p} onClick={() => go(scopePath('paper-' + p.key))}>
              <span>{num(i + 1)}</span>
              <b>{p.title}</b>
              <small>
                {i === 3 ? 18 : 36} min <ArrowRight size={15} />
              </small>
            </button>
          ))}
        </div>
      </section>
      <div className="proof-content">
        <div className="proof-list">
          <div className="toolbar">
            <h2>{paper ? 'Problem families' : 'Techniques'}</h2>
            <select
              aria-label="Filter by evidence"
              value={filter}
              onChange={(e) => pick(e.target.value as Status | 'all')}
            >
              <option value="all">All ({rows.length})</option>
              {statusOrder.map((k) => (
                <option key={k} value={k}>
                  {labels[k]} ({rows.filter((e) => e.status === k).length})
                </option>
              ))}
            </select>
          </div>
          {paper && (
            <small>
              Open a row after your test to revisit a problem. Titles can give away the first move.
            </small>
          )}
          {!visible.length && <p className="solo">No techniques in this selection.</p>}
          {(paper ? visible : prioritized(visible, () => 0.999)).map((row) => (
            <Record key={row.skill.title} row={row} scope={key} />
          ))}
        </div>
        <div>
          <Benchmark scope={key} s={s} />
          <div className="next-steps">
            <h2>Next checks</h2>
            {rows
              .filter((e) => e.due)
              .sort((a, b) => a.due - b.due)
              .slice(0, 4)
              .map((e) => (
                <div key={e.skill.title}>
                  <small>{formatDate(e.due)}</small>
                  {e.skill.title}
                </div>
              ))}
            {!rows.some((e) => e.due) && <p>Pass a timed problem to schedule its next check.</p>}
            <button className="text" onClick={() => go('plan')}>
              Study plan <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
