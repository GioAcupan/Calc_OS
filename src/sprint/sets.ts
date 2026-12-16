import { fresh, rng, shuffle } from '../practice/base'
import { generate, type Item } from '../practice/bank'
import { byTopic, methodItem } from '../practice/methods'
import { caseItem, registry } from '../practice/papers'
import { variations } from '../practice/weeklySets'
import { units, clean, unitOf } from '../review/catalog'
import { go, start, get, type State, type Attempt } from '../state'
import { dayOf, days, focusFor, status, timed, type Phase } from './plan'

const label = (item: Item) => {
  const p = generate(item)
  return p.ask + ' ' + p.tex
}
const freshItem = (id: string, level: number): Item => ({ id, level, seed: fresh() })
function advanced(code: string, seed = fresh()) {
  if (code.startsWith('#')) return caseItem(registry[Number(code.slice(1))], seed)
  const [id, index] = code.split(':')
  return methodItem(byTopic[id][+index], seed)
}
function examExtra(code: string) {
  const [id, level, i] = code.split(':')
  return level === '5' ? methodItem(byTopic[id][+i]) : freshItem(id, +level)
}
export const exampleFor = (d: number, seed: number) => advanced(dayOf(d).advanced[0], seed)
export const guideKey = (d: number) => focusFor(d, 'studio') + '-example'
export const guideSeed = (s: State, d: number) => s.guided[guideKey(d)]?.seed ?? 81900 + 1700 * d
const plain = ({ id, level, seed }: Item) => ({ id, level, seed })
export function repairs(s: State, d: number) {
  const { latest } = status(s, d)
  const priority = (a: Attempt) => (!a.ok ? 0 : a.hint ? 1 : 2)
  const rank = (list: Attempt[]) => list.slice().sort((a, b) => priority(a) - priority(b) || b.ms - a.ms)
  const exam = rank(latest('exam')?.results ?? [])
  const earlier = rank((['studio', 'a', 'b', 'entry'] as const).flatMap((p) => latest(p)?.results ?? []))
  const ordered = [
    ...exam.filter((a) => !clean(a)),
    ...earlier.filter((a) => !clean(a)),
    ...exam.filter(clean),
    ...earlier.filter(clean),
  ]
  const seen = new Set<string>()
  return ordered
    .filter((a) => {
      if (seen.has(a.id)) return false
      seen.add(a.id)
      return true
    })
    .slice(0, 3)
}
export function buildSet(s: State, d: number, p: Phase) {
  const plan = dayOf(d),
    { latest } = status(s, d)
  const random = rng(fresh())
  const used = new Set<string>()
  const old = new Set(s.attempts.slice(-65).map(label))
  if (p === 'studio') used.add(label(exampleFor(d, guideSeed(s, d))))
  function pick(make: () => Item) {
    for (let i = 0; ; i++) {
      const item = make(),
        sig = label(item)
      if (i >= 80 || (!used.has(sig) && (i >= 35 || !old.has(sig)))) {
        used.add(sig)
        return item
      }
    }
  }
  if (p === 'entry') {
    const prereqs = plan.foundation.map((key) => {
      const index = units.findIndex((u) => u.key === key)
      return pick(() => ({
        id: units[index].id,
        level: 7,
        seed: Math.floor(fresh() / 100) * 100 + 5 * index + 1,
      }))
    })
    // Reserve one place for the most recent unresolved earlier checkpoint.
    const prior = days
      .slice(0, d - 1)
      .reverse()
      .flatMap((t) => status(s, t.d).latest('exam')?.results ?? [])
    const recalls = days.slice(0, d - 1).flatMap((t) => status(s, t.d).latest('entry')?.results ?? [])
    const gap = prior.find(
      (a) =>
        !clean(a) &&
        a.level === 8 &&
        a.id !== plan.carry[0] &&
        !recalls.some((b) => b.id === a.id && b.at > a.at && clean(b)) &&
        !s.attempts.some((b) => b.id === a.id && b.level === 8 && b.at > a.at && clean(b)),
    )
    const carry = plan.carry.map((id, i) => pick(() => freshItem(i === 1 && gap ? gap.id : id, 0)))
    return shuffle([...prereqs, ...carry], random)
  }
  if (p === 'a' || p === 'b') {
    const ids = plan[p].ids,
      entry = latest('entry')?.results
    const targeted = entry?.filter((a) => {
      const u = unitOf(a)
      const slot = u
        ? Math.floor((2 * plan.foundation.indexOf(u.key)) / plan.foundation.length)
        : a.id === plan.carry[0]
          ? 0
          : 1
      return slot === (p === 'a' ? 0 : 1)
    })
    const prev = latest(p)
    const ready = prev ? prev.results.every(clean) : targeted?.every(clean)
    // One elementary technique, one transfer. Avoid unintroduced improper
    // limits and curvature in the early blocks.
    const tiers = (id: string) => {
      if (id === 'parts') return ready ? [0, 2] : [0, 5]
      if (id === 'fractions') return ready ? [1, 5] : [0, 1]
      return ready ? [1, 2] : [0, 1]
    }
    const work = ids.length === 1 ? [[0, 1, ready ? 4 : 0, 5]] : ids.map(tiers)
    if (d === 3 && p === 'a') work[0] = [0, 1, 5, 1]
    const pair = ids.map((id, i) =>
      work[i].map((tier) =>
        pick(() =>
          tier === 5
            ? methodItem(byTopic[id][id === 'parts' ? 0 : id === 'forms' ? 1 : 0])
            : freshItem(id, tier),
        ),
      ),
    )
    return pair.length === 1
      ? pair[0]
      : [pair[0][0], pair[1][0], ...shuffle([pair[0][1], pair[1][1]], random)]
  }
  if (p === 'studio') {
    const misses = (['a', 'b'] as const).flatMap(
      (slot) => latest(slot)?.results.filter((a) => !clean(a)) ?? [],
    )
    const questions = plan.advanced.map((spec) => pick(() => advanced(spec)))
    if (misses.length >= 2) {
      const a = misses[0]
      questions[2] = pick(() => freshItem(a.id, a.level === 0 ? 0 : 1))
    }
    return questions
  }
  if (p === 'exam')
    return shuffle(
      [
        ...plan.ids.map((id) => pick(() => freshItem(id, 8))),
        ...plan.extra.map((spec) => pick(() => examExtra(spec))),
      ],
      random,
    )
  const original = repairs(s, d)
  if (original.length === 3) return variations(original.map(plain))
  return shuffle(plan.ids, random)
    .slice(0, 3)
    .map((id) => pick(() => freshItem(id, 1)))
}
export function launch(d: number, p: Phase) {
  const s = get(),
    focus = focusFor(d, p)
  if (s.run?.focus === focus) return go('solve')
  const items = buildSet(s, d, p)
  return start(timed(p) ? 'check' : 'drill', focus, -1, items.length, items)
}
