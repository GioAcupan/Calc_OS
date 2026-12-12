import { useState } from 'react'
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  ClipboardList,
  History,
  Lightbulb,
  RotateCcw,
  Target,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react'
import { core, group, lookup, units } from '../data/course'
import { accuracy, dueList, go, kinds, mistakes, start, useStudy, type Kind } from '../state'
import { difficulty } from '../practice/bank'
import { CardTitle, PageTitle } from '../ui'
export function SessionList({ only }: { only?: Kind[] }) {
  const s = useStudy()
  const sessions = s.history.filter((r) => !only || only.includes(r.kind))
  return (
    <section className="card session-list">
      <CardTitle title="Recent sessions" />
      {!sessions.length ? (
        <p>Complete a set to see your score, time, and worked solutions here.</p>
      ) : (
        sessions.slice(0, 10).map((r) => (
          <button className="record" key={r.uid} onClick={() => go('results/' + r.uid)}>
            <History size={19} />
            <span className="grow">
              <b>{kinds[r.kind]}</b>
              <small>
                {new Date(r.start).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </small>
            </span>
            <small>{r.results.length} problems</small>
            <strong>{accuracy(r.results)}%</strong>
            <ChevronRight size={16} />
          </button>
        ))
      )}
    </section>
  )
}
function Config({ param, exam = false }: { param: string; exam?: boolean }) {
  const [focus, choose] = useState(lookup[param] ? param : exam ? 'all' : 'unlocked'),
    [level, diff] = useState(-1),
    [count, length] = useState(6)
  return (
    <section className="card config">
      <CardTitle title={exam ? 'Custom quiz' : 'Build a set'} />
      <label>
        Coverage
        <select value={focus} onChange={(e) => choose(e.target.value)}>
          <option value="unlocked">Opened lessons &amp; current topic</option>
          <option value="week">My current week</option>
          <option value="all">All core lessons</option>
          <option value="overlap">FTC overlap</option>
          <optgroup label="Units">
            {units.map(([name], i) => (
              <option value={'u' + i} key={i}>
                {name}
              </option>
            ))}
          </optgroup>
          {units.map(([name], i) => (
            <optgroup key={name} label={name}>
              {group(i).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="config-grid">
        <label>
          Difficulty
          <select value={level} onChange={(e) => diff(+e.target.value)}>
            <option value={-1}>Mixed</option>
            {difficulty.slice(0, 3).map((v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
            <option value={4}>Stretch</option>
            <option value={5}>Nightmare</option>
          </select>
        </label>
        {!exam && (
          <label>
            Problems
            <select value={count} onChange={(e) => length(+e.target.value)}>
              {[3, 6, 10, 15, 20].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="notice">
        {exam
          ? '6 problems · 15 minutes · Results after submission'
          : 'No time limit. Ask for a hint or check your answer as you go.'}
      </div>
      <button
        className="btn primary"
        onClick={() => start(exam ? 'quiz' : level === 5 ? 'night' : 'drill', focus, level, exam ? 6 : count)}
      >
        {exam ? 'Start quiz' : 'Start practice'}
        <ArrowRight />
      </button>
    </section>
  )
}
function Exams() {
  return (
    <>
      <PageTitle
        title="Mock exams"
        sub="Solve on paper and enter your final answers. Flag difficult questions and return before time runs out."
      />
      <button className="link-row paper-invite" onClick={() => go('readiness/paper-mid')}>
        <Zap />
        <span className="grow">
          <b>Synthesis papers</b>
          <small>
            Combine techniques on six unseen variations. Repair a wrong step, then try a new problem.
          </small>
        </span>
        <ArrowRight />
      </button>
      <div className="pair exam-cards">
        {(['midterm', 'final'] as const).map((id, i) => (
          <section key={id} className="card">
            <div className="row">
              <span className={'unit-art tint' + (i ? 2 : 1)}>
                <ClipboardList />
              </span>
              <h2>{kinds[id]}</h2>
            </div>
            <p>
              {i
                ? 'Cumulative. Seven integration questions, five on curves, four on vectors and four on multivariable calculus.'
                : 'Integration through improper integrals. Includes substitutions, technique selection and definite integrals.'}
            </p>
            <div className="toolbar">
              <span className="meta">
                <Clock3 />
                {i ? 90 : 60} min · {i ? 20 : 12} problems
              </span>
              <button className="btn primary" onClick={() => start(id, 'all', -1, i ? 20 : 12)}>
                Begin <ArrowRight />
              </button>
            </div>
          </section>
        ))}
      </div>
      <section className="past-papers">
        <h2>From earlier classes</h2>
        <p>
          Original papers based on recurring topics in the Natividad and Carl notes and AYM reviewers. Timings
          are practice targets. Confirm your coverage with your instructor.
        </p>
        {(['classmid', 'classfinal'] as const).map((k, i) => (
          <div className="paper-option" key={k}>
            <div className="grow">
              <h3>{kinds[k]}</h3>
              <p>
                {i
                  ? 'Improper and multiple integrals, regions, rotation, work and decomposition.'
                  : 'Substitution, inverse and hyperbolic forms, sums, definite integrals and parts.'}
              </p>
              <small>{i ? 90 : 75} min · 12 problems</small>
            </div>
            <button className="btn" onClick={() => start(k)}>
              Start {i ? 'class final' : 'class midterm'} <ArrowRight />
            </button>
          </div>
        ))}
      </section>
      <div className="split">
        <Config param="" exam />
        <div className="stack">
          <div className="card">
            <CardTitle title="Test conditions" />
            <p>
              These are original training formats. Scope and time limits are practice choices. Your
              professor’s exams may differ.
            </p>
            <p>
              Answers save as you type. The clock runs across page changes and reloads. At zero, blank
              responses count as misses.
            </p>
          </div>
          <SessionList
            only={[
              'quiz',
              'midterm',
              'final',
              'check',
              'classmid',
              'classfinal',
              'weekly',
              'trial',
              'paper',
              'blind',
            ]}
          />
        </div>
      </div>
    </>
  )
}
function FTC() {
  const list = core.filter((t) => t.ftc)
  const s = useStudy(),
    races = s.history.filter((r) => r.kind === 'race')
  return (
    <>
      <PageTitle title="FTC training" sub="Ateneo Fundamental Tournament of Calculus · MTH 1205 overlap" />
      <div className="card race-banner">
        <div className="trophy">
          <Trophy size={55} />
        </div>
        <div className="grow">
          <div className="eyebrow">8 minutes · 6 problems</div>
          <h2>Race the clock</h2>
          <p>
            Exam, challenge and stretch problems from {list.length} shared lessons. No hints. Prioritize clean
            solves and skip costly detours.
          </p>
          <button className="btn primary" onClick={() => start('race', 'overlap', -1, 6)}>
            Start FTC round <ArrowRight />
          </button>{' '}
          <button className="btn" onClick={() => go('readiness/ftc')}>
            Check readiness <ArrowRight />
          </button>{' '}
          <button className="btn" onClick={() => go('techniques/ftc')}>
            Train techniques <Zap />
          </button>
        </div>
      </div>
      <div className="split">
        <section className="card">
          <CardTitle title="Shared topics" />
          <p>
            Practice the core material here and in the regular course. Select any topic for a focused
            challenge set.
          </p>
          <div className="unit-body">
            {list.map((t) => (
              <button className="topic-row" key={t.id} onClick={() => start('drill', t.id, 4, 3)}>
                <Trophy size={16} className="flash" />
                <span className="grow">{t.title}</span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </section>
        <div className="stack">
          <div className="card">
            <CardTitle title="Your benchmark" />
            <p>
              {races.length
                ? 'Best score ' +
                  Math.max(...races.map((r) => accuracy(r.results))) +
                  '% across ' +
                  races.length +
                  ' rounds.'
                : 'Aim for at least five clean solves within eight minutes on three separate days.'}
            </p>
            <small className="solo">
              These timings are personal training targets. The primer specifies topics only.
            </small>
          </div>
          <section className="card">
            <CardTitle title="Competition scope" />
            <p>
              Mapped by topic to Stewart, Clegg and Watson, ninth edition. Arc length and polar applications
              are included. The shared portion of a broader lesson is the target.
            </p>
            <p>
              Calculus I beyond the review, sequences and series, differential equations, and the full
              multiple-integral track are deferred. AYM extras remain available in the course map.
            </p>
          </section>
          <SessionList only={['race']} />
        </div>
      </div>
    </>
  )
}
export default function Practice({ page, param }: { page: string; param: string }) {
  const s = useStudy(),
    due = dueList(s),
    miss = mistakes(s)
  if (page === 'ftc') return <FTC />
  if (page === 'exams') return <Exams />
  return (
    <>
      <PageTitle
        title="Practice"
        sub="Choose a technique or mix topics. Use a blank sheet for the calculation."
        action={
          <button className="btn" onClick={() => go('exams')}>
            <Timer />
            Timed exams
          </button>
        }
      />
      <div className="split practice-grid">
        <Config param={param} />
        <div className="stack">
          {[
            {
              title: 'Daily review',
              desc: due.length
                ? due.length + ' topics due · 8 questions'
                : '8 questions on current and recent lessons',
              I: RotateCcw,
              run: () => start('mixed', 'unlocked', -1, 8),
            },
            {
              title: 'First moves',
              desc: '10 decisions · Pick the integration technique',
              I: Lightbulb,
              run: () => start('moves', 'u1', 3, 10),
            },
            {
              title: 'Technique workshop',
              desc: '70 guided methods · Nightmare sets',
              I: Zap,
              run: () => go('techniques'),
            },
            {
              title: 'Mistake review',
              desc: miss.length ? miss.length + ' problems to revisit' : 'Missed problems will appear here',
              I: Target,
              run: () =>
                miss.length ? start('retry', 'all', -1, Math.min(10, miss.length)) : go('notebook/mistakes'),
            },
            {
              title: 'FTC training',
              desc: '6 questions · 8 minutes · Shared topics',
              I: Trophy,
              run: () => go('ftc'),
            },
          ].map(({ title, desc, I, run }, i) => (
            <button
              key={title}
              className={'card action-card ' + (param === 'review' && i === 0 ? 'highlight' : '')}
              onClick={run}
            >
              <span className={'unit-art tint' + (i + 1)}>
                <I />
              </span>
              <span className="grow">
                <h3>{title}</h3>
                <small>{desc}</small>
              </span>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
      </div>
      <SessionList />
    </>
  )
}
