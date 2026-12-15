import { useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  Check,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  Search,
  TriangleAlert,
  BookOpen,
  CheckCircle2,
} from 'lucide-react'
import { PageTitle } from '../ui'
import { go, useStudy, set, toggle } from '../state'
import { lookup } from '../data/course'
import { parseLessons } from '../data/lessons'
import { Comparison, Tools } from '../pages/Reading'
import { comparisons } from './comparisons'
import { NoteInput } from '../pages/Lesson'
import { MathText, Prose } from '../Math'
import { electives, elective, updKey, readKey, destination } from './catalog'
import { series } from './series'
import { applications } from './applications'
import { shared } from './shared'
import { questions } from './questions'
import { Plot } from './Plots'
import { PairExercise, Review } from './Practice'

const book = parseLessons(series, applications)
const sections = [
  ['intro', 'Core idea'],
  ['illustration', 'Interactive figure'],
  ['worked', 'Worked example'],
  ['upd-exercise', 'Practice pair'],
  ['recall', 'Recall & notes'],
]
const sharedPool = Object.fromEntries(Object.entries(shared).map(([k, b]) => [k, b.make]))
function Directory({ links }: { links: boolean }) {
  const [query, type] = useState('')
  const s = useStudy(),
    ids = links ? Object.keys(shared) : electives.map((t) => t.id)
  const groups = links
    ? ['Integration & applications', 'Curves & surfaces', 'Vectors & motion']
    : ['Sequences & series', 'Further applications']
  const rows = ids.map((id) => {
    const t = elective(id)
    return {
      id,
      title: t?.title ?? lookup[id].title,
      source: t?.source ?? shared[id].source,
      summary: t?.summary ?? shared[id].title,
      group: t ? Number(electives.indexOf(t) >= 9) : lookup[id].unit === 5 ? 0 : lookup[id].unit - 1,
    }
  })
  const matches = rows.filter(({ title, source, summary }) =>
    [title, source, summary].join(' ').toLowerCase().includes(query.toLowerCase().trim()),
  )
  const solved = ids.filter((id) => s.blocks.includes(updKey(id))).length
  const read = ids.filter((id) => s.blocks.includes(readKey(id))).length
  const next = ids.find((id) => !s.blocks.includes(readKey(id)))
  const review = links ? 'shared' : 'optional'
  const step = s.guided['upd-mix:' + review]?.step ?? 0
  return (
    <>
      {links ? (
        <PageTitle title="UPD Math 22" sub="Extra practice for Calculus II" />
      ) : (
        <div className="upd-hero">
          <div>
            <div className="eyebrow">University of the Philippines Diliman</div>
            <h1>Elementary Analysis II</h1>
            <p>
              Explore sequences, series and three extra applications. UPD reading and practice stay separate
              from your course weeks, sprint, exams and FTC training.
            </p>
            <div className="actions">
              <button className="btn primary" onClick={() => go('upd/' + (next ?? 'sequences'))}>
                <BookOpen />
                {!next
                  ? 'Revisit sequences'
                  : next === 'sequences'
                    ? 'Start with sequences'
                    : 'Continue reading'}
              </button>
            </div>
          </div>
          <Plot id="taylor" compact />
        </div>
      )}
      <div className="upd-tabs" role="group" aria-label="UPD library">
        <button aria-pressed={!links} onClick={() => go('upd')}>
          Optional lessons <span>{electives.length}</span>
        </button>
        <button aria-pressed={links} onClick={() => go('upd/shared')}>
          In your course <span>{Object.keys(shared).length}</span>
        </button>
      </div>
      <div className="upd-summary">
        <div>
          <h2>{links ? 'Extra problems in shared lessons' : 'Study at your own pace'}</h2>
          <p>
            {links
              ? 'Jump directly to a practice pair in a course or AYM lesson.'
              : 'Read in order or pick a topic. Solve both questions without help to earn a check.'}
          </p>
          <small>
            {!links && read + ' of ' + ids.length + ' read · '}
            {solved} of {ids.length} pairs solved unaided
          </small>
        </div>
        <button className="btn" onClick={() => go('upd/test-' + review)}>
          {step === 6 ? 'View results' : step ? 'Resume review' : 'Mixed review'} <ArrowRight />
        </button>
      </div>
      <label className="search-field upd-search">
        <Search />
        <input
          type="search"
          placeholder={links ? 'Find a shared lesson or technique' : 'Find a topic or module section'}
          value={query}
          onChange={(e) => type(e.target.value)}
        />
      </label>
      <div className="upd-groups">
        {groups.map((name, i) => {
          const items = matches.filter((t) => t.group === i)
          return items.length ? (
            <section key={name}>
              <h3 className="eyebrow">{name}</h3>
              {items.map(({ id, title, summary, source }) => {
                const done = s.blocks.includes(updKey(id)),
                  read = s.blocks.includes(readKey(id))
                return (
                  <a key={id} className="upd-row" href={'#/' + destination(id)}>
                    <span className="upd-number">
                      {links ? String(ids.indexOf(id) + 1).padStart(2, '0') : elective(id)!.section}
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <small>{summary}</small>
                      {links || i === 1 ? <small className="upd-source">{source}</small> : null}
                    </div>
                    <div className="upd-status">
                      {read && <BookOpen aria-label="Read" size={16} />}
                      {done && <CheckCircle2 aria-label="Solved unaided" size={18} />}
                    </div>
                    <ChevronRight size={17} />
                  </a>
                )
              })}
            </section>
          ) : null
        })}
        {!matches.length && <p>No matches. Try a different topic or section.</p>}
      </div>
      <p className="upd-credit">
        Original lessons and practice variations based on the UP Diliman Institute of Mathematics Math 22
        course module, Handout 02 and Math 21–22 slides. Section numbers follow the supplied module. The two
        applications labeled 4.7 come from Math 21.
      </p>
    </>
  )
}
function Chapter({ id }: { id: string }) {
  const s = useStudy(),
    t = elective(id)!,
    l = book[id],
    i = electives.indexOf(t)
  const key = readKey(id),
    done = s.blocks.includes(key),
    next = electives[i + 1]
  const [steps, reveal] = useState(0),
    [answer, show] = useState(false)
  function finish() {
    if (!done) set({ blocks: [...s.blocks, key] })
    go(next ? 'upd/' + next.id : 'upd')
  }
  const notes = <NoteInput id={updKey(id)} />
  return (
    <>
      <PageTitle
        title={t.title}
        back={['UPD Math 22 · Optional lessons', 'upd']}
        sub={t.source + ' · ' + (i < 9 ? 'Sequences & series' : 'Further applications')}
      />
      <div
        className={'reader split volume upd-reader ' + (s.settings.focusReading ? 'focus-page' : '')}
        style={{ '--read': s.settings.readSize + 'px' } as CSSProperties}
      >
        <article className="card chapter">
          <Tools sections={sections} />
          <h2 id="intro">{l.question}</h2>
          <p>
            <Prose text={l.idea} />
          </p>
          <div className="math-panel">
            <MathText block tex={l.rule} />
          </div>
          {l.explain.map((p, i) => (
            <p key={i}>
              <Prose text={p} />
            </p>
          ))}
          <div id="illustration">
            <Plot id={id} />
          </div>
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
          <ol className="steps">
            {l.steps.slice(0, steps).map((step, i) => (
              <li key={i}>
                <span>{i + 1}</span>
                <p>
                  <Prose text={step} />
                </p>
              </li>
            ))}
          </ol>
          <div className="actions">
            {steps < 3 && (
              <button className="btn tint1" onClick={() => reveal(steps + 1)}>
                Show step {steps + 1} <ArrowRight />
              </button>
            )}
            <button className="text" onClick={() => reveal(steps === 3 ? 0 : 3)}>
              {steps === 3 ? 'Hide solution' : 'Show full solution'}
            </button>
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
          <div id="upd-exercise">
            <Comparison id={id} pairs={comparisons} />
          </div>
          <h3>Solve a pair</h3>
          <PairExercise id={id} make={questions[id]} />
          <h3 id="recall">Recall check</h3>
          <h2 className="prompt">
            <Prose text={l.recall} />
          </h2>
          <button className="text" onClick={() => show(!answer)}>
            {answer ? 'Hide explanation' : 'Check your reasoning'} <ChevronRight />
          </button>
          {answer && (
            <div className="notice">
              <Prose text={l.answer} />
            </div>
          )}
          <hr />
          {notes}
          <div className="actions">
            <button
              className="btn"
              aria-pressed={done}
              onClick={() => set({ blocks: toggle(s.blocks, key) })}
            >
              {done ? (
                <>
                  <Check />
                  Read
                </>
              ) : (
                'Mark as read'
              )}
            </button>
            <button className="btn primary" onClick={finish}>
              {done ? 'Continue' : 'Finish & continue'} <ArrowRight />
            </button>
          </div>
          <div className="toolbar end-row">
            {i > 0 && (
              <button className="text" onClick={() => go('upd/' + electives[i - 1].id)}>
                <ChevronLeft /> Previous lesson
              </button>
            )}
            <button className="text" onClick={() => go('upd')}>
              UPD library <ChevronRight />
            </button>
          </div>
        </article>
        <div className="stack sidecards">
          <section className="card">
            <h3>In this lesson</h3>
            <p>{t.summary}</p>
            <button
              className="btn tint1 solo"
              onClick={() => document.getElementById('upd-exercise')?.scrollIntoView()}
            >
              Try the pair <ArrowRight />
            </button>
            <button className="text solo" onClick={() => go('lesson/' + t.before)}>
              Review {lookup[t.before].title}
              <ChevronRight />
            </button>
          </section>
          <section className="card">
            <h3>UPD chapters</h3>
            {electives.map((e) => (
              <a
                key={e.id}
                href={'#/upd/' + e.id}
                className="upd-chapter-link"
                aria-current={e.id === id ? 'page' : undefined}
              >
                <span>{e.section}</span>
                {e.title}
                {s.blocks.includes(readKey(e.id)) && <Check size={14} />}
              </a>
            ))}
          </section>
        </div>
      </div>
    </>
  )
}
export default function UPD({ param }: { param: string }) {
  if (elective(param)) return <Chapter id={param} />
  if (param === 'test-optional') return <Review pool={questions} kind="optional" />
  if (param === 'test-shared') return <Review pool={sharedPool} kind="shared" />
  return <Directory links={param === 'shared'} />
}
