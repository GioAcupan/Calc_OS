import { core, lookup, review, sprint } from '../data/course'
import { dayKey, get, start, type State, type Attempt, type Run } from '../state'
import { fresh, rng, shuffle } from './base'
import { generate, type Item } from './bank'
import { methodAt, methodItem, methods, overlapMethod } from './methods'
import type { Method } from './method'
import { caseAt, caseItem, paperOf, papers, registry, type Paper } from './papers'
import type { Case } from './synthesis'
import { featured, methodKey } from './weeklySets'

export const day = 86400000
export const intervals = [1, 3, 7, 14]
export const labels = {
  repair: 'Rebuild',
  due: 'Due now',
  new: 'Untested',
  wait: 'Recheck later',
  ready: 'Retained',
}
export type Status = keyof typeof labels
type Skill = Method | Case
export const isMethod = (m: Skill): m is Method => 'clue' in m
export const isAdvanced = (a: Item) => a.level === 5 || a.level === 6
export const skillOf = (a: Item) => (a.level === 6 ? caseAt(a) : methodAt(a))
export const cap = (m: Skill) => (isMethod(m) ? 5 : papers[3].cases.includes(m) ? 3 : 6)
export const itemKey = (a: Attempt) => [a.at, a.id, a.level, a.seed].join('-')
export const repairPath = (a: Attempt) => 'repair/' + itemKey(a)
export const pace = (r: Run, a: Item) =>
  isAdvanced(a) ? cap(skillOf(a)) * 60000 : (r.deadline - r.start) / r.items.length
const sigCache = new WeakMap<Item, string>()
export const signature = (a: Item) => {
  let sig = sigCache.get(a)
  if (!sig) {
    const q = generate(a)
    sig = q.ask + ' ' + q.tex
    sigCache.set(a, sig)
  }
  return sig
}
export interface Evidence {
  skill: Skill
  status: Status
  // Time and signature refer to qualifying exams, never untimed practice.
  stamp: number
  count: number
  due: number
  proof: string
  last?: Attempt
  failure?: Attempt
  recent: string[]
}
export type Ledger = Map<Skill, Evidence>
export const reason = (a: Attempt) =>
  !a.answer.trim()
    ? 'Blank'
    : !a.ok
      ? 'Incorrect'
      : a.hint
        ? a.timed
          ? 'Assisted'
          : 'Hint used'
        : 'Over pace'
export function ledger(s: State, now = Date.now()): Ledger {
  const table: Ledger = new Map()
  for (const skill of [...methods, ...registry])
    table.set(skill, { skill, status: 'new', stamp: 0, due: 0, count: 0, proof: '', recent: [] })
  // Legacy attempts did not carry a timed bit. Only infer it from an intact
  // timed session with per-problem durations, never from an ordinary retry.
  const legacy = new Set(
    s.history.filter((r) => r.deadline && r.elapsed).flatMap((r) => r.results.map(itemKey)),
  )
  for (const a of s.attempts) {
    if (!isAdvanced(a)) continue
    const entry = table.get(skillOf(a))
    if (!entry) continue
    const timed = a.timed ?? legacy.has(itemKey(a))
    const sig = signature(a)
    const repeat =
      entry.recent.includes(sig) || entry.proof === sig || (entry.failure && signature(entry.failure) === sig)
    entry.recent = [sig, ...entry.recent.filter((v) => v !== sig)].slice(0, 6)
    entry.last = a
    if (!a.ok || a.hint || (timed && a.ms > cap(entry.skill) * 60000)) {
      entry.count = 0
      entry.stamp = entry.due = 0
      entry.failure = a
    } else if (timed && a.ms > 0 && !repeat && a.at >= entry.due) {
      if (a.at - entry.stamp > 30 * day) entry.count = 0
      entry.count++
      entry.stamp = a.at
      entry.due = a.at + intervals[Math.min(3, entry.count - 1)] * day
      entry.proof = sig
      entry.failure = undefined
    }
  }
  for (const entry of table.values()) {
    entry.status = entry.failure
      ? 'repair'
      : !entry.count
        ? 'new'
        : entry.due <= now
          ? 'due'
          : entry.count === 1
            ? 'wait'
            : 'ready'
  }
  return table
}
const forTopics = (ids: string[]) => methods.filter((m) => ids.includes(m.id))
const forWeek = (s: State) =>
  s.mode === 2
    ? forTopics(review.map((t) => t.id))
    : s.mode === 1
      ? forTopics(sprint(s.day).map((t) => t.id))
      : featured(s)
export function scopes(s: State, table: Ledger) {
  const here = forWeek(s)
  const period = s.mode === 0 ? 'Week ' + s.week : s.mode === 1 ? 'Sprint day ' + s.day : 'Foundations'
  const cumulative =
    s.mode === 2
      ? here
      : s.mode === 1
        ? forTopics(core.filter((t) => t.day <= s.day).map((t) => t.id))
        : [...new Set(Array.from({ length: s.week }, (_, i) => featured({ ...s, week: i + 1 })).flat())]
  const open = [...table.values()].filter((e) => ['repair', 'due'].includes(e.status)).map((e) => e.skill)
  const lists: { key: string; title: string; skills: Skill[]; paper?: Paper }[] = [
    { key: 'current', title: period, skills: here },
    { key: 'cumulative', title: 'Plan to date', skills: cumulative },
    {
      key: 'mid',
      title: 'Class midterm',
      skills: forTopics(['anti', 'sub', 'forms', 'definite', 'powers', 'parts']),
    },
    {
      key: 'final',
      title: 'Class final',
      skills: forTopics(['improper', 'sub', 'roots', 'fractions', 'multiple', 'area', 'volume', 'work']),
    },
    { key: 'core', title: 'Full syllabus', skills: methods.filter((m) => lookup[m.id].day > 0) },
    {
      key: 'ftc',
      title: 'FTC overlap',
      skills: methods.filter((m) => lookup[m.id].day > 0 && lookup[m.id].ftc && overlapMethod(m)),
    },
    { key: 'all', title: 'All techniques', skills: methods },
    { key: 'due', title: 'All due & missed', skills: open },
    ...papers.map((p) => ({
      key: 'paper-' + p.key,
      title: p.title + ' · Synthesis',
      skills: p.cases,
      paper: p,
    })),
  ]
  return lists
}
export function prioritized(rows: Evidence[], random = rng(fresh())) {
  const ranks: Record<Status, number> = { due: 0, repair: 1, new: 2, wait: 3, ready: 4 }
  return shuffle(rows, random).sort(
    (a, b) =>
      ranks[a.status] - ranks[b.status] ||
      (a.status === 'due' ? a.due - b.due : (a.last?.at ?? 0) - (b.last?.at ?? 0)),
  )
}
// Match on the rendered problem, since different seeds can give identical values.
export function unseen(s: State, e: Evidence, random = rng(fresh())) {
  const m = e.skill
  const blocked = new Set(e.recent)
  if (e.proof) blocked.add(e.proof)
  if (e.failure) blocked.add(signature(e.failure))
  if (isMethod(m)) {
    const saved = s.guided[methodKey(m)]
    blocked.add(signature(methodItem(m, saved?.seed ?? 1797141 + m.id.length * 7253)))
  }
  for (let i = 0; i < 240; i++) {
    const seed = Math.floor(random() * 2147483647)
    const item = isMethod(m) ? methodItem(m, seed) : caseItem(m, seed)
    if (!blocked.has(signature(item))) return item
  }
  throw Error('No distinct version available for ' + m.title)
}
export function checkSet(s: State, rows: Evidence[], count: number, seed = fresh()) {
  const random = rng(seed)
  return shuffle(
    prioritized(rows, random)
      .slice(0, count)
      .map((e) => unseen(s, e, random)),
    random,
  )
}
export function beginCheck(rows: Evidence[], scope: string, n: number) {
  const items = checkSet(get(), rows, n)
  return start('blind', scope, 5, items.length, items)
}
export function beginPaper(paper: Paper) {
  const s = get(),
    t = ledger(s)
  const items = checkSet(
    s,
    paper.cases.map((m) => t.get(m)!),
    6,
  )
  return start('paper', paper.key, 6, items.length, items)
}
export function freshTest(a: Attempt) {
  const s = get()
  if (isAdvanced(a)) {
    const e = ledger(s).get(skillOf(a))!
    const item = unseen(s, { ...e, recent: [...e.recent, signature(a)] })
    return a.level === 6 ? start('paper', paperOf(a).key, 6, 1, [item]) : start('blind', 'all', 5, 1, [item])
  }
  return import('./weeklySets').then(({ variations }) =>
    start('drill', a.id, a.level, 1, variations([{ id: a.id, level: a.level, seed: a.seed }])),
  )
}
export function returnScope(r: Run) {
  if (r.kind === 'blind') return r.focus
  if (r.kind === 'paper') return 'paper-' + r.focus
  if (r.kind === 'classmid') return 'mid'
  if (r.kind === 'classfinal') return 'final'
  if (r.kind === 'final' || r.kind === 'midterm') return 'core'
  if (r.kind === 'race') return 'ftc'
  return 'current'
}
// Benchmark repeatability on full papers. Only one result per day counts.
// A later failure is visible even if a previous attempt scored 100%.
export function benchmark(s: State, key: string, now = Date.now()) {
  const contest = key === 'ftc',
    paper = key.startsWith('paper-')
  const kind = paper
    ? 'paper'
    : key === 'mid'
      ? 'classmid'
      : key === 'final'
        ? 'classfinal'
        : key === 'core'
          ? 'final'
          : contest
            ? 'race'
            : undefined
  if (!kind) return
  const target = contest ? 5 / 6 : paper ? 1 : s.settings.goal / 100
  const length = contest || paper ? 6 : kind === 'final' ? 20 : 12
  const recent = s.history.filter(
    (r) =>
      r.kind === kind &&
      (!paper || r.focus === key.slice(6)) &&
      r.results.length === length &&
      Math.min(r.end ?? r.start, r.deadline || Infinity) >= now - 30 * day,
  )
  const dates = new Set<number>(),
    seen = new Set<string>()
  let streak = 0
  for (const r of recent) {
    const date = dayKey(Math.min(r.end ?? r.start, r.deadline || Infinity))
    if (dates.has(date)) continue
    dates.add(date)
    if (r.results.filter((a) => a.ok && !a.hint).length < target * length) break
    const prompts = r.items.map(signature).sort().join('|')
    if (seen.has(prompts)) continue
    seen.add(prompts)
    streak++
  }
  return {
    kind,
    length,
    needed: contest ? 3 : 2,
    minimum: Math.ceil(target * length),
    streak,
    recent,
  } as const
}
