import { chromium } from 'playwright'
import { strict as assert } from 'node:assert'
import { mkdirSync } from 'node:fs'
import { restore } from '../src/backup'
import { generate } from '../src/practice/bank'
import { days, phaseTitle, route, status } from '../src/sprint/plan'
import { exampleFor, guideKey, guideSeed } from '../src/sprint/sets'
import { lookup } from '../src/data/course'
const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const b = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome', headless: true })
const errors: string[] = []
mkdirSync('.scratch/qa', { recursive: true })
async function inspect(width: number) {
  const mobile = width < 500
  const c = await b.newContext({
    viewport: { width, height: 900 },
    reducedMotion: 'reduce',
    hasTouch: mobile,
    isMobile: mobile,
  })
  const p = await c.newPage()
  p.setDefaultTimeout(17000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('request', (r) => {
    if (r.url().includes('/api/sync')) errors.push('unexpected sync request')
  })
  const read = async () => restore(await p.evaluate(() => localStorage.getItem('calcos-v1')!))
  const click = (name: string) => p.getByRole('button', { name, exact: true }).first().click()
  const check = async (name: string, capture = false) => {
    const issues = await p.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
      const bad: string[] = []
      if (document.documentElement.scrollWidth > innerWidth + 2) bad.push('document overflow')
      if (document.querySelector('.katex-error')) bad.push('invalid formula')
      for (const el of document.querySelectorAll<HTMLElement>(
        '.sprint-nav,.prep-chapter,.sprint-chapter,.sprint-guide,.prep-open,.prep-step,.sprint-heading,.sprint-tabs,.sprint-budget,.sprint-result,.sprint-test,.sprint-chapter>.formula,.prep-chapter>.formula,.sprint-guide .formula',
      )) {
        if (el.clientWidth && el.scrollWidth > el.clientWidth + 4)
          bad.push(el.className + ' over by ' + (el.scrollWidth - el.clientWidth))
      }
      return bad
    })
    if (issues.length) errors.push(width + ' ' + name + ' ' + issues.join(', '))
    if (capture)
      await p.screenshot({
        path: '.scratch/qa/' + width + '-sprint-' + name + '.png',
        animations: 'disabled',
      })
  }
  await p.goto(host + '#/plan')
  await click('Continue as guest')
  await p.locator('.plans button').nth(1).click()
  await p.waitForSelector('.sprint-heading')
  assert.equal((await read()).mode, 1)
  assert.equal(await p.locator('.sprint-nav button').count(), 10)
  await check('day1', true)
  await click('Open retrieval check')
  await click('Start retrieval check')
  await p.waitForSelector('#answer')
  const first = (await read()).run!
  assert.equal(first.deadline - first.start, 720000)
  await p.locator('#answer').fill(generate(first.items[0]).key)
  await p.locator('.self-audit input').check()
  await p.reload()
  await p.waitForSelector('#answer')
  assert.equal((await read()).run!.deadline, first.deadline)
  await click('Submit test')
  await click('Submit now')
  await p.waitForSelector('.sprint-result')
  assert.match(await p.locator('.sprint-result h3').innerText(), /0 of 4/)
  assert.equal(await p.locator('.prep-recall').count(), 0)
  await click('Retry missed (3)')
  await p.waitForSelector('#answer')
  await click('Leave set')
  await click('Discard set')
  await p.waitForSelector('.sprint-heading')
  assert.equal(status(await read(), 1).count, 1)
  await click('Open lesson block')
  await p.waitForSelector('.sprint-tabs')
  await p.locator('.sprint-tabs button').last().click()
  await click('Start drill')
  await p.waitForSelector('.question')
  const drill = (await read()).run!
  assert.equal(drill.items[0].level, 0)
  if (!mobile) {
    await click('Worksheet')
    await p.waitForSelector('.paper-key')
    await p.emulateMedia({ media: 'print' })
    assert.equal(await p.locator('.paper-key section').count(), 4)
    await p.pdf({ path: '.scratch/qa/sprint-worksheet.pdf', format: 'A4' })
    await p.emulateMedia({ media: 'screen' })
    await click('Back to set')
  }
  await p.locator('#answer').fill(generate(drill.items[0]).key)
  await click('Check answer')
  await p.waitForSelector('.solution.correct')
  await click('Next problem')
  await click('Wrap up')
  await click('Finish with misses')
  await p.waitForSelector('.sprint-result')
  const saved = await read()
  assert.equal(saved.attempts.length, 8)
  assert.equal(saved.history[0].results.filter((a) => a.ok).length, 1)
  assert.equal(status(saved, 1).next, 'b')
  assert.deepEqual(saved.read, [])
  await p.goto(host + '#/dashboard')
  await p.waitForSelector('.night-sky')
  assert.match(await p.locator('.night-sky h2').innerText(), /Logarithms/)
  await click('Continue sprint')
  await p.waitForSelector('.sprint-chapter')
  for (const day of days) {
    const d = day.d
    await p.goto(host + '#/' + route(d))
    await p.waitForSelector('.sprint-heading')
    await check('day-' + d, d === 10)
    for (const phase of ['a', 'b'] as const) {
      await p.goto(host + '#/' + route(d, phase))
      await p.waitForSelector('.sprint-chapter')
      for (const [i, id] of day[phase].ids.entries()) {
        if (i) await p.locator('.sprint-tabs button').nth(i).click()
        await p.locator('.sprint-chapter h2').filter({ hasText: lookup[id].title }).waitFor()
        for (let j = 1; j <= 3; j++) await click('Reveal step ' + j)
        await p.locator('.sprint-chapter .prep-plot summary').click()
        await p.locator('.sprint-chapter input[type=range]').press('ArrowRight')
        await p.locator('.sprint-answer summary').click()
        await check(id, ['forms', 'lagrange', 'multiple'].includes(id))
      }
    }
    await p.goto(host + '#/' + route(d, 'studio'))
    await p.waitForSelector('.sprint-guide')
    const state = await read()
    const demo = generate(exampleFor(d, guideSeed(state, d)))
    for (const [j, g] of demo.gates!.entries()) {
      await p.locator('#sprint-answer').fill(g.key)
      await click('Check step')
      assert.equal((await read()).guided[guideKey(d)].step, j + 1)
      if (j === 0 && d === 1) {
        await p.reload()
        await p.waitForSelector('#sprint-answer')
        assert.equal((await read()).guided[guideKey(d)].step, 1)
      }
    }
    await p.locator('#sprint-answer').fill(demo.key)
    await click('Check step')
    await p.waitForSelector('.sprint-guide .prep-step')
    assert.equal((await read()).guided[guideKey(d)].step, demo.gates!.length + 1)
    await check('studio-' + d, d === 3)
  }
  await p.goto(host + '#/' + route(10, 'exam'))
  await click('Start checkpoint')
  await p.waitForSelector('.question')
  const r = (await read()).run!
  assert.equal(r.deadline - r.start, 2100000)
  assert.equal(r.items.length, 8)
  for (const [index, a] of r.items.entries()) {
    const q = generate(a)
    if (q.choices) await p.locator('.question .option').nth(q.choices.indexOf(q.key)).click()
    else await p.locator('#answer').fill(q.key)
    if (index === 1) await p.locator('.self-audit input').check()
    await click(index === 7 ? 'Review & submit' : 'Next')
  }
  await click('Submit now')
  await p.waitForSelector('.sprint-result')
  const exam = await read()
  assert.equal(exam.history[0].results.filter((a) => a.ok && !a.hint).length, 7)
  await click('Return to day 10')
  await p.waitForSelector('.sprint-heading')
  await p
    .locator('.prep-open')
    .filter({ hasText: phaseTitle(10, 'fix') })
    .click()
  await p.waitForSelector('.sprint-repair')
  assert.equal(await p.locator('.sprint-repair').count(), 3)
  await click('Start corrections')
  await p.waitForSelector('.question')
  const fix = (await read()).run!
  assert.equal(fix.items[0].id, r.items[1].id)
  assert.notEqual(generate(fix.items[0]).tex, generate(r.items[1]).tex)
  await click('Leave set')
  await click('Save & leave')
  await p.waitForSelector('.night-sky')
  await click('Resume set')
  await p.waitForSelector('.question')
  await click('Wrap up')
  await click('Finish with misses')
  await p.waitForSelector('.sprint-result summary')
  await p.locator('.sprint-result summary').click()
  await check('recall', true)
  await p.goto(host + '#/sprint/report')
  await p.waitForSelector('.sprint-metrics')
  assert.equal(await p.locator('.sprint-line').count(), 10)
  assert.match(await p.locator('.sprint-metrics').innerText(), /7 \/ 8/)
  await check('report', true)
  await p.goto(host + '#/sprint/10')
  await p.waitForSelector('.sprint-heading')
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await c.setOffline(true)
  await p.reload()
  await p.waitForSelector('.sprint-heading')
  await p
    .locator('.prep-open')
    .filter({ hasText: phaseTitle(10, 'studio') })
    .click()
  await p.waitForSelector('.sprint-guide')
  assert.equal(status(await read(), 10).count, 2)
  await check('offline')
  await c.close()
  console.log(
    width +
      'px · 10 days, 38 chapters, all guided cases, timer, dashboard, wrap-up, mixed checkpoint, repairs, offline and restore',
  )
}
try {
  for (const width of [1366, 390]) await inspect(width)
  assert.deepEqual(errors, [])
} finally {
  await b.close()
}
