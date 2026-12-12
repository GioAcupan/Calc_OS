import { M, kit } from './base'
import type { Item } from './bank'
export function move({ id, seed }: Item) {
  const { a, b, k, n, mc, pick } = kit(seed)
  const standard = 'Choose the most direct first move.'
  switch (id) {
    case 'anti':
      return mc(
        standard,
        M`\int\frac{x^3+${a}x^2-1}{x}\,dx`,
        ['Divide term by term', 'Expand the cube', 'Square the denominator', 'Integrate only the numerator'],
        'Is the denominator a single factor?',
        M`Division creates $x^2+${a}x-1/x$. The last term contributes a logarithm.`,
      )
    case 'sub':
      return mc(
        'What substitution absorbs the whole differential?',
        M`\int x^{${n - 1}}e^{x^${n}+${b}}\,dx`,
        [M`$u=x^${n}+${b}$`, M`$u=x^{${n + 1}}$`, '$u=e^x$', '$u=1/x$'],
        'Differentiate the exponent.',
        M`The derivative is $${n}x^{${n - 1}}$. It absorbs the polynomial up to a constant.`,
      )
    case 'forms':
      return mc(
        standard,
        M`\int\frac{dx}{x^2+${2 * a}x+${a * a + b * b}}`,
        [
          'Complete the square',
          'Use two distinct real roots',
          'Split the denominator across the sum',
          'Take a direct log',
        ],
        'Check the discriminant.',
        M`The denominator is $(x+${a})^2+${b * b}$, a translated arctangent kernel.`,
      )
    case 'definite':
      return mc(
        'A solution cancels the two halves by oddness. What did it miss?',
        M`\int_{-${a}}^{${a}}\frac{dx}{x^{${2 * n + 1}}}`,
        [
          'Both one-sided limits must exist',
          'The integrand is even',
          'The endpoints coincide',
          'Oddness always suffices',
        ],
        'Inspect the entire interval.',
        M`At zero each one-sided integral diverges. A symmetric principal value does not count as convergence.`,
      )
    case 'parts':
      return mc(
        'Which choice reduces the power of the logarithm?',
        M`\int x^{${n}}\ln^{${b}}x\,dx`,
        [M`$u=\ln^{${b}} x$`, M`$u=x^{${n}}$`, '$u=1$', '$u=x+1$'],
        'Differentiating a log creates a reciprocal.',
        M`With $dv=x^{${n}}dx$, the new primitive combines with $1/x$ to restore the original x-power, while the log exponent falls by one.`,
      )
    case 'powers':
      return mc(
        standard,
        M`\int\sin^{${2 * k}}x\cos^{${2 * b + 1}}x\,dx`,
        [
          'Save one cosine and set u = sin x',
          'Save one sine and discard the rest',
          'Drop the odd factor',
          'Replace cosine squared by 1 + sine squared',
        ],
        'Which exponent is odd?',
        M`The remaining cosine power is even. Write it as $(1-\sin^2x)^{${b}}$ and use the saved cosine as the differential.`,
      )
    case 'roots':
      return mc(
        'Which change turns the radical into a scaled secant on the principal interval?',
        M`\sqrt{x^2+${a * a}}`,
        [M`$x=${a}\tan t$`, M`$x=${a}\sin t$`, M`$x=${a}\sec t$`, M`$x=${a}\cos t$`],
        'Which identity gives a sum of squares?',
        M`Use $1+\tan^2t=\sec^2t$ on $-\pi/2<t<\pi/2$. Here secant is positive.`,
      )
    case 'fractions':
      return mc(
        'How many unknown scalar coefficients in the full decomposition?',
        M`\frac{1}{(x+${a})^{${n}}(x^2+${b})}`,
        [String(n + 2), String(n + 1), String(n), String(n + 3)],
        'Count every power and account for the quadratic numerator.',
        M`The linear factor needs $${n}$ constants and the irreducible quadratic needs two more for $Bx+C$.`,
      )
    case 'improper':
      return mc(
        'Which power controls the tail?',
        M`\int_1^\infty\frac{x^{${n}}+1}{x^{${n + k}}+${a}}\,dx`,
        [M`$x^{-${k}}$`, M`$x^{-${n + k}}$`, M`$x^{${k}}$`, '$1/x$'],
        'Divide the leading monomials.',
        M`The ratio to $1/x^{${k}}$ tends to one. The power is greater than one, so the integral converges.`,
      )
    default:
      return mc(
        'Which substitution makes the new numerator the missing complement?',
        M`\int_0^{\pi/2}\frac{\sin^{${a}}x}{\sin^{${a}}x+\cos^{${a}}x}dx`,
        [M`$x=\pi/2-t$`, '$x=t^2$', '$x=1/t$', M`$x=\pi-t$`],
        'What swaps sine and cosine on this interval?',
        M`Reflect about $\pi/4$ to swap the two terms. Adding the two integrals then gives the integral of one.`,
      )
  }
}
