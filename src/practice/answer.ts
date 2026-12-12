// Restricted real expression grammar. The second component carries the derivative
// with respect to x, so a primitive can be checked without finite differences.
type Pair = [number, number]
type Expr = (x: number) => Pair
const funcs: Record<string, [(n: number) => number, (n: number) => number]> = {
  sin: [Math.sin, Math.cos],
  cos: [Math.cos, (n) => -Math.sin(n)],
  asinh: [Math.asinh, (n) => 1 / Math.sqrt(n * n + 1)],
  acosh: [Math.acosh, (n) => 1 / Math.sqrt(n * n - 1)],
  atanh: [Math.atanh, (n) => 1 / (1 - n * n)],
  csc: [(n) => 1 / Math.sin(n), (n) => -1 / (Math.sin(n) * Math.tan(n))],
  cot: [(n) => 1 / Math.tan(n), (n) => -1 / Math.sin(n) ** 2],
  tan: [Math.tan, (n) => 1 / Math.cos(n) ** 2],
  sec: [(n) => 1 / Math.cos(n), (n) => Math.tan(n) / Math.cos(n)],
  abs: [Math.abs, Math.sign],
  sqrt: [Math.sqrt, (n) => 0.5 / Math.sqrt(n)],
  ln: [Math.log, (n) => 1 / n],
  log: [Math.log, (n) => 1 / n],
  exp: [Math.exp, Math.exp],
  asin: [Math.asin, (n) => 1 / Math.sqrt(1 - n * n)],
  acos: [Math.acos, (n) => -1 / Math.sqrt(1 - n * n)],
  atan: [Math.atan, (n) => 1 / (1 + n * n)],
  sinh: [Math.sinh, Math.cosh],
  cosh: [Math.cosh, Math.sinh],
  tanh: [Math.tanh, (n) => 1 / Math.cosh(n) ** 2],
}
export function parse(input: string, variable = false): Expr {
  const normalized = input
    .toLowerCase()
    .replace(/π/g, 'pi')
    .replace(/[–−]/g, '-')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/√/g, 'sqrt')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/arcsinh|arccosh|arctanh|arcsin|arccos|arctan/g, (x) => 'a' + x.slice(3))
    .replace(/\*\*/g, '^')
    .replace(/\|([^|]+)\|/g, 'abs($1)')
    .trim()
  if (!normalized || normalized.length > 240) throw Error('Enter a shorter expression.')
  const tokens = normalized.match(/\d*\.?\d+|[a-z]+|[^\s]/g) ?? []
  let i = 0
  function atom(): Expr {
    const t = tokens[i++]
    if (!t) throw Error('Complete the expression.')
    if (t === '(') {
      const inner = sum()
      if (tokens[i++] !== ')') throw Error('Check the parentheses.')
      return inner
    }
    if (t === 'x' && variable) return (x) => [x, 1]
    if (t === 'c' && variable) return () => [0, 0]
    if (t === 'pi' || t === 'e' || !isNaN(+t)) {
      const v = t === 'pi' ? Math.PI : t === 'e' ? Math.E : +t
      return () => [v, 0]
    }
    if (Object.hasOwn(funcs, t)) {
      if (tokens[i] !== '(') throw Error('Use parentheses, like ' + t + '(2).')
      const inner = atom(),
        [f, df] = funcs[t]
      return (x) => {
        const [a, b] = inner(x)
        return [f(a), b === 0 ? 0 : df(a) * b]
      }
    }
    throw Error('Check “' + t + '”. Try ' + (variable ? 'x^2/2 + C.' : 'sqrt(2) or pi/4.'))
  }
  function power(): Expr {
    if (tokens[i] === '-') {
      i++
      const f = power()
      return (x) => {
        const [a, b] = f(x)
        return [-a, -b]
      }
    }
    if (tokens[i] === '+') {
      i++
      return power()
    }
    const base = atom()
    if (tokens[i] !== '^') return base
    i++
    const exp = power()
    return (x) => {
      const [a, b] = base(x),
        [p, q] = exp(x),
        value = a ** p
      return [
        value,
        q === 0 ? (b === 0 || p === 0 ? 0 : p * a ** (p - 1) * b) : value * (q * Math.log(a) + (p * b) / a),
      ]
    }
  }
  function product(): Expr {
    let left = power()
    while (i < tokens.length) {
      const op = tokens[i]
      if (op === '*' || op === '/') i++
      else if (!/^[a-z(]/.test(op) && !(tokens[i - 1] === ')' && /^\d/.test(op))) break
      const l: Expr = left,
        r = power()
      left = (x) => {
        const [a, b] = l(x),
          [c, d] = r(x)
        return op === '/' ? [a / c, (b * c - a * d) / (c * c)] : [a * c, b * c + a * d]
      }
    }
    return left
  }
  function sum(): Expr {
    let left = product()
    while (tokens[i] === '+' || tokens[i] === '-') {
      const sign = tokens[i++] === '+' ? 1 : -1,
        l: Expr = left,
        r = product()
      left = (x) => {
        const [a, b] = l(x),
          [c, d] = r(x)
        return [a + sign * c, b + sign * d]
      }
    }
    return left
  }
  const value = sum()
  if (i !== tokens.length) throw Error('Check parentheses and operators.')
  return value
}

export type Problem = {
  ask: string
  tex: string
  hint: string
  why: string
  key: string
  result: string
  choices?: string[]
  samples?: number[]
  gates?: import('./method').Gate[]
}
export type Check = { ok: boolean; error?: string; witness?: string }
const show = (n: number) => Number(n.toPrecision(6))
export function grade(q: Problem, raw: string): Check {
  if (!raw.trim()) return { ok: false, error: 'Write an answer first.' }
  if (q.choices) return { ok: raw === q.key }
  try {
    const answer = parse(raw, !!q.samples),
      reference = parse(q.key, !!q.samples)
    if (q.samples) {
      for (const x of q.samples) {
        const [y, dy] = answer(x),
          target = reference(x)[1]
        if (!Number.isFinite(y) || !Number.isFinite(dy))
          return {
            ok: false,
            witness: 'Your expression is undefined near x = ' + show(x) + '. Check the domain.',
          }
        if (!Number.isFinite(target) || Math.abs(dy - target) > 1e-7 * Math.max(1, Math.abs(target)))
          return {
            ok: false,
            witness:
              'At x = ' +
              show(x) +
              ', your derivative is ' +
              show(dy) +
              '. The integrand is ' +
              show(target) +
              '.',
          }
      }
      return {
        ok: true,
        witness: /[+-]\s*c\s*$/i.test(raw)
          ? 'The derivatives agree at all sampled points.'
          : 'Your derivative checks out. Include + C for the full family on an exam.',
      }
    }
    const v = answer(0)[0],
      target = reference(0)[0]
    if (!Number.isFinite(v))
      return { ok: false, error: 'Expected a finite real value. Check the domain and parentheses.' }
    return {
      ok:
        Number.isFinite(target) &&
        Math.abs(v - target) <= Math.min(0.000051, Math.max(1e-9, Math.abs(target) * 0.00005)),
    }
  } catch (error) {
    return { ok: false, error: (error as Error).message }
  }
}
