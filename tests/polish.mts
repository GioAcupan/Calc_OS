import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { generate } from '../src/practice/bank'
import { byTopic, methodItem, methodProblem, methodAt, overlapMethod } from '../src/practice/methods'
import { lookup } from '../src/data/course'
import type { State } from '../src/state'

const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
const p = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1440, height: 860 } })
const errors: string[] = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (['error', 'warning'].includes(m.type())) errors.push(m.text().slice(0, 240))
})
p.on('dialog', (d) => d.accept())
p.setDefaultTimeout(9500)
const state = () => p.evaluate<State>(() => JSON.parse(localStorage.getItem('calcos-v1')!))
const sound = () => p.evaluate(() => (window as any).calcAudioStatus())
const button = (name: string) => p.getByRole('button', { name, exact: true }).first()
const click = (name: string) => button(name).click()
const goto = async (route: string, selector: string) => {
  await p.goto(host + '#/' + route)
  await p.waitForSelector(selector)
}
const testLength = async (kind: string, minutes: number, count: number) => {
  await p.waitForSelector('.counter')
  const run = (await state()).run!
  assert.equal(run.kind, kind)
  assert.equal(run.items.length, count)
  assert.equal(run.deadline - run.start, minutes * 60000)
  assert.equal(await button('Get hint').count(), 0)
  assert.equal(await p.locator('.solution').count(), 0)
  return run
}
try {
  await p.goto(host, { waitUntil: 'networkidle' })
  await p.fill('#welcome-name', '   ')
  assert(await button('Start studying').isDisabled())
  await click('Continue as guest')
  await p.waitForSelector('main h1')
  await p.reload()
  await p.waitForSelector('main h1')
  assert.equal((await state()).settings.name, '')
  assert.equal((await state()).track, 'class')
  await p.evaluate(() => {
    const k = 'calcos-v1',
      s = JSON.parse(localStorage.getItem(k)!)
    for (const a of ['guided', 'week', 'track', 'custom']) delete s[a]
    for (const a of ['welcomed', 'texture', 'fxVolume', 'readSize', 'focusReading']) delete s.settings[a]
    s.settings.name = 'Gio'
    s.opened = ['parts']
    s.notes.parts = 'Check signs.'
    localStorage.setItem(k, JSON.stringify(s))
  })
  await p.reload()
  await p.waitForSelector('#welcome-name')
  assert.equal(await p.locator('#welcome-name').inputValue(), '')
  await p.fill('#welcome-name', '  River  ')
  await click('Start studying')
  await p.waitForSelector('main h1')
  const old = await state()
  assert.equal(old.track, 'syllabus')
  assert.equal(old.settings.name, 'River')
  assert.equal(old.notes.parts, 'Check signs.')
  console.log('Guest, first visit and legacy upgrade passed')
  await click('Sound mixer')
  for (let i = 0; i < 3; i++) {
    await p.locator('.sound-list button').nth(i).click()
    await p.waitForTimeout(2150)
    const a = await sound()
    assert.equal(a.current, i)
    assert(a.rms > 0.0007 && a.rms < 0.12, JSON.stringify(a))
    console.log('Ambience', i, 'RMS', a.rms)
  }
  await p.getByLabel('Ambient sound', { exact: true }).uncheck()
  await p.getByLabel('Chimes and interactions', { exact: true }).uncheck()
  await p.waitForTimeout(640)
  const before = await sound()
  assert.equal(before.voices, 0)
  assert.equal(before.rms, 0)
  assert(before.played > 0)
  await p.keyboard.press('Escape')
  await click('Sound mixer')
  assert.equal((await sound()).played, before.played)
  await p.getByLabel('Chimes and interactions', { exact: true }).check()
  assert((await sound()).played > before.played)
  await p.keyboard.press('Escape')
  await goto('lesson/parts', '.reading-tools')
  await click('Increase reading size')
  await click('Focus reading')
  await click('Yes')
  await p.waitForSelector('.concept-check .proof')
  await p.reload()
  await p.waitForSelector('.reading-tools')
  assert.equal((await state()).settings.readSize, 20)
  assert((await state()).settings.focusReading)
  await click('Focus reading')
  await goto('techniques/forms-0', '.gate-input input')
  const m = byTopic.forms[0]
  const q = methodProblem(methodItem(m, 1797141 + m.id.length * 7253))
  async function gate(value: string) {
    await p.fill('.gate-input input', value)
    await click('Check')
  }
  await gate('10000')
  await p.waitForSelector('.gate-error')
  for (let i = 0; i < q.gates.length; i++) {
    await gate(q.gates[i].key)
    if (!i) await p.reload()
    await p.waitForSelector('.gate-line')
    assert.equal((await state()).guided['forms-0'].step, i + 1)
  }
  await gate(q.key)
  await p.waitForSelector('.gate-finish')
  assert.equal((await state()).attempts.length, 0)
  await click('Solve independently')
  for (let i = 0; i < 3; i++) {
    await p.waitForSelector('#answer')
    const item = (await state()).run!.items[i]
    assert.equal(methodAt(item), m)
    assert.notEqual(generate(item).tex, q.tex)
    await p.fill('#answer', generate(item).key)
    await click('Check answer')
    await p.waitForSelector('.solution.correct')
    await click(i === 2 ? 'See results' : 'Next problem')
  }
  await p.waitForSelector('.summary')
  assert.equal((await state()).attempts.length, 3)
  await goto('techniques', '.trial-status')
  assert.equal(await p.locator('.trial-status').first().innerText(), 'Independent')
  await click('Start 30-minute trial')
  const trial = await testLength('trial', 30, 6)
  assert(trial.items.every((t) => t.level === 5 && methodAt(t) !== m))
  await p.fill('#answer', generate(trial.items[0]).key)
  await click('Submit test')
  await click('Submit now')
  await p.waitForSelector('.summary')
  assert.equal((await state()).history[0].results.filter((a) => a.ok).length, 1)
  await goto('techniques', '.trial-strip')
  await click('Start 30-minute trial')
  const follow = await testLength('trial', 30, 6)
  for (const t of trial.items.slice(1)) assert(follow.items.some((x) => methodAt(x) === methodAt(t)))
  await goto('ftc', '.race-banner')
  await click('Train techniques')
  await p.waitForSelector('.trial-strip')
  assert.equal(await p.locator('[aria-label="Technique unit"]').inputValue(), 'ftc')
  await click('Start 30-minute trial')
  const ftc = await testLength('trial', 30, 6)
  for (const t of ftc.items) assert(lookup[t.id].ftc && overlapMethod(methodAt(t)))
  console.log('Reading, guided steps, independent grading, timed trial selection and FTC filter passed')
  await goto('plan', '.weekly-head')
  await click('Class notes')
  await click('Edit topics')
  await click('Remove')
  await click('Apply lessons')
  const custom = (await state()).custom['class-1']
  assert.deepEqual(custom, ['algebra'])
  await click('Begin checkpoint')
  const week = await testLength('weekly', 25, 6)
  assert(week.items.every((x) => x.id === 'algebra'))
  await goto('plan', '.weekly-head')
  await p.getByLabel('Study week').selectOption('10')
  await click('Start Nightmare set')
  await p.waitForSelector('#answer')
  const run = (await state()).run!
  assert.equal(run.items.length, 4)
  assert(run.items.every((a) => a.level === 5 && ['fractions', 'forms'].includes(a.id)))
  for (const [k, l, n] of [
    ['classmid', 'midterm', 75],
    ['classfinal', 'final', 90],
  ] as const) {
    await goto('exams', '.paper-option')
    await click('Start class ' + l)
    await testLength(k, n, 12)
  }
  console.log('Custom week, Nightmare set, weekly checkpoint and class mocks passed')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
