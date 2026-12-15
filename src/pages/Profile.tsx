import { lazy, Suspense, useState, type ChangeEvent } from 'react'
import { ArrowRight, ChevronRight, Download, FileDown, NotebookPen, RotateCcw, Upload } from 'lucide-react'
import {
  accuracy,
  dayKey,
  download,
  dueList,
  earned,
  go,
  mistakes,
  prefs,
  set,
  start,
  stat,
  streak,
  totalStrength,
  useStudy,
  type State,
} from '../state'
import { elective } from '../upd/catalog'
import { core, group, lookup, units } from '../data/course'
import CloudPanel from '../sync/Controls'
import { disconnect, useCloud } from '../sync/client'
import { Mixer } from '../Sound'
import { changeSound } from '../audio'
import { CardTitle, Modal, PageTitle, Ring, TopicRow } from '../ui'
import { SessionList } from './Practice'
const Past = lazy(() => import('./Solve').then((m) => ({ default: m.Past })))
const gradeWeights = [
  ['Midterm exam', 20],
  ['Final exam', 20],
  ['Quizzes', 30],
  ['Problem sets', 20],
  ['Recitation', 5],
  ['Attendance', 5],
] as const
function GradePlan() {
  const s = useStudy(),
    target = s.settings.goal
  let got = 0,
    weight = 0
  for (const [name, w] of gradeWeights) {
    const v = s.grades[name]
    if (v !== undefined && v !== '') {
      got += (+v * w) / 100
      weight += w
    }
  }
  const left = 100 - weight,
    required = ((target - got) * 100) / left
  const update = (name: string, value: string) => {
    if (+value >= 0 && +value <= 100) set({ grades: { ...s.grades, [name]: value } })
  }
  return (
    <section className="card">
      <CardTitle title="Grade planner" />
      <p>
        Enter your actual percentage for completed categories. Leave ungraded categories blank. These weights
        come from MTH 1205, p. 12.
      </p>
      <div className="grade-grid">
        {gradeWeights.map(([name, w]) => (
          <label key={name}>
            {name} <small>{w}% weight</small>
            <input
              type="number"
              placeholder="—"
              min="0"
              max="100"
              step=".1"
              value={s.grades[name] ?? ''}
              onChange={(e) => update(name, e.target.value)}
            />
          </label>
        ))}
      </div>
      <label>
        Target weighted score · {target}%
        <input
          type="range"
          min="0"
          max="100"
          value={target}
          onChange={(e) => prefs({ goal: +e.target.value })}
        />
      </label>
      <div className="notice">
        <b>
          {got.toFixed(2)} points earned out of {weight} graded
        </b>
        <p>
          {left
            ? required > 100
              ? 'This target requires over 100% on remaining categories.'
              : required <= 0
                ? 'The current weighted score already reaches your target.'
                : 'Average ' + required.toFixed(2) + '% on the remaining ' + left + '% to reach your target.'
            : 'Final weighted score is ' + got.toFixed(2) + '%.'}
        </p>
      </div>
      <small>
        The default 95% is an adjustable goal. The syllabus gives no conversion from a percentage to a 1.0
        grade. Practice scores stay separate.
      </small>
    </section>
  )
}
function Progress() {
  const s = useStudy(),
    all = s.attempts,
    due = dueList(s)
  const [tab, choose] = useState('Mastery')
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 6 + i)
    return {
      day: d.toLocaleDateString('en', { weekday: 'short' }),
      a: all.filter((a) => dayKey(a.at) === dayKey(d.getTime())),
    }
  })
  const max = Math.max(...days.map((d) => d.a.length), 1)
  return (
    <>
      <PageTitle title="Progress" sub="Your work on this device, from the first attempt to a timed solve." />
      <div className="metrics">
        {[
          ['Problems', all.length],
          ['Accuracy', all.length ? accuracy(all) + '%' : '—'],
          ['Day streak', streak(all)],
          ['Total XP', earned(all)],
        ].map(([name, n]) => (
          <div className="card" key={name}>
            <small>{name}</small>
            <h2>{n}</h2>
          </div>
        ))}
      </div>
      <div className="tabs section-tabs">
        {['Mastery', 'Sessions', 'Grade planner'].map((label) => (
          <button className={tab === label ? 'active' : ''} onClick={() => choose(label)} key={label}>
            {label}
          </button>
        ))}
      </div>
      {tab === 'Grade planner' ? (
        <GradePlan />
      ) : tab === 'Sessions' ? (
        <SessionList />
      ) : (
        <div className="split progress-view">
          <div className="card">
            <div className="row">
              <Ring value={totalStrength(s)} />
              <div>
                <h2>Core mastery</h2>
                <small>Average across {core.length} syllabus lessons</small>
              </div>
            </div>
            <p className="solo">
              Recent unaided answers matter most. Strength builds with repeated, accurate work on different
              days. A miss brings the topic back for review.
            </p>
            {[1, 2, 3, 4, 0, 5].map((i) => (
              <details className="unit-stat" key={i}>
                <summary>
                  {units[i][0]}{' '}
                  <b>
                    {Math.round(group(i).reduce((v, t) => v + stat(s, t.id).strength, 0) / group(i).length)}%
                  </b>
                </summary>
                {group(i).map((t) => {
                  const v = stat(s, t.id)
                  return (
                    <button className="record" key={t.id} onClick={() => go('lesson/' + t.id)}>
                      <div className="grow">
                        {t.title}
                        <small>
                          {v.seen.length
                            ? v.seen.length + ' attempts · ' + v.accuracy + '% correct'
                            : 'No attempts'}
                        </small>
                      </div>
                      <b>{v.strength}%</b>
                      <ChevronRight />
                    </button>
                  )
                })}
              </details>
            ))}
          </div>
          <div className="stack">
            <div className="card">
              <h3>Last 7 days</h3>
              <div className="chart">
                {days.map((d) => (
                  <div key={d.day}>
                    <small>{d.a.length}</small>
                    <div style={{ height: (d.a.length / max) * 106 + 3 }}>
                      <span style={{ height: accuracy(d.a) + '%' }} />
                    </div>
                    <small>{d.day}</small>
                  </div>
                ))}
              </div>
              <small>Problems attempted · Correct in indigo</small>
            </div>
            <div className="card">
              <h3>{due.length} topics due</h3>
              <p className="solo">
                {due.length
                  ? due.map((t) => t.title).join(', ')
                  : 'No scheduled reviews yet. A mixed set draws on your current and recent topics.'}
              </p>
              <button className="btn tint1 solo" onClick={() => start('mixed', 'unlocked', -1, 8)}>
                Daily review <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
function Notebook({ param }: { param: string }) {
  const s = useStudy(),
    miss = mistakes(s)
  const [tab, choose] = useState(param === 'mistakes' ? 'Mistakes' : param === 'labs' ? 'Lab notes' : 'Notes')
  const noteTitle = (id: string) => (id.startsWith('upd:') ? elective(id.slice(4))?.title : lookup[id]?.title)
  const notes = Object.entries(s.notes).filter(([id, v]) => v.trim() && noteTitle(id))
  const fixes = Object.entries(s.notes)
    .filter(([id, v]) => id.startsWith('fix:') && v.trim())
    .reverse()
  const fixTitle = (id: string) => lookup[id.slice(4).split('-')[1]]?.title ?? 'Correction'
  const corrections = Object.entries(s.notes).filter(([id, v]) => v.trim() && id.startsWith('week:'))
  const wc = (id: string) => {
    const [origin, n] = id.slice(5).split('-')
    return (origin === 'class' ? 'Class notes' : 'Syllabus') + ' · Week ' + n
  }
  const exportNotes = () =>
    download(
      'CalcOS-notes.md',
      [
        '# Calculus notebook',
        s.notes.journal ?? '',
        ...notes.map(([id, v]) => '## ' + noteTitle(id) + '\n\n' + v),
        ...fixes.map(([id, v]) => '## ' + fixTitle(id) + ' · Correction\n\n' + v),
        ...corrections.map(([id, v]) => '## ' + wc(id) + '\n\n' + v),
        '## Lab observations',
        ...s.labNotes,
      ].join('\n\n'),
    )
  const [filter, select] = useState('')
  const mistakesShown = miss.filter((m) => !filter || (m.tag ?? 'Unclassified') === filter)
  return (
    <>
      <PageTitle
        title="Notebook"
        sub="Save a method, remember a trap, or replay a problem you missed."
        action={
          <button className="btn" onClick={exportNotes}>
            <FileDown />
            Export notes
          </button>
        }
      />
      <div className="tabs section-tabs">
        {['Notes', 'Mistakes', 'Bookmarks', 'Lab notes'].map((x) => (
          <button key={x} className={x === tab ? 'active' : ''} onClick={() => choose(x)}>
            {x}
          </button>
        ))}
      </div>
      {tab === 'Notes' ? (
        <div className="stack">
          <div className="card notes">
            <label htmlFor="journal">
              <NotebookPen size={18} />
              Study journal
            </label>
            <textarea
              id="journal"
              rows={7}
              placeholder="Which problem surprised you today? Write the move you want to remember."
              value={s.notes.journal ?? ''}
              onChange={(e) => set({ notes: { ...s.notes, journal: e.target.value } })}
            />
            <small>Automatically saved on this device</small>
          </div>
          {notes.map(([id, v]) => (
            <div className="card" key={id}>
              <CardTitle
                title={noteTitle(id)!}
                link="Edit in lesson"
                path={id.startsWith('upd:') ? 'upd/' + id.slice(4) : 'lesson/' + id}
              />
              <p className="raw">{v}</p>
            </div>
          ))}
          {fixes.map(([id, v]) => (
            <div className="card notes" key={id}>
              <CardTitle
                title={fixTitle(id) + ' · Correction'}
                link="Rebuild solve"
                path={'repair/' + id.slice(4)}
              />
              <p className="raw">{v}</p>
            </div>
          ))}
          {corrections.map(([id, v]) => (
            <div className="card notes" key={id}>
              <h3>{wc(id)}</h3>
              <textarea
                aria-label={wc(id)}
                rows={3}
                value={v}
                onChange={(e) => set({ notes: { ...s.notes, [id]: e.target.value } })}
              />
            </div>
          ))}
          {!notes.length && <small>Notes you write inside lessons will also appear here.</small>}
        </div>
      ) : tab === 'Mistakes' ? (
        <section className="card">
          <CardTitle title={miss.length + ' to revisit'} />
          {miss.length ? (
            <>
              <div className="toolbar">
                <select
                  value={filter}
                  aria-label="Filter by mistake"
                  onChange={(e) => select(e.target.value)}
                >
                  <option value="">All mistake types</option>
                  {[...new Set(miss.map((m) => m.tag ?? 'Unclassified'))].map((tag) => (
                    <option key={tag}>{tag}</option>
                  ))}
                </select>
                <button
                  className="btn primary"
                  disabled={!mistakesShown.length}
                  onClick={() =>
                    start(
                      'retry',
                      'all',
                      -1,
                      10,
                      mistakesShown.slice(0, 10).map(({ id, seed, level }) => ({ id, seed, level })),
                    )
                  }
                >
                  <RotateCcw />
                  Retry {Math.min(10, mistakesShown.length)}
                </button>
              </div>
              <p className="solo">
                Expand a problem to classify the mistake. A correct replay without hints clears it from this
                list.
              </p>
              <Suspense fallback={<p>Loading…</p>}>
                {mistakesShown.map((m, i) => (
                  <Past a={m} i={i} key={m.seed + '-' + m.id} />
                ))}
              </Suspense>
            </>
          ) : (
            <>
              <p>
                No unresolved mistakes. Missed questions collect here until you solve the same problem without
                a hint.
              </p>
              <button className="btn tint1 solo" onClick={() => go('practice')}>
                Open practice <ArrowRight />
              </button>
            </>
          )}
        </section>
      ) : tab === 'Bookmarks' ? (
        <div className="card">
          {s.saved.length ? (
            s.saved.map((id) => <TopicRow key={id} t={lookup[id]} />)
          ) : (
            <p>Use the bookmark beside a lesson or formula to keep it here.</p>
          )}
        </div>
      ) : (
        <div className="stack">
          {s.labNotes.length ? (
            s.labNotes.map((n, i) => (
              <div key={i} className="card">
                <p className="raw">{n}</p>
              </div>
            ))
          ) : (
            <div className="card">
              <p>Save an experiment in the visual lab to see its parameters and observations here.</p>
              <button className="btn tint1 solo" onClick={() => go('lab')}>
                Open lab <ArrowRight />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
function Settings() {
  const cloud = useCloud()
  const s = useStudy(),
    opts = s.settings
  const [pending, review] = useState<State | null>(null),
    [msg, show] = useState('')
  const importFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const { restore } = await import('../backup')
      review(restore(await file.text()))
      show('')
    } catch {
      show('This file is not a valid CalcOS v1 backup. Your data is unchanged.')
    }
  }
  return (
    <>
      <PageTitle title="Settings" sub="Personalize your study space and manage your progress." />
      <div className="pair">
        <div className="card">
          <CardTitle title="Study preferences" />
          <label>
            Display name
            <input
              maxLength={32}
              value={opts.name}
              placeholder="Your name"
              onChange={(e) => prefs({ name: e.target.value })}
            />
          </label>
          {(
            [
              ['celebrate', 'Math celebrations'],
              ['motion', 'Motion'],
            ] as const
          ).map(([k, label]) => (
            <label className="switch" key={k}>
              {label}
              <input
                type="checkbox"
                checked={opts[k]}
                onChange={(e) => {
                  prefs({ [k]: e.target.checked })
                  changeSound()
                }}
              />
            </label>
          ))}
          <Mixer />
          <small>System reduced-motion preferences take priority. Music begins after interaction.</small>
        </div>
        <div className="stack">
          <CloudPanel />
          <section className="card">
            <h2>Backup &amp; transfer</h2>
            <p className="solo">
              Keep an extra copy of your progress, notes and settings as a JSON file. Backups exclude your
              private sync code.
            </p>
            <div className="actions">
              <button
                className="btn primary"
                onClick={() => download('CalcOS-' + dayKey() + '.json', JSON.stringify(s, null, 2))}
              >
                <Download />
                Export backup
              </button>
              <label className="btn file-btn">
                <Upload />
                Import backup
                <input type="file" accept="application/json,.json" onChange={importFile} />
              </label>
            </div>
            {msg && (
              <p role="status" className="solo">
                {msg}
              </p>
            )}
          </section>
          <section className="card shortcuts">
            <CardTitle title="Keyboard shortcuts" />
            {[
              ['Search', 'Ctrl K'],
              ['Music', 'M'],
              ['Check or next', 'Enter'],
              ['Select a choice', '1–6'],
              ['Close dialog', 'Esc'],
            ].map(([name, shortcut]) => (
              <div key={name} className="toolbar">
                {name}
                <kbd>{shortcut}</kbd>
              </div>
            ))}
          </section>
        </div>
      </div>
      {pending && (
        <Modal title="Replace local data?" close={() => review(null)}>
          <p>
            The backup contains {pending.read.length} read lessons and {pending.attempts.length} attempts.
            Importing replaces this browser’s data, including active practice.{' '}
            {cloud.linked && 'It also disconnects this device so the import cannot overwrite the cloud copy.'}
          </p>
          <div className="actions">
            <button className="btn" onClick={() => review(null)}>
              Cancel
            </button>
            <button
              className="btn primary"
              onClick={() => {
                if (cloud.linked) disconnect()
                set(pending)
                changeSound()
                review(null)
                show('Backup imported.')
              }}
            >
              Replace &amp; import
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
export default function Profile({ page, param }: { page: string; param: string }) {
  return page === 'settings' ? <Settings /> : page === 'notebook' ? <Notebook param={param} /> : <Progress />
}
