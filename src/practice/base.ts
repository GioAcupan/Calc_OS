import type { Problem } from './answer'
export function rng(seed: number) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffle<T>(list: T[], r: () => number) {
  const shuffled = [...list]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
export const fresh = () => Math.floor(Math.random() * 2147483647)
export const M = String.raw
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
export const frac = (a: number, b: number) => {
  const g = gcd(a, b)
  return Math.abs(b / g) === 1
    ? String(a / b)
    : M`${a / b < 0 ? '-' : ''}\frac{${Math.abs(a / g)}}{${Math.abs(b / g)}}`
}
export const plus = (a: number) => (a < 0 ? String(a) : '+' + a)
export const coef = (a: number) => (a === 1 ? '' : a === -1 ? '-' : String(a))
export const pi = (a: number, b = 1) => (b === 1 ? M`${coef(a)}\pi` : M`${frac(a, b)}\pi`)
export function kit(seed: number) {
  const r = rng(seed)
  const int = (a = 2, b = 8) => a + Math.floor(r() * (b - a + 1))
  const pick = <T>(xs: T[]) => xs[int(0, xs.length - 1)]
  const a = int(),
    b = int(2, 6),
    c = int(1, 5),
    n = int(2, 5),
    k = int(2, 4)
  function q(
    ask: string,
    tex: string,
    key: string | number,
    hint: string,
    why: string,
    result = String(key),
  ): Problem {
    return { ask, tex, key: String(key), hint, why, result }
  }
  function anti(
    tex: string,
    key: string,
    result: string,
    hint: string,
    why: string,
    domain: [number, number] = [-1.8, 1.8],
  ): Problem {
    const samples = Array.from(
      { length: 12 },
      (_, i) => domain[0] + ((i + 0.2 + 0.6 * r()) * (domain[1] - domain[0])) / 12,
    )
    return {
      ...q('Find an antiderivative in x.', M`\int ${tex}\,dx`, key, hint, why, result + '+C'),
      samples,
    }
  }
  function mc(ask: string, tex: string, options: string[], hint: string, why: string): Problem {
    const key = options[0]
    return { ...q(ask, tex, key, hint, why), choices: shuffle(options, r) }
  }
  return { a, b, c, n, k, r, int, pick, q, anti, mc }
}
export type Generator = (g: ReturnType<typeof kit>, level: number) => Problem
