import { lookup, sprintTitles } from '../data/course'
import type { Run, State } from '../state'

export type Phase = 'entry' | 'a' | 'b' | 'studio' | 'exam' | 'fix'
export const sequence: Phase[] = ['entry', 'a', 'b', 'studio', 'exam', 'fix']
export const minutes = { entry: 12, a: 60, b: 60, studio: 38, exam: 35, fix: 25 }
export const pauseAfter = (phase: Phase) => (phase === 'a' || phase === 'studio' ? 5 : 0)
export const countFor = (d: number, p: Phase) =>
  p === 'exam' ? (d === 10 ? 8 : 6) : p === 'studio' || p === 'fix' ? 3 : 4
const pair = (title: string, topics: string) => ({ title, ids: topics.split(' ') })
function day(
  d: number,
  goal: string,
  a: ReturnType<typeof pair>,
  b: ReturnType<typeof pair>,
  studio: string,
  foundation: string[],
  carry: string[],
  advanced: string[],
  extra: string[],
) {
  return {
    d,
    title: sprintTitles[d - 1],
    goal,
    a,
    b,
    ids: [...a.ids, ...b.ids],
    studio,
    foundation,
    carry,
    advanced,
    extra,
  }
}
// Each day keeps its original syllabus topics. Applications from class reviewers
// occupy four of the remaining spaces without moving the core lesson IDs.
export const days = [
  day(
    1,
    'Recognize a derivative, account for every factor and verify a primitive with the chain rule.',
    pair('Powers & substitution', 'anti sub'),
    pair('Logarithms & inverse forms', 'forms'),
    'Split a numerator before substituting',
    ['powers', 'split', 'chain', 'reverse'],
    [],
    ['forms:0', 'sub:1', 'forms:3'],
    ['anti:4', 'sub:5:2', 'forms:4'],
  ),
  day(
    2,
    'Turn a rate into a change, then handle the products that survive a substitution.',
    pair('Accumulation & work', 'definite work'),
    pair('Parts & trig powers', 'parts powers'),
    'Break a product in two stages',
    ['sums', 'identities'],
    ['sub', 'forms'],
    ['#4', 'definite:1', 'parts:1'],
    ['powers:2', 'anti:2'],
  ),
  day(
    3,
    'Choose a radical substitution, decompose rational functions and justify every infinite limit.',
    pair('Radical substitutions', 'roots'),
    pair('Poles & convergence', 'fractions improper'),
    'Control the cutoff before splitting',
    ['squares', 'sides'],
    ['parts', 'powers'],
    ['#8', 'fractions:0', 'roots:0'],
    ['improper:2', 'definite:1', 'sub:2'],
  ),
  day(
    4,
    'Exploit symmetry, locate crossings and distinguish a signed sweep from length.',
    pair('Symmetry & area', 'strategy area'),
    pair('Parametric curves & length', 'param length'),
    'Trace one arch exactly once',
    ['regions', 'motion'],
    ['fractions', 'improper'],
    ['#23', 'strategy:0', 'param:0'],
    ['roots:1', 'powers:1'],
  ),
  day(
    5,
    'Choose a polar interval, measure the enclosed region and turn a planar profile into a solid.',
    pair('Polar graphs & measures', 'polar polarcalc'),
    pair('Conics, slices & solids', 'space volume'),
    'Find where two radii exchange roles',
    ['circle', 'squares'],
    ['param', 'area'],
    ['#19', 'volume:0', 'polar:0'],
    ['length:1', 'strategy:0'],
  ),
  day(
    6,
    'Recover a surface from slices, then resolve displacement into parallel and perpendicular parts.',
    pair('Traces & revolution', 'quadrics revolve'),
    pair('Vectors & projections', 'vectors dot'),
    'Minimize a distance by projection',
    ['space', 'domain'],
    ['space', 'volume'],
    ['dot:0', 'revolve:0', 'quadrics:0'],
    ['polarcalc:1', 'parts:0'],
  ),
  day(
    7,
    'Build a normal, measure distances and translate plane boundaries into integration bounds.',
    pair('Orientation & lines', 'cross lines'),
    pair('Planes & iterated integrals', 'planes multiple'),
    'Measure a gap between skew lines',
    ['space', 'regions'],
    ['vectors', 'dot'],
    ['#17', 'planes:0', 'multiple:0'],
    ['quadrics:1', 'forms:1'],
  ),
  day(
    8,
    'Separate speed from turning and use paths to test a two-variable limit.',
    pair('Motion & curvature', 'motion curvature'),
    pair('Level sets & limits', 'fields paths'),
    'Remove a changing speed',
    ['motion', 'growth'],
    ['cross', 'param'],
    ['#16', 'paths:0', 'motion:0'],
    ['lines:1', 'improper:0'],
  ),
  day(
    9,
    'Distinguish holding a variable fixed from following a path, and project a gradient onto a constraint.',
    pair('Partials & linearization', 'partial linear'),
    pair('Constraints & gradients', 'chain gradient'),
    'Steepest ascent on a plane',
    ['chain', 'reverse'],
    ['fields', 'dot'],
    ['#18', 'chain:0', 'partial:0'],
    ['curvature:1', 'multiple:0'],
  ),
  day(
    10,
    'Check the interior, all boundaries and exceptional cases. Finish with a mixed paper across all four units.',
    pair('Local & global extrema', 'critical absolute'),
    pair('Multipliers & surface area', 'lagrange surfaces'),
    'Keep all boundary candidates',
    ['extrema', 'space'],
    ['gradient', 'cross'],
    ['#20', 'lagrange:0', 'surfaces:0'],
    ['fractions:2', 'polarcalc:1', 'lines:2', 'chain:1'],
  ),
]
export const dayOf = (d: number) => days[d - 1]
export const phaseTitle = (d: number, p: Phase) => {
  const plan = dayOf(d)
  return {
    entry: 'Retrieval check',
    a: plan.a.title,
    b: plan.b.title,
    studio: plan.studio,
    exam: d === 10 ? 'Cumulative checkpoint' : 'Closed-book checkpoint',
    fix: 'Corrections & recall',
  }[p]
}
export const focusFor = (d: number, p: Phase) => `sprint-${d}-${p}`
export const route = (d: number, p?: Phase) => 'sprint/' + d + (p ? '~' + p : '')
export const sprintInfo = (focus: string) => {
  const m = /^sprint-(10|[1-9])-(entry|a|b|studio|exam|fix)$/.exec(focus)
  return m ? { d: Number(m[1]), p: m[2] as Phase } : null
}
export const timed = (p: Phase) => p === 'entry' || p === 'exam'
export function finished(r: Run) {
  const info = sprintInfo(r.focus)
  if (!info) return false
  const { d, p } = info
  return (
    r.kind === (timed(p) ? 'check' : 'drill') &&
    r.results.length === countFor(d, p) &&
    r.items.length === r.results.length &&
    (p !== 'exam' || dayOf(d).ids.every((id) => r.results.some((a) => a.id === id && a.level === 8)))
  )
}
export function status(s: State, d: number) {
  const done = (p: Phase) => s.blocks.includes(focusFor(d, p))
  const latest = (p: Phase) => s.history.find((r) => r.focus === focusFor(d, p) && finished(r))
  const active = s.run && sprintInfo(s.run.focus)?.d === d ? sprintInfo(s.run.focus)!.p : undefined
  const next = active ?? sequence.find((p) => !done(p))
  const count = sequence.filter(done).length
  const remaining = sequence.reduce((n, p) => n + (done(p) ? 0 : minutes[p] + pauseAfter(p)), 0)
  return { done, latest, next, count, active, remaining }
}
export const firstOpen = (s: State) => days.find((t) => status(s, t.d).count < sequence.length)?.d
export const topicLabels = (d: number, p: 'a' | 'b') =>
  dayOf(d)
    [p].ids.map((id) => lookup[id].title)
    .join(' · ')
