export const units = [
  ['Foundations', '8-hour review', 'Refresh the algebra, functions and derivatives you’ll need.'],
  ['Integration techniques', 'Weeks 1–5', 'Find the structure that makes an integral simple.'],
  ['Curves & surfaces', 'Weeks 6–9', 'Change coordinates and measure a moving curve.'],
  ['Vectors & motion', 'Weeks 10–12', 'Compute with direction, position and acceleration.'],
  ['Multivariable calculus', 'Weeks 13–15', 'Follow the gradient and optimize under constraints.'],
  ['AYM extensions', 'Supplemental', 'Applications and extra topics from past reviewers.'],
] as const

export interface Topic {
  id: string
  title: string
  unit: number
  day: number
  ftc: boolean
  mins: number
  source: string
  symbol: string
  no: number
  before: string[]
}
const topics: Topic[] = []
function add(
  unit: number,
  day: number,
  id: string,
  title: string,
  symbol: string,
  mins: number,
  ftc: boolean,
  source: string,
  ...before: string[]
) {
  topics.push({
    id,
    title,
    unit,
    day,
    source,
    mins,
    ftc,
    symbol,
    no: topics.filter((t) => t.unit === unit).length + 1,
    before,
  })
}
add(0, 0, 'algebra', 'Algebra & radicals', '√x', 50, false, 'BC3 §§1.2, 2.2, 5.2–5.5')
add(0, 0, 'function', 'Functions, logs & graphs', 'f(x)', 50, false, 'BC3 §§4.1–4.5, 6.1–6.5', 'algebra')
add(0, 0, 'trig', 'Trigonometry & identities', 'sin', 60, false, 'BC3 §§7.1–7.7, 9.1–9.5', 'function')
add(
  0,
  0,
  'diff',
  'Derivatives & differentials',
  'dy',
  65,
  false,
  'TC7 §§2.1–2.9, 3.10 · Peterson §§71–84',
  'trig',
)
add(
  0,
  0,
  'limit',
  'Limits & curve behavior',
  'lim',
  55,
  false,
  'TC7 §§1.4–1.10, 3.4–3.7, 7.7–7.8 · Stewart §4.4',
  'diff',
)

add(
  1,
  1,
  'anti',
  'Antiderivatives',
  '∫',
  25,
  true,
  'TC7 §§4.1–4.2 · Peterson §§53–55, 117–120 · Stewart §4.9',
  'diff',
)
add(
  1,
  1,
  'sub',
  'Integration by substitution',
  'du',
  30,
  true,
  'TC7 §§4.2, 7.5 · Peterson §127 · Stewart §5.5 · AYM Midterms pp. 3–28',
  'anti',
)
add(
  1,
  1,
  'forms',
  'Log, inverse & hyperbolic forms',
  'ln',
  30,
  true,
  'TC7 §§5.3–5.5, 5.8–5.9 · Peterson §§122, 156–161 · AYM Midterms pp. 29–64',
  'sub',
)
add(
  1,
  2,
  'definite',
  'Definite integrals & the FTC',
  'Σ',
  35,
  true,
  'TC7 §§4.4–4.7 · Peterson §§57–59 · Stewart §§5.1–5.4 · AYM Midterms pp. 65–87',
  'sub',
  'limit',
)
add(
  1,
  2,
  'parts',
  'Integration by parts',
  'uv',
  35,
  true,
  'TC7 §7.1 · Peterson §126 · Stewart §7.1 · Demidovich IV §3 · AYM Midterms pp. 88–100',
  'forms',
)
add(
  1,
  2,
  'powers',
  'Trigonometric integrals',
  'sin²',
  30,
  true,
  'TC7 §7.2 · Peterson §§120–121 · Stewart §7.2 · Demidovich IV §7',
  'trig',
  'sub',
)
add(
  1,
  3,
  'roots',
  'Trigonometric substitution',
  'θ',
  35,
  true,
  'TC7 §7.3 · Peterson §128 · Stewart §7.3 · Demidovich IV §9',
  'powers',
)
add(
  1,
  3,
  'fractions',
  'Partial fractions',
  'A/x',
  35,
  true,
  'TC7 §7.4, A.11 · Peterson §129 · Stewart §7.4 · Demidovich IV §5',
  'forms',
  'algebra',
)
add(
  1,
  3,
  'improper',
  'Improper integrals',
  '∞',
  35,
  true,
  'TC7 §§7.9–7.10 · Peterson §124 · Stewart §7.8 · Demidovich V §3',
  'definite',
  'limit',
)
add(
  1,
  4,
  'strategy',
  'Symmetry & hidden substitutions',
  '↔',
  30,
  true,
  'TC7 §7.5 · Peterson §§127, 130 · Stewart §7.5 · Demidovich IV §§6, 11–12, V §4',
  'definite',
  'parts',
  'fractions',
)
add(
  2,
  4,
  'param',
  'Parametric curves & tangents',
  't',
  30,
  false,
  'TC7 §9.1 · Peterson §§85–86 · Stewart §§10.1–10.2',
  'diff',
)
add(
  2,
  4,
  'length',
  'Area, arc length & rotation',
  'ds',
  35,
  true,
  'TC7 §§6.1, 9.2 · Peterson §§87, 135, 137 · Stewart §§8.1–8.2, 10.2',
  'param',
  'definite',
)
add(
  2,
  5,
  'polar',
  'Polar coordinates & graphs',
  'r',
  30,
  true,
  'TC7 §9.3 · Peterson §§97–99 · Stewart §10.3',
  'trig',
  'param',
)
add(
  2,
  5,
  'polarcalc',
  'Polar tangents, area & length',
  'r²',
  40,
  true,
  'TC7 §§9.3–9.4 · Peterson §§100–101, 134 · Stewart §10.4',
  'polar',
  'length',
)
add(
  2,
  5,
  'space',
  'Conics & 3D coordinates',
  'xyz',
  25,
  false,
  'TC7 Appendix A.2–A.8 · Peterson §§164–169 · Stewart §§10.5, 12.1',
  'algebra',
)
add(
  2,
  6,
  'quadrics',
  'Cylinders & quadric surfaces',
  'z²',
  30,
  false,
  'Peterson §§175–176 · Stewart §12.6',
  'space',
)
add(
  2,
  6,
  'revolve',
  'Surfaces of revolution',
  'ρ',
  25,
  false,
  'Peterson §137 · Stewart §§8.2, 16.6',
  'quadrics',
  'param',
)

add(
  3,
  6,
  'vectors',
  'Vectors & direction angles',
  'v',
  25,
  false,
  'Peterson §§165–168 · Stewart §12.2',
  'space',
)
add(3, 6, 'dot', 'Dot products & projections', 'a·b', 25, false, 'Stewart §12.3', 'vectors')
add(3, 7, 'cross', 'Cross products & orientation', '×', 25, false, 'Stewart §12.4', 'dot')
add(3, 7, 'lines', 'Lines in space', 'ℓ', 25, false, 'Peterson §§173–174 · Stewart §12.5', 'vectors')
add(
  3,
  7,
  'planes',
  'Planes & distances',
  'n',
  30,
  false,
  'Peterson §§170–172 · Stewart §12.5',
  'lines',
  'cross',
)
add(
  3,
  8,
  'motion',
  'Vector functions & motion',
  'v(t)',
  30,
  false,
  'Peterson §§93–96 · Stewart §§13.1–13.2, 13.4 · Demidovich VI §18',
  'vectors',
  'length',
)
add(
  3,
  8,
  'curvature',
  'Arc parameter & curvature',
  'κ',
  35,
  false,
  'Peterson §§88–90, 95 · Stewart §§13.3–13.4 · Demidovich VI §§19–20',
  'motion',
  'cross',
)

add(
  4,
  8,
  'fields',
  'Domains & level sets',
  'f',
  25,
  true,
  'Peterson §177 · Stewart §14.1 · Demidovich VI §1',
  'quadrics',
)
add(
  4,
  8,
  'paths',
  'Limits & continuity in 2D',
  'ε',
  30,
  true,
  'Peterson §177 · Stewart §14.2 · Demidovich VI §2',
  'fields',
  'limit',
)
add(
  4,
  9,
  'partial',
  'Partial & mixed derivatives',
  '∂',
  25,
  true,
  'Peterson §§178–180 · Stewart §14.3 · Demidovich VI §§3, 7',
  'fields',
  'diff',
)
add(
  4,
  9,
  'linear',
  'Differentials & tangent planes',
  'dz',
  25,
  false,
  'Peterson §§181–182 · Stewart §14.4 · Demidovich VI §4',
  'partial',
  'planes',
)
add(
  4,
  9,
  'chain',
  'Chain rule & implicit functions',
  '∂t',
  30,
  true,
  'Peterson §§183–184 · Stewart §14.5 · Demidovich VI §§5, 9',
  'partial',
)
add(
  4,
  9,
  'gradient',
  'Gradients & normal lines',
  '∇',
  30,
  false,
  'Peterson §186 · Stewart §14.6 · Demidovich VI §§6, 11',
  'chain',
  'dot',
)
add(
  4,
  10,
  'critical',
  'Local extrema & saddles',
  'D',
  30,
  true,
  'Peterson §§187–189 · Stewart §14.7 · Demidovich VI §13',
  'partial',
)
add(4, 10, 'absolute', 'Absolute extrema', 'max', 25, true, 'Stewart §14.7 · Demidovich VI §14', 'critical')
add(
  4,
  10,
  'lagrange',
  'Lagrange multipliers',
  'λ',
  35,
  true,
  'Stewart §14.8 · Demidovich VI §13',
  'gradient',
  'absolute',
)
add(
  4,
  10,
  'surfaces',
  'Parametric surfaces',
  'S',
  25,
  false,
  'Stewart §16.6 · PLM MTH 1205 p. 10',
  'cross',
  'partial',
  'revolve',
)

add(
  5,
  0,
  'area',
  'Area between curves',
  'Δ',
  25,
  true,
  'AYM Finals 2025–26 §1.3–4 · TC7 §4.8 · Stewart §§6.1, 6.5',
  'definite',
)
add(
  5,
  0,
  'volume',
  'Washers & shells',
  'π',
  30,
  true,
  'AYM Finals 2025–26 §1.5 · TC7 §§4.9–4.10 · Stewart §§6.2–6.3',
  'area',
)
add(
  5,
  0,
  'work',
  'Work & varying force',
  'W',
  20,
  false,
  'AYM Finals 2025–26 §1.6 · TC7 §6.4 · Peterson §69',
  'definite',
)
add(
  5,
  0,
  'multiple',
  'Iterated integrals',
  '∫∫',
  35,
  true,
  'AYM Finals 2025–26 §1.2 · Peterson §§190–193, 197 · Stewart §§15.1–15.3, 15.6',
  'area',
  'partial',
)

export { topics }
export const core = topics.filter((t) => t.day)
export const review = topics.filter((t) => t.unit === 0)
export const lookup = Object.fromEntries(topics.map((t) => [t.id, t]))
export const group = (unit: number) => topics.filter((t) => t.unit === unit)
export const sprint = (day: number) => core.filter((t) => t.day === day)
export const sprintTitles = [
  'Reverse the chain rule',
  'Add up change',
  'Choose a technique',
  'From integrals to curves',
  'Measure in polar form',
  'See depth & direction',
  'Build lines and planes',
  'Motion to multivariable',
  'Track changes',
  'Optimize & consolidate',
]
export const labFor = (id: string) =>
  ['lagrange', 'gradient', 'absolute', 'fields'].includes(id)
    ? 'contours'
    : ['polar', 'polarcalc', 'param', 'trig'].includes(id)
      ? 'polar'
      : ['strategy', 'fractions', 'parts', 'powers'].includes(id)
        ? 'mirror'
        : [
              'quadrics',
              'revolve',
              'surfaces',
              'space',
              'paths',
              'critical',
              'linear',
              'partial',
              'chain',
              'planes',
              'dot',
              'cross',
              'vectors',
              'lines',
            ].includes(id)
          ? 'surface'
          : 'area'
export const num = (n: number) => String(n).padStart(2, '0')
export const unitLabel = (t: Topic) =>
  t.unit === 0 ? 'Review' : t.unit === 5 ? 'AYM' : 'Unit ' + num(t.unit)
export const modes = ['Course pace', '10-day sprint', '8-hour review'] as const
export type Mode = 0 | 1 | 2
export function routeTopics(mode: Mode, day: number) {
  return mode === 2 ? review : mode === 1 ? sprint(day) : core
}
