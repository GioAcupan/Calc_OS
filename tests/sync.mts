import { chromium, type Page } from 'playwright'
import assert from 'node:assert/strict'
import { createHash, randomBytes } from 'node:crypto'
import { empty, type State, type Attempt } from '../src/state'
import { combine, portable } from '../src/sync/merge'
import { openSave, seal, credentials } from '../src/sync/cipher'
import api from '../api/sync'
import { mkdirSync } from 'node:fs'

const host = 'http://127.0.0.1:4173/'
const root = portable(empty)
const a: Attempt = {
  id: 'parts',
  seed: 3,
  level: 1,
  at: 1,
  ok: false,
  hint: false,
  ms: 8,
  xp: 0,
  answer: '3',
}
const b = { ...a, at: 2, ok: true, xp: 15, answer: '4' }
const before = { ...root, attempts: [a], saved: ['parts'], notes: { sub: 'a' } }
const here = { ...before, saved: [], attempts: [a, b], notes: { sub: 'first' }, grades: { Quiz: '91' } }
const there = {
  ...before,
  read: ['area'],
  saved: ['parts', 'area'],
  notes: { sub: 'second' },
  grades: { Quiz: '96' },
}
const merged = combine(before, here, there, 'cloud')
assert.equal(merged.state.attempts.length, 2)
assert.deepEqual(merged.state.saved, ['area'])
assert.equal(merged.state.grades.Quiz, '96')
assert.deepEqual(merged.conflicts, ['Grade entries'])
assert(merged.state.notes.sub.includes('first') && merged.state.notes.sub.includes('second'))
const code = randomBytes(16).toString('hex')
const { token, key } = await credentials(code)
const payload = await seal(merged.state, key)
assert.deepEqual(await openSave(payload, key), merged.state)
await assert.rejects(openSave(payload, (await credentials('0'.repeat(32))).key))
process.env.CALCOS_SYNC_VERIFIER = createHash('sha256').update(token).digest('hex')
assert.equal((await api.fetch(new Request(host))).status, 401)
assert.equal(
  (await api.fetch(new Request(host, { method: 'PUT', headers: { Authorization: 'Bearer ' + token } })))
    .status,
  428,
)
assert.equal(
  (
    await api.fetch(
      new Request(host, {
        method: 'PUT',
        headers: { Authorization: 'Bearer ' + token, 'X-CalcOS-Version': 'new' },
        body: 'unsealed',
      }),
    )
  ).status,
  400,
)

const browser = await chromium.launch({ headless: true, channel: process.env.PW_CHANNEL || 'chrome' })
let data = '',
  revision = 0,
  stale = false
const errors: string[] = []
mkdirSync('.scratch/qa', { recursive: true })
async function makeDevice(width: number) {
  const ctx = await browser.newContext({
    viewport: { width, height: 850 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce',
  })
  await ctx.route('**/api/sync', async (route) => {
    const req = route.request(),
      v = req.headers()['x-calcos-version']
    const respond = (status: number, body = '') =>
      route.fulfill({ status, body, headers: { 'X-CalcOS-Version': String(revision) } })
    if (req.headers().authorization !== 'Bearer ' + token) return respond(401)
    if (req.method() === 'GET') {
      if (!revision) return respond(404)
      return v === String(revision) ? respond(204) : respond(200, data)
    }
    if (stale) {
      stale = false
      revision++
      return respond(409)
    }
    if (v !== (revision ? String(revision) : 'new')) return respond(409)
    revision++
    data = req.postData()!
    assert(data.startsWith('1.') && !data.includes('private note'))
    return respond(200)
  })
  const p = await ctx.newPage()
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('dialog', (d) => d.accept())
  p.setDefaultTimeout(7000)
  return p
}
const study = (p: Page) => p.evaluate<State>(() => JSON.parse(localStorage.getItem('calcos-v1')!))
const click = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).first().click()
const synced = (p: Page) => p.waitForSelector('.sync-button.current')
const push = async (p: Page) => {
  await p.goto(host + '#/settings')
  await click(p, 'Sync now')
  await synced(p)
}
try {
  const laptop = await makeDevice(1370),
    phone = await makeDevice(390)
  await laptop.goto(host)
  await laptop.fill('#welcome-name', 'Alex')
  await click(laptop, 'Start studying')
  await laptop.goto(host + '#/lesson/parts')
  await laptop.getByLabel('Your notes').fill('private note')
  await click(laptop, 'Mark as read')
  await click(laptop, 'Bookmark lesson')
  await laptop.goto(host + '#/settings')
  await click(laptop, 'Enter sync code')
  await laptop.getByLabel('Private sync code').fill('0'.repeat(32))
  await click(laptop, 'Connect device')
  await click(laptop, 'Connect and sync')
  await laptop.getByText(/Unrecognized sync code/).waitFor()
  assert.equal(revision, 0)
  await click(laptop, 'Cancel')
  await click(laptop, 'Enter sync code')
  await laptop.getByLabel('Private sync code').fill(code)
  await click(laptop, 'Connect device')
  await click(laptop, 'Connect and sync')
  await synced(laptop)
  assert.equal(revision, 1)
  await click(laptop, 'Pair phone')
  await laptop.waitForSelector('.pair-qr svg')
  await laptop.keyboard.press('Escape')
  await laptop.screenshot({ path: '.scratch/qa/sync-laptop.png' })
  await phone.goto(host + '#/connect/' + code)
  await click(phone, 'Connect and sync')
  await synced(phone)
  assert.equal(phone.url(), host + '#/settings')
  assert.equal((await study(phone)).notes.parts, 'private note')
  assert.deepEqual((await study(phone)).read, ['parts'])
  assert.equal((await study(phone)).settings.name, 'Alex')
  assert(!JSON.stringify(await study(phone)).includes(code))
  await phone.locator('.sync-panel').scrollIntoViewIfNeeded()
  await phone.screenshot({ path: '.scratch/qa/sync-phone.png' })
  assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await phone.goto(host + '#/lesson/parts')
  await phone.getByLabel('Your notes').waitFor()
  await phone.context().setOffline(true)
  await phone.getByLabel('Your notes').fill('phone note')
  await click(phone, 'Bookmark lesson')
  await laptop.goto(host + '#/lesson/parts')
  await laptop.getByLabel('Your notes').fill('laptop note')
  stale = true
  await push(laptop)
  assert.equal(stale, false)
  await phone.context().setOffline(false)
  await synced(phone)
  await push(laptop)
  const combined = (await study(laptop)).notes.parts
  assert(combined.includes('phone note') && combined.includes('laptop note'))
  assert.deepEqual((await study(laptop)).saved, [])
  await phone.reload()
  await synced(phone)
  assert.equal((await study(phone)).notes.parts, combined)
  await laptop.goto(host + '#/practice/parts')
  await click(laptop, 'Start practice')
  await laptop.fill('#answer', 'pi/4')
  await push(laptop)
  await push(phone)
  assert.equal((await study(phone)).run?.replies[0], 'pi/4')
  await click(phone, 'Disconnect this device')
  assert.equal(await phone.evaluate(() => localStorage.getItem('calcos-sync-v1')), null)
  assert.equal((await study(phone)).notes.parts, combined)
  const readBack = await openSave(data, key)
  assert.equal(readBack.notes.parts, combined)
  console.log(
    'Encrypted sync, wrong key, offline merge, ETag retry, bookmarks, notes, practice handoff and disconnect passed',
  )
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
