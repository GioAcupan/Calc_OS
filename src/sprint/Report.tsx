import { ArrowRight, Check, ChevronRight, RotateCcw } from 'lucide-react'
import { lookup, num } from '../data/course'
import { clean } from '../review/catalog'
import { repairPath } from '../practice/readiness'
import { go, useStudy } from '../state'
import { PageTitle, Bar } from '../ui'
import { days, firstOpen, route, status } from './plan'

export function Report() {
  const s = useStudy(),
    open = firstOpen(s)
  const rows = days.map((t) => {
    const day = status(s, t.d),
      exam = day.latest('exam')
    return { ...t, count: day.count, exam, cleanCount: exam?.results.filter(clean).length ?? 0 }
  })
  const results = rows.flatMap((t) => t.exam?.results ?? [])
  const topics = results.filter((a) => a.level === 8)
  const gaps = results.filter((a) => !clean(a))
  const total = rows.reduce((n, r) => n + r.count, 0)
  return (
    <div className="prep sprint-report">
      <PageTitle
        title="Sprint report"
        back={['10-day sprint', route(s.day)]}
        sub="Each row uses the latest closed-book checkpoint. Hints, guesses and blanks stay out of your independent score."
        action={
          <button className="btn primary" onClick={() => go(open ? route(open) : 'exams')}>
            {open ? 'Continue day ' + open : 'Open mock exams'} <ArrowRight />
          </button>
        }
      />
      <div className="sprint-metrics">
        {(
          [
            ['Study sets', total, 60, 'Submitted across ten days'],
            ['Topics tested', topics.length, 38, 'Core lessons and AYM applications'],
            ['Unaided solves', results.filter(clean).length, results.length, 'Including the mixed questions'],
          ] as const
        ).map(([name, n, max, desc]) => (
          <div className="card" key={name}>
            <div className="eyebrow">{name}</div>
            <h2>{max ? n + ' / ' + max : 'No checks yet'}</h2>
            <Bar value={max ? (100 * n) / max : 0} />
            <small>{desc}</small>
          </div>
        ))}
      </div>
      <div className="prep-grid">
        <section className="card">
          <h3>Day by day</h3>
          <p>Use the day title to revisit a plan. Open its score to see your timing and worked solutions.</p>
          {rows.map((row) => (
            <div key={row.d} className="sprint-line">
              <button onClick={() => go(route(row.d))}>
                <span>{num(row.d)}</span>
                <span>
                  {row.title}
                  <small>{row.count} of 6 sets</small>
                </span>
              </button>
              {row.exam ? (
                <button className="text" onClick={() => go('results/' + row.exam!.uid)}>
                  {row.cleanCount >= row.exam.results.length - 1 ? (
                    <Check size={15} />
                  ) : (
                    <RotateCcw size={15} />
                  )}
                  {row.cleanCount}/{row.exam.results.length}
                  <ChevronRight size={15} />
                </button>
              ) : (
                <small>Pending</small>
              )}
            </div>
          ))}
        </section>
        <section className="card">
          <h3>{gaps.length ? 'Rebuild a solve' : 'Next step'}</h3>
          <p>
            {gaps.length
              ? 'These answers needed help or were missed. Redo them on paper. Only a new checkpoint changes the score.'
              : results.length
                ? 'All submitted checkpoint answers were independent. Reconstruct your slowest solution on a later day.'
                : 'Take a checkpoint to find skills that need another pass.'}
          </p>
          {gaps.map((a, i) => (
            <button className="link-row sprint-repair" onClick={() => go(repairPath(a))} key={i}>
              <span>
                {lookup[a.id].title}
                <small>{a.ok ? 'Assisted' : a.answer ? 'Missed' : 'Blank'}</small>
              </span>
              <ChevronRight />
            </button>
          ))}
        </section>
      </div>
    </div>
  )
}
