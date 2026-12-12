import { type State } from '../state'
const encoder = new TextEncoder()
export const normalize = (code: string) => code.toLowerCase().replace(/[\s-]/g, '')
const digest = (value: string) => crypto.subtle.digest('SHA-256', encoder.encode(value))
export function formatCode(code: string) {
  return code.match(/.{1,4}/g)?.join('-') ?? ''
}
export async function credentials(code: string) {
  if (!/^[0-9a-f]{32}$/.test(code)) throw new Error('Check the 32 characters of your sync code.')
  if (!globalThis.crypto?.subtle || !globalThis.CompressionStream)
    throw new Error('Open the HTTPS site in a current browser to sync.')
  const token = Array.from(new Uint8Array(await digest('calcos:access:' + code)), (v) =>
    v.toString(16).padStart(2, '0'),
  ).join('')
  const key = await crypto.subtle.importKey('raw', await digest('calcos:encrypt:' + code), 'AES-GCM', false, [
    'encrypt',
    'decrypt',
  ])
  return { token, key }
}
export async function seal(state: State, key: CryptoKey) {
  const compressed = await new Response(
    new Blob([JSON.stringify(state)]).stream().pipeThrough(new CompressionStream('gzip')),
  ).arrayBuffer()
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const result = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, compressed))
  let data = String.fromCharCode(...iv)
  for (let i = 0; i < result.length; i += 16384) data += String.fromCharCode(...result.subarray(i, i + 16384))
  return '1.' + btoa(data)
}
export async function openSave(cipher: string, key: CryptoKey): Promise<State> {
  if (!cipher.startsWith('1.')) throw new Error('Unknown save format')
  const raw = Uint8Array.from(atob(cipher.slice(2)), (v) => v.charCodeAt(0))
  const compressed = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: raw.subarray(0, 12) },
    key,
    raw.subarray(12),
  )
  const text = await new Response(
    new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip')),
  ).text()
  const { restore } = await import('../backup')
  return restore(text)
}
