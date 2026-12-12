import { useSyncExternalStore } from 'react'
import { empty, get, key as stateKey, set, saveIssue, subscribe, type State } from '../state'
import { credentials, normalize, openSave, seal } from './cipher'
import { combine, equal, onDevice, portable, type Side } from './merge'

const storage = 'calcos-sync-v1'
type Checkpoint = { code: string; version: string; data: string; checked: number }
type Phase = 'off' | 'waiting' | 'working' | 'current' | 'offline' | 'error' | 'conflict'
type View = { phase: Phase; linked: boolean; checked: number; problem: string; invite: boolean }
function stored(): Checkpoint | null {
  try {
    return JSON.parse(localStorage.getItem(storage) ?? 'null')
  } catch {
    return null
  }
}
let saved = stored(),
  active = saved?.code ?? '',
  pending = '',
  base: State | undefined
let busy = false,
  dirty = false,
  applying = false,
  epoch = 0,
  writesAt = 0,
  scheduled = 0
let decision: { version: string; local: State } | undefined
const listeners = new Set<() => void>()
let view: View = {
  phase: active ? 'waiting' : 'off',
  linked: !!active,
  checked: saved?.checked ?? 0,
  problem: '',
  invite: false,
}
function show(phase: Phase, problem = '') {
  view = { phase, problem, linked: !!active, invite: !!pending, checked: saved?.checked ?? 0 }
  listeners.forEach((f) => f())
}
function watch(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
export const useCloud = () => useSyncExternalStore(watch, () => view)
export const pairingCode = () => active
export const cancelInvite = () => {
  pending = ''
  decision = undefined
  show(active ? 'waiting' : 'off')
  if (active) void syncNow()
}
function checkLink() {
  const match = location.hash.match(/^#\/connect\/(.*)$/)
  if (!match) return
  history.replaceState(null, '', location.pathname + '#/settings')
  const code = normalize(match[1])
  if (!active && !busy) {
    pending = code
    show('off')
  }
}
checkLink()
window.addEventListener('hashchange', checkLink)
export function disconnect() {
  ++epoch
  clearTimeout(scheduled)
  saved = null
  active = pending = ''
  base = decision = undefined
  dirty = busy = false
  writesAt = 0
  localStorage.removeItem(storage)
  show('off')
}
function remember(checkpoint: Checkpoint, state: State) {
  try {
    localStorage.setItem(storage, JSON.stringify(checkpoint))
  } catch {
    throw new Error('Browser storage is full. Export a backup before retrying.')
  }
  saved = checkpoint
  active = checkpoint.code
  base = state
  pending = ''
  decision = undefined
}
async function request(token: string, version?: string, body?: string) {
  const r = await fetch('/api/sync', {
    method: body ? 'PUT' : 'GET',
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    headers: { Authorization: 'Bearer ' + token, ...(version ? { 'X-CalcOS-Version': version } : {}) },
    body,
    keepalive: !!body && body.length < 60000,
    signal: AbortSignal.timeout(25000),
  }).catch(() => {
    throw new Error('Could not reach CalcOS. Your progress is still on this device.')
  })
  if (r.status === 401) throw new Error('Unrecognized sync code. Check the code or scan the QR again.')
  if (r.status === 413) throw new Error('This save is too large to sync. Export a local backup.')
  if (![200, 204, 404, 409].includes(r.status))
    throw new Error(
      'Cloud storage is unavailable. Changes stay on this device until the next successful sync.',
    )
  return r
}
function versionOf(r: Response) {
  const tag = r.headers.get('X-CalcOS-Version')
  if (!tag) throw new Error('Sync is available on the deployed CalcOS site.')
  return tag
}
async function validated(data: string, key: CryptoKey) {
  try {
    return portable(await openSave(data, key))
  } catch {
    throw new Error('This save could not be verified. Both copies are untouched.')
  }
}

export function invite(code: string) {
  if (active || busy) return
  pending = normalize(code)
  if (!pending) pending = 'invalid'
  show('off')
}
export function connect() {
  if (active || busy) return
  return syncNow()
}
export async function syncNow(side?: Side) {
  const code = active || pending
  if (busy || !code || (!side && decision)) return
  if (side && !navigator.onLine) {
    show('conflict', view.problem)
    return
  }
  if (!navigator.onLine) {
    show('offline', 'Reconnect to sync. Changes are saved on this device.')
    return
  }
  busy = true
  const session = epoch
  clearTimeout(scheduled)
  show('working')
  try {
    if (saveIssue) throw new Error('Browser storage is unavailable. Export your progress first.')
    const { token, key } = await credentials(code)
    if (session !== epoch) return
    if (saved && !base) {
      const decoded = await validated(saved.data, key)
      if (session !== epoch) return
      base = decoded
    }
    for (let retry = 0; retry < 3; retry++) {
      let tag = 'new',
        remote: State | undefined,
        cipher = ''
      // On backgrounding, try a conditional save against the last known version first.
      if (document.hidden && dirty && base && saved && retry === 0 && !side) {
        tag = saved.version
        remote = base
        cipher = saved.data
      } else {
        const response = await request(token, saved?.version)
        if (session !== epoch) return
        if (response.status === 204 && base && saved) {
          remote = base
          tag = saved.version
          cipher = saved.data
        } else if (response.status === 200) {
          tag = versionOf(response)
          cipher = await response.text()
          remote = await validated(cipher, key)
        } else if (response.status !== 404 || saved) {
          throw new Error('The linked cloud copy is missing. Your local progress is unchanged.')
        }
      }
      if (session !== epoch) return
      const device = portable(get())
      let next = device
      if (remote) {
        const common = base ?? portable(empty)
        const choice = decision?.version === tag && equal(decision.local, device) ? side : undefined
        const merged = equal(device, common)
          ? { state: remote, conflicts: [] }
          : equal(remote, common)
            ? { state: device, conflicts: [] }
            : combine(common, device, remote, choice)
        if (!choice && merged.conflicts.length) {
          decision = { version: tag, local: device }
          show('conflict', merged.conflicts.join(', '))
          return
        }
        next = merged.state
        if (!base && remote.settings.name)
          next = { ...next, settings: { ...next.settings, name: remote.settings.name } }
        if (!equal(next, device) || !get().settings.welcomed) {
          applying = true
          try {
            set(onDevice(next, get()))
          } finally {
            applying = false
          }
          if (saveIssue) throw new Error('Browser storage is full. Export a backup before retrying.')
        }
        remember({ code, version: tag, data: cipher, checked: Date.now() }, remote)
      }
      if (!remote || !equal(next, remote)) {
        const data = await seal(next, key)
        if (session !== epoch) return
        const response = await request(token, tag, data)
        if (session !== epoch) return
        if (response.status === 409) continue
        if (response.status !== 200) throw new Error('Upload interrupted. Your changes are saved locally.')
        remember({ code, data, version: versionOf(response), checked: Date.now() }, next)
        writesAt = Date.now()
      }
      dirty = !equal(portable(get()), next)
      if (dirty) schedule()
      else show('current')
      return
    }
    throw new Error('The other device is updating. Try syncing again in a moment.')
  } catch (error) {
    if (session === epoch) {
      decision = undefined
      show(
        navigator.onLine ? 'error' : 'offline',
        error instanceof Error ? error.message : 'Sync interrupted. Try again.',
      )
    }
  } finally {
    if (session === epoch) busy = false
  }
}
function schedule() {
  if (!active || decision) return
  dirty = true
  if (!navigator.onLine) {
    show('offline')
    return
  }
  show('waiting')
  clearTimeout(scheduled)
  // Batch keystrokes and answer changes. Manual sync and leaving the tab bypass this delay.
  const delay = Math.max(3200, writesAt + 180000 - Date.now())
  scheduled = window.setTimeout(() => void syncNow(), delay)
}
let previous = get()
subscribe(() => {
  const state = get(),
    changed = state.history !== previous.history || state.read !== previous.read
  previous = state
  if (applying || !active || decision) return
  if (!dirty && base && equal(portable(state), base)) return
  dirty = true
  if (busy) return
  if (changed || document.hidden) void syncNow()
  else schedule()
})
function resume() {
  if (active && !busy && !document.hidden && (dirty || !saved || Date.now() - saved.checked > 1000))
    void syncNow()
}
window.addEventListener('online', resume)
window.addEventListener('offline', () => {
  if (active && !busy && !decision) show('offline')
})
window.addEventListener('focus', resume)
window.addEventListener('pageshow', resume)
document.addEventListener('visibilitychange', () => {
  if (active && (!document.hidden || dirty)) void syncNow()
})
window.addEventListener('storage', (event) => {
  if (event.key === storage && stored()?.code !== active) {
    location.reload()
    return
  }
  if (
    active &&
    event.key === stateKey &&
    event.newValue !== null &&
    localStorage.getItem(stateKey) === event.newValue
  ) {
    applying = true
    try {
      set(JSON.parse(event.newValue))
    } finally {
      applying = false
    }
  }
})
window.setInterval(resume, 180000)
if (active) void syncNow()
