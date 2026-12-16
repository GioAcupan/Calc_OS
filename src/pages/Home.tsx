import {
  currentSession,
  phaseName,
  phases,
  progress,
  routeFor,
  sessions as reviewSessions,
} from '../review/catalog'
import { minutes as sprintMinutes, phaseTitle, sequence, route as sprintRoute, status } from '../sprint/plan'
import { lazy, Suspense } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Orbit,
  Target,
  Trophy,
  Timer,
  CalendarDays,
  RotateCcw,
  Check,
  NotebookPen,
} from 'lucide-react'
import { current, go, useStudy, dueList, accuracy, kinds, mistakes } from '../state'
import { num, units, unitLabel, group, routeTopics, sprintTitles } from '../data/course'
import { itinerary, sessions } from '../data/weekly'

import { Bar, ModeButton } from '../ui'
import { UnitArt } from '../Art'
import { Observatory } from '../Observatory'
const ReadinessLine = lazy(() => import('./Readiness').then((m) => ({ default: m.ReadinessLine })))
const Challenge = lazy(() => import('./Challenge'))
export default function Home() {
  const s = useStudy(),
    t = current(s),
    h = new Date().getHours(),
    due = dueList(s).length
  const day = currentSession(s),
    prep = progress(s, day),
    inReview = s.mode === 2
  const sprint = s.mode === 1 ? status(s, s.day) : null
  const name = s.settings.name.trim()
  const greeting = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'
  const { list, block, base, changed } = itinerary(s)
  const reading = s.mode === 0 ? list : routeTopics(s.mode, s.day)
  const title =
    s.mode === 1
      ? sprintTitles[s.day - 1]
      : s.mode === 2
        ? reviewSessions[day]
        : changed
          ? 'My lecture topics'
          : base.title
  const total = sessions.reduce((n, v, i) => n + (s.blocks.includes(block + i) ? v.minutes : 0), 0)
  const hasRead = reading.every((v) => s.read.includes(v.id)),
    hasOpened = s.opened.includes(t.id)
  const planLabel =
    s.mode === 1 ? 'Day ' + num(s.day) : s.mode === 2 ? 'Review ' + (day + 1) + '/2' : 'Week ' + num(s.week)
  return (
    <div className="desk">
      <div className="desk-heading">
        <h1>
          Good {greeting}
          {name && (
            <>
              , <em>{name}</em>
            </>
          )}
          .
        </h1>
        <ModeButton />
      </div>
      {s.run && (
        <button className="resume" onClick={() => go('solve')}>
          <Timer size={18} />
          <b>Resume {kinds[s.run.kind].toLowerCase()}</b> · {s.run.index + 1} of {s.run.items.length}
          <ArrowRight size={16} />
        </button>
      )}
      <section className="night-sky">
        <div className="sky-intro">
          <div className="orbit-line">
            <span /> {planLabel} <i /> {sprint ? '10-day sprint' : units[t.unit][0]}
          </div>
          <h2>
            {sprint
              ? sprint.next
                ? phaseTitle(s.day, sprint.next)
                : 'Day complete'
              : inReview
                ? phaseName(prep.next)
                : t.title}
          </h2>
          <div className="orbit-meta">
            <Clock3 size={15} />
            {sprint ? (
              <>
                {sprint.count} / 6 sets <span /> 4 hours planned
              </>
            ) : inReview ? (
              <>
                {prep.count} / 11 sets <span /> 4 hours planned
              </>
            ) : (
              <>
                {t.mins} min <span /> {unitLabel(t)} · Lesson {num(t.no)}{' '}
              </>
            )}
            {!sprint && t.ftc && (
              <>
                <span />
                <Trophy size={14} /> FTC
              </>
            )}
          </div>
          <div className="actions">
            <button
              className="btn primary main-action"
              onClick={() =>
                go(
                  sprint
                    ? sprint.active
                      ? 'solve'
                      : sprintRoute(s.day, sprint.next)
                    : inReview
                      ? routeFor(day, prep.next)
                      : hasRead
                        ? 'plan'
                        : 'lesson/' + t.id,
                )
              }
            >
              {sprint
                ? sprint.active
                  ? 'Resume set'
                  : 'Continue sprint'
                : inReview
                  ? 'Continue review'
                  : hasRead
                    ? 'Continue study plan'
                    : hasOpened
                      ? 'Continue lesson'
                      : 'Start lesson'}{' '}
              <ArrowRight />
            </button>
            <button
              className="text"
              onClick={() =>
                go(sprint ? sprintRoute(s.day) : inReview ? 'review/' + (day + 1) : 'practice/' + t.id)
              }
            >
              {sprint ? 'Day plan' : inReview ? 'Session plan' : 'Practice'} <ArrowUpRight />
            </button>
          </div>
        </div>
        <Observatory />
      </section>
      <Suspense fallback={null}>
        <ReadinessLine />
      </Suspense>
      <div className="tonight">
        <section className="week-at-glance">
          <div className="toolbar">
            <h2>{s.mode === 0 ? 'This week' : s.mode === 1 ? 'Today’s sprint' : 'Review sequence'}</h2>
            <button className="text" onClick={() => go('plan')}>
              Study plan <ArrowRight />
            </button>
          </div>
          <div className="plan-caption">
            <b>{title}</b>
            {s.mode === 0 && <span>{total} / 240 min</span>}
          </div>
          {s.mode === 0 && (
            <div className="block-meter" aria-label="Week progress">
              {sessions.map((v, i) => (
                <span
                  key={i}
                  style={{ flex: v.minutes }}
                  className={s.blocks.includes(block + i) ? 'reached' : ''}
                  title={v.title + ' · ' + v.minutes + ' min'}
                />
              ))}
            </div>
          )}
          <div className="desk-tasks">
            {sprint
              ? sequence.map((p, i) => (
                  <button
                    key={p}
                    className="task-line"
                    onClick={() => go(sprint.active === p ? 'solve' : sprintRoute(s.day, p))}
                  >
                    <span className="task-no">{sprint.done(p) ? <Check size={15} /> : num(i + 1)}</span>
                    <div className="grow">{phaseTitle(s.day, p)}</div>
                    <small>{sprintMinutes[p]} min</small>
                    <ChevronRight />
                  </button>
                ))
              : inReview
                ? phases(day).map((p, i) => (
                    <button className="task-line" key={p} onClick={() => go(routeFor(day, p))}>
                      <span className="task-no">{prep.done(p) ? <Check size={15} /> : num(i + 1)}</span>
                      <div className="grow">{phaseName(p)}</div>
                      <ChevronRight />
                    </button>
                  ))
                : reading.map((v, i) => (
                    <button key={v.id} className="task-line" onClick={() => go('lesson/' + v.id)}>
                      <span className="task-no">
                        {s.read.includes(v.id) ? <Check size={15} /> : num(i + 1)}
                      </span>
                      <div className="grow">{v.title}</div>
                      <small>{v.mins} min</small>
                      <ChevronRight />
                    </button>
                  ))}
            {!inReview && !sprint && (
              <button
                className="task-line task-hard"
                onClick={() => void import('../practice/weeklySets').then((m) => m.startPhase(4))}
              >
                <Orbit />
                <span className="grow">Nightmare set</span>
                <small>4 problems</small>
                <ArrowUpRight />
              </button>
            )}
          </div>
        </section>
        <Suspense fallback={<section className="loading">Daily challenge</section>}>
          <Challenge />
        </Suspense>
      </div>
      <div className="night-toolbar">
        {[
          {
            icon: RotateCcw,
            title: 'Spaced review',
            note: due ? due + ' topics due' : 'Practice recent material',
            route: 'practice/review',
          },
          {
            icon: Target,
            title: 'Mistake log',
            note: mistakes(s).length + ' to revisit',
            route: 'notebook/mistakes',
          },
          { icon: NotebookPen, title: 'Notebook', note: 'Write a study note', route: 'notebook' },
          {
            icon: CalendarDays,
            title: 'Progress',
            note: s.attempts.length ? accuracy(s.attempts) + '% accuracy' : 'View your activity',
            route: 'progress',
          },
        ].map(({ icon: Icon, title, note, route }) => (
          <button key={title} onClick={() => go(route)}>
            <Icon />
            <span>
              {title}
              <small>{note}</small>
            </span>
          </button>
        ))}
      </div>
      <section className="map-summary">
        <div className="toolbar">
          <h2>Course map</h2>
          <button className="text" onClick={() => go('course')}>
            View course <ArrowRight />
          </button>
        </div>
        {[1, 2, 3, 4, 5].map((u) => {
          const ls = group(u),
            read = ls.filter((t) => s.read.includes(t.id)).length
          return (
            <button key={u} className="unit-row" onClick={() => go('course/' + u)}>
              {u < 5 ? (
                <UnitArt u={u} />
              ) : (
                <span className="unit-art tint5">
                  <BookOpen />
                </span>
              )}
              <div className="grow">
                <h3>{units[u][0]}</h3>
                <small>{units[u][2]}</small>
              </div>
              <div className="progress-cell">
                {read}/{ls.length} read
                <Bar value={(read / ls.length) * 100} />
              </div>
              <ChevronRight className="chev" size={17} />
            </button>
          )
        })}
      </section>
    </div>
  )
}
