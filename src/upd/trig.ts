import { M } from '../practice/base'
export const functions = [
  ['sin', 'cos'],
  ['tan', 'sec'],
  ['cot', 'csc'],
]
const power = (x: string, k: number) => (k === 0 ? '' : k === 1 ? x : M`${x}^{${k}}`)
const factor = (fn: string, k: number) => (k ? power('\\' + fn, k) + ' x' : '')
const product = (...terms: string[]) => terms.filter(Boolean).join(M`\,`) || '1'
export function transform(family: number, m: number, n: number) {
  const [a, b] = functions[family]
  const trig = (p: number, q: number) => product(factor(a, p), factor(b, q))
  const integral = M`\int ${trig(m, n)}\,dx`
  const result = (title: string, math: string, why: string) => ({ integral, title, math, why })
  if (!m && !n)
    return result(
      'Both powers vanish',
      'x+C',
      'The integrand is the constant one wherever the factors are defined.',
    )
  if (family === 0) {
    if (m % 2 || n % 2) {
      const sine = m % 2 === 1
      const k = sine ? m : n,
        l = sine ? n : m
      const rest = product(power('u', l), power('(1-u^2)', (k - 1) / 2))
      return result(
        'Keep one ' + (sine ? 'sine' : 'cosine'),
        M`u=${factor(sine ? b : a, 1)}\qquad ${sine ? '-' : ''}\int ${rest}\,du`,
        M`The remaining ${sine ? 'sine' : 'cosine'} power is even. Replace each pair by $1-u^2$. ${sine ? 'The derivative of cosine contributes a minus sign.' : 'The derivative of sine has a positive sign.'}${m % 2 && n % 2 ? ' Both powers are odd, so swapping roles would also work.' : ''}`,
      )
    }
    return result(
      'Halve both powers',
      M`\frac{1}{${2 ** ((m + n) / 2)}}\int ${product(power('(1-\\cos 2x)', m / 2), power('(1+\\cos 2x)', n / 2))}\,dx`,
      'Neither odd factor is available. Use the half-angle identities, expand, then apply the same rules to powers of the double angle.',
    )
  }
  const sign = family === 2 ? '-' : ''
  if (n >= 2 && n % 2 === 0) {
    return result(
      'Keep a squared ' + (family === 1 ? 'secant' : 'cosecant'),
      M`u=${factor(a, 1)}\qquad ${sign}\int ${product(power('u', m), power('(1+u^2)', n / 2 - 1))}\,du`,
      M`Reserve $${factor(b, 2)}\,dx$ for the differential. Each remaining pair contributes $1+u^2$.${m % 2 ? ' The odd first power offers a second route using the other function.' : ''}${sign ? ' Differentiating cotangent introduces a minus sign.' : ''}`,
    )
  }
  if (n && m % 2) {
    return result(
      'Keep one copy of each factor',
      M`u=${factor(b, 1)}\qquad ${sign}\int ${product(power('u', n - 1), power('(u^2-1)', (m - 1) / 2))}\,du`,
      M`The product $${trig(1, 1)}$ supplies the differential${sign ? ' with a minus sign' : ''}. Turn the remaining even power of $${factor(a, 1)}$ into powers of $u^2-1$.`,
    )
  }
  if (!n) {
    if (m === 1)
      return result(
        'Use the logarithmic primitive',
        M`${sign ? '' : '-'}\ln|${factor(family === 1 ? 'cos' : 'sin', 1)}|+C`,
        'Write the quotient in sine and cosine. Its numerator is the derivative of the denominator up to sign.',
      )
    return result(
      'Lower the power by two',
      M`${sign}\frac{${factor(a, m - 1)}}{${m - 1}}\quad -\int ${trig(m - 2, 0)}\,dx`,
      M`Replace one pair with $${factor(b, 2)}-1$. Integrate the squared-factor term by substitution. Repeat on the smaller integral.`,
    )
  }
  if (m > 0)
    return result(
      'Expand into odd powers',
      M`\int ${power('(' + factor(b, 2) + '-1)', m / 2)}\,${factor(b, n)}\,dx`,
      M`Each pair of $${factor(a, 1)}$ contributes a squared $${factor(b, 1)}$ minus one. Expand, then set the first exponent to zero here to see the reduction for each odd power.`,
    )
  if (n === 1) {
    return result(
      'Build a logarithmic derivative',
      family === 1 ? M`\ln|\sec x+\tan x|+C` : M`\ln|\csc x-\cot x|+C`,
      'Differentiate the expression inside the logarithm. Its derivative is itself times the original integrand.',
    )
  }
  return result(
    'Reduce by parts',
    M`${sign}\frac{${trig(1, n - 2)}}{${n - 1}}\quad +\frac{${n - 2}}{${n - 1}}\int ${trig(0, n - 2)}\,dx`,
    M`Integrate $${factor(b, 2)}$ and differentiate $${factor(b, n - 2)}$. Use the square identity and collect the original integral on the left. Repeat until the power is one.`,
  )
}
