import { fresh } from './base'
import type { Item } from './bank'
import { midPaper, type Case } from './synthesis'
import { finalPaper } from './synthesisFinal'
import { corePaper } from './synthesisCore'
import { ftcPaper } from './synthesisFTC'

export const papers = [
  {
    key: 'mid',
    title: 'Class midterm',
    cases: midPaper,
    description: 'Moving bounds, inverse forms, substitutions, sums and repeated integration by parts.',
  },
  {
    key: 'final',
    title: 'Class final',
    cases: finalPaper,
    description: 'Improper integrals, curved regions, changing density, shells and nested bounds.',
  },
  {
    key: 'core',
    title: 'Syllabus extension',
    cases: corePaper,
    description: 'Polar regions, motion, space geometry, implicit partials and constrained extrema.',
  },
  {
    key: 'ftc',
    title: 'FTC overlap',
    cases: ftcPaper,
    description:
      'Shared topics only. Find the short route through symmetry, cancellation or a change of variables.',
  },
] as const
export type Paper = (typeof papers)[number]
// The last two seed digits encode a global family index, independent of paper order.
// Append new families at the end of the registry, never insert or reorder.
export const registry = [...midPaper, ...finalPaper, ...corePaper, ...ftcPaper]
export const caseAt = (item: Item) => registry[item.seed % 100]
export const caseItem = (c: Case, seed = fresh()): Item => ({
  id: c.id,
  seed: Math.floor(seed / 100) * 100 + registry.indexOf(c),
  level: 6,
})
export const paperOf = (item: Item) => papers.find((p) => p.cases.includes(caseAt(item)))!
