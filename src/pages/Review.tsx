import { Fragment, useState } from 'react'
import { ArrowRight, Check, ChevronRight, Clock3, Coffee, Timer, RotateCcw } from 'lucide-react'
import { lookup, review, num, type Mode } from '../data/course'
import { go, set, start, useStudy, type Run } from '../state'
import { MathText, Prose } from '../Math'
import { PageTitle, Bar } from '../ui'
import {
  clean,
  currentSession,
  groupFor,
  phaseName,
  progress,
  sessionOf,
  sessions,
  tag,
  unitOf,
  units,
  type Unit,
} from '../review/catalog'
import { lessons } from '../review/lessons'
import { Figure } from './Figures'
import '../review/review.css'

const begin = (day: number, p: string) => import('../review/sets').then((m) => m.launch(day, p))
const choose = (mode: Mode) => {
  set({ mode, last: '' })
  go('plan')
}
function Focus({ mins }: { mins: number }) {
  const { timer } = useStudy()
  const duration = mins * 60
  const active = timer.end > Date.now() && timer.duration === duration
  return (
    <button
      type="button"
      className="text"
      onClick={() => {
        if (timer.end > Date.now() && !confirm('Replace the current focus timer?')) return
        set({ timer: { duration, left: duration, end: Date.now() + duration * 1000 } })
      }}
    >
      <Timer size={16} />
      {active ? 'Restart' : 'Start'} {mins} min timer
    </button>
  )
}
function Score({ run }: { run?: Run }) {
  return run ? (
    <button className="text prep-score" onClick={() => go('results/' + run.uid)}>
      {run.results.filter(clean).length}/{run.results.length} unaided <ChevronRight size={14} />
    </button>
  ) : null
}
const plots: Record<string, string> = {
  powers: 'anti',
  squares: 'roots',
  split: 'forms',
  domain: 'function',
  logs: 'forms',
  circle: 'polar',
  identities: 'trig',
  regions: 'multiple',
  sides: 'paths',
  growth: 'improper',
  chain: 'sub',
  reverse: 'forms',
  motion: 'motion',
  extrema: 'critical',
  sums: 'definite',
  space: 'dot',
}
const examples = ['circle', 'regions', 'logs', 'extrema']
function Skill({ u }: { u: Unit }) {
  const s = useStudy(),
    d = sessionOf(u),
    { latest, active } = progress(s, d)
  const ex = lessons[u.key],
    parent = lookup[u.id]
  const [n, reveal] = useState(0)
  const entry = latest('entry')?.results.find((a) => unitOf(a) === u)
  const run = latest(u.key)
  const label = active?.focus === tag(d, u.key) ? 'Resume drill' : run ? 'Fresh drill' : 'Start drill'
  const drill = (
    <button className="btn primary" onClick={() => begin(d, u.key)}>
      {label} · 5 problems <ArrowRight />
    </button>
  )
  return (
    <div className="prep">
      <PageTitle
        title={u.title}
        sub={u.cue}
        back={['Session ' + (d + 1) + ' · 8-hour review', 'review/' + (d + 1)]}
        action={drill}
      />
      <div className="prep-grid">
        <article className="prep-chapter" style={{ fontSize: s.settings.readSize }}>
          <div className="eyebrow">
            Skill {num(units.indexOf(u) + 1)} / 16 · {u.mins} minutes
          </div>
          <p>
            <Prose text={ex.idea} />
          </p>
          <MathText block tex={ex.rule} />
          <p>
            <Prose text={ex.method} />
          </p>
          <section className="prep-example">
            <div className="toolbar">
              <h2>Try it on paper</h2>
              <small>{n} / 3</small>
            </div>
            <p>
              <Prose text={ex.tryIt} />
            </p>
            {ex.steps.slice(0, n).map((v, i) => (
              <div key={v} className="prep-step">
                <b>{i + 1}</b>
                <span>
                  <Prose text={v} />
                </span>
              </div>
            ))}
            {n < 3 ? (
              <button className="btn" onClick={() => reveal(n + 1)}>
                Reveal step {n + 1} <ChevronRight />
              </button>
            ) : (
              <button className="text" onClick={() => reveal(0)}>
                <RotateCcw />
                Hide the solution
              </button>
            )}
          </section>
          <div className="prep-trap">
            <div className="eyebrow">Common mistake</div>
            <Prose text={ex.trap} />
          </div>
          <h2>Where this comes up</h2>
          <p>
            <Prose text={ex.bridge} />
          </p>
          <details className="prep-plot">
            <summary>
              {examples.includes(u.key)
                ? 'Explore this example'
                : 'Explore a related diagram · ' + lookup[plots[u.key]].title}
            </summary>
            <Figure id={examples.includes(u.key) ? 'prep-' + u.key : plots[u.key]} />
          </details>
          <div className="actions">
            {drill}
            <Score run={run} />
          </div>
        </article>
        <div className="prep-sidebar">
          <section className="card">
            <h3>Time plan</h3>
            <p>
              {u.mins - 14} min to read and reconstruct the example. Spend 12 min solving and 2 min explaining
              your first move from memory.
            </p>
            {entry && !run && (
              <div className="prep-feedback">
                {clean(entry)
                  ? 'Diagnostic solved unaided. Your first drill finishes with a harder application.'
                  : 'Review the diagnostic miss. Your drill repeats the opening skill with new numbers.'}{' '}
                <Score run={latest('entry')} />
              </div>
            )}
            {run && (
              <div className="prep-feedback">
                {run.results.every(clean)
                  ? 'Drill solved independently. Reconstruct the two-minute recall prompt in your results.'
                  : 'Revisit the first missed or assisted step. Your next drill includes another version.'}{' '}
                <Score run={run} />
              </div>
            )}
            <Focus mins={u.mins} />
          </section>
          <section className="card">
            <h3>Next in Calculus II</h3>
            {u.later.map((id) => (
              <button key={id} className="link-row" onClick={() => go('lesson/' + id)}>
                {lookup[id].title}
                <ChevronRight />
              </button>
            ))}
          </section>
          <section className="card">
            <small>Optional reference chapter</small>
            <button className="link-row" onClick={() => go('lesson/' + u.id)}>
              {parent.title}
              <ChevronRight />
            </button>
            <small>{parent.source}</small>
          </section>
        </div>
      </div>
    </div>
  )
}
const stamp = (t: number) => Math.floor(t / 60) + ':' + num(t % 60)
function Overview({ day: d, embedded }: { day: number; embedded: boolean }) {
  const s = useStudy(),
    { next, count, active, done, latest } = progress(s, d)
  const group = groupFor(d)
  const entry = latest('entry'),
    exit = latest('exit')
  const gaps = exit?.results.filter((a) => !clean(a)) ?? []
  const actions = [
    { key: 'entry', mins: 10, cue: 'Eight short questions, one per skill. Work from memory.' },
    ...group,
    { key: 'exit', mins: 20, cue: 'Eight unseen formats in mixed order. Flag any answers you guessed.' },
    {
      key: 'repair',
      mins: 20,
      cue: 'Review the first wrong step, then solve new versions. Clean check? Revisit your slowest solves.',
    },
  ]
  const open = (p: string) => {
    const u = group.find((u) => u.key === p)
    if (active?.focus === tag(d, p)) go('solve')
    else if (u) go('review/' + u.key)
    else void begin(d, p)
  }
  const recommend = active?.focus.split('-')[2] ?? next
  const direct = !embedded && s.mode !== 2
  return (
    <div className="prep">
      {!embedded && (
        <PageTitle
          title="8-hour review"
          sub="Two four-hour sessions for Calculus II, including practice, breaks and corrections."
          back={['Study plan', 'plan']}
          action={
            direct ? (
              <button className="btn" onClick={() => set({ mode: 2, last: '' })}>
                Use as my study plan
              </button>
            ) : undefined
          }
        />
      )}
      <div className="prep-switch">
        {sessions.map((title, i) => (
          <button key={title} aria-pressed={i === d} onClick={() => go('review/' + (i + 1))}>
            <small>Session {num(i + 1)} · 4 h</small>
            <b>{title}</b>
          </button>
        ))}
      </div>
      <div className="prep-grid">
        <div className="prep-route">
          {actions.map(({ key, mins, cue }, i) => {
            const time =
              actions.slice(0, i).reduce((n, x) => n + x.mins, 0) + (i > 3 ? 5 : 0) + (i > 6 ? 5 : 0)
            const check = entry?.results.find((a) => unitOf(a)?.key === key)
            const locked = key === 'repair' && !done('exit')
            const run = latest(key)
            const needs = check && !clean(check) && !run
            return (
              <Fragment key={key}>
                {(i === 4 || i === 7) && (
                  <div className="prep-break">
                    <span>{stamp(time - 5)}</span>
                    <Coffee size={17} /> Break <Focus mins={5} />
                  </div>
                )}
                <div
                  className={
                    'prep-slot ' + (recommend === key ? 'here ' : '') + (done(key) ? 'finished' : '')
                  }
                >
                  <button disabled={locked} className="prep-open" onClick={() => open(key)}>
                    <span className="prep-at">{stamp(time)}</span>
                    <span className="prep-pin">{done(key) ? <Check size={14} /> : null}</span>
                    <span>
                      <b>{phaseName(key)}</b> {needs && <em>Revisit</em>}
                      <small>{locked ? 'Complete the checkpoint to build your correction set.' : cue}</small>
                    </span>
                    <span className="prep-time">{mins} min</span>
                    <ChevronRight size={16} />
                  </button>
                  {run && <Score run={run} />}
                </div>
              </Fragment>
            )
          })}
          <div className="prep-break">
            <span>4:00</span> End of session
          </div>
        </div>
        <div className="prep-sidebar">
          <section className="card prep-now">
            <div className="eyebrow">{active ? 'In progress' : next ? 'Up next' : 'All sets submitted'}</div>
            <h2>{phaseName(recommend)}</h2>
            <Bar value={(100 * count) / actions.length} />
            <small>
              {count} of {actions.length} sets completed · 240 min planned
            </small>
            {recommend ? (
              <>
                <p>
                  {recommend === 'entry'
                    ? 'Allow 75 seconds per question. Misses will shape your drills.'
                    : recommend === 'exit'
                      ? 'Allow 2½ minutes per problem. The clock continues after you leave.'
                      : recommend === 'repair'
                        ? 'Write one sentence about each mistake. Use the rest of your time for a fresh set.'
                        : group.find((u) => u.key === recommend)?.cue}
                </p>
                <button className="btn primary" onClick={() => open(recommend)}>
                  {active
                    ? 'Resume set'
                    : recommend === 'entry'
                      ? 'Start diagnostic'
                      : recommend === 'exit'
                        ? 'Start checkpoint'
                        : recommend === 'repair'
                          ? 'Start corrections'
                          : 'Open skill'}{' '}
                  <ArrowRight />
                </button>
              </>
            ) : (
              <p>Use the independent score below to decide what to revisit.</p>
            )}
          </section>
          <section className="card prep-check">
            <h3>Closed-book check</h3>
            {exit ? (
              <>
                <Score run={exit} />
                <p>
                  {gaps.length
                    ? 'Rebuild these skills before relying on them in class.'
                    : 'Every skill solved independently. Repeat on a later day to test retention.'}
                </p>
                {gaps.map((a) => (
                  <button key={a.seed} className="link-row" onClick={() => go('review/' + unitOf(a)!.key)}>
                    {unitOf(a)!.title}
                    <ChevronRight />
                  </button>
                ))}
                {latest('repair') && (
                  <p>
                    Last correction set · <Score run={latest('repair')} />
                  </p>
                )}
                <button className="text solo" onClick={() => open('exit')}>
                  Retake checkpoint <RotateCcw />
                </button>
              </>
            ) : (
              <p>
                Aim for 8 of 8 unaided. Finishing all the sets tracks coverage. The checkpoint tests what you
                can do independently.
              </p>
            )}
          </section>
          <details className="card prep-refs">
            <summary>Extra reading & practice</summary>
            <p>
              Optional practice outside the eight hours. Try one harder application per skill or revisit the
              five original chapters.
            </p>
            <button className="text" onClick={() => open('apply')}>
              Application set · 8 problems <ArrowRight />
            </button>
            {review.map((t) => (
              <button key={t.id} className="link-row" onClick={() => go('lesson/' + t.id)}>
                {t.title}
                {s.read.includes(t.id) ? <Check /> : <ChevronRight />}
              </button>
            ))}
            <button className="text solo" onClick={() => start('check', 'u0', -1, 8)}>
              <Clock3 /> Mixed check · 20 min
            </button>
          </details>
        </div>
      </div>
      <div className="actions prep-end">
        {d === 0 ? (
          <button className="btn" onClick={() => go('review/2')}>
            Go to session 2 <ArrowRight />
          </button>
        ) : (
          <>
            <button className="btn" onClick={() => choose(0)}>
              Continue course pace <ArrowRight />
            </button>
            <button className="btn" onClick={() => choose(1)}>
              Open 10-day sprint <ArrowRight />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
export default function Review({ param, embedded = false }: { param: string; embedded?: boolean }) {
  const s = useStudy()
  const u = units.find((u) => u.key === param)
  return u ? (
    <Skill u={u} />
  ) : (
    <Overview day={param === '2' ? 1 : param === '1' ? 0 : currentSession(s)} embedded={embedded} />
  )
}
