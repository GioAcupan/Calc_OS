import { type ReactNode, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Timer as TimerIcon,
  Trophy,
  X,
} from 'lucide-react'
import { modes, num, type Topic } from './data/course'
import { go, set, useStudy, clock, get } from './state'

export function PageTitle({
  title,
  sub,
  action,
  back,
}: {
  title: string
  sub?: string
  action?: ReactNode
  back?: [string, string]
}) {
  return (
    <header className="page-title">
      <div>
        {back && (
          <button className="text back" onClick={() => go(back[1])}>
            <ArrowLeft size={16} />
            {back[0]}
          </button>
        )}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </header>
  )
}
export function Bar({ value }: { value: number }) {
  return (
    <div
      className="bar"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-label="Progress"
    >
      <span style={{ width: value + '%' }} />
    </div>
  )
}
export function Ring({ value, size = 72 }: { value: number; size?: number }) {
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width="100%" height="100%" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="none" stroke="var(--line)" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r="35"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={value + ' 100'}
          transform="rotate(-90 40 40)"
        />
      </svg>
      <b>{value}%</b>
    </div>
  )
}
export function Tag() {
  return (
    <span className="tag gold">
      <Trophy size={13} />
      FTC
    </span>
  )
}
export function Meta({ t }: { t: Topic }) {
  return (
    <span className="meta">
      <Clock3 size={15} /> {t.mins} min {t.ftc && <Tag />}
    </span>
  )
}
export function CardTitle({ title, link, path }: { title: string; link?: string; path?: string }) {
  return (
    <div className="card-title">
      <h2>{title}</h2>
      {link && (
        <button className="text" onClick={() => go(path!)}>
          {link}
          <ArrowRight size={15} />
        </button>
      )}
    </div>
  )
}
export function Modal({ children, close, title }: { children: ReactNode; close: () => void; title: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    const body = document.body
    const old = body.style.overflow
    body.style.overflow = 'hidden'
    return () => {
      d.close()
      body.style.overflow = old
    }
  }, [])
  return createPortal(
    <dialog
      className="modal card"
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="card-title">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  )
}
export function ModeButton() {
  const s = useStudy()
  const [open, show] = useState(false)
  return (
    <>
      <button className="btn compact" onClick={() => show(true)}>
        <span className="live-dot" />
        {modes[s.mode]}
        <ChevronDown size={16} />
      </button>
      {open && (
        <Modal title="Choose your study plan" close={() => show(false)}>
          <p>Where are you starting? You can switch plans anytime and keep every result.</p>
          <div className="stack">
            {modes.map((m, i) => (
              <button
                className={'option ' + (s.mode === i ? 'chosen' : '')}
                key={m}
                onClick={() => {
                  set({ mode: i as 0 | 1 | 2, last: '' })
                  show(false)
                  go('plan')
                }}
              >
                <span>
                  <strong>{m}</strong>
                  <small>
                    {
                      [
                        '15 four-hour weeks · Two routes',
                        '4 hours a day · All four units',
                        'Two 4-hour sessions · 16 skills and two checks',
                      ][i]
                    }
                  </small>
                </span>
                {s.mode === i ? <Check /> : <ArrowRight />}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  )
}
export function LessonIcon({ t }: { t: Topic }) {
  return <span className={'topic-icon tint' + t.unit}>{t.symbol}</span>
}
export function TopicRow({ t }: { t: Topic }) {
  const s = useStudy()
  return (
    <button className="topic-row" onClick={() => go('lesson/' + t.id)}>
      <span className="small-no">{num(t.no)}</span>
      <span className="grow">{t.title}</span>
      {t.ftc && <Tag />}
      <small>{t.mins} min</small>
      {s.read.includes(t.id) ? <Check className="success" size={19} /> : <ArrowRight size={17} />}
    </button>
  )
}

export function useNow(on = true) {
  const [time, tick] = useState(() => Date.now())
  useEffect(() => {
    if (!on) return
    tick(Date.now())
    const id = setInterval(() => tick(Date.now()), 500)
    return () => clearInterval(id)
  }, [on])
  return time
}
export function remaining(time: number) {
  const t = get().timer
  return t.end ? Math.max(0, (t.end - time) / 1000) : t.left
}
export function Timer({ close }: { close: () => void }) {
  const s = useStudy(),
    t = s.timer,
    now = useNow(),
    left = remaining(now)
  const reset = (duration: number) => set({ timer: { end: 0, duration, left: duration } })
  return (
    <Modal title="Focus timer" close={close}>
      <div className="timer">
        <strong>{clock(left)}</strong>
        <p>{left ? 'Keep this running as you study.' : 'Time’s up. Take a break or start again.'}</p>
      </div>
      <div className="tabs">
        {[15, 25, 45, 60].map((m) => (
          <button key={m} className={t.duration === m * 60 ? 'active' : ''} onClick={() => reset(m * 60)}>
            {m} min
          </button>
        ))}
      </div>
      <div className="actions">
        <button className="btn" onClick={() => reset(t.duration)}>
          Reset
        </button>
        <button
          className="btn primary"
          onClick={() =>
            set({
              timer: {
                ...t,
                left: left || t.duration,
                end: t.end && left ? 0 : Date.now() + 1000 * (left || t.duration),
              },
            })
          }
        >
          {t.end && left ? 'Pause' : left === t.duration ? 'Start timer' : 'Resume'}
        </button>
      </div>
    </Modal>
  )
}

export function Focus({ mins }: { mins: number }) {
  const { timer } = useStudy()
  const duration = mins * 60
  const now = useNow(!!timer.end)
  const active = timer.end > now && timer.duration === duration
  return (
    <button
      type="button"
      className="text"
      onClick={() => {
        if (timer.end > Date.now() && !confirm('Replace the current focus timer?')) return
        set({ timer: { duration, left: duration, end: Date.now() + duration * 1000 } })
      }}
    >
      <TimerIcon size={16} />
      {active ? 'Restart' : 'Start'} {mins} min timer
    </button>
  )
}
