import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { lessons, parseLessons } from '../src/data/lessons'
import { lessons as review } from '../src/review/lessons'
import { series } from '../src/upd/series'
import { applications } from '../src/upd/applications'

const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome', headless: true })
const errors: string[] = []
mkdirSync('.scratch/qa', { recursive: true })
const optional = parseLessons(series, applications)
async function inspect(width: number, height: number) {
  const phone = width < 500
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: phone,
    hasTouch: phone,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(13000)
  page.on('pageerror', (e) => errors.push(e.message))
  const go = async (path: string) => {
    await page.goto(host + '#/' + path)
  }
  const snap = async (key: string) =>
    page.screenshot({ path: '.scratch/qa/' + width + '-reader-' + key + '.png', animations: 'disabled' })
  const inspectPage = async (key: string) => {
    const issues = await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
      const issues: string[] = []
      if (document.documentElement.scrollWidth > innerWidth + 2) issues.push('page width')
      if (document.querySelector('.katex-error')) issues.push('math')
      for (const e of document.querySelectorAll<HTMLElement>(
        '.passage,.passage .formula,.predict,.predict-choices,.next-move,.prep-chapter>.formula',
      )) {
        if (e.clientWidth && e.scrollWidth > e.clientWidth + 4)
          issues.push(e.className + ' ' + e.innerText.slice(0, 45))
      }
      return issues
    })
    if (issues.length) errors.push(width + ' ' + key + ' ' + issues.join('/'))
  }
  await go('review/powers')
  await page.getByRole('button', { name: 'Continue as guest' }).click()
  await page.locator('.predict').waitFor()
  const records = () =>
    page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('calcos-v1')!)
      return { read: s.read, blocks: s.blocks, attempts: s.attempts }
    })
  const before = await records()
  for (const [key, l] of Object.entries(review)) {
    await go('review/' + key)
    await page.getByRole('heading', { name: l.heading, exact: true }).waitFor()
    const choices = page.locator('.predict-choices button')
    assert.equal(await page.locator('.predict [aria-pressed=true]').count(), 0)
    if (key === 'powers') await snap('powers')
    for (const correct of [false, true]) {
      await choices.nth(l.check.choices.findIndex((v) => v.correct === correct)).click()
      await page.locator(correct ? '.predict .confirmed' : '.predict .rethink').waitFor()
      await inspectPage(key)
    }
    if (key === 'powers') await snap('prediction')
    for (const n of [1, 2, 3])
      await page.getByRole('button', { name: 'Reveal step ' + n, exact: true }).click()
    assert.equal(await page.locator('.prep-step h3').count(), 3)
    await inspectPage(key)
    if (key === 'split') await snap('worked')
  }
  for (const [id, book] of Object.entries({ ...lessons, ...optional })) {
    await go((id in optional ? 'upd/' : 'lesson/') + id)
    await page
      .locator('.chapter h2')
      .first()
      .filter({ hasText: book.question.split('$')[0] })
      .waitFor()
    const next = page.locator('.chapter .next-move')
    if (id === 'parts') await snap('parts')
    for (const n of [1, 2, 3]) {
      const cue = book.prompts[n - 1].split('$')[0]
      assert((await next.innerText()).startsWith(cue), id)
      await page
        .getByRole('button', { name: 'Show step ' + n, exact: true })
        .first()
        .click()
    }
    assert.equal(await next.count(), 0)
    assert.equal(await page.locator('.chapter .steps .passage').count(), 3)
    await inspectPage(id)
    await page.getByRole('button', { name: 'Hide solution', exact: true }).first().click()
    assert.equal(await next.count(), 1)
  }
  assert.deepEqual(await records(), before)
  await context.close()
  console.log(
    width + 'px · 16 predictions and retries, 55 chapters, 165 cues, all steps, no credit for reading checks',
  )
}
try {
  for (const size of [
    [390, 844],
    [1280, 620],
    [1440, 990],
  ])
    await inspect(size[0], size[1])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
