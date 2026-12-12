import { dayKey, type State, type Objective } from '../state'
import { benchmark, scopes, day, prioritized, type Ledger } from './readiness'

export const names: Record<Objective['key'], string> = {
  mid: 'Class midterm',
  final: 'Class final',
  core: 'Syllabus final',
  ftc: 'FTC overlap',
}
export const localDate = (now = Date.now()) =>
  String(dayKey(now)).replace(/^(\d{4})(\d\d)(\d\d)$/, '$1-$2-$3')
// Count local calendar days. A date is a study target, never a submission cutoff.
export const daysUntil = (date: string, now = Date.now()) =>
  Math.round((Date.parse(date) - Date.parse(localDate(now))) / day)
export function daysLeft(date: string, now = Date.now()) {
  const left = daysUntil(date, now)
  return left < 0 ? 'Date passed' : left === 0 ? 'Today' : left === 1 ? 'Tomorrow' : left + ' days left'
}
export function examPlan(s: State, table: Ledger, objective: Objective, now = Date.now()) {
  const { key, date } = objective
  const list = scopes(s, table)
  const group = (id: string) => list.find((l) => l.key === id)!
  const rows = (id: string) => group(id).skills.map((m) => table.get(m)!)
  const paper = 'paper-' + key
  const techniques = rows(key),
    families = rows(paper)
  const mock = benchmark(s, key, now)!,
    synthesis = benchmark(s, paper, now)!
  const skills = [...techniques, ...families]
  const achieved =
    skills.every((r) => r.status === 'ready') &&
    mock.streak >= mock.needed &&
    synthesis.streak >= synthesis.needed
  const days = daysUntil(date, now)
  const reviews = prioritized(
    skills.filter((e) => e.status === 'repair' || e.status === 'due'),
    () => 0.999,
  )
  const missing = techniques.filter((e) => e.status === 'new')
  const next = skills.filter((e) => e.due > now).sort((a, b) => a.due - b.due)[0]
  const clearedToday = (b: typeof mock) => {
    const r = b.recent[0]
    return !!r && b.streak > 0 && dayKey(Math.min(r.end ?? r.start, r.deadline || Infinity)) === dayKey(now)
  }
  const fullDays = Math.max(0, mock.needed - mock.streak)
  const paperDays = Math.max(0, synthesis.needed - synthesis.streak)
  const minDays = Math.max(
    fullDays + Number(clearedToday(mock) && fullDays > 0),
    paperDays + Number(clearedToday(synthesis) && paperDays > 0),
    ...skills.map((e) => (e.status === 'ready' ? 0 : e.count && now - e.stamp <= 30 * day ? 1 : 2)),
  )
  const needsMock = fullDays > 0 && !clearedToday(mock)
  const needsPaper = paperDays > 0 && !clearedToday(synthesis)
  const minutes = { mid: 75, final: 90, core: 90, ftc: 8 }[key]
  const paperMinutes = key === 'ftc' ? 18 : 36
  const nextTask: 'maintain' | 'reviews' | 'mock' | 'paper' | 'check' | 'wait' = (() => {
    if (achieved) return 'maintain'
    if (reviews.length) return 'reviews'
    if (needsMock && days <= fullDays + 1) return 'mock'
    if (needsPaper && days <= paperDays + 1) return 'paper'
    if (missing.length) return 'check'
    if (needsPaper || families.some((e) => e.status === 'new')) return 'paper'
    if (needsMock) return 'mock'
    return 'wait'
  })()
  return {
    key,
    date,
    days,
    techniques,
    families,
    reviews,
    missing,
    achieved,
    mock,
    synthesis,
    minDays,
    nextTask,
    next,
    minutes,
    paperMinutes,
    paper: group(paper).paper!,
  }
}
