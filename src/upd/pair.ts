import type { Problem } from '../practice/answer'
import type { kit } from '../practice/base'
export type PairFactory = (g: ReturnType<typeof kit>) => [Problem, Problem]
export function bridge(title: string, source: string, idea: string, make: PairFactory) {
  return { title, source, idea, make }
}
export type Bridge = ReturnType<typeof bridge>
