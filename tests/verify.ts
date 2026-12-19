import { comparison } from '../src/data/pairs'
import { generate, bank } from '../src/practice/bank'
import { grade, parse } from '../src/practice/answer'
import { core, topics, review, sprint } from '../src/data/course'
import { argumentsByTopic } from '../src/data/arguments'
import { buildFigure } from '../src/pages/Figures'
import { lessons } from '../src/data/lessons'
import assert from 'node:assert/strict'
import katex from 'katex'
const checked = new Set<string>()
function render(tex: string) {
  if (!tex || checked.has(tex)) return
  katex.renderToString(tex, { throwOnError: true, strict: 'error' })
  checked.add(tex)
}
function prose(s: string) {
  assert(s && !s.includes('NaN') && !s.includes('${'), s)
  const parts = s.split('$')
  assert.equal(parts.length % 2, 1, s)
  parts.forEach((p, i) => {
    if (i % 2) render(p)
  })
}
assert.equal(Object.keys(bank).length, topics.length)
assert.equal(
  review.reduce((s, t) => s + t.mins, 0),
  280,
)
assert.equal(new Set(core.map((t) => t.day)).size, 10)
for (let i = 1; i <= 10; i++) assert(sprint(i).reduce((s, t) => s + t.mins, 0) < 150)
let number = 0
for (const t of topics) {
  const pair = comparison[t.id]
  assert(['A', 'B'].includes(pair.correct))
  assert.equal(pair.why.length, 2)
  for (const part of [pair.prompt, ...pair.why]) prose(part)
  for (const part of pair.formulas) render(part)
  const text = argumentsByTopic[t.id]
  for (const v of [text.heading, text.opening, text.middle, text.closing, text.claim, text.proof]) prose(v)
  render(text.math)
  for (const pos of [0, 0.25, 0.62, 1]) {
    const d = buildFigure(t.id, pos)
    prose(d.caption)
    render(d.expression)
  }
  const { rule, question, idea, explain, example, steps, prompts, trap, apply, recall, answer } =
    lessons[t.id]
  assert.equal(steps.length, 3)
  assert.equal(prompts.length, steps.length)
  prompts.forEach(prose)
  assert(idea.includes('\n') && explain.length >= 3)
  assert(steps.every((s) => !s.includes('\n^')))
  render(rule)
  ;[question, idea, ...explain, example, ...steps, trap, apply, recall, answer].forEach(prose)
  for (let level = 0; level < 5; level++) {
    if (level === 3 && t.unit !== 1) continue
    const dist: number[] = []
    for (let i = 0; i < 400; i++) {
      const item = { id: t.id, seed: 7 + 104729 * i, level }
      const p = generate(item)
      try {
        if (i < 25) {
          prose(p.ask)
          render(p.tex)
          prose(p.hint)
          prose(p.why)
          if (!p.choices) render(p.result)
        }
        assert(grade(p, p.key).ok)
        if (p.choices) {
          const j = p.choices.indexOf(p.key)
          assert(j >= 0)
          assert.equal(new Set(p.choices).size, p.choices.length)
          dist[j] = (dist[j] || 0) + 1
        } else {
          assert(!grade(p, '(' + p.key + ')+' + (p.samples ? 'x' : '1')).ok)
          const f = parse(p.key, !!p.samples)
          for (const x of p.samples ?? [0]) {
            const [v, d] = f(x)
            assert(Number.isFinite(v) && Number.isFinite(d))
            if (p.samples) {
              const h = 0.000002
              const delta = (f(x + h)[0] - f(x - h)[0]) / (2 * h)
              assert(Math.abs(d - delta) < 0.0001 * Math.max(1, Math.abs(d)))
            }
          }
        }
        number++
      } catch (err) {
        console.log(item, p)
        throw err
      }
    }
    if (dist.length)
      assert(
        dist.every((n) => Math.abs(n - 400 / dist.length) < 41),
        dist.join(),
      )
  }
}
assert.equal(parse('-2^2+3*(4-1)')(0)[0], 5)
assert.equal(parse('2π/π')(0)[0], 2)
assert.throws(() => parse('alert(1)'))
console.log(
  topics.length +
    ' lessons, ' +
    number +
    ' generated problems and ' +
    checked.size +
    ' distinct math strings passed.',
)
