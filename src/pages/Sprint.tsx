import { NextMove, Passage } from '../Reading'
import { Fragment, useState, useEffect } from 'react'
import { ArrowRight, Check, ChevronRight, Coffee, RotateCcw, BookOpen, Clock3 } from 'lucide-react'
import { go, get, set, useStudy, type Run } from '../state'
import { lookup, num } from '../data/course'
import { lessons } from '../data/lessons'
import { Bar, Focus, PageTitle } from '../ui'
import { MathText, Prose, InputHelp } from '../Math'
import { Figure } from './Figures'
import { grade } from '../practice/answer'
import { fresh } from '../practice/base'
import { generate } from '../practice/bank'
import { repairPath } from '../practice/readiness'
import { chime } from '../audio'
import { clean, unitOf } from '../review/catalog'
import {
  days,
  dayOf,
  countFor,
  firstOpen,
  sequence,
  minutes,
  phaseTitle,
  route,
  status,
  pauseAfter,
  topicLabels,
  timed,
  type Phase,
} from '../sprint/plan'
import { launch, exampleFor, guideKey, guideSeed, repairs } from '../sprint/sets'
import { Report } from '../sprint/Report'
import { briefs } from '../sprint/briefs'
import '../review/review.css'
import '../sprint/sprint.css'

const time = (offset: number) => Math.floor(offset / 60) + ':' + num(offset % 60)
const score = (r: Run) => r.results.filter(clean).length + '/' + r.results.length
const captions = (d: number, p: Phase) =>
  ({
    entry:
      d === 1
        ? 'Four quick checks from the prerequisite review.'
        : 'Four questions from prerequisites and earlier days.',
    a: topicLabels(d, 'a'),
    b: topicLabels(d, 'b'),
    studio: 'One guided case, then three independent problems.',
    exam:
      countFor(d, 'exam') +
      ' shuffled problems · ' +
      (d === 10 ? 'All four units' : 'Every topic today') +
      ' · Timed',
    fix: 'Correct three weak or slow solves. Close with a memory check.',
  })[p]
function Score({ run }: { run?: Run }) {
  return run ? (
    <button className="text prep-score" onClick={() => go('results/' + run.uid)}>
      {score(run)} unaided <ChevronRight size={14} />
    </button>
  ) : null
}
function usePlan(d: number) {
  const s = useStudy()
  const select = () => set({ mode: 1, day: d, last: '' })
  useEffect(() => {
    if (s.mode === 1 && d !== s.day) set({ day: d, last: '' })
  }, [s.mode, d, s.day])
  return s.mode === 1 ? null : (
    <button className="btn" onClick={select}>
      Use as my study plan
    </button>
  )
}
function Day({ d, embedded }: { d: number; embedded: boolean }) {
  const s = useStudy(),
    plan = dayOf(d)
  const { next, done, active, latest, count, remaining } = status(s, d)
  const choose = usePlan(d)
  const check = latest('exam'),
    previous = firstOpen(s)
  const completed = days.filter((day) => status(s, day.d).count === sequence.length).length
  const open = (p: Phase) => go(active === p ? 'solve' : route(d, p))
  const gaps = check?.results.filter((a) => !clean(a))
  const old = ['drill', 'test', 'repair'].filter((key) => s.blocks.includes('d' + d + key))
  return (
    <div className="prep dash-sprint">
      {!embedded && (
        <PageTitle
          title="10-day sprint"
          back={['Study plan', 'plan']}
          sub="40 hours · Four hours a day, including breaks and corrections"
          action={choose ?? undefined}
        />
      )}
      <div className="sprint-nav" aria-label="Sprint days">
        {days.map((t) => {
          const progress = status(s, t.d).count
          return (
            <button
              key={t.d}
              aria-pressed={d === t.d}
              title={t.title}
              aria-label={'Day ' + t.d + ' · ' + t.title + ' · ' + progress + '/6 sets'}
              onClick={() => go(route(t.d))}
            >
              <span>
                Day {num(t.d)} {progress === 6 && <Check size={13} />}
              </span>
              <i>
                <i style={{ width: (progress / 6) * 100 + '%' }} />
              </i>
            </button>
          )
        })}
      </div>
      <header className="sprint-heading">
        <div className="eyebrow">Day {num(d)} of 10 · 240 minutes</div>
        <h2>{plan.title}</h2>
        <p>{plan.goal}</p>
      </header>
      <div className="prep-grid">
        <div className="prep-route">
          {sequence.map((p, i) => {
            const elapsed = sequence.slice(0, i).reduce((sum, key) => sum + minutes[key] + pauseAfter(key), 0)
            const locked = p === 'fix' && !done('exam')
            return (
              <Fragment key={p}>
                <div className={'prep-slot ' + (next === p ? 'here ' : '') + (done(p) ? 'finished' : '')}>
                  <button className="prep-open" onClick={() => open(p)} disabled={locked}>
                    <span className="prep-at">{time(elapsed)}</span>
                    <span className="prep-pin">{done(p) && <Check size={14} />}</span>
                    <span>
                      <b>{phaseTitle(d, p)}</b>
                      <small>
                        {locked ? 'Finish the checkpoint to build your corrections.' : captions(d, p)}
                      </small>
                    </span>
                    <span className="prep-time">{minutes[p]} min</span>
                    <ChevronRight size={16} />
                  </button>
                  <Score run={latest(p)} />
                </div>
                {!!pauseAfter(p) && (
                  <div className="prep-break">
                    <span>{time(elapsed + minutes[p])}</span>
                    <Coffee size={17} /> Break <Focus mins={5} />
                  </div>
                )}
              </Fragment>
            )
          })}
          <div className="prep-break">
            <span>4:00</span> End of day {d}
          </div>
        </div>
        <div className="prep-sidebar">
          <section className="card prep-now">
            <div className="eyebrow">{active ? 'In progress' : next ? 'Up next' : 'All sets submitted'}</div>
            <h2>{next ? phaseTitle(d, next) : 'Day ' + d + ' complete'}</h2>
            <Bar value={(100 * count) / 6} />
            <small>
              {count} of 6 sets · {remaining} min in unfinished blocks
            </small>
            {next ? (
              <>
                <p>{captions(d, next)}</p>
                <button className="btn primary" onClick={() => open(next)}>
                  {active
                    ? 'Resume set'
                    : next === 'entry'
                      ? 'Open retrieval check'
                      : next === 'exam'
                        ? 'Open checkpoint'
                        : next === 'fix'
                          ? 'Open corrections'
                          : next === 'studio'
                            ? 'Open workshop'
                            : 'Open lesson block'}{' '}
                  <ArrowRight />
                </button>
              </>
            ) : (
              <>
                <p>{completed} of 10 days complete. Review your unaided scores before advancing.</p>
                <button
                  className="btn primary"
                  onClick={() => go(d < 10 ? route(d + 1) : previous ? route(previous) : 'sprint/report')}
                >
                  {d < 10 ? 'Next day' : previous ? 'Finish day ' + previous : 'Sprint report'} <ArrowRight />
                </button>
              </>
            )}
          </section>
          <section className="card prep-check">
            <h3>Independent score</h3>
            {check ? (
              <>
                <Score run={check} />
                <p>
                  {gaps?.length
                    ? 'Revisit these topics. The correction set starts with checkpoint gaps.'
                    : 'All answers unaided. Use corrections to shorten slower solves.'}
                </p>
                {gaps?.map((a) => (
                  <button className="link-row" key={a.id + a.seed} onClick={() => go(repairPath(a))}>
                    {lookup[a.id].title}
                    <ChevronRight />
                  </button>
                ))}
                <button className="text solo" onClick={() => open('exam')}>
                  Retake checkpoint <RotateCcw />
                </button>
              </>
            ) : (
              <p>
                Aim for {d === 10 ? '7/8' : '5/6'} without help. Submitting records coverage. Hints, guesses
                and blanks stay out of the independent score.
              </p>
            )}
            <button className="text solo" onClick={() => go('sprint/report')}>
              Sprint report <ArrowRight />
            </button>
          </section>
          <details className="card prep-refs">
            <summary>All ten days · {completed} complete</summary>
            {days.map((t) => (
              <button key={t.d} className="link-row" onClick={() => go(route(t.d))}>
                <span>
                  {num(t.d)} · {t.title}
                </span>
                <small>{status(s, t.d).count}/6</small>
              </button>
            ))}
          </details>
          <details className="card prep-refs">
            <summary>Optional full chapters</summary>
            <p>
              Everything assigned is in the two study blocks. Use these chapters for more detail. Full reading
              and sprint progress are separate.
            </p>
            {plan.ids.map((id) => (
              <button key={id} className="link-row" onClick={() => go('lesson/' + id)}>
                {lookup[id].title}
                {s.read.includes(id) ? <Check /> : <ChevronRight />}
              </button>
            ))}
            {!!old.length && <small>Previous sprint checks kept · {old.join(', ')}</small>}
          </details>
        </div>
      </div>
      <div className="toolbar solo">
        <button className="text" onClick={() => go(d > 1 ? route(d - 1) : 'review')}>
          {d > 1 ? 'Previous day' : '8-hour review'}
        </button>
        <button className="btn" onClick={() => go(d < 10 ? route(d + 1) : 'exams')}>
          {d < 10 ? 'Next day' : 'Mock exams'} <ArrowRight />
        </button>
      </div>
    </div>
  )
}

function Chapter({ id, minutes: mins }: { id: string; minutes: number }) {
  const l = lessons[id],
    t = lookup[id]
  const [n, show] = useState(0)
  return (
    <section className="sprint-chapter">
      <div className="eyebrow">
        {t.unit === 5 ? 'AYM application' : t.ftc ? 'Course + FTC' : 'Course'} · {mins} minutes
      </div>
      <h2>{t.title}</h2>
      <p className="sprint-question">
        <Prose text={l.question} />
      </p>
      <Passage text={l.idea} />
      <MathText tex={l.rule} block />
      <Passage text={l.explain.join('\n')} />
      <div className="prep-example">
        <div className="toolbar">
          <h3>Rebuild the example</h3>
          <small>{n} / 3</small>
        </div>
        <p>
          <Prose text={l.example} />
        </p>
        {l.steps.slice(0, n).map((step, i) => (
          <div key={step} className="prep-step">
            <b>{i + 1}</b>
            <Passage text={step} />
          </div>
        ))}
        <NextMove prompt={l.prompts[n]} />
        {n < 3 ? (
          <button className="btn" onClick={() => show(n + 1)}>
            Reveal step {n + 1} <ChevronRight size={15} />
          </button>
        ) : (
          <button className="text" onClick={() => show(0)}>
            Hide steps <RotateCcw />
          </button>
        )}
      </div>
      <div className="prep-trap">
        <div className="eyebrow">Check your work</div>
        <Prose text={l.trap} />
      </div>
      <details className="prep-plot">
        <summary>Explore the diagram</summary>
        <Figure id={id} />
      </details>
      <p>
        <strong>From memory. </strong>
        <Prose text={l.recall} />
      </p>
      <details className="sprint-answer">
        <summary>Check your explanation</summary>
        <p>
          <Prose text={l.answer} />
        </p>
      </details>
    </section>
  )
}

function Guided({ d }: { d: number }) {
  const s = useStudy(),
    key = guideKey(d),
    seed = guideSeed(s, d)
  const q = generate(exampleFor(d, seed)),
    gates = q.gates!
  const i = Math.min(s.guided[key]?.step ?? 0, gates.length + 1)
  const [value, write] = useState(''),
    [error, report] = useState('')
  const gate = gates[i],
    done = i > gates.length
  const advance = (step: number, source = seed) => {
    set({ guided: { ...get().guided, [key]: { step, seed: source } } })
    write('')
    report('')
  }
  return (
    <section className="prep-example sprint-guide">
      <div className="toolbar">
        <h3>Guided case</h3>
        <small>
          {i} / {gates.length + 1}
        </small>
      </div>
      <p>
        <Prose text={q.ask} />
      </p>
      <MathText tex={q.tex} block />
      {gates.slice(0, i).map((g, j) => (
        <div className="prep-step" key={g.ask}>
          <b>{j + 1}</b>
          <span>
            <Prose text={g.ask} />
            <br />
            <MathText tex={g.shown} /> · <Prose text={g.explain} />
          </span>
        </div>
      ))}
      {done ? (
        <>
          <MathText tex={q.result} block />
          <p>
            <Prose text={q.why} />
          </p>
          <small>This example is ungraded. The independent set uses different numbers.</small>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!value.trim()) return
            const check = grade(gate ? { ...q, samples: undefined, key: gate.key } : q, value)
            if (!check.error) chime(check.ok, i + 1)
            if (check.ok) advance(i + 1)
            else report(check.error ?? 'Check the sign, scale and the quantity being requested.')
          }}
        >
          <label htmlFor="sprint-answer">
            <Prose text={gate?.ask ?? 'Finish the original problem.'} />
          </label>
          <input
            id="sprint-answer"
            value={value}
            maxLength={240}
            onChange={(e) => write(e.target.value)}
            placeholder={!gate && q.samples ? 'Expression in x + C' : 'Exact value or decimal'}
            autoComplete="off"
          />
          <InputHelp primitive={!gate && !!q.samples} />
          {error && (
            <div role="alert" className="fail">
              {error}
            </div>
          )}
          <div className="actions">
            <button className="btn" type="submit">
              Check step
            </button>
            <button type="button" className="text" onClick={() => advance(i + 1)}>
              Reveal step
            </button>
          </div>
        </form>
      )}
      <button className="text solo" onClick={() => advance(0, fresh())}>
        New numbers <RotateCcw size={15} />
      </button>
    </section>
  )
}
function Stage({ d, p }: { d: number; p: Phase }) {
  const s = useStudy(),
    plan = dayOf(d),
    brief = briefs[d - 1],
    { active, latest, done } = status(s, d)
  const run = latest(p),
    timedSet = timed(p),
    reading = p === 'a' || p === 'b'
  const blocked = p === 'fix' && !done('exam')
  const ids = reading ? plan[p].ids : []
  const warm = latest('entry')
  const gaps = warm?.results.filter((a) => !clean(a)) ?? []
  const n = countFor(d, p)
  const [tab, switchTo] = useState(0)
  const choose = usePlan(d)
  const begin = (
    <button className="btn primary" onClick={() => (blocked ? go(route(d, 'exam')) : launch(d, p))}>
      {blocked
        ? 'Open checkpoint'
        : active === p
          ? 'Resume set'
          : timedSet
            ? p === 'exam'
              ? 'Start checkpoint'
              : 'Start retrieval check'
            : p === 'fix'
              ? 'Start corrections'
              : p === 'studio'
                ? 'Start independent set'
                : 'Start drill'}{' '}
      <ArrowRight />
    </button>
  )
  const timing = reading
    ? '30 min to learn and reconstruct. Solve four problems in 25 min. Spend 5 min checking your first moves.'
    : p === 'studio'
      ? 'Allow 14 min for the guided case and 24 min for three independent solves.'
      : 'Spend 5 min locating the first errors, 15 min on fresh versions and 5 min on recall.'
  return (
    <div className="prep dash-sprint">
      <PageTitle
        title={phaseTitle(d, p)}
        back={['Day ' + num(d) + ' · ' + plan.title, route(d)]}
        sub={minutes[p] + ' minutes · ' + captions(d, p)}
        action={choose ?? undefined}
      />
      {timedSet ? (
        <section className="card sprint-test">
          <div className="eyebrow">Closed book · {n} questions</div>
          <h2>
            {p === 'entry'
              ? 'What can you still do from memory?'
              : 'Can you choose the method without a label?'}
          </h2>
          <p>
            {p === 'entry'
              ? 'Start without opening your notes. This short check adjusts the two drill sets.'
              : d === 10
                ? 'Four new problems on optimization and surfaces, plus one from each course unit. Set aside the last three minutes to revisit flags.'
                : 'Each topic today has a new problem. The remaining questions mix techniques. Spend five minutes per problem and save five to review flags.'}
          </p>
          <p>
            Flag a problem and move on if you stall. Mark guesses honestly. Blank answers count as misses. The{' '}
            {minutes[p]}-minute timer continues if you leave or reload.
          </p>
          <div className="actions">
            {begin}
            <Score run={run} />
          </div>
        </section>
      ) : (
        <div className="prep-grid">
          <article className="prep-chapter" style={{ fontSize: s.settings.readSize }}>
            <div className="sprint-budget">
              <Clock3 size={16} />
              <span>{timing}</span>
              <Focus mins={minutes[p]} />
            </div>
            {reading ? (
              <>
                <details className="sprint-brief">
                  <summary>Connections to look for</summary>
                  <Passage text={brief[p]} />
                </details>
                {ids.length > 1 && (
                  <div className="sprint-tabs">
                    {ids.map((id, j) => (
                      <button key={id} aria-pressed={j === tab} onClick={() => switchTo(j)}>
                        {j + 1} · {lookup[id].title}
                      </button>
                    ))}
                  </div>
                )}
                <Chapter id={ids[tab]} minutes={30 / ids.length} key={ids[tab]} />
                {tab + 1 < ids.length ? (
                  <button
                    className="btn primary solo"
                    onClick={() => {
                      switchTo(tab + 1)
                      window.scrollTo(0, 0)
                    }}
                  >
                    Next · {lookup[ids[tab + 1]].title} <ArrowRight />
                  </button>
                ) : (
                  <div className="actions solo">
                    {begin}
                    <Score run={run} />
                  </div>
                )}
              </>
            ) : p === 'studio' ? (
              <>
                <div className="eyebrow">Technique workshop · Day {num(d)}</div>
                <p>
                  <Prose text={brief.plan} />
                </p>
                <MathText tex={brief.rule} block />
                <div className="prep-trap">
                  <div className="eyebrow">Watch for this</div>
                  <Prose text={brief.warning} />
                </div>
                <Guided d={d} />
                <div className="actions solo">
                  {begin}
                  <Score run={run} />
                </div>
              </>
            ) : (
              <>
                <h2>Repair the first wrong step</h2>
                <p>
                  {blocked
                    ? 'Submit the checkpoint to build your correction set.'
                    : 'For each item, write the cue you missed or the step that cost the most time. Rebuild it on paper. Then check the same skill on different numbers.'}
                </p>
                {!blocked &&
                  repairs(s, d).map((a) => (
                    <button className="link-row sprint-repair" key={a.id} onClick={() => go(repairPath(a))}>
                      <span>
                        {unitOf(a)?.title ?? lookup[a.id].title}
                        <small>
                          {!a.ok ? 'Missed' : a.hint ? 'Assisted' : 'Speed practice'} · Rebuild solve
                        </small>
                      </span>
                      <ChevronRight />
                    </button>
                  ))}
                <div className="actions solo">
                  {begin}
                  <Score run={run} />
                </div>
                {run && (
                  <details className="prep-plot">
                    <summary>Revisit the memory check</summary>
                    <p>
                      <Prose text={brief.question} />
                    </p>
                    <p>
                      <Prose text={brief.answer} />
                    </p>
                  </details>
                )}
              </>
            )}
          </article>
          <div className="prep-sidebar">
            <section className="card">
              <div className="eyebrow">Pace yourself</div>
              <p>
                Use the focus timer across reading and practice. When time runs out, use Wrap up to count
                unchecked problems as misses and move on.
              </p>
            </section>
            {reading && !!gaps.length && (
              <section className="card">
                <h3>Retrieval gaps</h3>
                <p>Review a missing rule during your reading time.</p>
                {gaps.map((a) => (
                  <button className="link-row" key={a.seed} onClick={() => go(repairPath(a))}>
                    {unitOf(a)?.title ?? lookup[a.id].title}
                    <ChevronRight />
                  </button>
                ))}
              </section>
            )}
            {reading && (
              <section className="card">
                <h3>Reference</h3>
                <p>Full chapters are optional. Keep the reading block to 30 minutes.</p>
                {ids.map((id) => (
                  <button key={id} className="link-row" onClick={() => go('lesson/' + id)}>
                    <BookOpen size={15} />
                    <span>{lookup[id].title}</span>
                    <ChevronRight />
                  </button>
                ))}
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
export default function Sprint({ param, embedded = false }: { param: string; embedded?: boolean }) {
  const s = useStudy(),
    [day, step] = param.split('~')
  const d = days.find((t) => String(t.d) === day)?.d ?? s.day
  const p = sequence.find((t) => t === step)
  return param === 'report' ? (
    <Report />
  ) : p ? (
    <Stage key={param} d={d} p={p} />
  ) : (
    <Day d={d} embedded={embedded} />
  )
}
