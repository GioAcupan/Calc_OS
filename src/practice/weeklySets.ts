import { itinerary, sessions } from '../data/weekly'
import { dayKey, get, start, type State } from '../state'
import { caseAt, caseItem } from './papers'
import { byTopic, methodAt, methodItem } from './methods'
import { fresh, shuffle, rng } from './base'
import { generate, type Item } from './bank'
import type { Method } from './method'

export function featured(s: State) {
  const { list, changed, base } = itinerary(s)
  return list.flatMap((t) =>
    byTopic[t.id].filter((_, i) => changed || !base.selections?.[t.id] || base.selections[t.id].includes(i)),
  )
}
export const methodKey = (m: Method) => m.id + '-' + byTopic[m.id].indexOf(m)
// A second day needs a different problem. Reviewing the identical seed cannot earn fluency.
export function techniqueRecord(s: State) {
  const ledger = new Map<Method, { since: number; first: Item; last: number; fluent: boolean }>()
  for (const a of s.attempts) {
    if (a.level !== 5) continue
    const m = methodAt(a)
    const earlier = ledger.get(m)
    const ok = a.ok && !a.hint
    const day = dayKey(a.at)
    if (!ok || !earlier?.since) {
      ledger.set(m, { since: ok ? day : 0, first: a, last: a.at, fluent: false })
    } else {
      earlier.last = a.at
      if (!earlier.fluent && day !== earlier.since) {
        const p = generate(a),
          q = generate(earlier.first)
        earlier.fluent = p.ask + p.tex !== q.ask + q.tex
      }
    }
  }
  function rank(m: Method) {
    const rec = ledger.get(m)
    if (!rec) return 1
    if (!rec.since) return 0
    if (rec.fluent) return 4
    return dayKey(rec.last) === dayKey() ? 3 : 2
  }
  return {
    status: (m: Method) => ['Retry without help', '', 'Independent', 'Independent', 'Fluent'][rank(m)],
    select: (list: Method[], count: number) =>
      shuffle(list, rng(fresh()))
        .sort((a, b) => rank(a) - rank(b) || (ledger.get(a)?.last ?? 0) - (ledger.get(b)?.last ?? 0))
        .slice(0, count),
  }
}
const signature = (item: Item) => {
  const q = generate(item)
  return q.ask + q.tex
}
export function variations(source: Item[]) {
  const seen = new Set(source.map(signature))
  return source.map((item) => {
    for (let i = 0; ; i++) {
      const v =
        item.level === 7
          ? { id: item.id, level: 7, seed: Math.floor(fresh() / 100) * 100 + (item.seed % 100) }
          : item.level === 6
            ? caseItem(caseAt(item))
            : item.level === 5
              ? methodItem(methodAt(item))
              : { ...item, seed: fresh() }
      const label = signature(v)
      if (i >= 49 || !seen.has(label)) {
        seen.add(label)
        return v
      }
    }
  })
}
export function practiceMethods(methods: Method[], count: number, avoid: Item[] = [], exclude: Item[] = []) {
  const random = rng(fresh()),
    items: Item[] = [],
    seen = new Set(exclude.map(signature))
  const recent = new Set(avoid.map(signature))
  let order = shuffle(methods, random)
  for (let i = 0; i < count; i++) {
    if (i && i % methods.length === 0) order = shuffle(methods, random)
    const m = order[i % order.length]
    for (let tries = 0; tries < 50; tries++) {
      const item = methodItem(m)
      const p = generate(item)
      const label = p.ask + p.tex
      if ((seen.has(label) && tries < 49) || (recent.has(label) && tries < 24)) continue
      items.push(item)
      seen.add(label)
      break
    }
  }
  return items
}
export function setFor(s: State, phase: number) {
  const { list } = itinerary(s),
    { tiers, count } = sessions[phase]
  if (!tiers || !count) return []
  const odds = featured(s)
  if (phase === 4) return practiceMethods(odds, count, s.attempts.filter((a) => a.level === 5).slice(-40))
  const random = rng(fresh()),
    order = shuffle(list, random)
  const seen = new Set<string>(),
    items: Item[] = []
  for (let i = 0; i < count; i++) {
    const id = order[i % order.length].id
    const level = tiers[i % tiers.length]
    let item: Item
    for (let tries = 0; ; tries++) {
      item =
        level === 5
          ? methodItem(
              shuffle(
                odds.filter((m) => m.id === id),
                random,
              )[0],
            )
          : { id, level, seed: fresh() }
      const p = generate(item),
        signature = p.ask + p.tex
      if (!seen.has(signature) || tries >= 30) {
        seen.add(signature)
        break
      }
    }
    items.push(item)
  }
  return items
}
export function startPhase(i: number) {
  const s = get(),
    { block } = itinerary(s)
  const items = setFor(s, i)
  return start(i === 5 ? 'weekly' : i === 4 ? 'night' : 'drill', block + i, -1, items.length, items)
}
