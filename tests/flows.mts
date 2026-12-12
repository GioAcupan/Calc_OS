import { chromium } from 'playwright'
import { generate } from '../src/practice/bank'
import { topics, lookup } from '../src/data/course'
import { strict as assert } from 'node:assert'
import type { State } from '../src/state'
import { mkdirSync } from 'node:fs'
const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
const context = await browser.newContext({ viewport: { width: 1280, height: 730 }, acceptDownloads: true })
const p = await context.newPage()
const errors: string[] = []
mkdirSync('.scratch/qa', { recursive: true })
p.setDefaultTimeout(8000)
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) errors.push(m.text().slice(0, 200))
})
const button = (name: string) => p.getByRole('button', { name, exact: true }).first()
const click = (name: string) => button(name).click()
const study = () => p.evaluate<State>(() => JSON.parse(localStorage.getItem('calcos-v1')!))
const visit = async (route: string) => {
  await p.goto(host + '#/' + route)
  await p.waitForTimeout(140)
  await p.waitForSelector('main h1')
}
const audio = () => p.evaluate(() => (window as any).calcAudioStatus())
async function answer() {
  const r = (await study()).run!
  const q = generate(r.items[r.index])
  if (q.choices) await p.locator('.options button').nth(q.choices.indexOf(q.key)).click()
  else await p.locator('#answer').fill(q.key + (q.samples ? ' + C' : ''))
}
try {
  await p.goto(host, { waitUntil: 'networkidle' })
  // Registration can be ready while the browser is still activating the worker.
  await p.waitForFunction(async () => (await navigator.serviceWorker.ready).active?.state === 'activated')
  const sw = await p.evaluate(async () => {
    const r = await navigator.serviceWorker.ready
    const keys = await caches.keys()
    const cache = await caches.open(keys.find((k) => k.includes('precache'))!)
    return [r.active?.state, (await cache.keys()).length]
  })
  console.log('Service worker', sw)
  assert.equal(sw[0], 'activated')
  assert(Number(sw[1]) > 30)
  assert.equal(await audio(), null)
  await p.getByPlaceholder('Your name or nickname').fill('Andi')
  await click('Start studying')
  assert.equal((await study()).settings.name, 'Andi')
  await click('Toggle music')
  await p.waitForTimeout(1850)
  const active = await audio()
  assert(active.rms > 0.002 && active.rms < 0.12)
  await click('Toggle music')
  await p.waitForTimeout(600)
  const muted = await audio()
  assert.equal(muted.voices, 0)
  console.log('Audio enabled and disabled', active, muted)
  await p.reload({ waitUntil: 'networkidle' })
  await context.setOffline(true)
  await visit('lesson/strategy')
  await p.reload({ waitUntil: 'networkidle' })
  await p.waitForSelector('.chapter .katex')
  await click('Show full solution')
  await click('Check your reasoning')
  await p.getByLabel('Your notes').fill('Pair the mirror integrands.')
  await click('Mark as read')
  await click('Bookmark lesson')
  await visit('lab/area')
  await p.locator('.lab-controls input').first().fill('sin(x)')
  await p.locator('.notebook-strip input').fill('Odd function symmetric sum')
  await click('Save experiment')
  await click('Notebook')
  await p.getByText(/Odd function symmetric sum/).waitFor()
  await visit('lab/contours')
  await click('Align gradients')
  const values = await p.locator('.readout').innerText()
  console.log('Gradient', values)
  assert(values.includes('2.2361'))
  await visit('practice/anti')
  await p.locator('.config select').nth(2).selectOption('3')
  await click('Start practice')
  await p.waitForSelector('#answer')
  await answer()
  await p.keyboard.press('Enter')
  await p.waitForSelector('.correct')
  await click('Next problem')
  await p.fill('#answer', '(1+')
  await click('Check answer')
  await p.getByRole('alert').waitFor()
  await p.fill('#answer', '-8000')
  await click('Check answer')
  await p.waitForSelector('.incorrect')
  await click('Next problem')
  await answer()
  await click('Check answer')
  await p.waitForSelector('.correct')
  await click('See results')
  await p.getByText('2 of 3 correct').waitFor()
  await click('Retry missed (1)')
  await p.waitForSelector('#answer')
  await answer()
  await click('Check answer')
  await click('See results')
  await p.getByText('All correct').waitFor()
  await visit('notebook/mistakes')
  await p.getByText('0 to revisit').waitFor()
  await visit('practice/lagrange')
  await p.locator('.config select').nth(1).selectOption('4')
  await click('Start practice')
  await p.waitForSelector('#answer')
  await p.screenshot({ path: '.scratch/qa/stretch.png', animations: 'disabled' })
  await click('Leave set')
  await click('Discard set')
  await visit('ftc')
  await click('Start FTC round')
  await p.waitForSelector('.navigator')
  const contest = (await study()).run!
  assert(contest.items.every((i) => lookup[i.id].ftc && lookup[i.id].day))
  await answer()
  await click('Flag for review')
  await p.reload({ waitUntil: 'networkidle' })
  await p.waitForSelector('.navigator')
  const resumed = (await study()).run!
  assert.equal(resumed.deadline, contest.deadline)
  assert(resumed.flags.includes(0) && resumed.replies[0])
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('calcos-v1')!)
    s.run.deadline = Date.now() + 900
    localStorage.setItem('calcos-v1', JSON.stringify(s))
  })
  await p.reload()
  await p.getByText('1 of 6 correct').waitFor()
  await visit('settings')
  const download = p.waitForEvent('download')
  await click('Export backup')
  const file = await download
  const backup = await file.path()
  await p.getByLabel('Display name').fill('Test')
  await p
    .locator('input[type=file]')
    .setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{}') })
  await p.getByText(/not a valid/).waitFor()
  assert.equal((await study()).settings.name, 'Test')
  await p.locator('input[type=file]').setInputFiles({
    name: 'data.json',
    mimeType: 'application/json',
    buffer: (await import('node:fs')).readFileSync(backup!),
  })
  await click('Replace & import')
  await p.getByText('Backup imported.').waitFor()
  const restored = await study()
  assert.equal(restored.settings.name, 'Andi')
  assert(restored.read.includes('strategy') && restored.saved.includes('strategy'))
  assert.equal(restored.notes.strategy, 'Pair the mirror integrands.')
  assert.equal(restored.labNotes.length, 1)
  assert.equal(restored.attempts.length, 10)
  console.log('Offline course, lab, practice, retries, timed exam, expiry and backup restoration passed.')
  await p.setViewportSize({ width: 390, height: 844 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  const warnings = []
  for (const t of topics) {
    await visit('lesson/' + t.id)
    await click('Show full solution')
    await click('Check your reasoning')
    await click('Yes')
    await click('Choose A')
    await p.waitForTimeout(90)
    const issues = await p.evaluate(async () => {
      await document.fonts.ready
      return {
        body: document.body.scrollWidth - innerWidth,
        errors: document.querySelectorAll('.katex-error').length,
        formulas: Array.from(document.querySelectorAll('.formula'))
          .map((e) => e.scrollWidth - e.clientWidth)
          .filter((v) => v > 3),
      }
    })
    if (issues.body > 0 || issues.errors || issues.formulas.length) warnings.push([t.id, issues])
  }
  console.log('Phone lesson overflow', JSON.stringify(warnings))
  assert.equal(warnings.length, 0)
  console.log('Console issues', errors)
  assert.equal(errors.length, 0)
} finally {
  await browser.close()
}
