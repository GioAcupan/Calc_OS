import { checkpoint } from '../sprint/checkpoint'
import { transfer } from '../review/transfer'
import { foundations } from '../review/problems'
import { caseAt } from './papers'
import { methodProblem } from './methods'
import { kit, type Generator } from './base'
import { extra } from './extra'
import { integrals } from './integrals'
import { geometry } from './geometry'
import { fields } from './fields'
import { move } from './moves'
import { stretch } from './stretch'
import { stretchSpace } from './stretchSpace'
import { stretchExtra } from './stretchExtra'
const advanced = { ...stretch, ...stretchSpace, ...stretchExtra }
export const bank: Record<string, Generator> = { ...extra, ...integrals, ...geometry, ...fields }
export type Item = { id: string; seed: number; level: number }
export function generate({ id, level, seed }: Item) {
  if (level === 8) return checkpoint[id](kit(seed), level)
  if (level === 7) {
    const index = Math.floor((seed % 100) / 5)
    return (seed % 5 === 4 ? transfer : foundations)[index](kit(seed), seed % 5)
  }
  if (level === 6) return caseAt({ id, level, seed }).make(kit(seed))
  if (level === 5) return methodProblem({ id, level, seed })
  if (level === 3) return move({ id, level, seed })
  if (level === 4 && advanced[id]) return advanced[id](kit(seed), level)
  return bank[id](kit(seed), level)
}
export const difficulty = [
  'Fundamentals',
  'Exam',
  'Challenge',
  'First move',
  'Stretch',
  'Nightmare',
  'Synthesis',
  'Foundations',
  'Sprint transfer',
]
