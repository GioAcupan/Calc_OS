import assert from 'node:assert/strict'
import katex from 'katex'
import { lookup, core } from '../src/data/course'
import { kit } from '../src/practice/base'
import { grade, parse } from '../src/practice/answer'
import { parseLessons } from '../src/data/lessons'
import { series } from '../src/upd/series'
import { applications } from '../src/upd/applications'
import { electives, updKey, readKey } from '../src/upd/catalog'
import { questions } from '../src/upd/questions'
import { comparisons } from '../src/upd/comparisons'
import { transform } from '../src/upd/trig'
import { integration } from '../src/upd/integration'
import { geometry } from '../src/upd/geometry'
import { restore } from '../src/backup'
import { combine } from '../src/sync/merge'
import { empty, current } from '../src/state'

const book = parseLessons(series, applications)
const shared = { ...integration, ...geometry }
const math = new Set<string>()
function tex(s: string) {
  assert(s && !s.includes('NaN') && !s.includes('undefined') && !s.includes('`'), s)
  if (!math.has(s)) katex.renderToString(s, { strict: 'error', throwOnError: true })
  math.add(s)
}
function prose(s: string) {
  assert(s)
  const parts = s.split('$')
  assert.equal(parts.length % 2, 1, s)
  parts.forEach((t, i) => {
    if (i % 2) tex(t)
  })
}
assert.equal(electives.length, 12)
assert.equal(Object.keys(shared).length, 26)
assert.equal(Object.keys(questions).length, electives.length)
assert.equal(core.length, 34)
for (const { id, before } of electives) {
  assert(!lookup[id] && lookup[before] && questions[id])
  const l = book[id]
  const pair = comparisons[id]
  assert(['A', 'B'].includes(pair.correct) && pair.why.length === 2)
  pair.formulas.forEach(tex)
  ;[pair.prompt, ...pair.why].forEach(prose)
  assert.equal(l.steps.length, 3)
  assert.equal(l.prompts.length, l.steps.length)
  l.prompts.forEach(prose)
  assert(l.idea.includes('\n') && l.explain.length >= 3)
  tex(l.rule)
  ;[l.question, l.idea, ...l.explain, l.example, ...l.steps, l.trap, l.apply, l.recall, l.answer].forEach(
    prose,
  )
}
for (const [id, b] of Object.entries(shared)) {
  assert(lookup[id] && b.source)
  prose(b.idea)
}
const tag = updKey('frame')
for (let f = 0; f < 3; f++)
  for (let m = 0; m <= 8; m++)
    for (let n = 0; n <= 8; n++) {
      const route = transform(f, m, n)
      tex(route.integral)
      route.math.split(/\\q?quad\s*/).forEach(tex)
      prose(route.why)
    }
const saved = restore(
  JSON.stringify({
    ...empty,
    guided: { [tag]: { seed: 24, step: 6 } },
    blocks: [readKey('frame')],
    notes: { [tag]: 'Unit binormal' },
  }),
)
const merged = combine(empty, saved, { ...empty, blocks: ['week-test-1'] }).state
assert.equal(merged.guided[tag].step, 6)
assert(merged.blocks.includes(readKey('frame')) && merged.blocks.includes('week-test-1'))
assert.equal(merged.notes[tag], 'Unit binormal')
assert.equal(current(merged).id, current(empty).id)
assert.deepEqual(merged.attempts, [])
assert.deepEqual(merged.read, [])

function integral(f: (x: number) => number, x: number, y: number) {
  const h = (y - x) / 1200
  let s = f(x) + f(y)
  for (let i = 1; i < 1200; i++) s += (i % 2 === 0 ? 2 : 4) * f(x + i * h)
  return (s * h) / 3
}
let count = 0,
  independent = 0
for (const [id, make] of Object.entries({
  ...questions,
  ...Object.fromEntries(Object.entries(shared).map(([id, b]) => [id, b.make])),
})) {
  const variants = new Set<string>()
  for (let i = 0; i < 300; i++) {
    const seed = 12345 + i * 991
    const g = kit(seed),
      { a, b, n } = g
    const pair = make(g)
    assert.equal(pair.length, 2)
    assert.deepEqual(pair, make(kit(seed)))
    variants.add(pair.map((t) => t.tex + t.ask).join())
    for (const p of pair) {
      assert(grade(p, p.key).ok, id + ' ' + p.key)
      if (p.choices) {
        assert(p.choices.includes(p.key))
        assert.equal(new Set(p.choices).size, p.choices.length)
        p.choices.forEach(prose)
      } else {
        tex(p.result)
        assert(!grade(p, '(' + p.key + ')+1').ok)
      }
      prose(p.ask)
      prose(p.why)
      prose(p.hint)
      tex(p.tex)
      count++
    }
    const check = (target: number, j = 1) => {
      const actual = parse(pair[j].key)(0)[0]
      assert(
        Math.abs(actual - target) < 2e-7 * Math.max(1, Math.abs(target)),
        id + ' ' + seed + ' ' + actual + ' vs ' + target,
      )
      independent++
    }
    switch (id) {
      case 'anti':
        check(integral((x) => Math.abs(a * (x - b)), 0, 2 * b))
        break
      case 'sub':
        check(integral((x) => 2 * x ** 3 * (x * x + a) ** n, 0, 1))
        break
      case 'forms':
        check(integral((x) => (2 * x) / (x * x - 2 * a * x + a * a + b * b), a, a + b))
        break
      case 'definite':
        check(Math.sqrt(1 + a) * (1 - b))
        break
      case 'parts':
        check(integral((x) => Math.exp(a * x) * Math.sin(2 * b * x), 0, Math.PI) / Math.expm1(a * Math.PI))
        break
      case 'powers':
        check(integral((x) => (a * Math.tan(x) ** (2 * n - 1)) / Math.cos(x) ** 4, 0, Math.PI / 4))
        break
      case 'roots':
        check(integral((x) => (x * x - 2 * a * x + a * a + b * b) ** -1.5, a, a + b))
        break
      case 'fractions':
        check(integral((x) => (a * x + b) / (x * x * (x + b)), 1, 2))
        break
      case 'improper':
        check(integral((x) => a / (1 + b * b * x * x), 0, 1 / b))
        break
      case 'strategy':
        check(integral((x) => 1 / (a + b + b * Math.cos(x)), 0, Math.PI))
        break
      case 'area':
        check((Math.PI * a * a) / 2, 0)
        break
      case 'volume':
        check(integral((x) => 2 * (a + b) ** 2 * x - 2 * (x + b) ** 2 * x, 0, a))
        break
      case 'length':
        check(integral((t) => Math.hypot(t * t - a * a, 2 * a * t), -b, b))
        break
      case 'polarcalc':
        check(integral((t) => 2 * a * a * Math.min(Math.cos(t), Math.sin(t)) ** 2, 0, Math.PI / 2))
        break
      case 'space':
        check(a * a + 2 * b * b + a * a + b * b - b * b)
        break
      case 'quadrics':
        check(Math.PI * Math.sqrt(1 + b * b) * Math.hypot(a, a * b))
        break
      case 'vectors':
        check((-2 * a * 3 * b) / Math.hypot(2 * a, a, 2 * a))
        break
      case 'dot':
        check(a * a + b * b + (a + b) ** 2 - (2 * a + b) ** 2 / 2)
        break
      case 'cross':
        check(Math.sqrt(4 * a * a * b * b - (a * b) ** 2) / 2)
        break
      case 'lines':
        check(Math.hypot(a + 2 * b - a, b))
        break
      case 'planes':
        check((2 * (2 * a + 10 * b - 2 * a - b)) / 9)
        break
      case 'motion':
        check((a + 1) * 2 - 2)
        break
      case 'curvature':
        check(Math.log(Math.exp(2 * a)) + b)
        break
      case 'sums':
        check(a - (a * a) / (a + b))
        break
      case 'taylor':
        check((n + 2) * (n + 1) * Math.pow(b, n))
        break
      case 'error':
        check(1 / b - 0.5 / b ** 2, 0)
        break
      case 'average':
        check(integral((x) => a * x * x + b, 0, b) / b, 0)
        break
      case 'frame':
        check((a * a) / Math.hypot(a * b, a * a), 0)
        break
    }
  }
  assert(variants.size >= 5, id)
}
console.log(
  count +
    ' UPD responses, ' +
    independent +
    ' independent checks, ' +
    math.size +
    ' math expressions, isolated progress and merge OK',
)
