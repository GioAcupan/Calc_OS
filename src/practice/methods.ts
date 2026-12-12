import { olympiad } from './olympiad'
import { algebraic } from './algebraic'
import { reductions } from './reductions'
import { contest } from './contest'
import { regions } from './regions'
import { curvesAdvanced } from './curvesAdvanced'
import { vectorsAdvanced } from './vectorsAdvanced'
import { multiAdvanced } from './multiAdvanced'
import { bridges } from './bridges'
import { fresh, kit } from './base'
import type { Method } from './method'
import type { Item } from './bank'
// Persisted v1 level 5 items encode their method in the last two digits.
// Append new methods within each topic, never reorder an existing topic.
export const methods = [
  ...algebraic,
  ...reductions,
  ...contest,
  ...regions,
  ...curvesAdvanced,
  ...vectorsAdvanced,
  ...multiAdvanced,
  ...bridges,
  ...olympiad,
]
export const byTopic: Record<string, Method[]> = {}
for (const m of methods) (byTopic[m.id] ??= []).push(m)
export function methodAt(item: Item) {
  const list = byTopic[item.id]
  return list[(item.seed % 100) % list.length]
}
export function methodItem(m: Method, seed = fresh()): Item {
  return { id: m.id, seed: Math.floor(seed / 100) * 100 + byTopic[m.id].indexOf(m), level: 5 }
}
// The overlap excludes hyperbolic substitution and differentiation under the integral.
export function overlapMethod(m: Method) {
  return m !== byTopic.forms[3] && m !== byTopic.strategy[2]
}
export const methodProblem = (item: Item) => methodAt(item).make(kit(item.seed))
