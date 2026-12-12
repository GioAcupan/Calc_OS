import { group, lookup } from './course'
export type Week = {
  title: string
  ids: string[]
  goal: string
  source: string
  selections?: Record<string, number[]>
}
const week = (
  title: string,
  topics: string,
  goal: string,
  source: string,
  selections?: Record<string, number[]>,
): Week => ({ title, ids: topics.split(' '), goal, source, selections })
export const classWeeks = [
  week(
    'Algebra before integration',
    'anti algebra',
    'Expand a quotient, expose the exceptional power and undo a conjugate without losing its domain.',
    'Natividad & Carl pp. 1–10 · AYM midterms pp. 3–28',
    { anti: [0] },
  ),
  week(
    'Circular and hyperbolic forms',
    'anti trig forms',
    'Separate circular from hyperbolic signs. Reduce a quotient in two ways and differentiate both answers.',
    'Natividad & Carl pp. 11–15 · AYM midterms pp. 49–64',
    { anti: [1], forms: [3] },
  ),
  week(
    'Substitutions hiding in powers',
    'sub diff',
    'Find the differential, then express every leftover power in the new variable. Check exponential slopes explicitly.',
    'Natividad & Carl pp. 16–26 · AYM midterms pp. 29–48',
    { sub: [0, 2] },
  ),
  week(
    'A numerator that almost fits',
    'forms sub',
    'Write the numerator as a multiple of the denominator derivative plus a remainder. Normalize the square before choosing a primitive.',
    'Natividad & Carl pp. 27–41',
    { forms: [0, 2], sub: [0] },
  ),
  week(
    'Inverse forms and radicals',
    'forms roots',
    'Rebuild the inverse sine and logarithmic ratio rules. Identify the correct interval and check signs at the boundary.',
    'Natividad & Carl pp. 42–50, 64–67',
    { forms: [1, 2], roots: [0] },
  ),
  week(
    'Algebraic substitution',
    'sub powers',
    'Remove nested roots, rationalize exponential expressions and decide which differential to reserve.',
    'Natividad & Carl pp. 56–61 · AYM finals workbook p. 2',
    { sub: [1, 2], powers: [1] },
  ),
  week(
    'Sums and moving bounds',
    'definite limit',
    'Reconstruct a definite integral from a sum. Differentiate an accumulation with two moving endpoints and explain both signs.',
    'AYM midterms pp. 65–87',
  ),
  week(
    'Parts, tables and cycles',
    'parts strategy',
    'Decide whether a product terminates, repeats, or lowers an exponent. Predict the sign of the final term before doing algebra.',
    'Natividad & Carl pp. 62–63 · AYM midterms pp. 88–100',
  ),
  week(
    'Choose the triangle',
    'roots powers',
    'Complete the square, justify a branch, and reconstruct the original variable from a triangle. Compare with direct reduction.',
    'Natividad & Carl pp. 64–67 · AYM finals workbook p. 3',
  ),
  week(
    'Every denominator case',
    'fractions forms',
    'Classify factors, write every numerator, and solve coefficients by evaluating, differentiating and comparing terms.',
    'Natividad & Carl p. 68 · AYM finals workbook pp. 4–7',
    { forms: [0] },
  ),
  week(
    'Holes, poles and tails',
    'improper strategy',
    'Separate finite singularities from tails. Justify convergence before trying symmetry. Distinguish removable factors from poles.',
    'AYM finals 2025–26 §1.1',
  ),
  week(
    'Draw the region first',
    'area definite',
    'Identify all intersections and sign changes. Explain which branch bounds the region and choose the shorter slicing direction.',
    'AYM finals workbook p. 9 · 2025–26 §§1.3–1.4',
  ),
  week(
    'Build a solid by slices',
    'volume area',
    'Draw both a shell and a washer for the same solid. Mark the axis on the sketch and measure every radius from that line.',
    'AYM finals 2025–26 §§1.4–1.5',
  ),
  week(
    'Work as accumulated change',
    'work volume',
    'Distinguish displacement from lifting distance. Construct the force on one slice and use dimensions to check the integral.',
    'AYM finals 2025–26 §1.6 · extension on pumping',
  ),
  week(
    'Two and three integrations',
    'multiple area',
    'Sketch variable bounds from outside inward. Reverse a triangular region and check the upper roof of a three-dimensional solid.',
    'AYM finals workbook p. 8 · 2025–26 §1.2',
  ),
]
const targets = [
  [
    'Undo a derivative',
    'Spot powers, exceptions and hidden inner functions. Check domains before simplifying.',
  ],
  [
    'From formulas to accumulation',
    'Choose an inverse form and connect the resulting primitive to signed change and moving endpoints.',
  ],
  [
    'Products and powers',
    'Compare tabular parts, a returning integral and trig reduction. Justify the shortest route before calculating.',
  ],
  [
    'Radicals and rational functions',
    'Simplify a quadratic under a root and write the most general partial fraction decomposition.',
  ],
  ['Convergence and symmetry', 'Split a singular interval and prove convergence before pairing pieces.'],
  [
    'Curves in motion',
    'Distinguish velocity, slope and speed. Account for a stall and find the length of a trace.',
  ],
  ['Angles and regions', 'Trace negative radii and use a single traversal to set limits for area.'],
  [
    'Cross sections',
    'Complete squares in two axes. Identify a surface and predict when its traces change shape.',
  ],
  [
    'Surfaces from profiles',
    'Construct a surface using a shifted axis. Derive the area scale from one strip.',
  ],
  [
    'Direction and orientation',
    'Project a vector, compute an oriented normal and build volume from a triple product.',
  ],
  [
    'Lines and planes',
    'Distinguish a point, a direction and a normal. Use projections to minimize distance.',
  ],
  ['Motion and curvature', 'Recover position from acceleration and separate changes in speed from turning.'],
  [
    'Behavior near a point',
    'Map domains, test paths, compute partials and compare a tangent plane with the function.',
  ],
  [
    'Constrained change',
    'Trace dependencies through a composition. Read the gradient and test the nature of stationary points.',
  ],
  [
    'Optimization and surfaces',
    'Compare the interior, edges and constraint candidates. Use tangent vectors to calculate area.',
  ],
]
export const syllabusWeeks: Week[] = [1, 2, 3, 4].flatMap((u) => {
  const list = group(u),
    count = [0, 5, 4, 3, 3][u]
  return Array.from({ length: count }, (_, i) => {
    const [title, goal] = targets[[0, 0, 5, 9, 12][u] + i]
    return week(
      title,
      list
        .filter((_, j) => Math.floor((j * count) / list.length) === i)
        .map((t) => t.id)
        .join(' '),
      goal,
      'MTH 1205 syllabus · Unit ' + u + ' · suggested pacing',
    )
  })
})
export type Track = 'class' | 'syllabus'
export type Calendar = { track: Track; week: number; custom: Record<string, string[]> }
export const tracks = { class: classWeeks, syllabus: syllabusWeeks }
export function itinerary(s: Calendar) {
  const key = s.track + '-' + s.week,
    base = tracks[s.track][s.week - 1]
  const ids = s.custom[key]?.filter((id) => Object.hasOwn(lookup, id))
  const changed = !!ids?.length
  const list = (changed ? ids : base.ids).map((id) => lookup[id])
  const block = 'week-' + key + '-' + list.map((t) => t.id).join('.') + '-'
  return { key, base, changed, list, block }
}
export const sessions = [
  {
    title: 'Recall from memory',
    minutes: 15,
    desc: 'Five short problems. Write the relevant rule before calculating.',
    count: 5,
    tiers: [0, 1, 0, 1, 0],
  },
  {
    title: 'Read and reconstruct',
    minutes: 45,
    desc: 'Read the sections below. Cover the example, derive it, then move the figure and explain what changes.',
  },
  {
    title: 'Trace the technique',
    minutes: 45,
    desc: 'Work through the guided problems. Justify each intermediate value before revealing the next line.',
  },
  {
    title: 'Build fluency',
    minutes: 45,
    desc: 'Ten interleaved questions. Aim for eight without a hint. Note your slowest method.',
    count: 10,
    tiers: [1, 2, 1, 4, 2],
  },
  {
    title: 'Nightmare set',
    minutes: 45,
    desc: 'Four unfamiliar variations. Pick a method without seeing the topic. Check each result a second way.',
    count: 4,
    tiers: [5],
  },
  {
    title: 'Closed-book checkpoint',
    minutes: 25,
    desc: 'Six mixed questions under one timer. Aim for five correct. Solutions appear after submission.',
    count: 6,
    tiers: [1, 2, 1, 4, 2, 5],
  },
  {
    title: 'Correct and explain',
    minutes: 20,
    desc: 'Redo missed questions on blank paper. Write one cue that would have changed your first step.',
  },
]
