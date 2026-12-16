import { generate, type Item } from '../practice/bank'
import { fresh, rng, shuffle } from '../practice/base'
import { get, go, start, type State } from '../state'
import { clean, groupFor, progress, tag, unitOf, units, type Unit } from './catalog'

const signature = (a: Item) => {
  const q = generate(a)
  return q.ask + ' ' + q.tex
}
export const variant = (a: Item) => a.seed % 5
export function correctionTargets(s: State, d: number) {
  const { latest } = progress(s, d)
  const exam = latest('exit')?.results ?? []
  const missed = exam.filter((a) => !clean(a))
  const group = groupFor(d)
  const practice = group.flatMap((u) => latest(u.key)?.results ?? [])
  const pending = new Map<number, Item>()
  for (const a of [...(latest('entry')?.results ?? []), ...practice]) {
    if (clean(a)) pending.delete(a.seed % 100)
    else pending.set(a.seed % 100, a)
  }
  const targets: Item[] = [...missed, ...pending.values()].slice(0, 8)
  // If there are few repairs, recall the slowest independent transfers.
  const firstDay = d === 1 ? (progress(s, 0).latest('exit')?.results ?? []) : []
  const recall = [
    ...firstDay
      .filter(clean)
      .sort((a, b) => b.ms - a.ms)
      .slice(0, 2),
    ...exam.filter(clean).sort((a, b) => b.ms - a.ms),
  ]
  for (const item of recall) {
    if (targets.length >= 4) break
    targets.push(item)
  }
  return targets
}
export function makeSet(s: State, d: number, phase: string) {
  const { latest } = progress(s, d)
  const group = groupFor(d)
  const random = rng(fresh())
  const seen = new Set<string>()
  const pick = (u: Unit, v: number) => {
    const suffix = 5 * units.indexOf(u) + v
    const recent = s.attempts
      .filter((a) => a.level === 7 && a.seed % 100 === suffix)
      .slice(-3)
      .map(signature)
    for (let i = 0; ; i++) {
      const item = { id: u.id, level: 7, seed: Math.floor(fresh() / 100) * 100 + suffix }
      const prompt = signature(item)
      if (i >= 100 || (!seen.has(prompt) && (i >= 40 || !recent.includes(prompt)))) {
        seen.add(prompt)
        return item
      }
    }
  }
  if (phase === 'entry' || phase === 'exit')
    return shuffle(
      group.map((u) => pick(u, phase === 'entry' ? 0 : 3)),
      random,
    )
  if (phase === 'apply')
    return shuffle(
      group.map((u) => pick(u, 4)),
      random,
    )
  if (phase === 'repair') {
    const targets = correctionTargets(s, d)
    return targets.length
      ? targets.map((a) => pick(unitOf(a)!, variant(a)))
      : shuffle(group, random)
          .slice(0, 4)
          .map((u) => pick(u, 2))
  }
  const u = group.find((t) => t.key === phase)!
  const baseline = latest('entry')?.results.find((a) => unitOf(a) === u)
  const previous = latest(phase)
  const missed = previous?.results.find((a) => !clean(a))
  const extra = missed ? variant(missed) : !previous && baseline && !clean(baseline) ? 0 : 4
  return [0, 1, 2, 1, extra].map((v) => pick(u, v))
}
export function launch(d: number, phase: string) {
  const s = get()
  const focus = tag(d, phase)
  if (s.run?.focus === focus) return go('solve')
  const items = makeSet(s, d, phase)
  return start(phase === 'entry' || phase === 'exit' ? 'check' : 'drill', focus, 7, items.length, items)
}
