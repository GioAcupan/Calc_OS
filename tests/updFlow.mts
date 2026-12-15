import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { electives, updKey, readKey, destination } from '../src/upd/catalog'
import { shared } from '../src/upd/shared'
import { questions } from '../src/upd/questions'
import { kit } from '../src/practice/base'
import { restore } from '../src/backup'
import type { State } from '../src/state'

const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
const errors: string[] = []
mkdirSync('.scratch/qa', { recursive: true })
async function inspect(width: number, height: number) {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: 'reduce',
    isMobile: width < 500,
    hasTouch: width < 500,
  })
  const p = await context.newPage()
  p.setDefaultTimeout(18000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (['warning', 'error'].includes(m.type())) errors.push(m.text().slice(0, 170))
  })
  p.on('request', (r) => {
    if (r.url().includes('/api/sync')) errors.push('Unexpected pairing request')
  })
  const state = () => p.evaluate<State>(() => JSON.parse(localStorage.getItem('calcos-v1')!))
  const click = async (name: string) => p.getByRole('button', { name, exact: true }).first().click()
  const visit = async (route: string, selector: string) => {
    await p.goto(host + '#/' + route)
    await p.waitForFunction((r) => location.hash === '#/' + r && document.title.endsWith(' · CalcOS'), route)
    await p.waitForSelector(selector)
    await p.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
    })
  }
  async function check(name: string, capture = false) {
    const bad = await p.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
      const elements = Array.from(document.querySelectorAll<HTMLElement>('main *'))
        .filter(
          (e) =>
            e.clientWidth &&
            e.scrollWidth > e.clientWidth + 4 &&
            (getComputedStyle(e).overflowX === 'visible' || e.matches('.formula')) &&
            !e.closest('.katex,svg'),
        )
        .map((e) => e.localName + '.' + e.className + ' ' + e.scrollWidth + '/' + e.clientWidth)
      if (document.documentElement.scrollWidth > innerWidth + 1) elements.push('body')
      if (document.querySelector('.katex-error')) elements.push('math error')
      return elements.slice(0, 5)
    })
    if (bad.length) errors.push([width, name, ...bad].join(' '))
    if (capture)
      await p.screenshot({ path: '.scratch/qa/' + width + '-upd-' + name + '.png', animations: 'disabled' })
  }
  await p.goto(host + '#/upd')
  await click('Continue as guest')
  await p.waitForSelector('.upd-hero')
  await check('home', true)
  assert.equal(await p.locator('.upd-row').count(), 12)
  await p.locator('.upd-search input').fill('Taylor')
  assert.equal(await p.locator('.upd-row').count(), 1)
  await p.locator('.upd-tabs button').last().click()
  await p.waitForSelector('a[href="#/lesson/parts~upd"]')
  assert.equal(await p.locator('.upd-row').count(), 26)
  await check('shared', true)
  await p.locator('a[href="#/lesson/parts~upd"]').click()
  await p.waitForSelector('#upd-exercise')
  await p.waitForFunction(
    () => Math.abs(document.getElementById('upd-exercise')!.getBoundingClientRect().top) < 260,
  )
  await check('bridge', true)
  await p.locator('.upd-current input').fill('999')
  await p.locator('.upd-current button[type=submit]').click()
  await p.waitForSelector('.upd-current .gate-error')
  await click('Reveal this step')
  await click('Reveal this step')
  assert(!(await state()).blocks.includes(updKey('parts')))
  await click('New numbers')
  const id = 'parts',
    key = updKey(id)
  const saved = (await state()).guided[key]
  const pair = shared[id].make(kit(saved.seed))
  for (const [i, q] of pair.entries()) {
    await p.locator('.upd-current input').fill(q.key)
    await click('Check answer')
    if (i === 0) {
      await p.reload()
      await p.waitForSelector('.upd-solved')
    }
  }
  await p.waitForSelector('.upd-end')
  assert((await state()).blocks.includes(key))
  await visit(destination('powers'), '.upd-trig')
  await p.locator('.upd-trig').evaluate((el) => el.scrollIntoView({ block: 'center' }))
  for (const button of ['sin · cos', 'tan · sec', 'cot · csc']) {
    await click(button)
    const sliders = p.locator('.upd-trig input')
    await sliders.first().press('End')
    await sliders.last().press('End')
    await check('trig-' + button.slice(0, 3), true)
    await sliders.last().press('ArrowLeft')
    await sliders.first().press('Home')
    await check('trig-odd-' + button.slice(0, 3))
  }
  await click('Quiz me')
  assert.equal(await p.locator('.upd-trig .upd-solution').count(), 0)
  await click('Show method')
  await click('Reset powers')
  const before = await state()
  for (const t of electives) {
    await visit('upd/' + t.id, '.upd-reader')
    await p.waitForFunction((t) => document.querySelector('main h1')?.textContent === t, t.title)
    const slider = p.locator('.upd-plot input')
    await slider.scrollIntoViewIfNeeded()
    const original = await slider.inputValue()
    await slider.press('End')
    await slider.press('Home')
    await click('Reset plot')
    assert.equal(await slider.inputValue(), original)
    await p.locator('.upd-plot').evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await check(t.id, true)
    await click('Show full solution')
    await click('Choose A')
    await p.waitForSelector('.contrast-proof')
    await click('Check your reasoning')
    if (t.id === 'sequences') {
      await p.locator('.notes textarea').fill('Check both subsequences')
      await click('Mark as read')
      assert((await state()).blocks.includes(readKey(t.id)))
    }
    if (t.id === 'intervals') {
      await click('Show hint')
      await click('Reveal this step')
      await p.locator('.upd-choices button').first().click()
      await click('Check answer')
      assert(!(await state()).blocks.includes(updKey(t.id)))
    } else {
      await click('Reveal this step')
      await click('Reveal this step')
    }
    await check(t.id + '-key')
  }
  const after = restore(JSON.stringify(await state()))
  for (const k of [
    'read',
    'attempts',
    'last',
    'week',
    'history',
    'run',
    'custom',
    'objective',
    'opened',
    'grades',
  ] as const)
    assert.deepEqual(after[k], before[k])
  await visit('notebook', '.notes')
  await p.getByText('Check both subsequences', { exact: true }).first().waitFor()
  const exported = p.waitForEvent('download')
  await click('Export notes')
  const transfer = await exported
  const text = await (await import('node:fs/promises')).readFile(await transfer.path(), 'utf8')
  assert(text.includes('Limits of sequences') && text.includes('Check both subsequences'))
  for (const kind of ['optional', 'shared']) {
    await visit('upd/test-' + kind, '.upd-review')
    for (let i = 0; i < 6; i++) {
      const input = p.locator('.upd-review form input')
      if (await input.count()) await input.fill('2')
      else await p.locator('.upd-choices button').first().click()
      await click('Submit')
      await p.waitForFunction((i) => document.querySelectorAll('.upd-past').length === i, i + 1)
      if (i === 2) {
        await p.reload()
        await p.waitForSelector('.upd-review')
        assert.equal(await p.locator('.upd-past').count(), 3)
      }
    }
    await check(kind + '-test', true)
    await click('New review')
    assert.equal(await p.locator('.upd-past').count(), 0)
  }
  if (width === 390) {
    for (const id of Object.keys(shared)) {
      await visit(destination(id), '#upd-exercise')
      await p.waitForFunction(
        (id) => document.querySelector('.upd-inset h2')?.textContent === id,
        shared[id].title,
      )
      if (!(await p.locator('.upd-current').count())) await click('New numbers')
      await click('Reveal this step')
      await click('Reveal this step')
      await check('bridge-' + id)
    }
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true))
    await context.setOffline(true)
    await p.goto(host + '#/upd/alternating')
    await p.reload()
    await p.waitForSelector('.upd-reader')
    assert.equal((await state()).notes[updKey('sequences')], 'Check both subsequences')
  }
  assert.equal((await state()).attempts.length, 0)
  console.log(
    width,
    'UPD library, ' +
      Object.keys(questions).length +
      ' plots, pairs, reload, mixed reviews and isolated progress OK',
  )
  await context.close()
}
try {
  for (const [w, h] of [
    [1440, 920],
    [390, 844],
    [1280, 600],
  ])
    await inspect(w, h)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
