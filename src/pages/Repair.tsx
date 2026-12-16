import { useState, type FormEvent } from 'react'
import { ArrowRight, BookOpen, ChevronRight, Lightbulb, RotateCcw } from 'lucide-react'
import { MathText, Prose, InputHelp } from '../Math'
import { grade, parse, type Problem } from '../practice/answer'
import { generate } from '../practice/bank'
import { lookup } from '../data/course'
import { go, get, set, useStudy, clock, type Attempt } from '../state'
import { Bar, PageTitle } from '../ui'
import { chime } from '../audio'
import { sprintInfo, route as sprintRoute } from '../sprint/plan'
import { unitOf, pathOf } from '../review/catalog'
import { isAdvanced, cap, freshTest, itemKey, skillOf, reason } from '../practice/readiness'
import { paperOf } from '../practice/papers'
import { methodKey } from '../practice/weeklySets'
import { methodAt } from '../practice/methods'

export function diagnose(q: Problem, value: string) {
  const result = grade(q, value)
  if (result.ok) return ''
  if (!value.trim())
    return 'Start with the smallest step you can justify. If you stall during a timed set, flag the problem and recover the easier points first.'
  if (result.error || result.witness) return result.error || result.witness
  if (q.choices)
    return 'Compare your choice against the original conditions. Find a specific point or identity that rules it out.'
  const v = parse(value)(0)[0],
    target = parse(q.key)(0)[0]
  if (!target || !v)
    return 'Check for cancellation. Compare the signs of the separate contributions before simplifying.'
  const ratio = v / target
  if (Math.abs(ratio + 1) < 0.0001)
    return 'Your value has the opposite sign. Check the order of the endpoints, orientation and minus signs in your last two lines.'
  if (Math.abs(ratio - 1) < 0.002)
    return 'Your value is close. Keep fractions and constants exact until the last line, then enter the expression directly.'
  for (const [r, name] of [
    [2, 'twice'],
    [0.5, 'half'],
    [Math.PI, 'π times'],
    [1 / Math.PI, '1/π times'],
    [4, 'four times'],
    [0.25, 'a quarter of'],
  ] as const) {
    if (Math.abs(ratio - r) < 0.00005)
      return (
        'Your value is about ' +
        name +
        ' the expected value. Check symmetry, scale factors and the differential before changing your method.'
      )
  }
  return 'Estimate the sign and size of the answer first. Then compare your work at each step below.'
}
function Trace({ a }: { a: Attempt }) {
  const s = useStudy(),
    q = generate(a),
    gates = q.gates ?? [],
    advanced = isAdvanced(a)
  const key = 'rebuild-' + itemKey(a)
  const current = Math.min(s.guided[key]?.step ?? 0, gates.length + 1)
  const gate = gates[current],
    done = current > gates.length
  const [value, write] = useState(''),
    [feedback, report] = useState(''),
    [hint, show] = useState(false)
  const advance = (step: number) => {
    const state = get()
    set({ guided: { ...state.guided, [key]: { step, seed: a.seed } } })
    write('')
    report('')
    show(false)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    const problem = gate ? { ...q, key: gate.key, samples: undefined } : q
    const result = grade(problem, value)
    if (!result.error) chime(result.ok, current + 1)
    if (!result.ok) {
      report(diagnose(problem, value) ?? 'Compare with the hint.')
      return
    }
    advance(current + 1)
  }
  const fromSprint = s.history.find(
    (r) => sprintInfo(r.focus) && r.results.some((b) => itemKey(a) === itemKey(b)),
  )
  const source = fromSprint && sprintInfo(fromSprint.focus)
  const route = source
    ? sprintRoute(source.d, s.blocks.includes('sprint-' + source.d + '-exam') ? 'fix' : source.p)
    : unitOf(a)
      ? pathOf(a)
      : a.level === 6
        ? 'readiness/paper-' + paperOf(a).key
        : a.level === 5
          ? 'readiness/all'
          : 'practice'
  const technique = a.level === 5 ? methodKey(methodAt(a)) : ''
  return (
    <div className="rebuild">
      <PageTitle
        title="Rebuild the solve"
        back={[
          source
            ? 'Sprint day ' + source.d
            : unitOf(a)
              ? 'Review skill'
              : advanced
                ? 'Readiness'
                : 'Practice',
          route,
        ]}
        sub="Work from a blank page. Check each step, then try a different version without help."
      />
      <div className="proof-content">
        <section className="example-slate">
          <div className="toolbar">
            <b>{advanced ? skillOf(a).title : (unitOf(a)?.title ?? lookup[a.id].title)}</b>
            <small>
              {current} / {gates.length + 1}
            </small>
          </div>
          <Bar value={(100 * current) / (gates.length + 1)} />
          <p>
            <Prose text={q.ask} />
          </p>
          {q.tex && <MathText tex={q.tex} block />}
          {gates.slice(0, current).map((g, i) => (
            <div className="gate-line" key={i}>
              <span>{i + 1}</span>
              <div>
                <b>
                  <Prose text={g.ask} />
                </b>
                <p>
                  <MathText tex={g.shown} /> · <Prose text={g.explain} />
                </p>
              </div>
            </div>
          ))}
          {done ? (
            <div className="gate-finish">
              <h3>Check the full argument</h3>
              {q.choices ? (
                <p>
                  <Prose text={q.result} />
                </p>
              ) : (
                <MathText tex={q.result} block />
              )}
              <p>
                <Prose text={q.why} />
              </p>
              <p>
                Guided work stays ungraded.{' '}
                {advanced
                  ? 'Test the same skill under a ' + cap(skillOf(a)) + '-minute limit.'
                  : 'Try a variation in practice.'}
              </p>
              <div className="actions">
                <button className="btn primary" onClick={() => freshTest(a)}>
                  Try a fresh version <ArrowRight />
                </button>
                <button className="text" onClick={() => advance(0)}>
                  <RotateCcw />
                  Restart steps
                </button>
              </div>
            </div>
          ) : (
            <form className="gate-now" key={current} onSubmit={submit}>
              <label htmlFor="rebuild-step">
                {gate ? (
                  <Prose text={gate.ask} />
                ) : q.samples ? (
                  'Finish the antiderivative in x.'
                ) : (
                  'Give your answer to the original problem.'
                )}
              </label>
              {q.choices ? (
                <div className="options">
                  {q.choices.map((c) => (
                    <button
                      type="button"
                      key={c}
                      className={'option ' + (c === value ? 'chosen' : '')}
                      onClick={() => {
                        write(c)
                        report('')
                      }}
                      aria-pressed={c === value}
                    >
                      <Prose text={c} />
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="gate-input">
                {!q.choices && (
                  <input
                    id="rebuild-step"
                    maxLength={240}
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={value}
                    onChange={(e) => {
                      write(e.target.value)
                      report('')
                    }}
                    placeholder={q.samples && !gate ? 'Expression in x' : 'Exact value or decimal'}
                  />
                )}
                <button className="btn primary" disabled={!value.trim()}>
                  Check step <ArrowRight />
                </button>
              </div>
              {!q.choices && <InputHelp primitive={!gate && !!q.samples} />}
              {feedback && (
                <div className="gate-error" role="alert">
                  {feedback}
                </div>
              )}
              <div className="actions">
                <button type="button" className="text" onClick={() => show(!hint)}>
                  <Lightbulb />
                  {hint ? 'Hide hint' : 'Hint'}
                </button>
                <button type="button" className="text subtle" onClick={() => advance(current + 1)}>
                  Reveal this step
                </button>
              </div>
              {hint && (
                <div className="notice">
                  <Prose text={gate ? gate.explain : q.hint} />
                </div>
              )}
            </form>
          )}
        </section>
        <div className="rebuild-side">
          <div className="eyebrow">Original attempt · {clock(a.ms / 1000)}</div>
          <h2>{a.ok && !a.hint ? 'Check your route' : reason(a)}</h2>
          {a.answer && <div className="raw">{a.answer}</div>}
          <p>
            {a.ok
              ? 'Circle the first expensive step. Could an identity, sketch or substitution remove it?'
              : diagnose(q, a.answer)}
          </p>
          <label>
            What will you spot next time?
            <textarea
              rows={3}
              maxLength={2500}
              placeholder="When I see … I’ll try … because …"
              value={s.notes['fix:' + itemKey(a)] ?? ''}
              onChange={(e) => set({ notes: { ...s.notes, ['fix:' + itemKey(a)]: e.target.value } })}
            />
          </label>
          <button className="link-row" onClick={() => go('lesson/' + a.id)}>
            <BookOpen />
            <span className="grow">{lookup[a.id].title}</span>
            <ChevronRight />
          </button>
          {technique && (
            <button className="link-row" onClick={() => go('techniques/' + technique)}>
              <span className="grow">Study the technique</span>
              <ChevronRight />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
export default function Repair({ param }: { param: string }) {
  const s = useStudy()
  const a =
    s.attempts.find((a) => itemKey(a) === param) ??
    s.history.flatMap((r) => r.results).find((a) => itemKey(a) === param)
  return a ? (
    <Trace a={a} />
  ) : (
    <PageTitle
      title="Attempt unavailable"
      sub="Pick a saved problem in your results to rebuild it."
      back={['Practice', 'practice']}
    />
  )
}
