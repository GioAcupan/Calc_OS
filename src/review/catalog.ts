import type { Attempt, Run, State } from '../state'
import type { Item } from '../practice/bank'

export const sessions = ['Algebra, functions & trig', 'Calculus, motion & space']
function block(key: string, id: string, mins: number, title: string, cue: string, later: string) {
  return { key, id, mins, title, cue, later: later.split(' ') }
}
// Append only. Each row owns five consecutive level 7 seed suffixes.
export const units = [
  block(
    'powers',
    'algebra',
    20,
    'Powers & cancellation',
    'Turn roots into powers and keep track of excluded inputs.',
    'anti sub improper',
  ),
  block(
    'squares',
    'algebra',
    25,
    'Radicals & hidden squares',
    'Expose the center, scale and sign before choosing a substitution.',
    'forms roots quadrics space',
  ),
  block(
    'split',
    'algebra',
    25,
    'Divide, split & match',
    'Make a rational expression tell you which method comes next.',
    'fractions forms strategy sub',
  ),
  block(
    'domain',
    'function',
    20,
    'Domains & inverse functions',
    'Undo a composition on the branch where the inverse exists.',
    'sub fields paths multiple',
  ),
  block(
    'logs',
    'function',
    20,
    'Logs, exponentials & hyperbolics',
    'Change bases, separate products and reconstruct a hyperbolic pair.',
    'forms parts improper',
  ),
  block(
    'circle',
    'trig',
    25,
    'Radians & inverse branches',
    'Recover angles from coordinates without losing the quadrant.',
    'polar param roots forms',
  ),
  block(
    'identities',
    'trig',
    25,
    'Trig identities in action',
    'Save a differential or reduce a power. Decide which before expanding.',
    'powers roots polarcalc length',
  ),
  block(
    'regions',
    'function',
    20,
    'Graphs, symmetry & slices',
    'Draw one strip and find every place where its formula changes.',
    'area volume multiple revolve polarcalc absolute',
  ),
  block(
    'sides',
    'limit',
    20,
    'Limits from each side',
    'Separate a hole from a jump or an infinite blow-up.',
    'improper paths definite',
  ),
  block(
    'growth',
    'limit',
    20,
    'Limit forms & growth',
    'Choose a scale before taking a limit at zero or infinity.',
    'improper paths parts',
  ),
  block(
    'chain',
    'diff',
    25,
    'Derivative chains',
    'Read a derivative from the outside in, then recognize it backwards.',
    'anti sub parts chain partial',
  ),
  block(
    'reverse',
    'diff',
    25,
    'Reverse the special forms',
    'Recover the missing scale in log, inverse-trig and exponential patterns.',
    'forms sub strategy roots',
  ),
  block(
    'motion',
    'diff',
    25,
    'Tangents, rates & speed',
    'Choose the independent variable before differentiating a relation.',
    'param length motion curvature linear work',
  ),
  block(
    'extrema',
    'limit',
    20,
    'Sign charts & extrema',
    'Find every candidate and distinguish local from global evidence.',
    'critical absolute lagrange',
  ),
  block(
    'sums',
    'diff',
    25,
    'Sums, area & accumulation',
    'Build a sum with units and differentiate an integral with moving limits.',
    'definite area volume work multiple',
  ),
  block(
    'space',
    'algebra',
    20,
    'Coordinates & directions',
    'Carry a right triangle into space and separate direction from length.',
    'space vectors dot cross lines planes gradient surfaces partial quadrics',
  ),
]
export type Unit = (typeof units)[number]
export const sessionOf = (u: Unit) => Math.floor(units.indexOf(u) / 8)
export const groupFor = (d: number) => units.slice(d * 8, d * 8 + 8)
export const unitOf = (a: Item) => (a.level === 7 ? units[Math.floor((a.seed % 100) / 5)] : undefined)
export const pathOf = (a: Item) => {
  const u = unitOf(a)
  return u ? 'review/' + u.key : 'lesson/' + a.id
}
export const tag = (d: number, phase: string) => `prep-${d}-${phase}`
export const phases = (d: number) => ['entry', ...groupFor(d).map((u) => u.key), 'exit', 'repair']
export const clean = (a: Attempt) => a.ok && !a.hint
export const isPrep = (r: Run) => r.focus.startsWith('prep-') && r.items.every((a) => a.level === 7)
export function recordPrep(r: Run) {
  if (!isPrep(r)) return false
  const [, day, phase] = r.focus.split('-')
  const group = groupFor(+day)
  if (phase === 'entry' || phase === 'exit')
    return (
      r.kind === 'check' &&
      r.results.length === 8 &&
      group.length === 8 &&
      group.every((u) => r.results.some((a) => unitOf(a) === u && a.seed % 5 === (phase === 'entry' ? 0 : 3)))
    )
  return (
    r.kind === 'drill' &&
    (phase === 'repair'
      ? r.results.length > 0
      : r.results.length === 5 && r.results.every((a) => unitOf(a)?.key === phase))
  )
}
export function progress(s: State, d: number) {
  const order = phases(d)
  const done = (phase: string) => s.blocks.includes(tag(d, phase))
  const latest = (phase: string) => s.history.find((r) => r.focus === tag(d, phase) && recordPrep(r))
  const next = order.find((p) => !done(p))
  const count = order.filter(done).length
  const active = s.run?.focus.startsWith(tag(d, '')) ? s.run : null
  return { done, latest, next, count, active }
}
export function currentSession(s: State) {
  if (s.run && isPrep(s.run)) return Number(s.run.focus.startsWith(tag(1, '')))
  const recent = s.history.find(recordPrep)
  const d = recent?.focus.startsWith(tag(1, '')) ? 1 : 0
  return progress(s, d).next ? d : progress(s, 1 - d).next ? 1 - d : 1
}
export const phaseName = (p?: string) =>
  units.find((u) => u.key === p)?.title ??
  (p === 'entry'
    ? 'Diagnostic'
    : p === 'apply'
      ? 'Application set'
      : p === 'exit'
        ? 'Closed-book checkpoint'
        : p === 'repair'
          ? 'Corrections & recall'
          : 'Session complete')
export const routeFor = (d: number, p?: string) => 'review/' + (units.some((u) => u.key === p) ? p : d + 1)
