import { useState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronRight,
  SlidersHorizontal,
  Timer,
  RotateCcw,
  BookOpen,
} from 'lucide-react'
import { itinerary, sessions, tracks } from '../data/weekly'
import { units, lookup, group, num } from '../data/course'
import { Bar, Modal } from '../ui'
import { useStudy, toggle, set, go, start, mistakes, accuracy } from '../state'
import { featured, methodKey, startPhase } from '../practice/weeklySets'

function EditWeek({ close }: { close: () => void }) {
  const s = useStudy(),
    { key, list, base, changed } = itinerary(s)
  const [ids, update] = useState(list.map((t) => t.id))
  function save(reset = false) {
    const custom = { ...s.custom }
    if (reset || ids.join() === base.ids.join()) delete custom[key]
    else custom[key] = ids
    set({ custom, last: '' })
    close()
  }
  return (
    <Modal title={'Week ' + s.week + ' coverage'} close={close}>
      <p>
        Pick the lessons your class is covering. Their order sets the reading sequence. Your notes and results
        stay with each lesson.
      </p>
      <div className="picked">
        {ids.map((id, i) => (
          <div className="row" key={id}>
            <span className="grow">
              {i + 1}. {lookup[id].title}
            </span>
            <button
              className="icon"
              disabled={!i}
              aria-label={'Move up ' + lookup[id].title}
              onClick={() => {
                const next = [...ids]
                next.splice(i - 1, 0, ...next.splice(i, 1))
                update(next)
              }}
            >
              <ArrowUp />
            </button>
            <button className="text" onClick={() => update(toggle(ids, id))}>
              Remove
            </button>
          </div>
        ))}
      </div>
      {units.map(([title], i) => (
        <details key={i} className="pick-topics">
          <summary>{title}</summary>
          {group(i).map((t) => (
            <label key={t.id} className="row">
              <input
                type="checkbox"
                checked={ids.includes(t.id)}
                onChange={() => update(toggle(ids, t.id))}
              />
              {t.title}
            </label>
          ))}
        </details>
      ))}
      <div className="actions">
        <button className="btn primary" disabled={!ids.length} onClick={() => save()}>
          Apply lessons
        </button>
        {changed && (
          <button className="text" onClick={() => save(true)}>
            Restore original list
          </button>
        )}
      </div>
    </Modal>
  )
}
export default function Weekly() {
  const s = useStudy(),
    { key, base, block, list, changed } = itinerary(s)
  const [editing, edit] = useState(false)
  const cases = featured(s)
  const done = (i: number) => s.blocks.includes(block + i)
  const mins = sessions.reduce((n, b, i) => n + (done(i) ? b.minutes : 0), 0)
  const missed = mistakes(s).filter((a) => list.some((t) => t.id === a.id))
  const next = (n: number) => {
    set({ week: n, last: '' })
    window.scrollTo({ top: 0 })
  }
  return (
    <div className="week-studio">
      <div className="toolbar week-top">
        <div className="tabs">
          {(['class', 'syllabus'] as const).map((k) => (
            <button
              key={k}
              aria-pressed={s.track === k}
              className={s.track === k ? 'active' : ''}
              onClick={() => set({ track: k, last: '' })}
            >
              {k === 'class' ? 'Class notes' : 'Syllabus'}
            </button>
          ))}
        </div>
        <select aria-label="Study week" value={s.week} onChange={(e) => next(+e.target.value)}>
          {tracks[s.track].map((w, i) => (
            <option key={w.title} value={i + 1}>
              Week {num(i + 1)} · {s.custom[s.track + '-' + (i + 1)] ? 'My topics' : w.title}
            </option>
          ))}
        </select>
      </div>
      <p className="week-guide">
        {s.track === 'class'
          ? 'A suggested sequence from earlier classes, with extra time on integration and AYM finals topics. Your professor may follow a different order.'
          : 'The full four-unit sequence with suggested weekly pacing. You can change any week to match your lectures.'}
      </p>
      <div className="weekly-head" key={key}>
        <div>
          <h2>{changed ? 'My topics for week ' + s.week : base.title}</h2>
          <p>{changed ? list.map((t) => t.title).join(' · ') : base.goal}</p>
          <small>{changed ? 'Custom lecture sequence' : base.source}</small>
        </div>
        <button className="btn compact" onClick={() => edit(true)}>
          <SlidersHorizontal />
          Edit topics
        </button>
      </div>
      <div className="toolbar meter-label">
        <b>4-hour session</b>
        <span>{mins} / 240 min completed</span>
      </div>
      <Bar value={mins / 2.4} />
      <div className="weekly-list">
        {sessions.map(({ title, minutes, desc, count }, i) => {
          const record = s.history.find((r) => r.focus === block + i)
          const isDone = done(i)
          return (
            <section className={'stage ' + (isDone ? 'is-done' : '')} key={block + i}>
              <button
                className="stage-mark"
                onClick={() => set({ blocks: toggle(s.blocks, block + i) })}
                aria-label={'Complete ' + title}
                aria-pressed={isDone}
              >
                {isDone ? <Check size={18} /> : num(i + 1)}
              </button>
              <div className="stage-core">
                <div className="toolbar">
                  <h3>{title}</h3>
                  <button
                    className="text stage-time"
                    onClick={() => {
                      if (s.timer.end > Date.now() && !confirm('Replace the current focus timer?')) return
                      set({
                        timer: {
                          duration: minutes * 60,
                          left: minutes * 60,
                          end: Date.now() + minutes * 60000,
                        },
                      })
                    }}
                    title="Start focus timer"
                    aria-label={'Start ' + minutes + ' minute timer for ' + title}
                  >
                    <Timer size={15} />
                    {minutes} min
                  </button>
                </div>
                <p>{desc}</p>
                {i === 1 &&
                  list.map((t) => (
                    <button className="link-row" key={t.id} onClick={() => go('lesson/' + t.id)}>
                      {s.read.includes(t.id) ? <Check /> : <BookOpen />}
                      <span className="grow">{t.title}</span>
                      <ChevronRight />
                    </button>
                  ))}
                {i === 2 &&
                  cases.map((m) => (
                    <button
                      className="link-row"
                      key={methodKey(m)}
                      onClick={() => go('techniques/' + methodKey(m))}
                    >
                      {s.blocks.includes('method-' + methodKey(m)) && <Check />}
                      <span className="grow">{m.title}</span>
                      <ChevronRight />
                    </button>
                  ))}
                {i === 6 && (
                  <>
                    <div className="actions">
                      {missed.length > 0 ? (
                        <button
                          className="btn"
                          onClick={() =>
                            start(
                              'retry',
                              key,
                              -1,
                              missed.length,
                              missed.slice(0, 12).map(({ id, level, seed }) => ({ id, level, seed })),
                            )
                          }
                        >
                          <RotateCcw />
                          Replay {Math.min(missed.length, 12)} missed
                        </button>
                      ) : (
                        <button className="btn" onClick={() => startPhase(4)}>
                          Try another hard set
                        </button>
                      )}
                      <button className="text" onClick={() => go('notebook')}>
                        Open journal
                      </button>
                    </div>
                    <label>
                      Correction note
                      <textarea
                        rows={2}
                        value={s.notes['week:' + key] ?? ''}
                        onChange={(e) => set({ notes: { ...s.notes, ['week:' + key]: e.target.value } })}
                        placeholder="Which clue would change your first move?"
                      />
                    </label>
                  </>
                )}
                {count && (
                  <div className="actions">
                    <button
                      className="btn compact"
                      onClick={() => (s.run?.focus === block + i ? go('solve') : startPhase(i))}
                    >
                      {s.run?.focus === block + i
                        ? 'Resume'
                        : i === 5
                          ? 'Begin checkpoint'
                          : i === 4
                            ? 'Start Nightmare set'
                            : 'Solve ' + count + ' problems'}{' '}
                      <ArrowRight />
                    </button>
                    {record && (
                      <button className="text" onClick={() => go('results/' + record.uid)}>
                        Last score {accuracy(record.results)}%
                      </button>
                    )}
                  </div>
                )}
              </div>
            </section>
          )
        })}
      </div>
      <p>
        Check the numbered circles as you finish reading or correcting. Submitted sets mark their own blocks.
        Only graded answers affect mastery. Breaks are extra.
      </p>
      <button className="link-row paper-invite" onClick={() => go('readiness/current')}>
        <Timer />
        <span className="grow">
          <b>Check retention</b>
          <small>Test these techniques on different problems at least 24 hours apart.</small>
        </span>
        <ArrowRight />
      </button>
      <div className="toolbar solo">
        <button className="text" disabled={s.week === 1} onClick={() => next(s.week - 1)}>
          <ArrowLeft />
          Previous week
        </button>
        <button className="btn primary" onClick={() => (s.week < 15 ? next(s.week + 1) : go('exams'))}>
          {s.week === 15 ? 'Mock exams' : 'Next week'}
          <ArrowRight />
        </button>
      </div>
      {editing && <EditWeek close={() => edit(false)} />}
    </div>
  )
}
