import { generate } from '../src/practice/bank'
import { kit } from '../src/practice/base'
import { parse } from '../src/practice/answer'
import { core } from '../src/data/course'
import assert from 'node:assert/strict'
// Independent witnesses for the new hard set. Use quadrature and sampling
// of the original objective rather than the closed forms in the generator.
function integrate(f: (x: number) => number, lo: number, hi: number, N = 2048) {
  let total = f(lo) + f(hi)
  for (let i = 1; i < N; i++) total += (i % 2 ? 4 : 2) * f(lo + ((hi - lo) * i) / N)
  return (total * (hi - lo)) / (3 * N)
}
const sq = (v: number) => v * v
function checkApprox(x: number, y: number, info: unknown, tol = 2e-6) {
  assert(Math.abs(x - y) <= tol * Math.max(1, Math.abs(y)), JSON.stringify({ x, y, info }))
}
let checked = 0
for (let i = 1; i <= 120; i++) {
  const seed = i * 32003
  const { a, b, n, c, k } = kit(seed)
  const verify = (id: string, ref: number, level = 4, tol = 2e-6) => {
    const { key } = generate({ id, level, seed })
    const ans = parse(key)(0)[0]
    checkApprox(ans, ref, { id, level, seed, a, b, n, c, k }, tol)
    checked++
  }
  verify('anti', a + integrate((x) => (Math.sqrt(x) + b) ** 2 / x ** 1.5, 1, k * k))
  verify(
    'sub',
    integrate((x) => (n * a * x ** (n - 1)) / ((1 + x ** n) * Math.sqrt(b + Math.log(1 + x ** n))), 0, 1),
  )
  verify(
    'forms',
    integrate((x) => (2 * b * x + n * a) / (x * x + a * a), 0, a),
  )
  const H = (x: number) => integrate((t) => Math.log(a * t), 1 + b * x, Math.exp(k * x), 256)
  verify('definite', (H(1e-5) + H(-1e-5)) / 1e-10)
  verify(
    'parts',
    integrate((x) => a * x ** (2 * n - 1) * Math.atan(x), 0, 1),
  )
  verify(
    'powers',
    integrate((x) => a * Math.sin(x) ** (2 * k + 2), 0, Math.PI / 2),
  )
  // Map [0, infinity) to a unit interval by x = u/(1-u).
  verify(
    'roots',
    integrate((u) => (b * u * u) / (u * u + a * a * (1 - u) ** 2) ** 2, 0, 1),
  )
  verify(
    'fractions',
    integrate(
      (u) => (n * (1 - u)) / ((u + a * (1 - u)) * (u + (a + b) * (1 - u)) * (u + (a + 2 * b) * (1 - u))),
      0,
      1,
    ),
  )
  verify(
    'improper',
    integrate((x) => (x === 0 ? 0 : x ** a * (-Math.log(x)) ** n), 0, 1, 8192),
  )
  verify(
    'strategy',
    integrate((x) => x / (a + b * Math.sin(2 * x)), 0, Math.PI / 2),
  )
  verify(
    'length',
    integrate((x) => Math.hypot(1, x / a - a / (4 * x)), 1, n),
  )
  verify(
    'polar',
    integrate((x) => (a * a * Math.max(0, Math.cos(2 * x))) / 2, 0, 2 * Math.PI),
  )
  verify(
    'polarcalc',
    integrate((x) => a * Math.hypot(1 - Math.cos(x), Math.sin(x)), 0, 2 * Math.PI),
  )
  verify(
    'revolve',
    integrate(
      (x) => 2 * Math.PI * Math.sqrt(a * a - x * x) * Math.hypot(1, x / Math.sqrt(a * a - x * x)),
      0,
      a / n,
    ),
  )
  verify(
    'surfaces',
    integrate((x) => b * Math.hypot(1, 2 * a * x), 0, 1),
  )
  verify(
    'sub',
    integrate((x) => x ** 3 * (b + x * x) ** k, 0, 1),
    2,
  )
  verify(
    'powers',
    integrate((x) => (k * Math.tan(x) ** (2 * c + 1)) / Math.cos(x) ** 6, 0, Math.PI / 4),
    2,
  )
  verify(
    'fractions',
    integrate((u) => (a * (1 - u)) / ((u + b * (1 - u)) * (u + (b + 1) * (1 - u)) ** 2), 0, 1),
    2,
  )
  verify(
    'strategy',
    integrate((x) => a / (1 + x ** (2 * c + k)) / (1 + x * x), 0, 1) +
      integrate((x) => (x === 0 ? 0 : a / (1 + x ** (-2 * c - k)) / (1 + x * x)), 0, 1),
    2,
  )
  verify(
    'polarcalc',
    integrate((t) => Math.max(0, sq(2 * k * Math.cos(t)) - k * k), 0, Math.PI / 3),
    2,
  )
  // Independently sample the circle in the plane x+y+z=0.
  let maximum = -Infinity,
    dist = -Infinity,
    grad = -Infinity
  for (let j = 0; j < 3600; j++) {
    const angle = (j * Math.PI) / 1800,
      x = a * Math.sqrt(3) * Math.cos(angle),
      y = a * Math.sin(angle)
    maximum = Math.max(maximum, (x + y) * (-x + y) * (-2 * y))
    dist = Math.max(dist, sq(a * Math.cos(angle) - b) + sq(a * Math.sin(angle) + c))
    grad = Math.max(grad, ((a - b) * Math.cos(angle)) / Math.SQRT2 + c * Math.sin(angle))
  }
  verify('lagrange', maximum)
  verify('absolute', dist)
  verify('gradient', grad)
  for (const [id, l, fn] of [
    ['anti', 0, (x: number) => a * x ** n + b * Math.cos(x)],
    ['anti', 2, (x: number) => sq(a * x * x - b) / sq(x)],
    ['sub', 0, (x: number) => 2 * a * x * (a * x * x + b) ** n],
    ['sub', 1, (x: number) => (a * Math.cos(x)) / (b + Math.sin(x))],
    ['forms', 2, (x: number) => (2 * a * x + 2 * a * b + c) / (x * x + 2 * b * x + b * b + 1)],
    ['parts', 0, (x: number) => a * x * Math.exp(x)],
    ['powers', 0, (x: number) => Math.sin(x) ** n * Math.cos(x)],
    ['roots', 1, (x: number) => b / (a * a + x * x) ** 1.5],
    ['fractions', 1, (x: number) => ((a + b) * x + a * c) / (x * (x + c))],
  ] as const) {
    const q = generate({ id, level: l, seed }),
      f = parse(q.key, true)
    for (const x of q.samples!) checkApprox(f(x)[1], fn(x), { id, seed })
    checked++
  }
}
console.log(checked + ' independent integral, derivative and constrained-extremum checks passed.')
