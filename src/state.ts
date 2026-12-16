import { finished as finishedSprint, sprintInfo, minutes as sprintMinutes } from './sprint/plan'
import { recordPrep } from './review/catalog'
import { itinerary, type Calendar } from './data/weekly'
import { useSyncExternalStore } from 'react'
import { core, group, lookup, review, sprint, topics, type Mode } from './data/course'
import type { Item } from './practice/bank'
import { fresh, rng, shuffle } from './practice/base'

export const kinds = {
  drill: 'Practice set',
  quiz: 'Timed quiz',
  midterm: 'Midterm exam',
  final: 'Final exam',
  race: 'FTC round',
  daily: 'Daily challenge',
  mixed: 'Daily review',
  retry: 'Mistake review',
  check: 'Checkpoint',
  moves: 'First moves',
  night: 'Nightmare set',
  trial: 'Nightmare trial',
  blind: 'Blind check',
  paper: 'Synthesis paper',
  classmid: 'Class midterm',
  classfinal: 'Class final',
  weekly: 'Weekly checkpoint',
}
export type Kind = keyof typeof kinds
export interface Attempt extends Item {
  at: number
  answer: string
  ok: boolean
  ms: number
  hint: boolean
  xp: number
  tag?: string
  timed?: boolean
}
export interface Run {
  uid: number
  kind: Kind
  items: Item[]
  index: number
  start: number
  deadline: number
  entered: number
  replies: Record<number, string>
  flags: number[]
  hints: number[]
  results: Attempt[]
  end?: number
  focus: string
  elapsed?: Record<number, number>
}
export const preferences = {
  name: '',
  welcomed: false,
  readSize: 19,
  focusReading: false,
  texture: 0,
  fxVolume: 42,
  effects: true,
  music: false,
  volume: 50,
  celebrate: true,
  motion: true,
  goal: 95,
}
export type Objective = { key: 'mid' | 'final' | 'core' | 'ftc'; date: string }
export interface State extends Calendar {
  objective: Objective | null
  guided: Record<string, { seed: number; step: number }>
  version: 1
  settings: typeof preferences
  mode: Mode
  day: number
  last: string
  opened: string[]
  read: string[]
  saved: string[]
  notes: Record<string, string>
  attempts: Attempt[]
  history: Run[]
  run: Run | null
  grades: Record<string, string>
  blocks: string[]
  timer: { end: number; left: number; duration: number }
  labNotes: string[]
}
export const empty: State = {
  objective: null,
  track: 'class',
  week: 1,
  custom: {},
  guided: {},
  version: 1,
  settings: preferences,
  mode: 0,
  day: 1,
  last: '',
  opened: [],
  read: [],
  saved: [],
  notes: {},
  attempts: [],
  history: [],
  run: null,
  grades: {},
  blocks: [],
  timer: { end: 0, left: 1500, duration: 1500 },
  labNotes: [],
}
export const key = 'calcos-v1'
export let saveIssue = false
export function upgrade(data: Partial<State>): State {
  const settings = { ...preferences, ...data.settings }
  if (data.settings && !Object.hasOwn(data.settings, 'welcomed')) {
    if (settings.name === 'Gio') settings.name = ''
    settings.welcomed = !!settings.name.trim()
    settings.fxVolume = settings.volume
    settings.music = false
  }
  return { ...empty, ...data, settings, track: data.track ?? 'syllabus' }
}
function init(): State {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return empty
    const data = JSON.parse(raw)
    if (data.version !== 1) throw Error()
    return upgrade(data)
  } catch {
    saveIssue = true
    return empty
  }
}
let state = init()
const subs = new Set<() => void>()
export const get = () => state
export function set(patch: Partial<State>) {
  state = { ...state, ...patch }
  try {
    localStorage.setItem(key, JSON.stringify(state))
    saveIssue = false
  } catch {
    saveIssue = true
  }
  subs.forEach((fn) => fn())
}
export const subscribe = (fn: () => void) => {
  subs.add(fn)
  return () => {
    subs.delete(fn)
  }
}
export const useStudy = () => useSyncExternalStore(subscribe, get)
export const prefs = (patch: Partial<typeof preferences>) =>
  set({ settings: { ...get().settings, ...patch } })
export const toggle = <T>(items: T[], item: T) =>
  items.includes(item) ? items.filter((x) => x !== item) : [...items, item]
export function go(path: string, replace = false) {
  const hash = '#/' + path
  if (replace) {
    history.replaceState(null, '', hash)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  } else if (location.hash === hash) window.scrollTo(0, 0)
  else location.hash = hash
}
export const seconds = (s: number) => Math.max(0, Math.ceil(s))
export const clock = (s: number) =>
  String(Math.floor(seconds(s) / 60)).padStart(2, '0') + ':' + String(seconds(s) % 60).padStart(2, '0')
export const dayKey = (time = Date.now()) => {
  const date = new Date(time)
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
}
export const dailyItem = (day = dayKey()): Item => ({
  id: ['strategy', 'definite', 'powers', 'parts', 'sub', 'improper', 'polarcalc'][day % 7],
  level: [0, 0, 1, 1, 2, 2, 1][day % 7],
  seed: day,
})
export const dailyDone = (state: State) =>
  state.attempts.some((a) => a.seed === dayKey() && a.id === dailyItem().id)
export const accuracy = (a: Attempt[]) =>
  a.length ? Math.round((a.filter((t) => t.ok).length / a.length) * 100) : 0
export const earned = (a: Attempt[]) => a.reduce((s, t) => s + t.xp, 0)
export function streak(a: Attempt[]) {
  const days = new Set(a.filter((t) => t.ok).map((t) => dayKey(t.at)))
  const day = new Date()
  let count = 0
  if (!days.has(dayKey(day.getTime()))) day.setDate(day.getDate() - 1)
  while (days.has(dayKey(day.getTime()))) {
    count++
    day.setDate(day.getDate() - 1)
  }
  return count
}
export function stat(s: State, id: string) {
  const seen = s.attempts.filter((a) => a.id === id)
  let gap = 0,
    score = 0
  const dates = new Set<number>()
  for (const a of seen) {
    const good = a.ok && !a.hint
    const day = dayKey(a.at)
    if (!good) gap = 0
    else if (!gap || !dates.has(day)) gap = Math.min(40, Math.max(1, Math.round(gap * 2.2)))
    if (good) dates.add(day)
    score = 0.75 * score + 0.25 * (good ? 1 : a.ok ? 0.5 : 0)
  }
  const last = seen.at(-1)
  const due = last ? last.at + gap * 86400000 : Infinity
  const strength = Math.round(
    100 * score * Math.min(1, seen.length / 5) * Math.min(1, 0.75 + 0.125 * dates.size),
  )
  return { seen, accuracy: accuracy(seen), strength, due, last }
}
export const totalStrength = (s: State) =>
  Math.round(core.reduce((acc, t) => acc + stat(s, t.id).strength, 0) / core.length)
export function current(s: State) {
  const pool = s.mode === 2 ? review : s.mode === 1 ? sprint(s.day) : itinerary(s).list
  const last = pool.find((t) => t.id === s.last)
  return (
    (last && !s.read.includes(last.id) ? last : pool.find((t) => !s.read.includes(t.id))) ?? last ?? pool[0]
  )
}
export function mistakes(s: State) {
  const misses = new Map<string, Attempt>()
  for (const a of s.attempts) {
    const k = a.id + '-' + a.level + '-' + a.seed
    if (a.ok && !a.hint) misses.delete(k)
    else if (!a.ok) misses.set(k, a)
  }
  return [...misses.values()].reverse()
}
export const dueList = (s: State) => topics.filter((t) => stat(s, t.id).due <= Date.now())
export const isTest = (kind: Kind) =>
  [
    'quiz',
    'midterm',
    'final',
    'race',
    'check',
    'classmid',
    'classfinal',
    'weekly',
    'trial',
    'blind',
    'paper',
  ].includes(kind)
export const poolFor = (focus: string, s: State) => {
  if (focus === 'week' || focus.startsWith('week-')) return itinerary(s).list
  if (focus === 'unlocked')
    return topics.filter((t) => s.opened.includes(t.id) || s.read.includes(t.id) || t.id === current(s).id)
  if (focus === 'overlap') return core.filter((t) => t.ftc)
  if (focus === 'due') return dueList(s)
  if (focus === 'mid') return group(1)
  if (focus.startsWith('u')) return group(Number(focus.slice(1)))
  if (focus.startsWith('d') && !lookup[focus]) return sprint(Number(focus.slice(1)))
  return lookup[focus] ? [lookup[focus]] : core
}
export async function start(kind: Kind, focus = 'all', level = -1, count = 6, specific?: Item[]) {
  const s = get()
  if (
    s.run &&
    !window.confirm(
      'Replace your active session? Checked practice answers are saved. Unsubmitted exam answers will be lost.',
    )
  )
    return
  const uid = fresh(),
    r = rng(uid)
  if (kind === 'midterm') focus = 'mid'
  if (kind === 'final') focus = 'all'
  if (kind === 'race') focus = 'overlap'
  if ((kind === 'classmid' || kind === 'classfinal') && !specific) {
    const specs: (string | [string, number, number?])[] =
      kind === 'classmid'
        ? [
            'anti',
            ['anti', 5, 1],
            ['sub', 5, 0],
            ['sub', 5, 2],
            ['forms', 5, 0],
            ['forms', 5, 1],
            ['forms', 5, 3],
            ['definite', 5, 0],
            ['definite', 2],
            ['parts', 5, 0],
            ['parts', 5, 1],
            ['powers', 2],
          ]
        : [
            ['improper', 2],
            ['improper', 5],
            ['sub', 5, 1],
            ['roots', 5],
            ['fractions', 5],
            ['multiple', 5, 0],
            ['multiple', 5, 1],
            ['area', 5, 0],
            ['area', 5, 1],
            ['volume', 5, 0],
            ['volume', 5, 1],
            ['work', 5],
          ]
    specific = shuffle(
      specs.map((v) => {
        const [id, l, index] = typeof v === 'string' ? [v, 5, 0] : v
        return { id, level: l, seed: index == null ? fresh() : Math.floor(fresh() / 100) * 100 + index }
      }),
      r,
    )
  }
  if (kind === 'daily') specific = [dailyItem()]
  if (kind === 'retry' && !specific)
    specific = mistakes(s)
      .slice(0, count)
      .map(({ id, level, seed }) => ({ id, level, seed }))
  let pool = poolFor(focus, s)
  if (kind === 'mixed') {
    const familiar = topics.filter(
      (t) => s.opened.includes(t.id) || s.attempts.some((a) => a.id === t.id) || t.id === current(s).id,
    )
    pool = shuffle(familiar, r)
      .sort((a, b) => {
        const sa = stat(s, a.id),
          sb = stat(s, b.id)
        return Number(sb.due <= Date.now()) - Number(sa.due <= Date.now()) || sa.strength - sb.strength
      })
      .slice(0, 8)
  }
  if (kind === 'moves') pool = group(1)
  if (!pool.length) pool = [current(s)]
  const items: Item[] = specific ?? []
  if (!specific) {
    const { generate } = await import('./practice/bank')
    const overlap = focus === 'overlap' && level === 5 ? await import('./practice/methods') : null
    const used = new Set<string>()
    let order = shuffle(pool, r)
    if (kind === 'final') {
      // Stratified by allocated weeks. Include every block even with a short mock.
      order = shuffle(
        [1, 2, 3, 4].flatMap((u, i) => shuffle(group(u), r).slice(0, [7, 5, 4, 4][i])),
        r,
      )
    }
    for (let i = 0; i < count; i++) {
      if (i > 0 && i % order.length === 0) order = shuffle(pool, r)
      const t = order[i % order.length]
      let tier =
        kind === 'moves'
          ? 3
          : level >= 0
            ? level
            : kind === 'race'
              ? [1, 2, 1, 4, 2, 4][i % 6]
              : isTest(kind)
                ? [1, 0, 1, 2, 1, 4][i % 6]
                : [0, 1, 2, 1, 0, 4][i % 6]
      // The primer includes arc length and substitution but omits surface area and hyperbolic functions.
      if ((kind === 'race' || focus === 'overlap') && tier === 1 && (t.id === 'length' || t.id === 'forms'))
        tier = 4
      let item: Item
      let signature = ''
      for (let attempt = 0; attempt < 20; attempt++) {
        item = { id: t.id, seed: Math.floor(r() * 2147483647), level: tier }
        if (overlap) {
          const options = overlap.byTopic[item.id].filter(overlap.overlapMethod)
          item = overlap.methodItem(options[item.seed % options.length], item.seed)
        }
        const q = generate(item)
        signature = q.ask + ' ' + q.tex
        if (!used.has(signature)) break
      }
      used.add(signature)
      items.push(item!)
    }
  }
  if (!items.length) return
  const blindMinutes =
    kind === 'blind' && items.some((a) => a.level === 6)
      ? await import('./practice/readiness').then((m) => items.reduce((n, a) => n + m.cap(m.skillOf(a)), 0))
      : items.length * 5
  const sprintPhase = sprintInfo(focus)?.p
  const ms =
    (
      {
        trial: 30,
        blind: blindMinutes,
        paper: items.length * (focus === 'ftc' ? 3 : 6),
        weekly: 25,
        classmid: 75,
        classfinal: 90,
        quiz: 15,
        midterm: 60,
        final: 90,
        race: 8,
        check: sprintPhase ? sprintMinutes[sprintPhase] : /^prep-[01]-entry$/.test(focus) ? 10 : 20,
      } as Partial<Record<Kind, number>>
    )[kind] ?? 0
  const start = Date.now()
  const run: Run = {
    uid,
    kind,
    items,
    index: 0,
    start,
    deadline: ms ? start + ms * 60000 : 0,
    entered: start,
    replies: {},
    flags: [],
    hints: [],
    results: [],
    focus,
    elapsed: {},
  }
  set({ run })
  go('solve')
}
export function updateRun(patch: Partial<Run>) {
  const { run } = get()
  if (run && (!run.deadline || Date.now() < run.deadline)) set({ run: { ...run, ...patch } })
}
// Keep the newest sprint checkpoint for each day even after extra practice
// fills the recent 60. This adds at most ten older sessions.
export function recentRuns(history: Run[]) {
  const pinned = new Set<string>()
  return history.filter((r, i) => {
    if (
      r.focus.startsWith('sprint-') &&
      r.focus.endsWith('-exam') &&
      !pinned.has(r.focus) &&
      finishedSprint(r)
    ) {
      pinned.add(r.focus)
      return true
    }
    return i < 60
  })
}
export function complete(run: Run, answers: Attempt[], append: boolean | number) {
  const s = get()
  if (s.run?.uid !== run.uid) return
  const finished = { ...run, end: Date.now(), results: answers }
  // A sprint wrap-up appends just the blanks. Checked practice answers already live in attempts.
  const added = typeof append === 'number' ? answers.slice(append) : append ? answers : []
  set({
    run: null,
    blocks:
      (run.focus.startsWith('week-') || recordPrep(finished) || finishedSprint(finished)) &&
      !s.blocks.includes(run.focus)
        ? [...s.blocks, run.focus]
        : s.blocks,
    history: recentRuns([finished, ...s.history]),
    attempts: added.length ? [...s.attempts, ...added].slice(-8000) : s.attempts,
  })
  go('results/' + run.uid, true)
}
export function points(item: Item, ok: boolean, hint: boolean, prev: Attempt[]) {
  return ok &&
    !hint &&
    !prev.some((p) => p.id === item.id && p.seed === item.seed && p.level === item.level && p.ok && !p.hint)
    ? [10, 15, 25, 5, 35, 50, 65, 15, 30][item.level]
    : 0
}
export function download(name: string, body: string) {
  const url = URL.createObjectURL(
    new Blob([body], { type: name.endsWith('.json') ? 'application/json' : 'text/markdown' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
