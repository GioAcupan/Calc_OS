import { strict as assert } from 'node:assert'
import katex from 'katex'
import { empty, type Run, type State } from '../src/state'
import { group, topics, review } from '../src/data/course'
import { generate, type Item } from '../src/practice/bank'
import { grade, parse } from '../src/practice/answer'
import { kit } from '../src/practice/base'
import { ledger, pace, signature } from '../src/practice/readiness'
import { variations } from '../src/practice/weeklySets'
import { restore } from '../src/backup'
import { groupFor, unitOf, units, recordPrep, progress, tag, currentSession } from '../src/review/catalog'
import { lessons } from '../src/review/lessons'
import { makeSet, variant } from '../src/review/sets'
import { recall } from '../src/review/recall'
import { foundations } from '../src/review/problems'

assert.equal(units.length, 16)
assert.equal(foundations.length, 16)
assert.deepEqual(new Set(units.map((u) => u.id)), new Set(review.map((u) => u.id)))
assert.deepEqual(
  new Set(units.flatMap((u) => u.later)),
  new Set(topics.filter((t) => t.unit !== 0).map((t) => t.id)),
)
assert.equal(
  group(0).reduce((s, t) => s + t.mins, 0),
  280,
)
const tex = (s: string) => katex.renderToString(s, { throwOnError: true, strict: 'error' })
function prose(s: string) {
  const parts = s.split('$')
  assert.equal(parts.length % 2, 1, s)
  parts.forEach((t, i) => {
    if (i % 2) tex(t)
  })
}
const close = (a: number, b: number, label: string) =>
  assert(Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b)), label + ' gives ' + a + ' vs ' + b)
const derivative = (f: (x: number) => number, x: number) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5
function expected(seed: number, i: number) {
  const { a, b, c, n, pick } = kit(seed)
  const d = pick([3, 4, 6]),
    pi = Math.PI
  const sum = (f: (j: number) => number) =>
    Array.from({ length: n }, (_, i) => f(i + 1)).reduce((s, x) => s + x, 0)
  const line = (x: number) => (a * x + b) * (x - c)
  const D = (x: number) => x * x + b * x + n
  const N = (x: number) => a * x * x + c * x + 1
  const A = (N(1) - N(-1) - a * (D(1) - D(-1))) / 4
  const t = 2 * pi * b + pi + pi / d
  const dist = (x: number, y: number, z = 0) => Math.hypot(x, y, z)
  const f = (x: number) => x ** 3 - 3 * a * a * x
  const F = (x: number) => x ** 3 / 3 + b * x
  const cot = (x: number) => Math.atan((a * x - c) / b)
  const values = [
    [
      Math.pow(a * a, -1.5),
      Math.log2((2 ** n * Math.SQRT2) / Math.cbrt(2 ** a)),
      a ** 3 / a + b,
      (line(1) - line(-1)) / 2,
    ],
    [
      b - (-a) ** 2,
      derivative((x) => Math.sqrt(a * a + b * x), 0),
      c + 2 * a * n * a - n * a * a,
      (c + b) / a - (c - b) / a,
    ],
    [a ** 2 + b * a + c, c - 2 * b * a, (b * a + c) / (a + n), N(0) - a * D(0) - A * b],
    [(-b) ** 2 - a, b - Math.sqrt(a * a), -a, c + n + a - Math.max(c, c + n - a)],
    [
      Math.exp(Math.log(a * b) - Math.log(b)),
      (Math.log(a ** n) / Math.log(a) + c) / 2,
      Math.sinh(Math.log(a)),
      Math.exp(-Math.acosh((a * a + 1) / (2 * a))),
    ],
    [
      (a * 30 * pi) / 180,
      Math.asin(Math.sin(t)),
      Math.atan2(-a * Math.sin(pi / d), -a * Math.cos(pi / d)) + 2 * pi,
      2 * c * pi - Math.acos(Math.cos(pi / d)) / n,
    ],
    [1 / Math.cos(Math.atan(a)) ** 2, Math.cos(2 * Math.asin(a / (a + b))), -a / 2, a / 8 + b / 2],
    [a, b + c - Math.abs(a - a - b), 2 * a * b * b, Math.sqrt(n * n) - (n * n) / (n + c)],
    [
      derivative((x) => x * x, a),
      (b * Math.abs(-1)) / -1,
      a * n - c - n * n,
      1 / derivative(Math.sqrt, a * a) / (a * a + b),
    ],
    [
      a / b,
      Math.sin(a * 1e-10) / Math.expm1(b * 1e-10),
      Math.sqrt(a * a * 1e20 + c) / (-n * 1e10),
      2 * (1e9 * Math.sin(a / (2 * n * 1e9))) ** 2,
    ],
    [
      derivative((x) => a * x ** n - b * x, 1),
      derivative((x) => (x + a) * Math.exp(Math.sin(b * x)), 0),
      derivative((x) => (a * x + 1) ** 2 / (x + c), 1),
      derivative((x) => n * (a - b * (x - c)) ** 2, c),
    ],
    [
      derivative((x) => Math.log(Math.abs(a * x - b)), 0),
      derivative((x) => x ** (x - b), b),
      1 / b / derivative((x) => Math.asin((a * x) / b), 0),
      n / (b * b + c * c) / derivative(cot, 0),
    ],
    [
      dist(a, b),
      derivative((x) => Math.sqrt(a * a + b * b - x * x), a),
      (derivative((x) => x ** 3, a) * c) / 100,
      derivative((t) => (3 * b * t * t) / (2 * a * t), 1) / (2 * a),
    ],
    [a, -a, a, Math.max(...[-a - 1, -a, a, a + n].map(f))],
    [
      (a + b) / n,
      sum((i) => (((a * i) / n) * a) / n),
      (a ** 2 + b ** 2) / 2,
      derivative((x) => F(a * x) - F(x * x), 1),
    ],
    [
      dist(a, -b, c) ** 2,
      -(a * c + -b * n),
      derivative((x) => x * x * c + a * c * c, b),
      (3 * n * a - 4 * n * b) / dist(3 * n, -4 * n),
    ],
  ]
  const applications = [
    -3 * a ** 2 * b,
    1 / Math.sqrt(b * b),
    derivative((x) => (a * x + b) / (x + n), c),
    2 * (b + c - b),
    Math.log(a) + Math.log(b + 7),
    pi - pi / d,
    2 * a,
    2 * (a / 2) * (a + b) + (a / 2) ** 2,
    -c,
    derivative((x) => Math.sqrt(a * a + b * x + c * x * x), 0),
    1 / (2 * a * n),
    c / (a * a) / derivative((x) => Math.atan(x / a), 0),
    derivative((t) => Math.sqrt(a * a + b * b - (a + c * t) ** 2), 0),
    2 * ((a + b) / 2) ** 2,
    ((a + b) ** 3 - b ** 3) / 3,
    (c + 4 - 3) / (a - -1 + b),
  ]
  return seed % 5 === 4 ? applications[i] : values[i][seed % 5]
}
for (const [i, u] of units.entries()) {
  const l = lessons[u.key]
  recall[u.key].forEach(prose)
  assert.equal(l.steps.length, 3)
  tex(l.rule)
  assert(l.idea.includes('\n'))
  assert(l.steps.every((s) => s.startsWith('##') && s.includes('\n')))
  const { prompt, choices } = l.check
  assert.equal(choices.length, 2)
  assert.equal(choices.filter((c) => c.correct).length, 1)
  assert.equal(new Set(choices.map((c) => c.label)).size, 2)
  ;[l.heading, prompt, ...choices.flatMap((c) => [c.label, c.reason])].forEach(prose)
  ;[l.idea, l.method, l.tryIt, ...l.steps, l.trap, l.bridge].forEach(prose)
  for (let v = 0; v < 5; v++) {
    const examples = new Set<string>()
    for (let j = 0; j < 100; j++) {
      const item: Item = { id: u.id, level: 7, seed: (j + 1) * 100 + 5 * i + v }
      const q = generate(item)
      assert.equal(unitOf(item), u)
      const value = expected(item.seed, i)
      close(parse(q.key)(0)[0], value, u.key + ' ' + q.tex)
      assert(grade(q, q.key).ok)
      assert(!grade(q, String(value + 1)).ok)
      if (v >= 3) assert(q.gates?.length)
      examples.add(signature(item))
      if (j < 10) {
        const other = variations([item])[0]
        assert.equal(unitOf(other), u)
        assert.equal(variant(other), v)
        assert.notEqual(signature(item), signature(other))
        tex(q.result)
        q.tex.split(/\\q?quad\s*/).forEach(tex)
        ;[q.hint, q.ask, q.why].forEach(prose)
        q.gates?.forEach((g) => {
          prose(g.ask)
          prose(g.explain)
          tex(g.shown)
          assert(grade({ ...q, key: g.key }, g.key).ok)
        })
      }
    }
    assert(examples.size >= 3, u.key + ' ' + v)
  }
}
let s: State = { ...empty, read: ['algebra'], blocks: ['u0test'], history: [], attempts: [] }
for (const day of [0, 1]) {
  const us = groupFor(day)
  assert.equal(us.reduce((acc, u) => acc + u.mins, 0) + 10 + 2 * 5 + 20 + 20, 240)
  assert.equal(currentSession(s), day)
  const record = (phase: string, kind: 'drill' | 'check') => {
    const items = makeSet(s, day, phase)
    const results = items.map((a, i) => ({
      ...a,
      ok: i !== 0,
      hint: i === 1,
      answer: '0',
      ms: 4000,
      at: 1000,
      xp: 0,
    }))
    const r: Run = {
      uid: 123,
      focus: tag(day, phase),
      kind,
      items,
      results,
      index: 0,
      start: 1,
      deadline: 600001,
      entered: 1,
      replies: {},
      flags: [],
      hints: [],
    }
    assert(recordPrep(r))
    assert(!recordPrep({ ...r, kind: 'retry' }))
    s = {
      ...s,
      history: [r, ...s.history],
      attempts: [...s.attempts, ...results],
      blocks: [...s.blocks, r.focus],
    }
    return r
  }
  const entry = record('entry', 'check')
  assert.equal(pace(entry, entry.items[0]), 75000)
  for (const u of us) {
    const drill = record(u.key, 'drill')
    assert.equal(new Set(drill.items.map(signature)).size, 5)
    assert(drill.items.every((a) => variant(a) !== 3))
    const a = entry.results.find((a) => unitOf(a) === u)!
    assert.equal(drill.items.filter((t) => variant(t) === 0).length, a.hint || !a.ok ? 2 : 1)
  }
  const advanced = makeSet(s, day, 'apply')
  assert(advanced.length === 8 && advanced.every((a) => variant(a) === 4))
  assert.equal(new Set(advanced.map(unitOf)).size, 8)
  const recovered = {
    ...s,
    history: s.history.map((r) =>
      r.kind === 'drill' ? { ...r, results: r.results.map((a) => ({ ...a, ok: true, hint: false })) } : r,
    ),
  }
  for (const u of us) assert.equal(variant(makeSet(recovered, day, u.key)[4]), 4)
  const exam = record('exit', 'check')
  const fix = record('repair', 'drill')
  assert(fix.items.length >= 4 && fix.items.length <= 8)
  exam.items.slice(0, 2).forEach((a, i) => {
    assert.equal(a.seed % 100, fix.items[i].seed % 100)
    assert.notEqual(signature(a), signature(fix.items[i]))
  })
  assert.equal(progress(s, day).count, 11)
}
assert.deepEqual(restore(JSON.stringify(s)), s)
assert.throws(() => restore(JSON.stringify({ ...s, attempts: [{ ...s.attempts[0], seed: 199 }] })))
assert.throws(() => restore(JSON.stringify({ ...s, attempts: [{ ...s.attempts[0], id: 'anti' }] })))
assert.deepEqual(ledger(s), ledger(empty))
console.log(
  'Foundations passed · 2 × 240 min · all later topics · 8,000 answers · sets, variation, evidence and restore',
)
