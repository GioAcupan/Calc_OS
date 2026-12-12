import assert from 'node:assert/strict'
import katex from 'katex'
import { registry, caseItem, caseAt } from '../src/practice/papers'
import { ftcPaper } from '../src/practice/synthesisFTC'
import { lookup } from '../src/data/course'
import { kit } from '../src/practice/base'
import { grade, parse } from '../src/practice/answer'
import { generate } from '../src/practice/bank'

const { cos, sin, PI, exp, sqrt, log, sinh, cosh, acos, abs } = Math
function quad(f: (x: number) => number, lo: number, hi: number, N = 1536) {
  let sum = f(lo) + f(hi)
  for (let j = 1; j < N; j++) sum += (j % 2 ? 4 : 2) * f(lo + ((hi - lo) * j) / N)
  return (sum * (hi - lo)) / 3 / N
}
const rendered = new Set<string>()
function tex(v: string) {
  for (const s of v.split(/\\q?quad\s*/))
    if (!rendered.has(s)) {
      katex.renderToString(s, { throwOnError: true, strict: 'error' })
      rendered.add(s)
    }
}
function prose(v: string) {
  const bits = v.split('$')
  assert.equal(bits.length % 2, 1, v)
  bits.forEach((text, i) => {
    if (i % 2) tex(text)
  })
}
let numeric = 0
assert.equal(registry.length, 32)
for (const c of ftcPaper) assert(lookup[c.id].day && lookup[c.id].ftc)
for (let n = 0; n < 64; n++) {
  for (const [i, m] of registry.entries()) {
    const item = caseItem(m, 12541 + n * 95143)
    assert.equal(caseAt(item), m)
    const p = generate(item),
      { a, b, k } = kit(item.seed),
      d = a + b
    assert(grade(p, p.key).ok, m.title + ' ' + p.key)
    assert(!grade(p, '(' + p.key + ')+' + (p.samples ? 'x' : '1')).ok)
    assert(p.gates && p.gates.length >= 2)
    for (const g of p.gates) {
      assert(grade({ ...p, key: g.key, samples: undefined }, g.key).ok, m.title + ': ' + g.key)
      tex(g.shown)
      prose(g.ask)
      prose(g.explain)
    }
    tex(p.tex)
    tex(p.result)
    prose(p.why)
    prose(p.ask)
    prose(p.hint)
    function verify(y: number, x = 0, tol = 2e-7) {
      const v = parse(p.key, !!p.samples)(x)[p.samples ? 1 : 0]
      assert(
        abs(v - y) <= tol * Math.max(1, abs(v), abs(y)),
        JSON.stringify({ i, n, v, y, x, a, b, k, key: p.key }),
      )
      numeric++
    }
    switch (i) {
      case 0:
        verify(quad((x) => (a * b * x ** (a - 1) * log(x)) / (1 + x ** a) ** 2, 1, exp(k / a)))
        break
      case 1:
        verify(quad((x) => x ** 3 / (a * a + x * x) ** 1.5, 0, b))
        break
      case 2:
        verify(quad((x) => (a * sinh(x) ** 3) / (1 + cosh(x) ** 2), 0, log(b)))
        break
      case 3:
        verify(quad((x) => b * x * log(1 + a * x), 0, 1))
        break
      case 4:
        verify(quad((x) => b * x * sin(a * x) * cos(a * x) ** 3, 0, PI / (2 * a)))
        break
      case 5: {
        const F = (x: number) => x ** -k * quad((t) => log(1 + b * t), x * x, exp(a * (x - 1)), 48)
        verify((F(1.0001) + F(0.9999)) * 1e8, 0, 3e-6)
        break
      }
      case 6:
        for (const x of p.samples!)
          verify(exp(2 * b * x) / (exp(2 * b * x) + 2 * a * exp(b * x) + 2 * a * a), x)
        break
      case 7:
        verify(quad((x) => exp(a * x) * cos(b * x), 0, PI / (2 * b)))
        break
      case 8:
        verify(
          quad(
            (t) => (k * t * (1 - t)) / ((t * t + a * a * (1 - t) ** 2) * (t * t + d * d * (1 - t) ** 2)),
            0,
            1,
          ),
        )
        break
      case 9:
        verify(quad((y) => PI * (a * a - y / b), 0, b * a * a))
        break
      case 10:
        verify(quad((y) => PI * ((a * y) / b) ** 2 * (b - y) * (1 + (k * y) / b), 0, b))
        break
      case 11:
        verify(quad((y) => (b * y * y) / (1 + y ** 3), 0, a))
        break
      case 12: {
        const f = (t: number) => a * a * b * abs(cos(t) - sin(t)) * cos(t)
        verify(quad(f, 0, PI / 4) + quad(f, PI / 4, PI / 2))
        break
      }
      case 13:
        verify(quad((t) => (b * t * t) / (t * t + a * a * (1 - t) ** 2) ** 2, 0, 1))
        break
      case 14:
        verify(quad((x) => quad((y) => (b * x * (a - x - y) ** 2) / 2, 0, a - x, 12), 0, a, 512))
        break
      case 15:
        verify(quad((t) => (2 * t) / (t * t + (2 * a + b) * t + a * d), 0, k))
        break
      case 16: {
        const u = k * k,
          v = [-2 * k * a * sin(u), 2 * k * a * cos(u), 2 * k * b],
          w = [-2 * a * sin(u) - 4 * u * a * cos(u), 2 * a * cos(u) - 4 * u * a * sin(u), 2 * b]
        verify(
          Math.hypot(...v.map((_, j) => v[j] * w[(j + 1) % 3] - w[j] * v[(j + 1) % 3])) /
            Math.hypot(...v) ** 3,
        )
        break
      }
      case 17: {
        const t = (-k * b) / (b * b + 1 / (1 + a * a)),
          s = (a * t) / (1 + a * a)
        verify(Math.hypot(s, a * s - t, k + b * t))
        break
      }
      case 18:
        verify(Math.hypot(sqrt(2) * a, (sqrt(2) * b) / sqrt(2 + k * k)))
        break
      case 19:
        verify(quad((t) => Math.max(0, (d + a * cos(t)) ** 2 - d * d), 0, PI))
        break
      case 20: {
        const u = (k * b) / (k + 1)
        verify((k + 1) * (4 * b * b - u * u) + 2 * k * b * (a + u))
        break
      }
      case 21:
        verify(quad((r) => 2 * PI * r * Math.hypot(1, 2 * a * r), 0, b))
        break
      case 22: {
        const z = (x: number, y: number) => (sqrt((k + a * x) ** 2 + 4 * (k + 1 - b * y)) - k - a * x) / 2
        const h = 0.00005
        verify((z(h, h) - z(h, -h) - z(-h, h) + z(-h, -h)) / (4 * h * h), 0, 2e-6)
        break
      }
      case 23:
        verify(quad((t) => a * b * Math.hypot(1 - cos(b * t), sin(b * t)), 0, (2 * PI) / b))
        break
      case 24:
        verify(quad((t) => b / ((t * t + a * a * (1 - t) ** 2) * (1 + (t / a / (1 - t)) ** (2 * k))), 0, 1))
        break
      case 25:
        verify(quad((x) => (b * log(x) * sin(a * log(x)) ** 2) / x, 1, exp(PI / (2 * a))))
        break
      case 26: {
        const t = acos(sqrt(2 / 3))
        verify((a * cos(t)) ** 2 * b * sin(t))
        break
      }
      case 27:
        verify(
          quad((t) => ((a * a) / 2) * Math.min(sin(2 * k * t) ** 2, cos(2 * k * t) ** 2), 0, 2 * PI, 3072),
        )
        break
      case 28: {
        const F = (x: number, y: number) => quad((t) => exp(-t * t), 0, x ** a * y ** b, 128)
        const h = 0.00003
        verify((F(1 + h, 1 + h) - F(1 + h, 1 - h) - F(1 - h, 1 + h) + F(1 - h, 1 - h)) / (4 * h * h), 0, 2e-6)
        break
      }
      case 29:
        verify(
          quad(
            (t) =>
              t === 0 || t === 1
                ? 0
                : ((4 * t ** 3 * (t ** 4) ** (a - 1) * (1 - t ** (12 * b))) / (1 - t ** (4 * b))) *
                  log(t ** 4),
            0,
            1,
          ),
        )
        break
      case 30:
        verify(quad((t) => b * Math.asin(sin(t)), 0, PI / 2))
        break
      case 31: {
        const h = a / sqrt(3)
        verify((b + h - (b - h)) * (a * a - h * h))
        break
      }
      default:
        assert.fail('Missing independent check')
    }
  }
}
console.log(
  registry.length,
  'synthesis families,',
  numeric,
  'independent answer checks,',
  rendered.size,
  'math fragments passed',
)
