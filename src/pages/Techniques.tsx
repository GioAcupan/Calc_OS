import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, ChevronRight, Search, RotateCcw, BookOpen, Orbit } from 'lucide-react'
import { go, useStudy, get, set, start } from '../state'
import { lookup, units } from '../data/course'
import { methods, byTopic, methodItem, methodProblem, overlapMethod } from '../practice/methods'
import { methodKey, practiceMethods, techniqueRecord } from '../practice/weeklySets'
import type { Method } from '../practice/method'
import { grade } from '../practice/answer'
import { MathText, Prose, InputHelp } from '../Math'
import { PageTitle, Bar } from '../ui'
import { chime } from '../audio'
import { generate } from '../practice/bank'

const guideItem = (m: Method) =>
  methodItem(m, get().guided[methodKey(m)]?.seed ?? 1797141 + m.id.length * 7253)
export const independent = (m: Method, count = 3) =>
  start(
    'night',
    m.id,
    5,
    count,
    practiceMethods(
      [m],
      count,
      get()
        .attempts.filter((a) => a.level === 5 && a.id === m.id)
        .slice(-8),
      [guideItem(m)],
    ),
  )

export function Guided({ method: m, embedded = false }: { method: Method; embedded?: boolean }) {
  const s = useStudy(),
    code = methodKey(m)
  const [draft, type] = useState(''),
    [feedback, report] = useState(''),
    [reveal, ask] = useState(false)
  const saved = s.guided[code]
  const seed = guideItem(m).seed
  const p = methodProblem({ seed, id: m.id, level: 5 })
  const current = Math.min(saved?.step ?? 0, p.gates.length + 1),
    done = current > p.gates.length
  const gate = p.gates[current]
  const update = (next: number, nextSeed = seed) => {
    const state = get()
    const tag = 'method-' + code
    set({
      guided: { ...state.guided, [code]: { step: next, seed: nextSeed } },
      blocks: next > p.gates.length && !state.blocks.includes(tag) ? [...state.blocks, tag] : state.blocks,
    })
    report('')
    type('')
    ask(false)
  }
  const answer = (e: FormEvent) => {
    e.preventDefault()
    if (done || !draft.trim()) return
    const check = grade(gate ? { ...p, samples: undefined, key: gate.key } : p, draft)
    if (check.ok) {
      chime(true, current + 1)
      update(current + 1)
    } else {
      if (!check.error) chime(false, 0)
      report(
        check.error ?? check.witness ?? 'Try another route. Check the sign and scale, or reveal this line.',
      )
    }
  }
  const fresh = () => {
    let next = seed
    for (let i = 0; i < 50; i++) {
      const candidate = methodItem(m)
      const alt = generate(candidate)
      if (alt.ask + alt.tex !== p.ask + p.tex) {
        next = candidate.seed
        break
      }
    }
    update(0, next)
  }
  return (
    <section className={'guided ' + (embedded ? 'inline-guide' : '')}>
      {embedded && <h2>{m.title}</h2>}
      <p className="lead-theorem">
        <Prose text={m.clue} />
      </p>
      <p>
        <Prose text={m.argument} />
      </p>
      <div className="example-slate">
        <div className="toolbar">
          <b>Guided problem</b>
          <small>
            {Math.min(current, p.gates.length + 1)} of {p.gates.length + 1} steps
          </small>
        </div>
        <Bar value={(100 * current) / (p.gates.length + 1)} />
        <p>
          <Prose text={p.ask} />
        </p>
        <MathText tex={p.tex} block />
        {p.gates.slice(0, current).map((g, i) => (
          <div key={i} className="gate-line">
            <span>{i + 1}</span>
            <div>
              <b>
                <Prose text={g.ask} />
              </b>
              <p>
                <MathText tex={g.shown} /> <span className="muted"> · </span>
                <Prose text={g.explain} />
              </p>
            </div>
          </div>
        ))}
        {!done ? (
          <form className="gate-now" onSubmit={answer}>
            <label htmlFor={'gate-' + code}>
              {gate ? (
                <Prose text={gate.ask} />
              ) : p.samples ? (
                'Finish the antiderivative in x.'
              ) : (
                'Now give the answer to the original problem.'
              )}
            </label>
            <div className="gate-input">
              <input
                id={'gate-' + code}
                maxLength={240}
                value={draft}
                onChange={(e) => {
                  type(e.target.value)
                  report('')
                }}
                placeholder={p.samples && !gate ? 'Expression in x + C' : 'Exact value, e.g. pi/3'}
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
              />
              <button className="btn primary compact" disabled={!draft.trim()}>
                Check <ArrowRight />
              </button>
            </div>
            <InputHelp primitive={!!p.samples && !gate} />
            {feedback && (
              <div role="status" className="gate-error">
                {feedback}
              </div>
            )}
            <div className="actions">
              <button className="text" type="button" onClick={() => ask(!reveal)}>
                {reveal ? 'Hide hint' : 'Get a hint'}
              </button>
              <button className="text subtle" type="button" onClick={() => update(current + 1)}>
                Reveal this step
              </button>
            </div>
            {reveal && (
              <div className="notice">
                <Prose text={gate ? gate.explain : p.hint} />
              </div>
            )}
          </form>
        ) : (
          <div className="gate-finish">
            <h3>Putting it together</h3>
            <p>
              <Prose text={p.why} />
            </p>
            <MathText tex={p.result} block />
            <p>Guided work is ungraded. Test yourself on a fresh version to earn mastery.</p>
            <div className="actions">
              <button className="btn primary" onClick={() => independent(m)}>
                Solve independently <ArrowRight />
              </button>
              <button className="text" onClick={fresh}>
                <RotateCcw />
                New example
              </button>
            </div>
          </div>
        )}
      </div>
      <small className="ref-text">{m.source} · Original exercise</small>
    </section>
  )
}
export function MethodSection({ id }: { id: string }) {
  const list = byTopic[id]
  const [i, choose] = useState(0)
  const s = useStudy()
  return (
    <div className="methods-in-lesson">
      <div className="toolbar">
        <h3>Technique workshop</h3>
        <button className="text" onClick={() => go('techniques')}>
          All techniques <ChevronRight />
        </button>
      </div>
      {list.length > 1 && (
        <div className="method-nav">
          {list.map((m, j) => (
            <button key={m.title} aria-pressed={i === j} onClick={() => choose(j)}>
              {s.blocks.includes('method-' + methodKey(m)) ? <Check size={16} /> : j + 1} {m.title}
            </button>
          ))}
        </div>
      )}
      <Guided key={i} embedded method={list[i]} />
    </div>
  )
}
function Catalog({ scope }: { scope: string }) {
  const s = useStudy()
  const [term, type] = useState(''),
    [unit, select] = useState(scope === 'ftc' ? 'ftc' : 'all')
  const record = techniqueRecord(s)
  const trial = () =>
    start(
      'trial',
      'methods',
      5,
      6,
      practiceMethods(record.select(list, 6), 6, s.attempts.filter((a) => a.level === 5).slice(-80)),
    )
  const list = methods.filter(
    (m) =>
      (unit === 'all' ||
        (unit === 'ftc'
          ? lookup[m.id].ftc && lookup[m.id].day > 0 && overlapMethod(m)
          : lookup[m.id].unit === Number(unit))) &&
      [m.title, lookup[m.id].title, m.source, m.clue]
        .join(' ')
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  )
  return (
    <>
      <PageTitle
        title="Technique workshop"
        sub="Learn to spot the structure, check the intermediate steps, then solve a new version with the method hidden."
        action={
          <button
            className="btn primary"
            disabled={!list.length}
            onClick={() => start('night', 'methods', 5, 6, practiceMethods(list, 6))}
          >
            <Orbit />
            Nightmare mix
          </button>
        }
      />
      <div className="toolbar filters">
        <label className="search-field">
          <Search />
          <input
            type="search"
            placeholder="Find a technique or source"
            aria-label="Find a technique"
            value={term}
            onChange={(e) => type(e.target.value)}
          />
        </label>
        <select aria-label="Technique unit" value={unit} onChange={(e) => select(e.target.value)}>
          <option value="all">All techniques</option>
          <option value="ftc">FTC overlap</option>
          {units.map(([title], i) => (
            <option key={i} value={i}>
              {title}
            </option>
          ))}
        </select>
      </div>
      {!!list.length && (
        <section className="trial-strip">
          <div className="grow">
            <h3>Nightmare trial</h3>
            <p>
              Six problems from this selection. Misses and hints come first, then untested methods. Solutions
              unlock at submission.
            </p>
            <small>Solve different versions without hints on two days to earn “Fluent”.</small>
          </div>
          <button className="btn" onClick={trial}>
            Start 30-minute trial <ArrowRight />
          </button>
        </section>
      )}
      <div className="toolbar">
        <small>
          {list.length} techniques · {list.filter((m) => s.blocks.includes('method-' + methodKey(m))).length}{' '}
          guided examples completed
        </small>
      </div>
      {[1, 5, 2, 3, 4, 0].map((u) => {
        const rows = list.filter((m) => lookup[m.id].unit === u)
        if (!rows.length) return null
        return (
          <section className="catalog" key={u}>
            <h2>{units[u][0]}</h2>
            {rows.map((m) => (
              <button key={m.title} onClick={() => go('techniques/' + methodKey(m))} className="record">
                <span className="grow">
                  <strong>{m.title}</strong>
                  <small>
                    {lookup[m.id].title} · {m.source}
                  </small>
                  {record.status(m) && <small className="trial-status">{record.status(m)}</small>}
                </span>
                {s.blocks.includes('method-' + methodKey(m)) && <Check size={18} className="success" />}
                <ChevronRight />
              </button>
            ))}
          </section>
        )
      })}
      {!list.length && <p className="notice">No matches. Try “square”, “AYM” or “projection”.</p>}
    </>
  )
}
export default function Techniques({ param }: { param: string }) {
  const m = methods.find((x) => methodKey(x) === param)
  if (!m) return <Catalog scope={param} />
  const list = byTopic[m.id],
    next = list[list.indexOf(m) + 1]
  return (
    <>
      <PageTitle
        title={m.title}
        back={['Technique workshop', 'techniques']}
        action={
          <button className="btn" onClick={() => go('plan')}>
            Study plan <ArrowRight />
          </button>
        }
      />
      <div className="reader split">
        <article className="chapter card">
          <Guided method={m} />
        </article>
        <div className="stack sidecards">
          <section className="card">
            <h3>Practice without prompts</h3>
            <p>Three new versions with no method cues. Preserve exact values until your last line.</p>
            <button className="btn primary solo" onClick={() => independent(m)}>
              Nightmare set <ArrowRight />
            </button>
            <button className="link-row" onClick={() => go('lesson/' + m.id)}>
              <BookOpen />
              {lookup[m.id].title}
              <ChevronRight />
            </button>
            {next && (
              <button className="link-row" onClick={() => go('techniques/' + methodKey(next))}>
                Next technique <ChevronRight />
              </button>
            )}
          </section>
          {list.length > 1 && (
            <section className="card">
              <h3>In this lesson</h3>
              {list.map((x) => (
                <button
                  key={x.title}
                  className="link-row"
                  disabled={x === m}
                  onClick={() => go('techniques/' + methodKey(x))}
                >
                  {x.title}
                  <ChevronRight />
                </button>
              ))}
            </section>
          )}
        </div>
      </div>
    </>
  )
}
