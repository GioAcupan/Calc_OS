import assert from 'node:assert/strict'
import { kit } from '../src/practice/base'
import { parse, grade } from '../src/practice/answer'
import katex from 'katex'
import { empty, type State, type Attempt } from '../src/state'
import { restore } from '../src/backup'
import { tracks, sessions, itinerary } from '../src/data/weekly'
import { setFor, featured, techniqueRecord } from '../src/practice/weeklySets'
import { generate } from '../src/practice/bank'
const rendered = new Set<string>()
function render(t: string) {
  if (rendered.has(t)) return
  katex.renderToString(t, { strict: 'error', throwOnError: true })
  rendered.add(t)
}
function prose(s: string) {
  const texts = s.split('$')
  assert(texts.length % 2 === 1, s)
  texts.forEach((v, i) => {
    if (i % 2) render(v)
  })
}
let seen = 0
import { methods as all, byTopic, methodAt, methodItem } from '../src/practice/methods'
import { topics } from '../src/data/course'
assert.equal(
  sessions.reduce((v, t) => v + t.minutes, 0),
  240,
)
for (const track of ['class', 'syllabus'] as const) {
  assert.equal(tracks[track].length, 15)
  for (let week = 1; week <= 15; week++) {
    const s: State = { ...empty, week, track }
    const schedule = itinerary(s)
    const cases = featured(s)
    for (const topic of schedule.list) assert(cases.some((m) => m.id === topic.id))
    for (let i = 0; i < sessions.length; i++) {
      const items = setFor(s, i)
      assert.equal(items.length, sessions[i].count ?? 0)
      for (const item of items) {
        assert(schedule.list.some((t) => t.id === item.id))
        if (item.level === 5) assert(cases.includes(methodAt(item)))
        const p = generate(item)
        assert(grade(p, p.key).ok)
      }
    }
  }
}
const m1 = all[0],
  today = Date.now()
const completion: Attempt = {
  ...methodItem(m1, 123456),
  ok: true,
  at: today - 86400000,
  xp: 50,
  hint: false,
  answer: '',
  ms: 1,
}
const todayRepeat = { ...completion, at: today }
const different = { ...todayRepeat, ...methodItem(m1, 657831) }
const profile = restore(JSON.stringify({ ...empty, attempts: [completion, todayRepeat] }))
assert.equal(techniqueRecord(profile).status(m1), 'Independent')
profile.attempts.push(different)
assert.equal(techniqueRecord(profile).status(m1), 'Fluent')
profile.attempts.push({ ...different, hint: true })
assert.equal(techniqueRecord(profile).select(all, 1)[0], m1)
assert.equal(techniqueRecord(profile).status(m1), 'Retry without help')
console.log('30 week plans, generated sets and two-day technique retention passed')
for (const t of topics) assert(byTopic[t.id]?.length)
for (const m of all) assert.equal(methodAt(methodItem(m)), m)
for (const m of all) {
  prose(m.clue)
  prose(m.argument)
  for (let i = 1; i <= 150; i++) {
    const p = m.make(kit(i * 8533))
    assert(p.gates.length >= 2)
    assert(grade(p, p.key).ok, m.title + ' ' + p.key)
    for (const g of p.gates) {
      assert(grade({ ...p, key: g.key, samples: undefined }, g.key).ok)
      if (i <= 15) {
        prose(g.ask)
        render(g.shown)
        prose(g.explain)
      }
    }
    if (i <= 15) {
      prose(p.ask)
      prose(p.hint)
      prose(p.why)
      render(p.result)
      render(p.tex)
    }
    seen++
  }
}
function quad(f: (x: number) => number, lo: number, hi: number, N = 1024) {
  let sum = f(lo) + f(hi)
  for (let i = 1; i < N; i++) sum += (i % 2 ? 4 : 2) * f(lo + ((hi - lo) * i) / N)
  return (sum * (hi - lo)) / (3 * N)
}
let count = 0
for (let j = 0; j < 80; j++) {
  const seed = 2011 + 523 * j
  const { a, b, c, n, k } = kit(seed)
  function check(i: number, ref: number | ((x: number) => number)) {
    const p = all[i].make(kit(seed))
    const f = parse(p.key, !!p.samples)
    for (const x of p.samples ?? [0]) {
      const val = f(x)[p.samples ? 1 : 0]
      const y = typeof ref === 'function' ? ref(x) : ref
      assert(
        Math.abs(val - y) < 0.000001 * Math.max(1, Math.abs(y)),
        JSON.stringify({ i, x, val, y, seed, a, b, k, n, c }),
      )
      count++
    }
  }
  const { cos, sin, PI, cosh, sinh, tan, exp, sqrt, log } = Math
  check(0, (x) => (a * x * x - b) ** 2 / x ** 3)
  check(
    1,
    quad((x) => a / (1 + cos(b * x)), 0, PI / (3 * b)),
  )
  check(2, (x) => x ** (2 * k - 1) / sqrt(x ** k + a))
  check(3, (x) => (x + b) / (x + a * sqrt(x)))
  check(4, (x) => (b * exp(3 * x)) / (a * a + exp(2 * x)))
  check(5, (x) => (2 * k * x + 2 * a * k + b) / (x * x + 2 * a * x + a * a + c * c))
  check(6, (x) => (x + k) / sqrt((a + b) ** 2 - b * b + 2 * b * x - x * x))
  check(7, (x) => (k * x + k * b + a) / ((x + b) ** 2 - a * a))
  check(8, (x) => cosh(b * x) ** 3 / (a * a + sinh(b * x) ** 2))
  check(
    9,
    quad((t) => (b * t) / (a + t * t), 0, 1),
  )
  const F = (x: number) => (1 + k * x) * quad((t) => t * t + b, 1 + a * x, 1 + (a + b) * x, 8)
  check(10, (F(0.00001) + F(-0.00001)) * 1e10)
  check(11, (x) => (x * x + b) * exp(a * x))
  check(12, (x) => exp(a * x) * cos(b * x))
  check(
    13,
    quad((t) => exp(-(a + 1) * t) * (-t) ** n, 0, 20, 4096),
  )
  check(
    14,
    quad((x) => sin(b * x) ** (2 * n), 0, PI / (2 * b)),
  )
  check(15, (x) => (a * tan(x) ** 3) / cos(x) ** (2 * n + 1))
  check(16, (x) => (x + b) ** 2 / (x * x + 2 * b * x + a * a + b * b) ** 1.5)
  check(
    17,
    quad((t) => (2 * t * b * sqrt((a + t * t) ** 2 - a * a)) / (a + t * t) ** 2, 0, sqrt(a)),
  )
  check(18, (x) => k / ((x - a) ** 2 * (x + b)))
  check(19, (x) => (x * x + a * a + 2 * b * a * a) / (x * x + a * a) ** 2)
  check(
    20,
    quad((x) => (b * (x * x + a * a)) / (x ** 4 + a * a * x * x + a ** 4), 0, a),
  )
  const d = a + b
  check(
    21,
    quad((t) => -a / (d * (t + b * (1 - t)) * (t + d * (1 - t))), 0, 1),
  )
  check(
    22,
    quad((x) => (sin(x) ** a / (sin(x) ** a + cos(x) ** a)) * sin(2 * x) ** (2 * n), 0, PI / 2),
  )
  check(
    24,
    quad((x) => b * x * (a * a - x * x) ** 1.5, 0, a, 2048),
  )
  check(
    25,
    quad((x) => Math.abs(x * x - a * x), 0, 2 * a),
  )
  check(
    26,
    quad((x) => 2 * PI * (x + b) * (a * x - x * x), 0, a),
  )
  check(27, PI * quad((y) => (b + a * a) ** 2 - (b + y * y) ** 2, -a, a))
  check(
    28,
    quad((y) => 10000 * PI * ((b * y) / a) ** 2 * (a + k - y), 0, a),
  )
  check(
    29,
    quad((y) => b * y * exp(-y * y), 0, a),
  )
  check(
    30,
    quad((x) => quad((y) => quad((z) => b * z, 0, a - x - y, 4), 0, a - x, 8), 0, a, 16),
  )
  check(
    32,
    quad((x) => Math.hypot(1, a * x - 1 / (4 * a * x)), 1, b),
  )
  check(
    34,
    quad((t) => 4 * a * a * cos(n * t) ** 2 - a * a, 0, PI / (3 * n)),
  )
  check(
    37,
    quad((x) => 2 * (x - b) * Math.hypot(1, 2 * (x - b)), b, b + a),
  )
  check(
    54,
    quad((u) => u * Math.hypot(1, 2 * b * u), 0, a),
  )
  check(60, (x) => (2 * b * log(log(x)) + a) / (x * log(x) * (a * a + log(log(x)) ** 2)))
  check(
    61,
    quad((x) => 1 / (a * a + b * b + 1 + 2 * b * sin(x) + (a * a + b * b - 1) * cos(x)), 0, PI / 2),
  )
  check(
    62,
    quad((x) => x / (b * b + (x - a) ** 2), 0, 2 * a),
  )
  check(
    63,
    quad((u) => a * b * Math.asin(sin(u)) ** 2 * cos(u), 0, PI / 2),
  )
  check(
    64,
    quad((x) => x * sin((a + n) * x) * cos(n * x), 0, PI),
  )
  check(65, (x) => b / (x + sqrt(x * x + a * a)))
  check(
    66,
    quad(
      (t) => (b * (t * t + (1 - t) ** 2)) / (t ** 4 + (a * a - 2) * t * t * (1 - t) ** 2 + (1 - t) ** 4),
      0,
      1,
    ),
  )
  check(
    67,
    quad((t) => 1 / ((t + a * (1 - t)) * (t + d * (1 - t))), 0, 1),
  )
  check(
    68,
    quad((x) => (x ? (b * Math.log1p(a * a * x * x)) / (x * x) : b * a * a), 0, 1),
  )
  check(
    69,
    quad((t) => (t ? 4 * t ** 3 * (log(a) + b * log(sin(t ** 4))) : 0), 0, (PI / 2) ** 0.25),
  )
  check(
    23,
    quad((x) => b / (x * (1 + x ** (2 * k + 1))), 1 / a, a, 4096),
  )
}
console.log(
  all.length +
    ' techniques, ' +
    seen +
    ' guided problems, ' +
    rendered.size +
    ' math fragments, ' +
    count +
    ' numerical checks passed',
)
