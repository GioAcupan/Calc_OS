import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { generate } from '../src/practice/bank'
import { restore } from '../src/backup'
import { units, progress, unitOf, clean } from '../src/review/catalog'
const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const errors: string[] = []
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome', headless: true })
mkdirSync('.scratch/qa', { recursive: true })
async function inspect(width: number) {
  const mobile = width < 500
  const c = await browser.newContext({
    viewport: { width, height: 920 },
    reducedMotion: 'reduce',
    isMobile: mobile,
    hasTouch: mobile,
  })
  const p = await c.newPage()
  p.setDefaultTimeout(12000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('request', (r) => {
    if (r.url().includes('/api/sync')) errors.push('unexpected sync request')
  })
  const read = async () => restore(await p.evaluate(() => localStorage.getItem('calcos-v1')!))
  const click = (name: string) => p.getByRole('button', { name, exact: true }).first().click()
  async function visit(path: string, el: string) {
    await p.goto(host + '#/' + path)
    await p.waitForSelector(el)
  }
  async function inspectLayout(name: string, capture = false) {
    const bad = await p.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
      const errors = Array.from(document.querySelectorAll('.katex-error')).map((e) => e.textContent)
      if (document.documentElement.scrollWidth > innerWidth + 2) errors.push('page overflow')
      for (const el of document.querySelectorAll<HTMLElement>(
        '.prep-open,.prep-chapter,.prep-trap,.prep-step,.prep-now,.prep-example,.prep-chapter .formula,.prep-chapter .inline-math,.question .formula',
      )) {
        if (el.clientWidth && el.scrollWidth > el.clientWidth + 4)
          errors.push(el.className + ' ' + el.innerText.slice(0, 50))
        if (getComputedStyle(el).position === 'fixed') errors.push('fixed ' + el.className)
      }
      return errors
    })
    if (bad.length) errors.push(width + ' ' + name + ' ' + bad.join(', '))
    if (capture)
      await p.screenshot({ path: '.scratch/qa/' + width + '-prep-' + name + '.png', animations: 'disabled' })
  }
  await p.goto(host + '#/review')
  await click('Continue as guest')
  await p.waitForSelector('.prep-switch')
  await inspectLayout('overview', true)
  await click('Use as my study plan')
  assert.equal((await read()).mode, 2)
  await click('Start diagnostic')
  await p.waitForSelector('#answer')
  const first = (await read()).run!
  assert.equal(first.deadline - first.start, 600000)
  await p.locator('#answer').fill(generate(first.items[0]).key)
  await p.locator('.self-audit input').check()
  await p.reload()
  await p.waitForSelector('#answer')
  assert.equal((await read()).run!.deadline, first.deadline)
  assert.equal(await p.locator('#answer').inputValue(), generate(first.items[0]).key)
  await click('Submit test')
  await click('Submit now')
  await p.waitForSelector('.summary')
  assert.equal((await read()).history[0].results.filter(clean).length, 0)
  await click('Return to session 1')
  await p.waitForSelector('.prep-route')
  assert.equal(await p.locator('.prep-open em').count(), 8)
  await click('Open skill')
  await p.waitForSelector('.prep-chapter')
  await click('Start drill · 5 problems')
  await p.waitForSelector('#answer')
  if (!mobile) {
    await click('Worksheet')
    await p.waitForSelector('.paper-key')
    await p.emulateMedia({ media: 'print' })
    const layers = await p
      .locator('.paper .katex .vlist > span')
      .evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).backgroundColor))
    assert(layers.length > 0 && layers.every((bg) => bg === 'rgba(0, 0, 0, 0)'))
    await p.emulateMedia({ media: 'screen' })
    await click('Back to set')
    await p.waitForSelector('#answer')
  }
  const drill = (await read()).run!
  assert.equal(drill.items.filter((a) => a.seed % 5 === 0).length, 2)
  for (const [i, item] of drill.items.entries()) {
    if (i === 0) await click('Get hint')
    await p.locator('#answer').fill(generate(item).key)
    await click('Check answer')
    await p.waitForSelector('.solution.correct')
    await click(i === 4 ? 'See results' : 'Next problem')
  }
  await p.waitForSelector('.summary')
  await p.locator('.prep-recall summary').click()
  await p.waitForSelector('.prep-recall details p')
  await inspectLayout('recall')
  assert.equal((await read()).history[0].results.filter(clean).length, 4)
  assert.equal(progress(await read(), 0).next, 'squares')
  await visit('dashboard', '.night-sky')
  assert.match(await p.locator('.night-sky').innerText(), /Radicals/)
  await click('Continue review')
  await p.waitForSelector('.prep-chapter')
  for (const u of units) {
    await visit('review/' + u.key, '.prep-chapter')
    await p.waitForFunction((title) => document.querySelector('.prep h1')?.textContent === title, u.title)
    for (let i = 1; i <= 3; i++) await click('Reveal step ' + i)
    await p.locator('.prep-plot summary').click()
    const slider = p.locator('.prep-plot input')
    await slider.press('End')
    await slider.press('Home')
    await slider.press('ArrowRight')
    await inspectLayout(u.key, ['split', 'regions', 'circle'].includes(u.key))
  }
  await visit('lesson/fractions', '.link-row')
  await click('Divide, split & match')
  await p.waitForSelector('.prep-chapter')
  await visit('review/2', '.prep-route')
  await p.locator('.prep-open').filter({ hasText: 'Closed-book checkpoint' }).click()
  await p.waitForSelector('#answer')
  const exam = (await read()).run!
  assert.equal(new Set(exam.items.map(unitOf)).size, 8)
  assert.equal(exam.deadline - exam.start, 1200000)
  for (const [i, a] of exam.items.entries()) {
    await p.locator('#answer').fill(generate(a).key)
    if (i === 0) await p.locator('.self-audit input').check()
    await inspectLayout('checkpoint-' + i)
    await click(i < 7 ? 'Next' : 'Review & submit')
  }
  await click('Submit now')
  await p.waitForSelector('.summary')
  const report = (await read()).history[0]
  assert.equal(report.results.filter(clean).length, 7)
  await click('Return to session 2')
  await p.waitForSelector('.prep-check .prep-score')
  await p.locator('.prep-open').filter({ hasText: 'Corrections & recall' }).click()
  await p.waitForSelector('#answer')
  const repair = (await read()).run!
  assert.equal(repair.items.length, 4)
  assert.equal(repair.items[0].seed % 100, exam.items[0].seed % 100)
  assert.notEqual(generate(repair.items[0]).tex, generate(exam.items[0]).tex)
  await click('Reveal')
  await click('Review lesson')
  await p.waitForSelector('.prep-chapter')
  assert.equal(await p.locator('.prep h1').innerText(), unitOf(repair.items[0])!.title)
  await visit('review/2', '.prep-now')
  await click('Resume set')
  await p.waitForSelector('.solution')
  await visit('results/' + report.uid, '.pace-chart')
  await p.locator('.pace-chart button').filter({ hasText: 'Rebuild solve' }).click()
  await p.waitForSelector('#rebuild-step')
  await click('Reveal this step')
  assert((await read()).guided)
  await visit('review/1', '.prep-switch')
  await p.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await c.setOffline(true)
  await p.reload()
  await p.waitForSelector('.prep-route')
  await p.locator('.prep-open').filter({ hasText: 'Trig identities in action' }).click()
  await p.waitForSelector('.prep-chapter')
  await inspectLayout('offline')
  await c.close()
  console.log(
    width +
      'px · review exercised · 16 lessons, diagnostic, saved timer, drill, score, checkpoint, repairs, offline',
  )
}
try {
  for (const w of [1366, 390]) await inspect(w)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
