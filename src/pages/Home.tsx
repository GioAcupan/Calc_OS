import { lazy, Suspense } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock3,
  Maximize2,
  Target,
  Trophy,
  Timer,
  Layers3,
  CalendarDays,
  RotateCcw,
} from 'lucide-react'
import { current, go, useStudy, dueList, accuracy, kinds, mistakes } from '../state'
import { num, units, unitLabel, group } from '../data/course'
import { Bar, CardTitle, ModeButton } from '../ui'
import { Landscape, UnitArt } from '../Art'
const Challenge = lazy(() => import('./Challenge'))
export default function Home() {
  const s = useStudy(),
    t = current(s),
    h = new Date().getHours(),
    due = dueList(s).length
  const name = s.settings.name.trim()
  const greeting = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'
  return (
    <>
      <div className="greeting">
        <h1>
          Good {greeting}
          {name ? ', ' + name : ''}
          <span>.</span>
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
      <section className="hero">
        <Landscape />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="hero-dot" /> {s.mode === 1 ? 'Day ' + s.day : unitLabel(t)}
            <i />
            Lesson {num(t.no)}
          </div>
          <h2>{t.title}</h2>
          <div className="hero-meta">
            <span>
              <BookOpen />
              {units[t.unit][0]}
            </span>
            <span>
              <Clock3 />
              {t.mins} min
            </span>
            {t.ftc && (
              <span>
                <Trophy />
                FTC overlap
              </span>
            )}
          </div>
          <button className="btn white" onClick={() => go('lesson/' + t.id)}>
            {s.opened.includes(t.id) ? 'Continue lesson' : 'Start lesson'}
            <ArrowRight size={18} />
          </button>
        </div>
        <button
          className="expand"
          aria-label="Explore the surface in Visual lab"
          title="Explore the surface"
          onClick={() => go('lab/surface')}
        >
          <Maximize2 size={17} />
        </button>
      </section>
      <div className="home-cols">
        <section className="card overview">
          <CardTitle title="Course overview" link="View course" path="course" />
          {[1, 2, 3, 4].map((u) => {
            const list = group(u),
              read = list.filter((t) => s.read.includes(t.id)).length
            return (
              <button key={u} className="unit-row" onClick={() => go('course/' + u)}>
                <UnitArt u={u} />
                <div className="grow">
                  <h3>{units[u][0]}</h3>
                  <small>
                    Unit {num(u)} <span>·</span> {list.length} lessons
                  </small>
                </div>
                <div className="progress-cell">
                  <span>
                    {read}/{list.length}
                  </span>
                  <Bar value={(read / list.length) * 100} />
                </div>
                <ChevronRight className="chev" size={17} />
              </button>
            )
          })}
        </section>
        <Suspense fallback={<section className="card loading">Daily challenge</section>}>
          <Challenge />
        </Suspense>
      </div>
      <div className="quick">
        <CardTitle title="Quick start" />
        <div className="quick-grid">
          {[
            {
              I: RotateCcw,
              label: 'Spaced review',
              desc: due ? due + ' topics due' : 'Practice recent topics',
              path: 'practice/review',
            },
            {
              I: Target,
              label: 'Mistake log',
              desc: mistakes(s).length + ' to revisit',
              path: 'notebook/mistakes',
            },
            {
              I: CalendarDays,
              label: 'Study plan',
              desc: s.mode === 1 ? 'Day ' + s.day + ' of 10' : 'Choose your pace',
              path: 'plan',
            },
            {
              I: Layers3,
              label: 'Practice stats',
              desc: s.attempts.length ? accuracy(s.attempts) + '% accuracy' : 'Track your accuracy',
              path: 'progress',
            },
          ].map(({ I, label, desc, path }) => (
            <button className="card" key={label} onClick={() => go(path)}>
              <I />
              <span>
                <b>{label}</b>
                <small>{desc}</small>
              </span>
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
