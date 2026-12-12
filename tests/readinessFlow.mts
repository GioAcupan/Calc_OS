import { chromium } from 'playwright'
import { strict as assert } from 'node:assert'
import { mkdirSync } from 'node:fs'
import { generate } from '../src/practice/bank'
import { signature, day, ledger, skillOf } from '../src/practice/readiness'
import { caseAt, paperOf } from '../src/practice/papers'
import { restore } from '../src/backup'
import type { State } from '../src/state'

const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1360, height: 844 } })
const p = await context.newPage()
const errors: string[] = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) errors.push(m.text().slice(0, 260))
})
p.on('dialog', (d) => d.accept())
p.setDefaultTimeout(8500)
mkdirSync('.scratch/qa', { recursive: true })
const state = () => p.evaluate<State>(() => JSON.parse(localStorage.getItem('calcos-v1')!))
const click = async (name: string) => p.getByRole('button', { name, exact: true }).first().click()
const visit = async (route: string, check: string) => {
  await p.goto(host + '#/' + route)
  await p.waitForSelector(check)
}
const submit = async () => {
  await click('Submit test')
  await click('Submit now')
  await p.waitForSelector('.pace-detail')
}
const snap = async (name: string) => {
  await p.evaluate(() => document.fonts.ready)
  for (const width of [1360, 390, 340]) {
    await p.setViewportSize({ width, height: 844 })
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(r)))
    const bad = await p.evaluate(() => {
      const elements = Array.from(document.querySelectorAll<HTMLElement>('main *'))
        .filter(
          (e) =>
            e.clientWidth &&
            e.scrollWidth > e.clientWidth + 4 &&
            getComputedStyle(e).overflowX === 'visible' &&
            !e.closest('.formula,.katex,svg'),
        )
        .map((e) => e.localName + '.' + e.className)
      if (document.documentElement.scrollWidth > innerWidth + 1) elements.push('body')
      if (document.querySelector('.katex-error')) elements.push('katex')
      return elements.slice(0, 8)
    })
    if (bad.length) errors.push([width, name, ...bad].join(' '))
    if (width !== 340)
      await p.screenshot({ path: '.scratch/qa/' + width + '-' + name + '.png', animations: 'disabled' })
  }
  await p.setViewportSize({ width: 1360, height: 844 })
}
const jumpDays = async (n: number) => {
  await p.evaluate((offset) => {
    const key = 'calcos-v1',
      s = JSON.parse(localStorage.getItem(key)!)
    for (const a of s.attempts) a.at -= offset
    for (const r of s.history) {
      r.start -= offset
      r.end -= offset
      r.deadline -= offset
      r.entered -= offset
      for (const a of r.results) a.at -= offset
    }
    localStorage.setItem(key, JSON.stringify(s))
  }, day * n)
  await p.reload()
  await p.waitForSelector('main h1')
}
try {
  await p.goto(host, { waitUntil: 'networkidle' })
  await click('Continue as guest')
  await p.locator('.readiness-line').click()
  await p.waitForSelector('.proof-main')
  await click('Start blind check')
  await p.waitForSelector('#answer')
  const blind = (await state()).run!
  assert.equal(blind.kind, 'blind')
  assert.equal(blind.items.length, 2)
  assert.equal(blind.deadline - blind.start, 600000)
  assert.equal(await p.locator('.solution,.hint').count(), 0)
  await p.fill('#answer', generate(blind.items[0]).key)
  await click('Next')
  await p.fill('#answer', '-99999')
  await submit()
  const scores = (await state()).history[0].results
  assert.deepEqual(
    scores.map((a) => a.ok),
    [true, false],
  )
  assert(scores.every((a) => a.timed && a.ms > 0))
  await snap('blindresults')
  await click('Rebuild solve')
  await p.waitForSelector('#rebuild-step')
  const q = generate(scores[1])
  await p.fill('#rebuild-step', '-99999')
  await click('Check step')
  await p.waitForSelector('.gate-error')
  await p.getByPlaceholder('When I see … I’ll try … because …').fill('Check the sign before canceling.')
  const steps = [...q.gates!.map((g) => g.key), q.key]
  for (const [i, v] of steps.entries()) {
    await p.fill('#rebuild-step', v)
    await click('Check step')
    if (!i) {
      await p.reload()
      await p.waitForSelector('.gate-line')
      await snap('rebuild')
      assert.equal(await p.locator('.gate-line').count(), 1)
      assert.equal(await p.locator('.rebuild-side textarea').inputValue(), 'Check the sign before canceling.')
    }
  }
  await p.waitForSelector('.gate-finish')
  assert.equal((await state()).attempts.length, 2)
  await click('Try a fresh version')
  await p.waitForSelector('#answer')
  const retest = (await state()).run!
  assert.equal(retest.items.length, 1)
  assert.equal(skillOf(retest.items[0]), skillOf(scores[1]))
  assert.notEqual(signature(retest.items[0]), signature(scores[1]))
  await p.fill('#answer', generate(retest.items[0]).key)
  await submit()
  await visit('readiness/current', '.proof-main')
  await p.getByText('Let it rest', { exact: true }).waitFor()
  await snap('waiting')
  await jumpDays(1)
  await click('Start blind check')
  await p.waitForSelector('#answer')
  const next = (await state()).run!
  assert.equal(next.items.length, 2)
  for (const [j, a] of next.items.entries()) {
    assert(![...blind.items, ...retest.items].map(signature).includes(signature(a)))
    await p.fill('#answer', generate(a).key)
    if (!j) await click('Next')
  }
  await submit()
  await visit('readiness/current', '.proof-main')
  assert.equal(await p.locator('.proof-row.proof-ready').count(), 2)
  await snap('retained')
  await visit('notebook', '.notes')
  assert(await p.getByText('Check the sign before canceling.').count())
  console.log(
    'Blind diagnosis, persisted repair, new timed variant, notebook, next-day check and retention passed',
  )
  for (const key of ['mid', 'final', 'core', 'ftc']) {
    await visit('readiness/paper-' + key, '.proof-main')
    await click('Start synthesis paper')
    await p.waitForSelector('#answer')
    const r = (await state()).run!
    assert.equal(r.kind, 'paper')
    assert.equal(r.items.length, 6)
    assert.equal(r.deadline - r.start, (key === 'ftc' ? 18 : 36) * 60000)
    assert.equal(new Set(r.items.map(caseAt)).size, 6)
    for (const [j, item] of r.items.entries()) {
      assert.equal(paperOf(item).key, key)
      await p.fill('#answer', generate(item).key)
      if (!j) await snap('paper-' + key)
      if (j !== 5) await click('Next')
    }
    await submit()
    const s = restore(JSON.stringify(await state()))
    assert(s.history[0].results.every((a) => a.ok && a.timed))
    assert(s.history[0].results.every((a) => ledger(s).get(skillOf(a))?.status === 'wait'))
    await p.locator('.past .record').first().click()
    await p.locator('.past-body').scrollIntoViewIfNeeded()
    await snap('answer-' + key)
    if (key === 'mid') {
      await click('Rebuild solve')
      await p.waitForSelector('#rebuild-step')
      await snap('paper-rebuild')
      await click('Reveal this step')
      await click('Reveal this step')
      if (await p.locator('.gate-now').count()) await click('Reveal this step')
      if (await p.locator('.gate-now').count()) await click('Reveal this step')
      await click('Try a fresh version')
      await p.waitForSelector('#answer')
      const test = (await state()).run!
      assert.equal(test.kind, 'paper')
      assert.equal(test.items.length, 1)
      assert.equal(test.deadline - test.start, 360000)
      await submit()
      await visit('readiness/due', '.proof-main')
      await snap('due')
    }
  }
  const recent = (await state()).history[0]
  await click('New variations')
  await p.waitForSelector('#answer')
  const active = restore(JSON.stringify(await state())).run!
  assert.equal(active.kind, 'paper')
  active.items.forEach((a, i) => {
    assert.equal(caseAt(a), caseAt(recent.items[i]))
    assert.notEqual(signature(a), signature(recent.items[i]))
  })
  await p.reload()
  await p.waitForSelector('.pace-clock')
  assert.equal((await state()).run!.deadline, active.deadline)
  console.log('All 4 papers, worked keys, deadline persistence, backup restore and variations passed')
  await p.fill('#answer', generate(active.items[0]).key)
  await p.getByLabel('I guessed or used help').check()
  await submit()
  const marked = (await state()).history[0].results[0]
  assert(marked.ok && marked.hint && !marked.xp)
  assert.equal(ledger(await state()).get(skillOf(marked))?.status, 'repair')
  await visit('readiness/goal', '.plan-goal')
  await snap('plan-create')
  await p.getByLabel('Assessment', { exact: true }).selectOption('ftc')
  await p.getByLabel('Target date').fill('2030-12-01')
  await click('Save exam plan')
  await p.waitForSelector('.goal-heading')
  await snap('goal-ftc')
  await p.reload()
  await p.waitForSelector('.goal-heading')
  assert.equal(restore(JSON.stringify(await state())).objective?.key, 'ftc')
  await click('Edit target')
  await p.getByLabel('Assessment', { exact: true }).selectOption('mid')
  await click('Save exam plan')
  await visit('dashboard', '.readiness-line')
  await p.locator('.readiness-line').click()
  await p.waitForSelector('.goal-heading')
  assert.equal((await state()).objective?.key, 'mid')
  await snap('goal-mid')
  await p.locator('.goal-heading .primary').click()
  await p.waitForSelector('.runner, .rebuild')
  console.log('Exam date, coverage switches, dashboard and recommendation passed')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
