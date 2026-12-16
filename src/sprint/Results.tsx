import { ArrowRight } from 'lucide-react'
import { go, useStudy, type Run } from '../state'
import { Focus } from '../ui'
import { Prose } from '../Math'
import { clean } from '../review/catalog'
import { briefs } from './briefs'
import { sprintInfo, status, phaseTitle, route, pauseAfter, finished, firstOpen } from './plan'
import './sprint.css'

export function SprintResults({ r }: { r: Run }) {
  const s = useStudy(),
    info = sprintInfo(r.focus)
  if (!info) return null
  const { d, p } = info,
    { next, latest } = status(s, d)
  const exam = latest('exam'),
    closed = exam?.results.filter(clean).length ?? 0
  const isFinal = finished(r) && p === 'fix'
  const brief = briefs[d - 1]
  const target = next
    ? route(d, next)
    : d < 10
      ? route(d + 1)
      : firstOpen(s)
        ? route(firstOpen(s)!)
        : 'sprint/report'
  const label = next
    ? phaseTitle(d, next)
    : d < 10
      ? 'Open day ' + (d + 1)
      : firstOpen(s)
        ? 'Finish day ' + firstOpen(s)
        : 'Sprint report'
  return (
    <section className="card solo sprint-result">
      <div className="eyebrow">
        Day {d} · {phaseTitle(d, p)}
      </div>
      <h3 className="solo">
        {r.results.filter(clean).length} of {r.results.length} unaided
      </h3>
      {isFinal ? (
        <>
          <p>
            Close your notes. Spend five minutes on this question and write down one mistake to avoid
            tomorrow.
          </p>
          <p>
            <Prose text={brief.question} />
          </p>
          <details>
            <summary>Compare your explanation</summary>
            <p>
              <Prose text={brief.answer} />
            </p>
          </details>
          {exam && (
            <p>
              Checkpoint · {closed}/{exam.results.length} unaided.{' '}
              {closed >= exam.results.length - 1
                ? 'Repeat the slowest setup from memory.'
                : 'Keep the gaps for spaced review. Move on at four hours.'}
            </p>
          )}
        </>
      ) : p === 'entry' ? (
        <p>Your two drill sets now reflect this check. Marked guesses count as gaps.</p>
      ) : p === 'exam' ? (
        <p>
          Correct missed or assisted answers first. A fresh version tests the same skill. Your checkpoint
          score stays separate.
        </p>
      ) : null}
      <div className="toolbar">
        {pauseAfter(p) > 0 && finished(r) ? (
          <div>
            <small>Take your scheduled five-minute break.</small>
            <div>
              <Focus mins={5} />
            </div>
          </div>
        ) : (
          <button className="text" onClick={() => go(route(d))}>
            View day {d}
          </button>
        )}
        <button className="btn primary" onClick={() => go(target)}>
          {label} <ArrowRight />
        </button>
      </div>
    </section>
  )
}
