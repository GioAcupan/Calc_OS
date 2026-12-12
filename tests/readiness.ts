import { examPlan, daysUntil, localDate } from '../src/practice/goal'
import { strict as assert } from 'node:assert'
import { empty, type Attempt, type Run, type State, points } from '../src/state'
import { restore } from '../src/backup'
import { combine } from '../src/sync/merge'
import { methods, methodItem, methodAt, overlapMethod } from '../src/practice/methods'
import { registry, papers, caseAt } from '../src/practice/papers'
import { lookup } from '../src/data/course'
import { rng } from '../src/practice/base'
import { generate, type Item } from '../src/practice/bank'
import {
  day,
  ledger,
  scopes,
  checkSet,
  signature,
  unseen,
  benchmark,
  skillOf,
  cap,
} from '../src/practice/readiness'
import { variations } from '../src/practice/weeklySets'
const origin = Date.UTC(2026, 8, 1, 1)
const at = (days: number) => origin + day * days
const answer = (item: Item, t: number, patch: Partial<Attempt> = {}): Attempt => ({
  ...item,
  at: at(t),
  ms: 60000,
  answer: generate(item).key,
  ok: true,
  timed: true,
  hint: false,
  xp: 0,
  ...patch,
})
const random = rng(1337)
const m = methods[0],
  first = methodItem(m, 10200)
const s: State = { ...empty, attempts: [] }
const e = (t = 0) => ledger(s, at(t)).get(m)!
assert.equal(e().status, 'new')
s.attempts.push(answer(first, 0))
assert.equal(e().status, 'wait')
assert.equal(e(1).status, 'due')
const alt = () => unseen(s, e(), random)
const twin = Array.from({ length: 1000 }, (_, i) => methodItem(m, i * 100)).find(
  (x) => x.seed !== first.seed && signature(x) === signature(first),
)!
assert(twin)
s.attempts.push(answer(alt(), 0.999), answer(twin, 1.05), answer(alt(), 1.1, { timed: false }))
assert.equal(e(1.1).status, 'due')
s.attempts.push(answer(alt(), 1.5))
assert.equal(e(1.5).status, 'ready')
assert.equal(e(1.5).due, at(4.5))
assert.equal(e(4.5).status, 'due')
s.attempts.push(answer(alt(), 5))
assert.equal(e(5).due, at(12))
s.attempts.push(answer(alt(), 12))
assert.equal(e(12).due, at(26))
s.attempts.push(answer(alt(), 45))
assert.equal(e(45).status, 'wait')
s.attempts.push(answer(alt(), 46, { ms: 300001 }))
assert.equal(e(46).status, 'repair')
const failed = e(46).failure!
s.attempts.push(answer(failed, 47, { ms: 2000, timed: false }))
assert.equal(e(47).status, 'repair')
s.attempts.push(answer(alt(), 47.5))
assert.equal(e(47.5).status, 'wait')
s.attempts.push(answer(alt(), 48, { hint: true }))
assert.equal(e(48).status, 'repair')
assert.equal(ledger(restore(JSON.stringify(s)), at(49)).get(m)!.status, 'repair')
const mixed = scopes(empty, ledger(empty))
assert.equal(mixed[0].skills.length, 2)
assert.equal(mixed.find((v) => v.key === 'all')!.skills.length, 70)
for (const skill of mixed.find((v) => v.key === 'ftc')!.skills) {
  assert(lookup[skill.id].ftc && lookup[skill.id].day && 'clue' in skill && overlapMethod(skill))
}
for (const track of ['class', 'syllabus'] as const)
  for (let week = 1; week <= 15; week++) {
    const state = { ...empty, track, week }
    const table = ledger(state),
      sets = scopes(state, table)
    for (const m of sets[0].skills) assert(sets[1].skills.includes(m))
    const trial = checkSet(
      state,
      sets[0].skills.map((m) => table.get(m)!),
      4,
      week,
    )
    assert(trial.length > 0)
    assert.equal(new Set(trial.map(methodAt)).size, trial.length)
  }
for (const skill of [...methods, ...registry]) {
  const state: State = { ...empty, attempts: [] }
  let record = ledger(state).get(skill)!
  for (let t = 0; t < 18; t++) {
    const item = unseen(state, record, random)
    assert.equal(skillOf(item), skill)
    assert(!record.recent.includes(signature(item)))
    assert.notEqual(record.proof, signature(item))
    state.attempts.push(answer(item, t * 15, { ms: cap(skill) * 60000 }))
    record = ledger(state, at(t * 15)).get(skill)!
    assert.equal(record.status, t ? 'ready' : 'wait')
  }
  assert.deepEqual(restore(JSON.stringify(state)).attempts, state.attempts)
}
for (const paper of papers) {
  const table = ledger(empty),
    items = checkSet(
      empty,
      paper.cases.map((c) => table.get(c)!),
      6,
      167,
    )
  assert.equal(items.length, 6)
  assert.equal(new Set(items.map(caseAt)).size, 6)
  for (const [i, v] of variations(items).entries()) {
    assert.equal(caseAt(v), caseAt(items[i]))
    assert.notEqual(signature(v), signature(items[i]))
  }
  const run = (t: number, seed: number, correct = true): Run => {
    const items = checkSet(
      empty,
      paper.cases.map((c) => table.get(c)!),
      6,
      seed,
    )
    return {
      uid: t,
      kind: 'paper',
      focus: paper.key,
      items,
      index: 0,
      start: at(t) - 2000,
      deadline: at(t) + 2000,
      end: at(t),
      entered: at(t) - 2000,
      replies: {},
      flags: [],
      hints: [],
      elapsed: {},
      results: items.map((i) => answer(i, t, { ok: correct })),
    }
  }
  const one = run(1, 3),
    two = run(2, 98)
  const a = { ...empty, history: [one], attempts: one.results }
  const b = { ...empty, history: [two], attempts: two.results }
  const target = { key: paper.key, date: localDate(at(12)) }
  const initial = examPlan(empty, ledger(empty, origin), target, origin)
  assert.equal(initial.nextTask, 'check')
  assert.equal(daysUntil(target.date, origin), 12)
  assert.equal(
    examPlan(empty, ledger(empty, origin), { ...target, date: localDate(at(1)) }, origin).nextTask,
    'mock',
  )
  const merged = restore(JSON.stringify(combine(empty, { ...a, objective: target }, b).state))
  assert.deepEqual(merged.objective, target)
  assert.equal(examPlan(merged, ledger(merged, at(3)), target, at(3)).synthesis.streak, 2)
  const oldSave: Partial<State> = { ...empty }
  delete oldSave.objective
  assert.equal(restore(JSON.stringify(oldSave)).objective, null)
  const conflict = combine(
    empty,
    { ...a, objective: target },
    { ...b, objective: { ...target, date: localDate(at(11)) } },
  )
  assert(conflict.conflicts.includes('Exam date and target'))
  const score = () => benchmark(merged, 'paper-' + paper.key, at(4))!.streak
  assert.equal(score(), 2)
  merged.history = [run(3, 98), two]
  assert.equal(score(), 1)
  merged.history.unshift(run(4, 99, false))
  assert.equal(score(), 0)
  assert.equal(merged.attempts.length, 12)
  assert.equal(points(items[0], true, false, []), 65)
  const broken = { ...merged, attempts: [{ ...one.results[0], id: 'algebra' }] }
  assert.throws(() => restore(JSON.stringify(broken)))
}
console.log(
  'All 102 skills, 30 weekly scopes, spacing, fresh variants, failure resets, score history and sync merge passed',
)
