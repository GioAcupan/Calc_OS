import { type Problem } from './answer'
import { frac, type kit } from './base'

export type Gate = { ask: string; key: string; shown: string; explain: string }
function displayStep(key: string | number) {
  if (typeof key === 'number' && !Number.isInteger(key)) {
    for (let d = 2; d <= 200; d++) {
      const n = Math.round(key * d)
      if (Math.abs(key - n / d) < 1e-12) return frac(n, d)
    }
  }
  return String(key)
}
export const step = (ask: string, key: string | number, explain: string, shown = displayStep(key)): Gate => ({
  ask,
  key: String(key),
  shown,
  explain,
})
export type Chain = Problem & { gates: Gate[] }
export type Method = {
  id: string
  title: string
  clue: string
  argument: string
  source: string
  make: (g: ReturnType<typeof kit>) => Chain
}
export function method(
  id: string,
  title: string,
  clue: string,
  argument: string,
  source: string,
  make: Method['make'],
): Method {
  return { id, title, clue, argument, source, make }
}
export function solve(problem: Problem, ...gates: Gate[]): Chain {
  return { ...problem, gates }
}
export const notes = (pages: string) => 'Natividad & Carl · pp. ' + pages
export const mid = (pages: string) => 'AYM midterms · pp. ' + pages
export const finals = (part: string) => 'AYM finals · ' + part
