import { useState } from 'react'
import { ArrowRight, Flag, Timer } from 'lucide-react'
import { clock, go, useStudy, type Run } from '../state'
import { lookup, num } from '../data/course'
import { useNow } from '../ui'
import { unitOf, pathOf } from '../review/catalog'
import {
  isAdvanced,
  ledger,
  reason,
  pace,
  repairPath,
  returnScope,
  skillOf,
  labels,
} from '../practice/readiness'

export function PaceClock({ run: r }: { run: Run }) {
  const now = useNow()
  const i = r.index,
    goal = pace(r, r.items[i])
  const spent = (r.elapsed?.[i] ?? 0) + Math.max(0, Math.min(now, r.deadline) - r.entered)
  const ratio = spent / goal
  const passed = ratio >= 1
  return (
    <div className={'pace-clock ' + (passed ? 'late' : '')}>
      <span>
        {clock(spent / 1000)} / {clock(goal / 1000)}
      </span>
      <i>
        <i style={{ width: Math.min(100, ratio * 100) + '%' }} />
      </i>
      <span>
        {passed ? (
          <>
            <Flag size={13} />
            Flag &amp; return
          </>
        ) : isAdvanced(r.items[i]) ? (
          'Retention pace'
        ) : (
          'Average pace'
        )}
      </span>
    </div>
  )
}

export default function Pace({ run: r }: { run: Run }) {
  const s = useStudy()
  const a = r.results
  const rows = a.map((item, i) => {
    const goal = pace(r, item)
    const ratio = item.ms / goal
    const label = !item.ok || item.hint ? reason(item) : ratio > 1 ? 'Over pace' : 'On pace'
    return { item, i, goal, ratio, label }
  })
  const peak = Math.max(1.3, ...rows.map((t) => t.ratio))
  const top = rows
    .slice()
    .sort(
      (a, b) => Number(a.item.ok && !a.item.hint) - Number(b.item.ok && !b.item.hint) || b.ratio - a.ratio,
    )[0]
  const [index, select] = useState(top.i)
  const { item, i, ratio, label, goal } = rows[index]
  const count = rows.filter((t) => t.label === 'On pace').length
  const advanced = isAdvanced(item)
  const evidence = advanced ? ledger(s).get(skillOf(item)) : null
  const scope = returnScope(r)
  return (
    <section className="pace-chart">
      <div className="toolbar">
        <h2>Time by problem</h2>
        <button className="text" onClick={() => go(item.level === 7 ? pathOf(item) : 'readiness/' + scope)}>
          {item.level === 7 ? 'Review skill' : 'Readiness'} <ArrowRight />
        </button>
      </div>
      <p>
        {count} of {rows.length} unaided and within pace. Select a column to review a solve.
      </p>
      <div className="speed-plot">
        <div className="pace-target" style={{ bottom: 100 / peak + '%' }}>
          <span>Target</span>
        </div>
        {rows.map((t) => (
          <button
            key={t.i}
            aria-pressed={t.i === i}
            aria-label={'Problem ' + (t.i + 1) + ', ' + t.label + ', ' + clock(t.item.ms / 1000)}
            className={'bar-time ' + (!t.item.ok || t.item.hint ? 'missed' : t.ratio > 1 ? 'slow' : 'fast')}
            onClick={() => select(t.i)}
          >
            <span style={{ height: Math.max(3, (100 * t.ratio) / peak) + '%' }} />
            <small>{num(t.i + 1)}</small>
          </button>
        ))}
      </div>
      <div className="pace-detail" aria-live="polite">
        <div className="grow">
          <h3>
            {i + 1}. {advanced ? skillOf(item).title : (unitOf(item)?.title ?? lookup[item.id].title)}
          </h3>
          <small>
            <Timer size={14} />
            {label} · {clock(item.ms / 1000)} / {clock(goal / 1000)}
            {evidence ? ' · ' + labels[evidence.status] : ''}
          </small>
          <p>
            {!item.answer.trim()
              ? 'This was left blank. First write the setup, then decide whether to skip.'
              : !item.ok
                ? 'Check the first step where your own work diverges. Close the solution before rebuilding.'
                : item.hint
                  ? 'You marked this answer as a guess or assisted. Close your notes and reconstruct the method before another timed attempt.'
                  : ratio > 1
                    ? 'Your answer was correct. Mark the longest calculation and look for a way to shorten it.'
                    : evidence?.due
                      ? 'Next qualifying check · ' +
                        new Date(evidence.due).toLocaleString(undefined, {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })
                      : 'Explain your first move from memory, then check your answer a second way.'}
          </p>
        </div>
        <button className="btn compact" onClick={() => go(repairPath(item))}>
          Rebuild solve <ArrowRight />
        </button>
      </div>
      <small>
        Height shows time relative to target.{' '}
        {unitOf(item) ? (
          'The target is the average time per question. Only the whole test has a hard deadline.'
        ) : (
          <>
            {rows.some((t) => !isAdvanced(t.item)) && 'Standard problems use the average time available. '}
            Nightmare allows 5 min. Synthesis allows 6 min, or 3 for FTC. Only the whole test has a hard
            deadline.
          </>
        )}
      </small>
    </section>
  )
}
