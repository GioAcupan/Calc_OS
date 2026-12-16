import { empty, recentRuns, preferences, type State, type Attempt } from '../state'

// Reading, sound and focus-timer controls follow the device.
export function portable(s: State): State {
  return {
    ...s,
    timer: empty.timer,
    settings: { ...preferences, welcomed: true, name: s.settings.name, goal: s.settings.goal },
  }
}
export function onDevice(s: State, local: State): State {
  return {
    ...s,
    timer: local.timer,
    settings: { ...local.settings, welcomed: true, name: s.settings.name, goal: s.settings.goal },
  }
}
export function equal(left: unknown, right: unknown): boolean {
  if (left === right) return true
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false
  const a = left as Record<string, unknown>,
    b = right as Record<string, unknown>
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]))
}
export type Side = 'device' | 'cloud'
const union = (...lists: string[][]) => [...new Set(lists.flat())]
function membership(base: string[], local: string[], remote: string[]) {
  const old = new Set(base),
    a = new Set(local),
    b = new Set(remote)
  return union(remote, local).filter((k) => !old.has(k) || (a.has(k) && b.has(k)))
}
function attemptId(a: Attempt) {
  return [a.at, a.id, a.seed, a.level].join('/')
}
function keyed<T>(list: T[], id: (item: T) => string) {
  return new Map(list.map((x) => [id(x), x]))
}

export function combine(base: State, local: State, cloud: State, side?: Side) {
  const conflicts = new Set<string>()
  function pick<T>(previous: T, a: T, b: T, label?: string): T {
    if (equal(a, b) || equal(b, previous)) return a
    if (equal(a, previous)) return b
    if (label) conflicts.add(label)
    return label && side === 'cloud' ? b : a
  }
  function fields<T>(
    before: Record<string, T>,
    here: Record<string, T>,
    there: Record<string, T>,
    label: string,
  ) {
    const out: Record<string, T> = {}
    for (const k of union(Object.keys(here), Object.keys(there))) {
      const value = pick(before[k], here[k], there[k], label)
      if (value !== undefined) out[k] = value
    }
    return out
  }
  const notes = { ...cloud.notes }
  for (const id of union(Object.keys(local.notes), Object.keys(cloud.notes))) {
    const a = local.notes[id] ?? '',
      b = cloud.notes[id] ?? '',
      old = base.notes[id] ?? ''
    notes[id] =
      a !== b && a !== old && b !== old
        ? [b, a].filter(Boolean).join('\n\n— Other device —\n\n')
        : pick(old, a, b)
  }
  const guided = { ...cloud.guided }
  for (const [k, a] of Object.entries(local.guided)) {
    const b = cloud.guided[k]
    guided[k] = a.seed === b?.seed ? (a.step >= b.step ? a : b) : pick(base.guided[k], a, b, 'Guided example')
  }
  const old = keyed(base.attempts, attemptId),
    answers = keyed(cloud.attempts, attemptId)
  for (const a of local.attempts) {
    const k = attemptId(a),
      b = answers.get(k)
    answers.set(k, b ? pick(old.get(k), a, b, a.answer !== b.answer ? 'Submitted answers' : undefined)! : a)
  }
  const sessions = keyed(cloud.history, (r) => String(r.uid))
  for (const r of local.history) {
    const prev = sessions.get(String(r.uid))
    if (!prev || side !== 'cloud') sessions.set(String(r.uid), r)
    if (prev && !equal(prev.replies, r.replies)) conflicts.add('Submitted answers')
  }
  const isFinished = (run: State['run']) => (run && sessions.has(String(run.uid)) ? null : run)
  const run = pick(base.run, isFinished(local.run), isFinished(cloud.run), 'Active practice')
  const s: State = {
    ...cloud,
    run,
    objective: pick(base.objective, local.objective, cloud.objective, 'Exam date and target'),
    notes,
    guided,
    history: recentRuns([...sessions.values()].sort((a, b) => (b.end ?? b.start) - (a.end ?? a.start))),
    attempts: [...answers.values()].sort((a, b) => a.at - b.at).slice(-8000),
    settings: {
      ...cloud.settings,
      name: pick(base.settings.name, local.settings.name, cloud.settings.name),
      goal: pick(base.settings.goal, local.settings.goal, cloud.settings.goal, 'Grade goal'),
    },
    last: pick(base.last, local.last, cloud.last),
    mode: pick(base.mode, local.mode, cloud.mode),
    day: pick(base.day, local.day, cloud.day),
    track: pick(base.track, local.track, cloud.track),
    week: pick(base.week, local.week, cloud.week),
    opened: union(cloud.opened, local.opened),
    labNotes: union(
      local.labNotes.filter((x) => !base.labNotes.includes(x)),
      cloud.labNotes,
      local.labNotes,
    ),
    read: membership(base.read, local.read, cloud.read),
    saved: membership(base.saved, local.saved, cloud.saved),
    blocks: membership(base.blocks, local.blocks, cloud.blocks),
    custom: fields(base.custom, local.custom, cloud.custom, 'Weekly topics'),
    grades: fields(base.grades, local.grades, cloud.grades, 'Grade entries'),
  }
  return { state: s, conflicts: [...conflicts] }
}
