import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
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
import { labFor, lookup, num, review, sprint, topics, unitLabel, units, group, core } from '../data/course'
import { lessons } from '../data/lessons'
import { get, go, set, start, stat, toggle, useStudy } from '../state'
import { Bar, CardTitle, Meta, PageTitle } from '../ui'
import { MathText, Prose } from '../Math'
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
function Reader({ id }: { id: string }) {
  const s = useStudy(),
    t = lookup[id],
    l = lessons[id]
  const stats = stat(s, id),
    done = s.read.includes(id)
  const [shown, reveal] = useState(0),
    [answer, show] = useState(false)
  const sequence = t.unit === 0 ? review : t.unit === 5 ? group(5) : core
  const i = sequence.indexOf(t)
  const next = sequence[i + 1],
    prev = sequence[i - 1]
  const finish = () => {
    const patch = { read: done ? s.read : [...s.read, id] }
    const endDay = s.mode === 1 && t.day === s.day && sprint(s.day).at(-1) === t
    set({ ...patch, last: endDay ? id : (next?.id ?? id) })
    go(endDay ? 'plan' : next ? 'lesson/' + next.id : t.unit === 0 ? 'plan' : 'exams')
  }
  useEffect(() => {
    const state = get()
    set({ last: id, opened: state.opened.includes(id) ? state.opened : [...state.opened, id] })
  }, [id])
  return (
    <>
      <PageTitle
        title={t.title}
        back={[unitLabel(t) + ' · ' + units[t.unit][0], 'course/' + t.unit]}
        action={
          <div className="row">
            <Meta t={t} />
            <SaveButton id={id} />
          </div>
        }
      />
      <div className="reader split">
        <article className="card chapter">
          <div className="eyebrow">Lesson {num(t.no)} · The idea</div>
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
          <div className="eyebrow">Worked example</div>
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
          <div className="eyebrow">Recall check</div>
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
          <p className="ref-text">{t.source}</p>
          <div className="toolbar end-row">
            {prev && (
              <button className="text" onClick={() => go('lesson/' + prev.id)}>
                <ChevronLeft />
                Previous
              </button>
            )}
            <button className="text" onClick={finish}>
              {done ? 'Continue' : 'Finish & continue'} <ArrowRight />
            </button>
          </div>
        </article>
        <div className="stack sidecards">
          <section className="card">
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
            <button className="btn tint1 solo" onClick={() => go('lab/' + labFor(id))}>
              <Maximize2 />
              Open visual lab
            </button>
          </section>
          <section className="card">
            <NoteInput id={id} />
          </section>
        </div>
      </div>
    </>
  )
}
export default function Lesson({ page, param }: { page: string; param: string }) {
  return page === 'formulas' ? (
    <Rules />
  ) : lookup[param] ? (
    <Reader id={param} />
  ) : (
    <button className="btn" onClick={() => go('course')}>
      Back to course
    </button>
  )
}
