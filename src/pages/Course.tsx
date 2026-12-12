import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Circle,
  Clock3,
  Flag,
  Play,
  Target,
  Trophy,
} from 'lucide-react'
import {
  core,
  group,
  modes,
  num,
  review,
  sprint,
  sprintTitles,
  units,
  type Mode,
  type Topic,
} from '../data/course'
import { current, go, set, start, toggle, useStudy } from '../state'
import { Bar, CardTitle, PageTitle, Ring, TopicRow } from '../ui'
import { UnitArt } from '../Art'

function Unit({ i, expanded }: { i: number; expanded: boolean }) {
  const s = useStudy(),
    [open, show] = useState(expanded)
  const list = group(i),
    read = list.filter((t) => s.read.includes(t.id)).length
  return (
    <section className="card unit-block">
      <button className="unit-head" aria-expanded={open} onClick={() => show(!open)}>
        {i === 0 || i === 5 ? (
          <div className={'unit-art tint' + i}>{i ? <Target /> : <BookOpen />}</div>
        ) : (
          <UnitArt u={i} />
        )}
        <div className="grow">
          <div className="eyebrow">
            {i > 0 && i < 5 ? 'Unit ' + num(i) + ' · ' : ''}
            {units[i][1]}
          </div>
          <h2>{units[i][0]}</h2>
          <small>{units[i][2]}</small>
        </div>
        <div className="progress-cell">
          {read}/{list.length} read
          <Bar value={(read / list.length) * 100} />
        </div>
        {open ? <ChevronDown /> : <ChevronRight />}
      </button>
      {open && (
        <div className="unit-body">
          {list.map((t) => (
            <TopicRow key={t.id} t={t} />
          ))}
          <div className="actions">
            <button
              className="btn tint1 compact"
              onClick={() => start('drill', 'u' + i, -1, Math.max(6, list.length))}
            >
              Practice this unit <ArrowRight />
            </button>
            <button className="btn compact" onClick={() => start('quiz', 'u' + i, -1, 6)}>
              Timed quiz
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
function CourseMap({ param }: { param: string }) {
  const s = useStudy(),
    focus = param !== '' && Number(param) >= 0 && Number(param) <= 5 ? Number(param) : current(s).unit
  const [section, change] = useState(focus === 0 || focus === 5 ? focus : 1)
  const count = core.filter((t) => s.read.includes(t.id)).length
  return (
    <>
      <PageTitle
        title="Course map"
        sub="MTH 1205 · Calculus II · 4 units of credit"
        action={
          <button className="btn primary" onClick={() => go('lesson/' + current(s).id)}>
            Next lesson <ArrowRight />
          </button>
        }
      />
      <div className="card course-banner">
        <Ring size={78} value={Math.round((100 * count) / core.length)} />
        <div>
          <h2>
            {count} of {core.length} core lessons read
          </h2>
          <p>
            Four syllabus units over 15 teaching weeks. The trophy marks topics shared with Ateneo’s FTC
            primer.
          </p>
        </div>
      </div>
      <div className="tabs section-tabs">
        {[
          [1, 'Core course'],
          [0, 'Foundations'],
          [5, 'AYM extensions'],
        ].map(([i, title]) => (
          <button key={i} className={section === i ? 'active' : ''} onClick={() => change(+i)}>
            {title}
          </button>
        ))}
      </div>
      {section === 5 && (
        <div className="notice">
          The AYM finals reviewers include these applications beyond the four syllabus units. Only the topics
          named in the FTC primer count toward tournament overlap.
        </div>
      )}
      <div className="stack">
        {(section === 1 ? [1, 2, 3, 4] : [section])
          .sort((a, b) => (a === focus && param ? -1 : b === focus && param ? 1 : 0))
          .map((i) => (
            <Unit
              key={i}
              i={i}
              expanded={
                i === focus || section !== 1 || (section === 1 && i === 1 && (focus === 0 || focus === 5))
              }
            />
          ))}
      </div>
      <details className="card references">
        <summary>Course sources &amp; scope</summary>
        <p>
          PLM’s MTH 1205 syllabus, pp. 4–11, sets the core sequence. Week numbers allocate the listed 5, 4, 3
          and 3 week blocks consecutively. Individual practice sets and tests are original study material.
        </p>
        <p>
          TC7 refers to Leithold’s The Calculus 7 of a Single Variable. BC3 means Before Calculus, third
          edition. Peterson refers to Analytic Geometry and Calculus (1955). Demidovich refers to Problems in
          Mathematical Analysis, using chapter and section numbers.
        </p>
        <p>
          Stewart references follow Calculus: Early Transcendentals, ninth edition, by Stewart, Clegg and
          Watson. The FTC primer uses different numbering for some topics. For instance, its substitution rule
          maps to §5.5 in this edition. Topic names determine the overlap.
        </p>
        <p>
          AYM and the Natividad and Carl notes informed emphasis on substitutions, reductions, and endpoint
          checks. The local Nahin file was empty. The reflection and inversion material here is independently
          written.
        </p>
        <p>
          Use CalcOS to learn and rehearse. Follow the syllabus declaration requirements for any AI assistance
          used on submitted work.
        </p>
      </details>
    </>
  )
}
function PlanRow({
  t,
  mins,
  title,
  desc,
  block,
  run,
}: {
  t?: Topic
  mins: number
  title: string
  desc: string
  block: string
  run: () => void
}) {
  const s = useStudy(),
    done = t ? s.read.includes(t.id) : s.blocks.includes(block)
  return (
    <div className="plan-row">
      <button
        className={'mark ' + (done ? 'done' : '')}
        aria-pressed={done}
        aria-label={'Mark ' + title + ' complete'}
        onClick={() => (t ? set({ read: toggle(s.read, t.id) }) : set({ blocks: toggle(s.blocks, block) }))}
      >
        {done ? <Check size={17} /> : <Circle size={20} />}
      </button>
      <button className="plan-action" onClick={run}>
        <span className="grow">
          <b>{title}</b>
          <small>{desc}</small>
        </span>
        <span className="meta">{mins} min</span>
        <ChevronRight size={17} />
      </button>
    </div>
  )
}
function Plan() {
  const s = useStudy(),
    mode = s.mode,
    day = s.day
  const changeDay = (day: number) => set({ day, mode: 1, last: '' })
  const list = mode === 1 ? sprint(day) : mode === 2 ? review : core
  const read = list.filter((t) => s.read.includes(t.id)).length
  const minutes = list.reduce((a, t) => a + t.mins, 0)
  const phase = mode === 1 ? 'd' + day : 'u0'
  return (
    <>
      <PageTitle
        title="Study plan"
        sub="Choose a pace. Reading, practice and review progress carry across plans."
      />
      <div className="plans">
        {modes.map((m, i) => (
          <button
            className={'card ' + (mode === i ? 'selected' : '')}
            onClick={() => set({ mode: i as Mode, last: '' })}
            key={m}
          >
            <span className="eyebrow">{['Semester', 'Christmas break', 'Prerequisites'][i]}</span>
            <h2>{m}</h2>
            <small>{['15 weeks · 34 lessons', '10 days · 4 h daily', '280 min + a 20 min check'][i]}</small>
            {mode === i && <Check size={19} />}
          </button>
        ))}
      </div>
      {mode === 0 ? (
        <div className="stack">
          {[1, 2, 3, 4].map((i) => {
            const ls = group(i)
            return (
              <section className="card" key={i}>
                <div className="unit-head">
                  <UnitArt u={i} />
                  <div className="grow">
                    <span className="eyebrow">{units[i][1]}</span>
                    <h2>{units[i][0]}</h2>
                  </div>
                  <small>
                    {ls.filter((t) => s.read.includes(t.id)).length}/{ls.length} read
                  </small>
                </div>
                <div className="unit-body">
                  {Array.from({ length: [0, 5, 4, 3, 3][i] }, (_, j) => {
                    const part = ls.filter((_, k) => Math.floor((k * [0, 5, 4, 3, 3][i]) / ls.length) === j)
                    const week = j + [0, 1, 6, 10, 13][i]
                    return (
                      <div className="week" key={j}>
                        <b>Week {week}</b>
                        <div>
                          {part.map((t) => (
                            <button key={t.id} onClick={() => go('lesson/' + t.id)}>
                              {s.read.includes(t.id) && <Check size={15} />}
                              {t.title}
                              <ChevronRight size={14} />
                            </button>
                          ))}
                        </div>
                        <button
                          className="text"
                          onClick={() =>
                            start(
                              'drill',
                              'u' + i,
                              -1,
                              part.length * 3,
                              part.flatMap((t) =>
                                [0, 1, 2].map((level) => ({
                                  id: t.id,
                                  level,
                                  seed: Math.floor(Math.random() * 2147483647),
                                })),
                              ),
                            )
                          }
                        >
                          Drill <ArrowRight />
                        </button>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <>
          {mode === 1 && (
            <div className="day-rail">
              {sprintTitles.map((t, i) => (
                <button
                  title={t}
                  className={i + 1 === day ? 'selected' : ''}
                  key={t}
                  onClick={() => changeDay(i + 1)}
                >
                  Day {i + 1}
                </button>
              ))}
            </div>
          )}
          <section className="card">
            <CardTitle
              title={mode === 1 ? 'Day ' + day + ' · ' + sprintTitles[day - 1] : 'Foundations review'}
            />
            <div className="toolbar">
              <span className="meta">
                <Clock3 size={16} />
                {mode === 1 ? '240' : '300'} min total
              </span>
              <small>
                {read} of {list.length} lessons read
              </small>
            </div>
            <div className="unit-body">
              {list.map((t) => (
                <PlanRow
                  key={t.id}
                  t={t}
                  block={t.id}
                  run={() => go('lesson/' + t.id)}
                  mins={t.mins}
                  title={t.title}
                  desc={
                    mode === 2
                      ? 'Read, reconstruct the example and complete a six-question set.'
                      : 'Rebuild the example, then answer the recall question.'
                  }
                />
              ))}
              {mode === 1 && (
                <>
                  <PlanRow
                    block={phase + 'drill'}
                    title="Deliberate practice"
                    mins={240 - minutes - 20 - 20}
                    desc="Work on paper. Repeat the set with fresh numbers until time runs out."
                    run={() => start('drill', phase, -1, list.length * 4)}
                  />
                  <PlanRow
                    block={phase + 'repair'}
                    title="Correct and explain"
                    mins={20}
                    desc="Replay misses or try a harder version. Record the first step you missed."
                    run={() =>
                      s.attempts.some((a) => !a.ok) ? go('notebook/mistakes') : start('drill', phase, 2, 4)
                    }
                  />
                </>
              )}
              <PlanRow
                block={phase + 'test'}
                title="Timed checkpoint"
                mins={20}
                desc="Eight fresh questions. Finish without hints, then compare solutions."
                run={() => start('check', phase, -1, 8)}
              />
            </div>
            <small className="plan-foot">
              Check off blocks as you finish them. Only graded answers affect mastery.
            </small>
            <div className="actions">
              {mode === 1 && day > 1 && (
                <button className="btn" onClick={() => changeDay(day - 1)}>
                  <ChevronLeft />
                  Previous day
                </button>
              )}
              <button
                className="btn primary"
                onClick={() =>
                  mode === 1 && day < 10
                    ? changeDay(day + 1)
                    : mode === 1
                      ? go('exams')
                      : set({ mode: 0, last: '' })
                }
              >
                {mode === 1 ? (day === 10 ? 'Open mock exams' : 'Next day') : 'Begin core course'}
                <ArrowRight />
              </button>
            </div>
          </section>
        </>
      )}
    </>
  )
}
export default function Course({ page, param }: { page: string; param: string }) {
  return page === 'course' ? <CourseMap param={param} /> : <Plan />
}
