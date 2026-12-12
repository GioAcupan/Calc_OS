import { useState, type FormEvent } from 'react'
import { ArrowRight, CalendarDays, CheckCircle2, ChevronRight, Clock3 } from 'lucide-react'
import { go, set, start, useStudy, type Objective } from '../state'
import { PageTitle, Bar } from '../ui'
import { examPlan, names, daysLeft, localDate } from '../practice/goal'
import { beginPaper, beginCheck, cap, repairPath, type Ledger } from '../practice/readiness'
import { lookup } from '../data/course'

function Choose({ close }: { close: () => void }) {
  const { objective } = useStudy()
  const [key, choose] = useState<Objective['key']>(objective?.key ?? 'mid')
  const [date, select] = useState(objective?.date ?? '')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (date && date >= localDate()) {
      set({ objective: { key, date } })
      close()
    }
  }
  return (
    <form className="card plan-goal" onSubmit={submit}>
      <h2>{objective ? 'Change your target' : 'What are you training for?'}</h2>
      <p>
        Choose one priority. CalcOS will compare your timed work with the target and recommend a session each
        time you return.
      </p>
      <label>
        Assessment
        <select
          aria-label="Assessment"
          value={key}
          onChange={(e) => choose(e.target.value as Objective['key'])}
        >
          {Object.entries(names).map(([k, title]) => (
            <option key={k} value={k}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Target date
        <input type="date" required min={localDate()} value={date} onChange={(e) => select(e.target.value)} />
      </label>
      <small>
        {key === 'ftc'
          ? 'Only the calculus topics shared with this course are included.'
          : 'The class papers follow earlier cohorts. Compare the scope with your current lectures.'}{' '}
        You can change your target at any time. Your scores stay with you.
      </small>
      <div className="actions">
        <button className="btn primary" disabled={!date || date < localDate()}>
          Save exam plan <ArrowRight />
        </button>
        {objective && (
          <>
            <button type="button" className="text" onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className="text muted"
              onClick={() => {
                set({ objective: null })
                close()
                go('readiness')
              }}
            >
              Clear plan
            </button>
          </>
        )}
      </div>
    </form>
  )
}
export default function ExamPlan({ table }: { table: Ledger }) {
  const s = useStudy(),
    target = s.objective
  const [edit, change] = useState(false)
  const title = (
    <PageTitle
      title="Exam plan"
      back={['Readiness', 'readiness']}
      action={
        target && !edit ? (
          <button className="btn compact" onClick={() => change(true)}>
            <CalendarDays />
            Edit target
          </button>
        ) : null
      }
    />
  )
  if (!target || edit)
    return (
      <div className="readiness">
        {title}
        <Choose close={() => change(false)} />
      </div>
    )
  const plan = examPlan(s, table, target)
  const {
    key,
    days,
    date,
    minDays,
    techniques,
    families,
    mock,
    synthesis,
    reviews,
    minutes,
    paperMinutes,
    next,
    nextTask,
  } = plan
  const test = () => start(mock.kind, 'all', -1, mock.length)
  const paper = () => beginPaper(plan.paper)
  const batch = reviews.slice(0, 4),
    miss = batch[0]?.failure
  const when = next
    ? new Date(next.due).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : ''
  const tasks = {
    maintain: {
      title: 'All four checks met',
      desc:
        'Keep the evidence current. Your next scheduled check is ' +
        when +
        '. Use your remaining time to explain the hardest solutions from memory.',
      label: 'Review your notes',
      go: () => go('notebook'),
    },
    reviews: miss
      ? {
          title: 'Rebuild a missed step',
          desc:
            lookup[miss.id].title +
            ' needs a fresh timed solution. Start by finding the first step you cannot justify.',
          label: 'Rebuild solve',
          go: () => go(repairPath(miss)),
        }
      : {
          title: 'Retrieve older methods',
          desc:
            reviews.length + ' due or missed. Start with the earliest rechecks and mix in recent mistakes.',
          label: 'Check again · ' + batch.reduce((n, e) => n + cap(e.skill), 0) + ' min',
          go: () => beginCheck(batch, key, batch.length),
        },
    check: {
      title: 'Test the untried techniques',
      desc:
        'You have ' +
        plan.missing.length +
        ' techniques without a qualifying timed solve. Work without notes. A correct answer starts a 24-hour wait for the next check.',
      label: 'Blind check · ' + Math.min(4, plan.missing.length) * 5 + ' min',
      go: () => beginCheck(plan.missing, key, 4),
    },
    mock: {
      title: key === 'ftc' ? 'Race the clock' : 'Take a full mock',
      desc:
        'Aim for ' +
        mock.minimum +
        ' of ' +
        mock.length +
        ' correct. Use a blank page, flag long detours and check signs before submitting.',
      label: 'Begin · ' + minutes + ' min',
      go: test,
    },
    paper: {
      title: 'Combine techniques',
      desc: 'Solve six problems from different families. Aim for all six. Each paper prioritizes overdue and missed work.',
      label: 'Synthesis · ' + paperMinutes + ' min',
      go: paper,
    },
    wait: {
      title: 'Consolidate today’s work',
      desc:
        'The next retention check opens ' +
        when +
        '. Review your written solutions and explain why each first move worked.',
      label: 'Review corrections',
      go: () => go('notebook'),
    },
  }
  const task = tasks[nextTask]
  const milestones = [
    {
      name: 'Techniques retained',
      total: techniques.length,
      got: techniques.filter((e) => e.status === 'ready').length,
      desc: 'Two different timed versions, at least 24 hours apart.',
      route: key,
    },
    {
      name: 'Mixed problems retained',
      total: families.length,
      got: families.filter((e) => e.status === 'ready').length,
      desc: 'The same standard on every synthesis family.',
      route: 'paper-' + key,
    },
    {
      name: 'Perfect synthesis days',
      total: synthesis.needed,
      got: Math.min(synthesis.needed, synthesis.streak),
      desc: '6 of 6 on different full papers · ' + paperMinutes + ' minutes each.',
      route: 'paper-' + key,
    },
    {
      name: key === 'ftc' ? 'FTC qualifying days' : 'Mock exam days',
      total: mock.needed,
      got: Math.min(mock.needed, mock.streak),
      desc:
        mock.minimum +
        ' of ' +
        mock.length +
        ' correct · ' +
        minutes +
        ' minutes each.' +
        (key === 'ftc' ? '' : ' Based on your ' + s.settings.goal + '% grade goal.'),
      route: key,
    },
  ]
  return (
    <div className="readiness">
      {title}
      <div className="goal-heading">
        <div className="eyebrow">
          {names[key]} · {date} · {daysLeft(date)}
        </div>
        <h2>{task.title}</h2>
        <p>{task.desc}</p>
        <div className="actions">
          <button className="btn primary" onClick={s.run ? () => go('solve') : task.go}>
            {s.run ? 'Resume active set' : task.label}
            <ArrowRight />
          </button>
          <button className="text" onClick={() => go('readiness/' + key)}>
            See coverage <ChevronRight />
          </button>
        </div>
      </div>
      {days < minDays && (
        <div className="notice warn">
          {days < 0
            ? 'The target date has passed. Edit the plan for your next assessment.'
            : 'Allow at least ' +
              minDays +
              ' study ' +
              (minDays === 1 ? 'day' : 'days') +
              ' to meet the remaining checks. There may be too little time before your target. Prioritize the biggest gaps.'}
        </div>
      )}
      <div className="proof-content">
        <div>
          <h2>Evidence so far</h2>
          {milestones.map((m) => (
            <button key={m.name} className="milestone" onClick={() => go('readiness/' + m.route)}>
              <div className="toolbar">
                <b>{m.name}</b>
                <span>
                  {m.got === m.total && <CheckCircle2 size={16} />} {m.got} / {m.total}
                </span>
              </div>
              <Bar value={(100 * m.got) / m.total} />
              <small>{m.desc}</small>
            </button>
          ))}
        </div>
        <div className="exam-proof">
          <h2>Rehearsals</h2>
          <button className="link-row" onClick={paper}>
            <Clock3 />
            <span className="grow">Synthesis · {paperMinutes} min</span>
            <ArrowRight />
          </button>
          <button className="link-row" onClick={test}>
            <Clock3 />
            <span className="grow">
              {key === 'ftc' ? 'FTC round' : 'Full mock'} · {minutes} min
            </span>
            <ArrowRight />
          </button>
          <p>
            Each full test counts once per day. A score below target on the last attempt that day breaks the
            streak. Only saved tests from the past 30 days count.
          </p>
          <small>
            {key === 'ftc'
              ? 'This covers shared course topics only. '
              : 'Check current coverage with your instructor. '}
            These are practice targets. They cannot predict a grade or tournament result.
          </small>
        </div>
      </div>
    </div>
  )
}
