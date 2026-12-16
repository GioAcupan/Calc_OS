import { strict as assert } from 'node:assert'
import katex from 'katex'
import { core, group, lookup, sprint } from '../src/data/course'
import { grade, parse } from '../src/practice/answer'
import { generate, type Item } from '../src/practice/bank'
import { kit } from '../src/practice/base'
import { ledger, signature } from '../src/practice/readiness'
import { restore } from '../src/backup'
import { empty, recentRuns, type State, type Run, points } from '../src/state'
import { combine } from '../src/sync/merge'
import { checkpoint } from '../src/sprint/checkpoint'
import {
  days,
  firstOpen,
  sequence,
  countFor,
  minutes,
  pauseAfter,
  status,
  finished,
  focusFor,
  timed,
} from '../src/sprint/plan'
import { buildSet, exampleFor, guideSeed, repairs } from '../src/sprint/sets'
import { briefs } from '../src/sprint/briefs'
const math = (tex: string) => katex.renderToString(tex, { strict: 'error', throwOnError: true })
function prose(s: string) {
  const parts = s.split('$')
  assert.equal(parts.length % 2, 1, s)
  parts.forEach((v, i) => {
    if (i % 2) math(v)
  })
}
const integrate = (lo: number, hi: number, f: (x: number) => number) => {
  const n = 512,
    step = (hi - lo) / n
  let v = f(lo) + f(hi)
  for (let i = 1; i < n; i++) v += (2 + 2 * (i % 2)) * f(lo + i * step)
  return (v * step) / 3
}
const slope = (f: (x: number) => number, x: number) => (f(x + 0.00001) - f(x - 0.00001)) / 0.00002
const { PI, cos, sin, sqrt, hypot, exp } = Math
function independently(seed: number): Record<string, number> {
  const { a, b, c, n } = kit(seed)
  const project = (a - b + c) / 3
  const trigSpeed = hypot(a * b, c)
  const parameter = (a + 2 * b - 2 * c - n) / 9
  const xOnEllipse = (t: number) => (cos(t) * sqrt(2 * c)) / a
  const area = (x: number) => x * x + b * x * (a - x)
  const arg = (a * b) / (2 * b - 2)
  const q = (x: number, y: number) => a * x * x + b * x * y + y * y
  const dyAtZero = (x: number) => x ** b * a * x + c * x
  const A = integrate(0, 1, (t) => t ** (n - 2))
  return {
    anti: c + integrate(1, 4, (x) => (a * sqrt(x) + b) ** 2 / x),
    sub: integrate(0, sqrt(a), (x) => (2 * b * x ** 3) / (a + x * x) ** 2),
    forms: integrate(-b, a - b, (x) => (2 * c * x + 2 * c * b + a) / (x * x + 2 * b * x + a * a + b * b)),
    definite: slope((x) => x * integrate(x, b * x, (t) => a * t + c), 1),
    work: integrate(0, b, (x) => (c + 2) * (a + b - x)),
    parts: integrate(0, b / a, (x) => x * exp(a * x)),
    powers: integrate(0, PI / 2, (x) => a * cos(x) ** 3 * sin(x) ** (2 * n + 1)),
    roots: integrate(0, a, (x) => (b * x * x) / (a * a + x * x) ** 1.5),
    fractions: integrate(0, a, (x) => (a * a * b) / (x + a) / (x + 2 * a) ** 2),
    improper: (a * A) / b ** (n - 1),
    strategy: integrate(0, a, (x) => (b * x ** n) / (x ** n + (a - x) ** n)),
    area: integrate(-a, a, (x) => Math.abs(b * x ** 3 - b * a * a * x)),
    param: slope((t) => (3 * b * t * t - c) / (2 * a * t), 1) / (2 * a),
    length: integrate(0, 1, (t) => 2 * PI * (b + a * t) * hypot(a, a)),
    polar: hypot(2 * a, -2 * b) ** 2 / 4,
    polarcalc: integrate(0, 2 * PI, (t) => (a + b + a * cos(t)) ** 2 / 2),
    space: PI * (a * a + b * b + c * c + 1 - c * c),
    volume: integrate(0, a, (x) => 2 * PI * (x + b) * (a * x - x * x)),
    quadrics: PI * (a * hypot(1, c)) * (b * hypot(1, c)),
    revolve: PI * ((a + 2 * b) ** 2 - a * a),
    vectors: b + ((c + 1) * (-2 * a)) / hypot(2 * a, a, -2 * a),
    dot: hypot(a - project, b + project, c - project) ** 2,
    cross: Math.abs(a * (b * c - 0) - 1 * -1) / 6,
    lines: hypot(...[1, 1, 1].map(() => (a + b + c) / 3)),
    planes: 2 * (a - parameter) - a,
    multiple: integrate(0, a, (y) => (3 * b * y * y) / (1 + y ** 3)),
    motion: integrate(0, (2 * PI) / b, (t) => hypot(-a * b * sin(b * t), a * b * cos(b * t), c)),
    curvature: slope((t) => Math.atan((2 * b * t) / a), n) / hypot(a, 2 * b * n),
    fields: PI * sqrt(a) * sqrt(a / (c * c)),
    paths: (a * 4 * (-4 * n)) / (16 + 16 * b * n * n),
    partial: slope(dyAtZero, 1),
    linear: q(2, 2 - c) - q(1, 2) - slope((t) => q(1 + t, 2 - c * t), 0),
    chain: -slope((t) => (1 + b * t) ** 2 + a * (1 - c * t) + 1, 0) / (a + 2),
    gradient: hypot((a + b) / sqrt(2), c),
    critical: a ** 3 - 3 * a * a * a + b * (c - c) ** 2,
    absolute: Math.max(area(0), area(a), area(arg)),
    lagrange: (xOnEllipse(PI / 4) * sqrt(2 * c) * sin(PI / 4)) / b,
    surfaces: integrate(0, c, (u) => hypot(-a, -b, 1) * u),
  }
}
const ids = days.flatMap((t) => t.ids)
assert.equal(new Set(ids).size, ids.length)
assert.deepEqual(new Set(ids), new Set([...core, ...group(5)].map((t) => t.id)))
assert.deepEqual(new Set(ids), new Set(Object.keys(checkpoint)))
for (const brief of briefs) {
  for (const [key, v] of Object.entries(brief)) {
    if (key === 'rule') v.split(/\\q?quad\s*/).forEach(math)
    else prose(v)
  }
}
const seen = new Set<string>()
for (let i = 1; i <= 120; i++) {
  const seed = 49127 * i
  const answers = independently(seed)
  for (const id of ids) {
    const item: Item = { id, level: 8, seed }
    const q = generate(item),
      x = parse(q.key)(0)[0]
    assert(
      Math.abs(x - answers[id]) < 1e-6 * Math.max(1, Math.abs(x)),
      id + ' ' + seed + ' ' + x + ' vs ' + answers[id],
    )
    assert(
      grade(q, q.key).ok && grade(q, answers[id].toFixed(10)).ok,
      id + ' ' + q.key + ' ' + x + ' vs ' + answers[id],
    )
    assert(!grade(q, String(answers[id] + 3)).ok)
    assert(q.gates?.length)
    assert.equal(points(item, true, false, []), 30)
    if (i < 12) {
      ;[q.ask, q.why, q.hint].forEach(prose)
      q.tex.split(/\\q?quad\s*/).forEach(math)
      math(q.result)
      for (const g of q.gates) {
        prose(g.ask)
        prose(g.explain)
        math(g.shown)
        assert(grade({ ...q, key: g.key }, g.key).ok)
      }
    }
    seen.add(id)
  }
}
let s: State = {
  ...empty,
  mode: 1,
  blocks: ['d1test', 'd1repair', 'u0test'],
  read: ['sub'],
  history: [],
  attempts: [],
}
assert.equal(firstOpen(s), 1)
let total = 0
for (const day of days) {
  const { d } = day
  assert.equal(firstOpen(s), d)
  assert.deepEqual(
    new Set(day.ids.filter((id) => lookup[id].unit !== 5)),
    new Set(sprint(d).map((t) => t.id)),
  )
  assert.equal(
    sequence.reduce((v, p) => v + minutes[p] + pauseAfter(p), 0),
    240,
  )
  const example = generate(exampleFor(d, guideSeed(s, d)))
  const before = buildSet(s, d, 'entry')
  if (d === 1) assert(before.every((a) => a.level === 7))
  else assert.equal(before.filter((a) => a.level === 7).length, 2)
  assert(example.gates?.length)
  assert(!example.choices)
  for (const phase of sequence) {
    assert.equal(status(s, d).next, phase)
    const items = buildSet(s, d, phase)
    assert.equal(items.length, countFor(d, phase))
    assert.equal(items.length, new Set(items.map(signature)).size)
    total += items.length
    if (phase === 'studio') {
      assert(!items.map(signature).includes(signature(exampleFor(d, guideSeed(s, d)))))
      assert(items[2].level <= 1)
      assert(buildSet(empty, d, 'studio').every((a) => a.level === 5 || a.level === 6))
    }
    if (phase === 'a' || phase === 'b')
      for (const id of day[phase].ids) assert(items.some((a) => a.id === id))
    if (phase === 'exam') {
      assert.deepEqual(new Set(items.filter((a) => a.level === 8).map((a) => a.id)), new Set(day.ids))
      if (d === 10) assert.deepEqual(new Set(items.map((a) => lookup[a.id].unit)), new Set([1, 2, 3, 4]))
    }
    if (phase === 'fix') {
      const targets = repairs(s, d)
      assert.equal(targets.length, 3)
      assert(targets[0].hint || !targets[0].ok)
      targets.forEach((a, i) => {
        assert.equal(items[i].id, a.id)
        assert.equal(items[i].level, a.level)
        assert.notEqual(signature(items[i]), signature(a))
      })
    }
    const results = items.map((a, i) => {
      const q = generate(a)
      assert(grade(q, q.key).ok)
      return {
        ...a,
        at: 100000 * total + i,
        ms: 30000,
        answer: q.key,
        ok: i !== 0,
        hint: i === 1,
        xp: 0,
        timed: timed(phase),
      }
    })
    const r: Run = {
      uid: total,
      kind: timed(phase) ? 'check' : 'drill',
      items,
      focus: focusFor(d, phase),
      index: 0,
      start: 1,
      deadline: timed(phase) ? 1 + minutes[phase] * 60000 : 0,
      entered: 1,
      flags: [],
      hints: [],
      results,
      replies: {},
    }
    assert(finished(r))
    assert(!finished({ ...r, kind: 'retry' }))
    s = {
      ...s,
      history: [r, ...s.history],
      attempts: [...s.attempts, ...results],
      blocks: [...s.blocks, r.focus],
    }
  }
  assert.equal(status(s, d).remaining, 0)
}
assert.equal(total, 242)
assert.equal(firstOpen(s), undefined)
assert.deepEqual(restore(JSON.stringify(s)), s)
assert.throws(() =>
  restore(JSON.stringify({ ...s, attempts: [{ ...s.attempts[0], level: 8, id: 'limit' }] })),
)
const synced = combine(empty, s, empty).state
assert.equal(firstOpen(synced), undefined)
const afterPractice = recentRuns([
  ...Array.from({ length: 70 }, (_, i) => ({ ...s.history[0], uid: 999 + i, focus: 'other' })),
  ...s.history,
])
assert.equal(afterPractice.length, 70)
assert(days.every((t) => status({ ...s, history: afterPractice }, t.d).latest('exam')))
assert.equal(recentRuns([...s.history, ...s.history]).length, 60)
assert.equal(ledger(s).size, ledger(empty).size)
assert.equal(seen.size, 38)
console.log(
  'Sprint passed · 10 × 240 min · 38 topics · 4,560 calculations · 242 solves, pacing, adaptive repairs, backup and merge',
)
