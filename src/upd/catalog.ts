export const electives = [
  [
    'sequences',
    'Limits of sequences',
    '2.1',
    'Squeeze oscillations and control recursive sequences.',
    'limit',
  ],
  [
    'sums',
    'Partial sums & telescoping',
    '2.2',
    'Recover a term from a total. Find the surviving boundary terms.',
    'fractions',
  ],
  [
    'comparison',
    'Positive series',
    '2.3',
    'Choose the direction of comparison or estimate a tail by area.',
    'improper',
  ],
  ['alternating', 'Alternating series', '2.4', 'Enclose an unknown sum between two partial sums.', 'limit'],
  [
    'absolute-series',
    'Absolute convergence',
    '2.5',
    'Separate cancellation from decay with ratios and roots.',
    'limit',
  ],
  [
    'intervals',
    'Power series & endpoints',
    '2.6',
    'Find the center and radius, then decide each endpoint.',
    'algebra',
  ],
  [
    'expansions',
    'Functions as power series',
    '2.7',
    'Differentiate or integrate a geometric series to make a new one.',
    'definite',
  ],
  ['taylor', 'Taylor & Maclaurin series', '2.8', 'Read a high derivative from a single coefficient.', 'diff'],
  [
    'error',
    'Approximation & error',
    '2.9',
    'Choose a degree that earns the requested precision.',
    'definite',
  ],
  [
    'frame',
    'The moving Frenet frame',
    '7.3',
    'Build the binormal and distinguish three planes along a helix.',
    'curvature',
  ],
  [
    'slices',
    'Volume by slicing',
    '4.7',
    'Match a circular base to triangular, square or semicircular slices.',
    'volume',
  ],
  [
    'average',
    'Mean value for integrals',
    '4.7',
    'Locate the point where height equals average height.',
    'definite',
  ],
].map(([id, title, section, summary, before], i) => ({
  id,
  title,
  section,
  summary,
  before,
  source: i < 10 ? 'Math 22 §' + section : 'Math 21 lecture ' + section,
}))
export const elective = (id: string) => electives.find((t) => t.id === id)
export const updKey = (id: string) => 'upd:' + id
export const readKey = (id: string) => 'upd:read:' + id
export const destination = (id: string) => (elective(id) ? 'upd/' + id : 'lesson/' + id + '~upd')
