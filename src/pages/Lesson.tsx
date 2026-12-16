import { dayOf, route as sprintRoute } from '../sprint/plan'
import { units as reviewUnits } from '../review/catalog'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  Maximize2,
  Play,
  Search,
  SquarePen,
  Target,
  TriangleAlert,
  Trophy,
} from 'lucide-react'
import { labFor, lookup, review, sprint, topics, unitLabel, units, group, core } from '../data/course'
import { lessons } from '../data/lessons'
import { get, go, set, start, stat, toggle, useStudy } from '../state'
import { Bar, CardTitle, Meta, PageTitle } from '../ui'
import { MathText, Prose } from '../Math'
import { PairExercise } from '../upd/Practice'
import { TrigPanel } from '../upd/TrigPanel'
import { shared } from '../upd/shared'
import { Argument, Tools, Comparison, withUPD } from './Reading'
import { Figure } from './Figures'
import { MethodSection } from './Techniques'
import { itinerary } from '../data/weekly'
function Rules() {
  const s = useStudy()
  const [filter, change] = useState('all'),
    [query, type] = useState('')
  const rows = topics.filter(
    (t) =>
      (filter === 'all' || (filter === 'saved' ? s.saved.includes(t.id) : String(t.unit) === filter)) &&
      [t.title, t.source, lessons[t.id].rule, lessons[t.id].idea]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <PageTitle title="Formula book" sub="Look up a rule, check its conditions, then try it from memory." />
      <div className="toolbar filters">
        <label className="search-field">
          <Search />
          <input
            type="search"
            placeholder="Search formulas and lessons"
            value={query}
            onChange={(e) => type(e.target.value)}
          />
        </label>
        <select aria-label="Filter formulas" value={filter} onChange={(e) => change(e.target.value)}>
          <option value="all">All topics</option>
          <option value="saved">Bookmarked</option>
          {units.map(([name], i) => (
            <option key={i} value={i}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div className="formula-grid">
        {rows.map((t) => (
          <section className="card rule-card" key={t.id}>
            <div className="row">
              <h3 className="grow">{t.title}</h3>
              <SaveButton id={t.id} />
            </div>
            <MathText tex={lessons[t.id].rule} block />
            <p>
              <Prose text={lessons[t.id].trap} />
            </p>
            <div className="toolbar">
              <button className="text" onClick={() => go('lesson/' + t.id)}>
                See lesson <ArrowRight />
              </button>
              <button className="text" onClick={() => start('drill', t.id, -1, 3)}>
                Drill <Target />
              </button>
            </div>
          </section>
        ))}
      </div>
      {!rows.length && (
        <section className="card">No matching formulas. Bookmark lessons to save them here.</section>
      )}
    </>
  )
}
function SaveButton({ id }: { id: string }) {
  const s = useStudy(),
    saved = s.saved.includes(id)
  return (
    <button
      className={'icon ' + (saved ? 'running' : '')}
      title={saved ? 'Remove bookmark' : 'Bookmark this lesson'}
      aria-label="Bookmark lesson"
      aria-pressed={saved}
      onClick={() => set({ saved: toggle(s.saved, id) })}
    >
      <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
export function NoteInput({ id }: { id: string }) {
  const s = useStudy()
  return (
    <div className="notes">
      <label htmlFor={'note-' + id}>
        <SquarePen size={17} />
        Your notes
      </label>
      <textarea
        id={'note-' + id}
        rows={4}
        value={s.notes[id] ?? ''}
        onChange={(e) => set({ notes: { ...s.notes, [id]: e.target.value } })}
        placeholder="What clue will you look for next time?"
      />
      <small>
        Saved on this device ·{' '}
        <button className="text" onClick={() => go('notebook')}>
          Open notebook
        </button>
      </small>
    </div>
  )
}
function Reader({ id, jump }: { id: string; jump: boolean }) {
  const extra = shared[id]
  useEffect(() => {
    if (!jump || !extra) return
    let cancelled = false
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (!cancelled) document.getElementById('upd-exercise')?.scrollIntoView()
      }),
    )
    return () => {
      cancelled = true
    }
  }, [jump, extra])
  const s = useStudy(),
    t = lookup[id],
    l = lessons[id]
  const stats = stat(s, id),
    done = s.read.includes(id)
  const [shown, reveal] = useState(0),
    [answer, show] = useState(false)
  const [sideQuiz, place] = useState(false)
  useEffect(() => {
    const wide = matchMedia('(min-width: 1061px), (min-width: 876px) and (max-width: 960px)')
    const sync = () => place(wide.matches && !s.settings.focusReading)
    sync()
    wide.addEventListener('change', sync)
    return () => wide.removeEventListener('change', sync)
  }, [s.settings.focusReading])
  const inSprint = s.mode === 1 && dayOf(s.day).ids.includes(id)
  const sprintBlock = dayOf(s.day).a.ids.includes(id) ? 'a' : 'b'
  const week = itinerary(s)
  const inWeek = s.mode === 0 && week.list.includes(t)
  const sequence = inWeek ? week.list : t.unit === 0 ? review : t.unit === 5 ? group(5) : core
  const i = sequence.indexOf(t)
  const next = sequence[i + 1],
    prev = sequence[i - 1]
  const finish = () => {
    const patch = { read: done ? s.read : [...s.read, id] }
    const endDay = s.mode === 1 && t.day === s.day && sprint(s.day).at(-1) === t
    set({ ...patch, last: endDay ? id : (next?.id ?? id) })
    go(endDay || (inWeek && !next) ? 'plan' : next ? 'lesson/' + next.id : t.unit === 0 ? 'plan' : 'exams')
  }
  useEffect(() => {
    const state = get()
    set({ last: id, opened: state.opened.includes(id) ? state.opened : [...state.opened, id] })
  }, [id])
  return (
    <>
      <PageTitle
        title={t.title}
        back={
          inSprint
            ? ['Sprint day ' + s.day, sprintRoute(s.day, sprintBlock)]
            : [unitLabel(t) + ' · ' + units[t.unit][0], 'course/' + t.unit]
        }
        action={
          <div className="row">
            <Meta t={t} />
            <SaveButton id={id} />
          </div>
        }
      />
      <div
        className={'reader split volume ' + (s.settings.focusReading ? 'focus-page' : '')}
        style={{ '--read': s.settings.readSize + 'px' } as React.CSSProperties}
      >
        <article className="card chapter">
          <Tools sections={extra ? withUPD : undefined} />
          <div id="intro"></div>
          <h2>
            <Prose text={l.question} />
          </h2>
          <p>
            <Prose text={l.idea} />
          </p>
          <div className="math-panel">
            <MathText tex={l.rule} block />
          </div>
          <h3>How to use it</h3>
          {l.explain.map((p, i) => (
            <p key={i}>
              <Prose text={p} />
            </p>
          ))}
          <div id="illustration">
            <Figure id={id} />
          </div>
          <Argument id={id} />
          <div className="application">
            <Lightbulb />
            <div>
              <b>Outside the classroom</b>
              <p>
                <Prose text={l.apply} />
              </p>
            </div>
          </div>
          <hr />
          <h3 id="worked">Worked example</h3>
          <h2 className="prompt">
            <Prose text={l.example} />
          </h2>
          <p className="try">Try it on paper before revealing each step.</p>
          <ol className="steps">
            {l.steps.slice(0, shown).map((step, i) => (
              <li key={i}>
                <span>{i + 1}</span>
                <p>
                  <Prose text={step} />
                </p>
              </li>
            ))}
          </ol>
          <div className="actions">
            {shown < l.steps.length ? (
              <>
                <button className="btn tint1" onClick={() => reveal(shown + 1)}>
                  Show step {shown + 1} <ArrowRight />
                </button>
                <button className="text" onClick={() => reveal(l.steps.length)}>
                  Show full solution
                </button>
              </>
            ) : (
              <button className="text" onClick={() => reveal(0)}>
                Hide solution
              </button>
            )}
          </div>
          <div className="application warning">
            <TriangleAlert />
            <div>
              <b>Common trap</b>
              <p>
                <Prose text={l.trap} />
              </p>
            </div>
          </div>
          <hr />
          {!sideQuiz && <Comparison id={id} />}
          <div id="workshop">
            <MethodSection id={id} />
          </div>
          <hr />
          {extra && (
            <>
              <section id="upd-exercise" className="upd-inset">
                <div className="toolbar">
                  <span className="eyebrow">UPD · Extra practice</span>
                  <button className="text" onClick={() => go('upd/shared')}>
                    All shared topics <ChevronRight />
                  </button>
                </div>
                <h2>{extra.title}</h2>
                <p>
                  <Prose text={extra.idea} />
                </p>
                {id === 'powers' && <TrigPanel />}
                <PairExercise id={id} make={extra.make} />
                <small>{extra.source}</small>
              </section>
              <hr />
            </>
          )}
          <h3 id="recall">Recall check</h3>
          <h2 className="prompt">
            <Prose text={l.recall} />
          </h2>
          <button className="text" onClick={() => show(!answer)}>
            {answer ? 'Hide explanation' : 'Check your reasoning'} <ChevronRight />
          </button>
          {answer && (
            <div className="notice reveal">
              <Prose text={l.answer} />
            </div>
          )}
          <div className="actions">
            <button className="btn primary" onClick={() => start('drill', id, -1, 6)}>
              <Target />
              Start practice
            </button>
            <button className="btn" onClick={() => set({ read: toggle(s.read, id) })}>
              {done ? (
                <>
                  <Check />
                  Read
                </>
              ) : (
                'Mark as read'
              )}
            </button>
          </div>
          <hr />
          <h4>Section references</h4>
          <p className="ref-text">
            {t.source}
            {extra && ' · UPD ' + extra.source}
          </p>
          <div className="toolbar end-row">
            {prev && (
              <button className="text" onClick={() => go('lesson/' + prev.id)}>
                <ChevronLeft />
                Previous
              </button>
            )}
            <button className="text" onClick={finish}>
              {inWeek && !next ? 'Return to week' : done ? 'Continue' : 'Finish & continue'} <ArrowRight />
            </button>
          </div>
        </article>
        <div className="stack sidecards">
          <section className="card">
            {inWeek && (
              <button className="text back" onClick={() => go('plan')}>
                <ChevronLeft /> Week {s.week} · Study plan
              </button>
            )}
            <CardTitle title="Lesson mastery" />
            <div className="toolbar">
              <strong>{stats.strength}%</strong>
              <small>{stats.seen.length} attempts</small>
            </div>
            <Bar value={stats.strength} />
            <div className="actions">
              <button className="btn primary" onClick={() => start('drill', id, -1, 6)}>
                Practice <Play size={15} />
              </button>
              <button className="btn" onClick={() => go('practice/' + id)}>
                Configure set
              </button>
            </div>
            {extra && (
              <button
                className="text solo"
                onClick={() => document.getElementById('upd-exercise')?.scrollIntoView()}
              >
                <ChevronRight /> UPD practice
              </button>
            )}
            <button className="text solo" onClick={() => start('night', id, 5, 4)}>
              <Target /> Nightmare set
            </button>
            {t.day > 0 && (
              <button className="text solo" onClick={() => start('drill', id, 4, 3)}>
                <Lightbulb />
                Stretch problems
              </button>
            )}
            {t.ftc && (
              <button className="text solo" onClick={() => start('quiz', id, 2, 6)}>
                <Trophy />
                Try a challenge quiz
              </button>
            )}
          </section>
          <section className="card">
            <h3>Prerequisites</h3>
            {t.before.length ? (
              t.before.map((k) => (
                <button key={k} className="link-row" onClick={() => go('lesson/' + k)}>
                  {lookup[k].title}
                  <ChevronRight />
                </button>
              ))
            ) : (
              <p>Start here. No prerequisite lesson.</p>
            )}
            <h3 className="solo">Review skills</h3>
            {reviewUnits
              .filter((u) => u.id === id || u.later.includes(id))
              .map((u) => (
                <button key={u.key} className="link-row" onClick={() => go('review/' + u.key)}>
                  {u.title}
                  <ChevronRight />
                </button>
              ))}
            <button className="btn tint1 solo" onClick={() => go('lab/' + labFor(id))}>
              <Maximize2 />
              Open visual lab
            </button>
          </section>
          <section className="card">
            <NoteInput id={id} />
          </section>
          {sideQuiz && <Comparison id={id} />}
        </div>
      </div>
    </>
  )
}
export default function Lesson({ page, param }: { page: string; param: string }) {
  const [id, place] = param.split('~')
  return page === 'formulas' ? (
    <Rules />
  ) : Object.hasOwn(lookup, id) ? (
    <Reader id={id} jump={place === 'upd'} />
  ) : (
    <button className="btn" onClick={() => go('course')}>
      Back to course
    </button>
  )
}
