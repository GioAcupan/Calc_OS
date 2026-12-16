import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useEffect, useState, useRef, type ComponentType } from 'react'
import {
  GraduationCap,
  Gauge,
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  Target,
  ClipboardList,
  Trophy,
  Box,
  NotebookPen,
  ChartNoAxesColumn,
  Settings,
  PanelLeft,
  Search,
  Flame,
  Timer as TimerIcon,
  Menu,
  ArrowRight,
  X,
  Sigma,
  Orbit,
  ChevronRight,
  Clock3,
} from 'lucide-react'
import { electives, elective } from './upd/catalog'
import { topics, units, lookup } from './data/course'
import { useStudy, go, get, streak, earned, saveIssue, mistakes, clock, isTest } from './state'
import { Modal, Timer, remaining, useNow } from './ui'
import Sound from './Sound'
import { cue, toggleMusic } from './audio'
import Home from './pages/Home'
import 'katex/dist/katex.min.css'
import './styles.css'
import './modules.css'
import './observatory.css'
import './book.css'
import './readiness.css'
import Welcome from './Welcome'
import { days as sprintDays } from './sprint/plan'
import { units as reviewUnits } from './review/catalog'
import { ConnectPrompt, SyncButton } from './sync/Controls'

const UPD = lazy(() => import('./upd/UPD'))
const Readiness = lazy(() => import('./pages/Readiness'))
const Repair = lazy(() => import('./pages/Repair'))
const Techniques = lazy(() => import('./pages/Techniques'))
const Course = lazy(() => import('./pages/Course'))
const Practice = lazy(() => import('./pages/Practice'))
const Profile = lazy(() => import('./pages/Profile'))
const Lab = lazy(() => import('./pages/Lab'))
const Solve = lazy(() => import('./pages/Solve'))
const Lesson = lazy(() => import('./pages/Lesson'))
const screens: Record<string, ComponentType<{ page: string; param: string }>> = {
  dashboard: Home,
  upd: UPD,
  readiness: Readiness,
  repair: Repair,
  techniques: Techniques,
  course: Course,
  plan: Course,
  sprint: lazy(() => import('./pages/Sprint')),
  review: lazy(() => import('./pages/Review')),
  practice: Practice,
  exams: Practice,
  ftc: Practice,
  progress: Profile,
  settings: Profile,
  notebook: Profile,
  formulas: Lesson,
  lesson: Lesson,
  lab: Lab,
  solve: Solve,
  results: Solve,
}
const entries = [
  ['dashboard', 'Dashboard', LayoutDashboard],
  ['course', 'Course map', BookOpen],
  ['plan', 'Study plan', CalendarDays],
  ['practice', 'Practice', Target],
  ['exams', 'Mock exams', ClipboardList],
  ['ftc', 'FTC training', Trophy],
  ['lab', 'Visual lab', Box],
  ['formulas', 'Formula book', Sigma],
  ['notebook', 'Notebook', NotebookPen],
  ['progress', 'Progress', ChartNoAxesColumn],
  ['settings', 'Settings', Settings],
  ['techniques', 'Techniques', Orbit],
  ['readiness', 'Readiness', Gauge],
  ['upd', 'UPD Math 22', GraduationCap],
] as const
function Finder({ close }: { close: () => void }) {
  const [term, type] = useState('')
  const q = term.trim().toLowerCase()
  const rows = [
    ...entries.map(([p, label, I]) => ({ path: p, label, I, desc: 'Workspace' })),
    { path: 'sprint', label: '10-day sprint', I: CalendarDays, desc: 'Study plan · 40 hours' },
    ...sprintDays.map((t) => ({
      path: 'sprint/' + t.d,
      label: 'Day ' + t.d + ' · ' + t.title,
      I: CalendarDays,
      desc: 'Sprint · ' + t.goal,
    })),
    { path: 'review', label: '8-hour review', I: CalendarDays, desc: 'Study plan · Foundations' },
    ...reviewUnits.map((u) => ({
      path: 'review/' + u.key,
      label: u.title,
      desc: 'Foundations · ' + u.cue,
      I: BookOpen,
    })),
    ...electives.map((t) => ({
      path: 'upd/' + t.id,
      label: t.title,
      I: GraduationCap,
      desc: 'UPD · Optional · ' + t.source,
      source: t.summary,
    })),
    ...topics.map((t) => ({
      path: 'lesson/' + t.id,
      label: t.title,
      I: BookOpen,
      desc: units[t.unit][0],
      source: t.source,
    })),
  ].filter((item) =>
    Object.values(item)
      .filter((v) => typeof v === 'string')
      .join(' ')
      .toLowerCase()
      .includes(q),
  )
  const visit = (p: string) => {
    go(p)
    close()
  }
  return (
    <Modal close={close} title="Search CalcOS">
      <label className="search-field">
        <Search />
        <input
          autoFocus
          type="search"
          value={term}
          onChange={(e) => type(e.target.value)}
          placeholder="Search lessons, sections or tools"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              close()
              return
            }
            if (e.key === 'Enter' && rows.length) visit(rows[0].path)
          }}
        />
      </label>
      <div className="finder">
        {rows.map(({ path, label, I, desc }) => (
          <button key={path} onClick={() => visit(path)}>
            <I />
            <span className="grow">
              {label}
              <small>{desc}</small>
            </span>
            <ArrowRight size={16} />
          </button>
        ))}
        {!rows.length && <p>No matches. Try “polar” or “7.3”.</p>}
      </div>
    </Modal>
  )
}
function TimerButton({ onClick }: { onClick: () => void }) {
  const { timer } = useStudy()
  const now = useNow(!!timer.end)
  return (
    <button
      className={'icon timer-btn ' + (timer.end ? 'running' : '')}
      aria-label="Focus timer"
      title="Focus timer"
      onClick={onClick}
    >
      <TimerIcon size={20} />
      {timer.end > 0 && <span>{clock(remaining(now))}</span>}
    </button>
  )
}
function readRoute() {
  const [page, param = ''] = location.hash.replace(/^#\/?/, '').split('/')
  return [Object.hasOwn(screens, page) ? page : 'dashboard', param]
}
function App() {
  const s = useStudy()
  const [[page, param], route] = useState(readRoute)
  const [collapse, fold] = useState(false),
    [mobile, drawer] = useState(false),
    [popup, show] = useState('')
  const label =
    page === 'sprint'
      ? '10-day sprint'
      : page === 'review'
        ? '8-hour review'
        : page === 'repair'
          ? 'Repair a solve'
          : page === 'lesson'
            ? 'Course map'
            : page === 'solve'
              ? 'Practice'
              : page === 'results'
                ? 'Session results'
                : entries.find((e) => e[0] === page)?.[1]
  const active =
    page === 'review' || page === 'sprint'
      ? 'plan'
      : page === 'repair'
        ? 'readiness'
        : page === 'lesson'
          ? 'course'
          : page === 'solve' || page === 'results'
            ? 'practice'
            : page
  const Screen = screens[page],
    xp = earned(s.attempts),
    level = 1 + Math.floor(xp / 250)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const handle = () => {
      route(readRoute())
      drawer(false)
      show('')
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show('search')
        return
      }
      if (e.key === 'Escape') {
        drawer(false)
        return
      }
      if (
        e.target instanceof HTMLElement &&
        e.target.closest('textarea,input,select,[contenteditable],dialog')
      )
        return
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key.toLowerCase() === 'm') toggleMusic()
      if (e.key === '/') {
        e.preventDefault()
        show('search')
      }
    }
    window.addEventListener('hashchange', handle)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('hashchange', handle)
      window.removeEventListener('keydown', key)
    }
  }, [])
  useEffect(() => {
    document.title =
      (page === 'lesson'
        ? (lookup[param.split('~')[0]]?.title ?? 'Lesson')
        : page === 'upd'
          ? (elective(param)?.title ?? label)
          : label) + ' · CalcOS'
  }, [page, param, label])
  useEffect(() => {
    document.documentElement.classList.toggle('reduce', !s.settings.motion)
  }, [s.settings.motion])
  useEffect(() => {
    if (!s.timer.end || s.timer.end <= Date.now()) return
    const id = window.setTimeout(() => cue('ready'), s.timer.end - Date.now())
    return () => clearTimeout(id)
  }, [s.timer.end])
  // A timed session continues even if another route is open. Grade it once.
  useEffect(() => {
    if (!s.run?.deadline) return
    let timer = 0
    const check = () => {
      const run = get().run
      if (run?.deadline && Date.now() >= run.deadline) {
        clearInterval(timer)
        void import('./practice/submit').then((m) => m.submit(true))
      }
    }
    timer = window.setInterval(check, 450)
    check()
    return () => clearInterval(timer)
  }, [s.run?.uid])
  function entry(i: number) {
    const [path, title, I] = entries[i]
    const count = path === 'notebook' ? mistakes(s).length : 0
    return (
      <a
        key={path}
        href={'#/' + path}
        aria-label={title}
        aria-current={active === path ? 'page' : undefined}
        title={title}
        onClick={() => drawer(false)}
        className={'nav-link ' + (active === path ? 'selected' : '')}
      >
        <I size={19} />
        <span>{title}</span>
        {count > 0 && <b>{count}</b>}
      </a>
    )
  }
  return (
    <div
      className={
        'app ' + (collapse ? 'folded ' : '') + (mobile ? 'drawer ' : '') + (page === 'solve' ? 'solving' : '')
      }
    >
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      {mobile && <button aria-label="Close menu" className="veil" onClick={() => drawer(false)} />}
      <aside>
        <a className="brand" href="#/dashboard">
          <img src="/mark.svg" alt="" />
          <span>
            Calc<span>OS</span>
          </span>
        </a>
        <button className="icon close-drawer" aria-label="Close sidebar" onClick={() => drawer(false)}>
          <X />
        </button>
        <nav>
          <h4>Workspace</h4>
          {[0, 1, 2].map(entry)}
          <h4>Training</h4>
          {[12, 11, 3, 4, 5].map(entry)}
          <h4>Library</h4>
          {[13, 6, 7, 8, 9].map(entry)}
        </nav>
        <div className="rail-end">
          {entry(10)}
          <button className="profile" onClick={() => go('progress')} title="View progress">
            <span className="avatar">{s.settings.name.trim().charAt(0).toUpperCase() || 'S'}</span>
            <span className="profile-name">
              <strong>{s.settings.name || 'Student'}</strong>
              <small>
                Level {level} <i>·</i> {xp} XP
              </small>
            </span>
            <ChevronRight size={16} />
          </button>
        </div>
      </aside>
      <div className="main-col">
        <header className="topbar">
          <button className="icon collapse" onClick={() => fold(!collapse)} aria-label="Toggle sidebar">
            <PanelLeft size={19} />
          </button>
          <button className="icon burger" onClick={() => drawer(true)} aria-label="Open menu">
            <Menu />
          </button>
          <span className="top-divider" />
          <span className="crumb">{label}</span>
          <a className="mobile-brand" href="#/dashboard">
            <img src="/mark.svg" alt="" />
            CalcOS
          </a>
          <div className="fill" />
          <button className="search" onClick={() => show('search')} aria-label="Search CalcOS">
            <Search size={16} />
            <span>Search CalcOS</span>
            <kbd>Ctrl K</kbd>
          </button>
          <TimerButton onClick={() => show('timer')} />
          <SyncButton />
          <Sound />
          <span className="top-divider" />
          <button className="streak" title="Days with a correct solution" onClick={() => go('progress')}>
            <Flame size={20} fill="#ffb35e" />
            {streak(s.attempts)}
            <span>day streak</span>
          </button>
        </header>
        <main tabIndex={-1} id="main" ref={main}>
          {saveIssue && (
            <div className="notice warn">
              Storage unavailable. Export a backup in Settings before leaving.
            </div>
          )}
          {s.run && page !== 'solve' && page !== 'dashboard' && (
            <button className="resume" onClick={() => go('solve')}>
              <Clock3 size={16} />
              Return to active {isTest(s.run.kind) ? 'test · timer running' : 'practice'}
              <ArrowRight size={17} />
            </button>
          )}
          <Suspense fallback={<div className="loading">Opening workspace…</div>}>
            <section className="arrive" key={page + param}>
              <Screen page={page} param={param} />
            </section>
          </Suspense>
        </main>
      </div>
      <div className="bottom">
        {[0, 1, 3, 6].map(entry)}
        <button className="nav-link" onClick={() => drawer(true)}>
          <Menu size={20} />
          <span>More</span>
        </button>
      </div>
      {popup === 'search' && <Finder close={() => show('')} />}
      {popup === 'timer' && <Timer close={() => show('')} />}
    </div>
  )
}
function Root() {
  const s = useStudy()
  return (
    <>
      {s.settings.welcomed ? <App /> : <Welcome />}
      <ConnectPrompt />
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Root />)
