import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const host = process.env.CALCOS_TEST_URL ?? 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
const errors = []
mkdirSync('.scratch/qa', { recursive: true })
async function inspect([width, height]) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    reducedMotion: 'reduce',
    isMobile: width < 500,
    hasTouch: width < 500,
  })
  const p = await ctx.newPage()
  p.setDefaultTimeout(6000)
  const log = (msg) => errors.push(width + ' ' + p.url() + ' ' + msg)
  p.on('pageerror', (e) => log(e.message))
  p.on('console', (m) => {
    if (['error', 'warning'].includes(m.type())) log(m.text().slice(0, 230))
  })
  p.on('request', (r) => {
    if (!r.url().startsWith(host) && !r.url().startsWith('data:')) log('Unexpected request ' + r.url())
  })
  p.on('dialog', (dialog) => dialog.accept())
  const button = (name) => p.getByRole('button', { name, exact: true }).first()
  const click = (name) => button(name).click()
  const pages = []
  async function snap(name) {
    await p.waitForSelector(name === 'welcome' ? '.first-night h1' : 'main h1')
    if (name === 'mistakes') await p.waitForSelector('.past')
    await p.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(r))
    })
    const bad = await p.evaluate(() => {
      const bad = []
      if (document.documentElement.scrollWidth > innerWidth + 1)
        bad.push('body width ' + document.documentElement.scrollWidth)
      for (const el of document.querySelectorAll('main *'))
        if (
          el.clientWidth &&
          el.scrollWidth > el.clientWidth + 3 &&
          getComputedStyle(el).overflowX === 'visible' &&
          !el.closest('.katex,.formula,svg')
        )
          bad.push(el.tagName + '.' + el.className + ' ' + el.scrollWidth + '/' + el.clientWidth)
      if (document.querySelector('.katex-error')) bad.push('KaTeX error')
      return bad.slice(0, 5)
    })
    if (bad.length) log(name + ' ' + bad.join(', '))
    await p.screenshot({ path: '.scratch/qa/' + width + '-' + name + '.png', animations: 'disabled' })
    pages.push(name)
  }
  const visit = async (route, name = route.replaceAll('/', '-')) => {
    await p.goto(host + '#/' + route)
    await p.waitForFunction(
      (r) =>
        location.hash === '#/' + r &&
        document.querySelector('main h1') &&
        !document.querySelector('main .loading'),
      route,
    )
    await p.waitForTimeout(95)
    if (name) await snap(name)
  }
  await p.goto(host, { waitUntil: 'networkidle' })
  await snap('welcome')
  await p.getByPlaceholder('Your name or nickname').fill('Alex')
  await click('Start studying')
  await p.waitForSelector('.challenge-tex .katex')
  await p.evaluate(() => document.fonts.ready)
  await p.mouse.move(0, 0)
  await snap('home')
  await click('Explore Trefoil knot')
  await snap('plot')
  await p.keyboard.press('Escape')
  if (width !== 390) {
    await click('Sound mixer')
    await snap('sound')
    await p.keyboard.press('Escape')
  }
  await click('Course pace')
  await snap('pace')
  await p.keyboard.press('Escape')
  await click('Search CalcOS')
  await p.getByPlaceholder('Search lessons, sections or tools').fill('polar')
  await snap('search')
  await p.keyboard.press('Escape')
  await click('Focus timer')
  await snap('timer')
  await p.keyboard.press('Escape')
  for (const route of ['course', 'course/4', 'plan']) await visit(route)
  await click('Edit topics')
  await snap('editweek')
  await p.keyboard.press('Escape')
  await p.locator('.stage').nth(2).scrollIntoViewIfNeeded()
  await snap('weekly')
  await p.locator('.plans button').nth(1).click()
  await snap('sprint')
  await p.locator('.plans button').nth(2).click()
  await snap('review')
  await p.locator('.plans button').first().click()
  await visit('lesson/parts')
  await click('Go to Interactive figure')
  await snap('diagram')
  await click('Choose B')
  await p.locator('.compare').scrollIntoViewIfNeeded()
  await snap('comparison')
  await click('Go to Derivation & claim')
  await snap('derive')
  await click('Go to Technique workshop')
  await snap('guided')
  await click('Show full solution')
  await p.locator('.steps').scrollIntoViewIfNeeded()
  await snap('steps')
  await click('Check your reasoning')
  await p.locator('.end-row').scrollIntoViewIfNeeded()
  await snap('recall')
  await p.getByLabel('Your notes').fill('Revisit boundary terms.')
  await click('Bookmark lesson')
  for (const route of [
    'techniques',
    'techniques/forms-0',
    'readiness',
    'readiness/paper-ftc',
    'readiness/mid',
    'practice',
    'exams',
    'ftc',
    'lab/surface',
    'lab/area',
    'lab/mirror',
    'lab/polar',
    'lab/contours',
    'formulas',
    'notebook',
    'notebook/mistakes',
    'progress',
    'settings',
  ])
    await visit(route)
  await visit('progress', null)
  await click('Grade planner')
  await snap('grades')
  await p.getByLabel('Quizzes', { exact: false }).fill('90')
  await visit('practice/anti', null)
  await p.locator('.config select').nth(2).selectOption('3')
  await click('Start practice')
  await p.waitForSelector('#answer')
  await snap('primitive')
  await click('Worksheet')
  await snap('worksheet')
  if (width === 1440) await p.pdf({ path: '.scratch/qa/worksheet.pdf', format: 'A4', printBackground: true })
  await click('Back to set')
  await p.fill('#answer', 'x')
  await click('Check answer')
  await p.waitForSelector('.incorrect')
  await snap('feedback')
  await click('Next problem')
  await p.waitForSelector('#answer')
  await snap('numeric')
  await click('Get hint')
  await click('Reveal')
  await click('Next problem')
  await click('Reveal')
  await click('See results')
  await p.waitForSelector('.summary')
  await snap('results')
  await p.locator('.past .record').first().click()
  await p.locator('.past-body').scrollIntoViewIfNeeded()
  await snap('solution')
  await visit('notebook/mistakes', 'mistakes')
  await visit('practice', null)
  await p.locator('.action-card').nth(1).click()
  await p.waitForSelector('.options')
  await snap('moves')
  await p.keyboard.press('1')
  await click('Check answer')
  await p.waitForSelector('.solution')
  await click('Leave set')
  await click('Discard set')
  await visit('exams', null)
  await p.locator('.exam-cards .btn').nth(1).click()
  await p.waitForSelector('.navigator')
  await snap('test')
  await click('Flag for review')
  await click('Next')
  await click('Submit test')
  await snap('submit')
  await click('Submit now')
  await p.waitForSelector('.summary')
  await snap('examresults')
  await p.locator('.pace-chart').scrollIntoViewIfNeeded()
  await snap('pacechart')
  await visit('progress', null)
  await click('Sessions')
  await snap('sessions')
  await visit('dashboard', 'return')
  if (width === 390) {
    await click('Open menu')
    await snap('drawer')
  }
  // Local screenshot contact sheets for human inspection.
  const montage = await ctx.newPage()
  const w = width === 390 ? 195 : 360,
    h = Math.ceil((w * height) / width),
    cols = width === 390 ? 6 : 4
  for (let start = 0; start < pages.length; start += cols * 3) {
    const slice = pages.slice(start, start + cols * 3)
    await montage.setViewportSize({ width: w * cols, height: Math.ceil(slice.length / cols) * (h + 20) })
    await montage.setContent(
      '<style>body{margin:0;display:grid;grid-template-columns:repeat(' +
        cols +
        ',1fr);background:#333;color:white;font:13px/20px monospace}img{display:block;width:' +
        w +
        'px;height:' +
        h +
        'px}</style>' +
        slice
          .map(
            (n) =>
              '<div>' +
              n +
              '<img src="data:image/png;base64,' +
              readFileSync('.scratch/qa/' + width + '-' + n + '.png', 'base64') +
              '"></div>',
          )
          .join(''),
    )
    await montage.screenshot({ path: '.scratch/qa/' + width + '-sheet' + start + '.png' })
  }
  console.log(width + ' viewport, ' + pages.length + ' captures')
  await ctx.close()
}
try {
  const results = await Promise.allSettled(
    [
      [1440, 900],
      [1280, 600],
      [390, 844],
    ].map(inspect),
  )
  for (const res of results)
    if (res.status === 'rejected') {
      console.error(res.reason)
      process.exitCode = 1
    }
  console.log('Issues:', errors.length, errors.slice(0, 35))
  if (errors.length) process.exitCode = 1
} finally {
  await browser.close()
}
