import { M, frac } from '../practice/base'
import type { PairFactory } from './pair'
const classes = ['Absolute convergence', 'Conditional convergence', 'Divergence']
const verdict = (i: number) => [classes[i], ...classes.filter((_, j) => i !== j)]

export const questions: Record<string, PairFactory> = {
  sequences: ({ a, b, q }) => {
    const f = M`a_n=\frac{${a}n+(-1)^n${b}}{n},\quad n\ge1`
    return [
      q(
        'Find the limit L.',
        f,
        a,
        'Bound the oscillating part above and below.',
        M`Divide by $n$. The error has magnitude $${b}/n$, trapped between zero and a quantity tending to zero. The constant $${a}$ remains.`,
      ),
      q(
        M`Find the least positive integer $N$ with $|a_n-L|<1/${a}$ for every $n\ge N$.`,
        f,
        a * b + 1,
        'Pay attention to strict versus non-strict inequalities.',
        M`We need $${b}/n<1/${a}$, so $n>${a * b}$. The equality case lies on the boundary and fails.`,
      ),
    ]
  },
  sums: ({ a, b, q }) => {
    const f = M`S_n=\sum_{j=1}^n a_j=\frac{${a}n}{n+${b}}`
    return [
      q(
        'Find the term $a_2$.',
        f,
        (a * b) / ((b + 1) * (b + 2)),
        'Take a difference of totals.',
        M`Subtract $S_1=${a}/${b + 1}$ from $S_2=${2 * a}/${b + 2}$. The numerator after combining is $${a * b}$.`,
        frac(a * b, (b + 1) * (b + 2)),
      ),
      q(
        M`Find $\sum_{j=${a + 1}}^\infty a_j$.`,
        f,
        (a * b) / (a + b),
        'Subtract the last excluded partial sum from the limiting total.',
        M`The total tends to $${a}$. Subtract $S_{${a}}=${a * a}/${a + b}$ to leave only the requested tail.`,
        frac(a * b, a + b),
      ),
    ]
  },
  comparison: ({ a, b, int, q, mc }) => {
    const k = int(1, 4),
      f = M`\sum_{n=2}^\infty\frac{${a}}{n(\ln n)^{${frac(k, 2)}}+${b}}`
    return [
      q(
        M`Let $u_n$ be the summand and $v_n=1/[n(\ln n)^{${frac(k, 2)}}]$. Find $\lim u_n/v_n$.`,
        f,
        a,
        'Divide out the growing part of the denominator.',
        M`The fixed $${b}$ divided by $n(\ln n)^{${frac(k, 2)}}$ tends to zero. The remaining ratio tends to $${a}$.`,
      ),
      mc(
        'Classify the positive series.',
        f,
        k > 2 ? ['Converges', 'Diverges'] : ['Diverges', 'Converges'],
        'Use an integral comparison with a logarithmic substitution.',
        M`The positive finite ratio transfers the verdict. In the comparison integral $u=\ln x$ leaves $u^{-${frac(k, 2)}}$. This tail converges exactly when the exponent on the denominator exceeds one. Here it is $${frac(k, 2)}$.`,
      ),
    ]
  },
  alternating: ({ a, b, q, mc, pick }) => {
    const k = pick([1, 2]),
      f = M`\sum_{n=1}^\infty(-1)^{n+1}\frac{${a}}{n^{${k}}}`
    return [
      mc(
        'Which verdict holds?',
        f,
        verdict(k === 1 ? 1 : 0),
        'Test the magnitudes on their own.',
        M`The magnitudes decrease to zero. ${k === 1 ? 'Removing signs leaves a divergent harmonic multiple.' : 'Even the magnitudes sum to a finite value by the square-reciprocal test.'}`,
      ),
      q(
        M`What is the least positive $N$ for which the next-term bound guarantees error at most $${frac(a, (a + b) ** k)}$?`,
        f,
        a + b - 1,
        'The first neglected term has index N + 1.',
        M`Solve $${a}/(N+1)^{${k}}\le ${a}/${(a + b) ** k}$. The first admissible omitted index is $${a + b}$.`,
      ),
    ]
  },
  'absolute-series': ({ a, q, mc, pick }) => {
    const k = pick([2, 3, 5, 6, 7]),
      f = M`\sum_{n=1}^\infty(-1)^n\frac{(2n)!}{${k}^n(n!)^2}`
    const h = M`\sum_{n=1}^\infty\left(\frac{${a}n}{${k}n+1}\right)^n`
    return [
      q(
        'Find the limit in the absolute ratio test.',
        f,
        4 / k,
        'Cancel the factorials before taking limits.',
        M`The simplified quotient is $(2n+2)(2n+1)/[${k}(n+1)^2]$. Leading coefficients give $4/${k}$, so this series ${k > 4 ? 'converges absolutely' : 'diverges'}.`,
        frac(4, k),
      ),
      mc(
        'Switch to this new series. Choose its verdict.',
        h,
        verdict(a < k ? 0 : 2),
        'Use the root test. If its limit is one, check whether the terms vanish.',
        M`The root limit is $${a}/${k}$. ${a === k ? M`At equality the terms themselves approach $e^{-1/${a}}$, so they fail the zero test.` : a < k ? 'The tail is dominated by a geometric series.' : 'The terms eventually exceed one.'}`,
      ),
    ]
  },
  intervals: ({ a, b, q, mc, pick }) => {
    const flip = pick([true, false]),
      power = pick([1, 2]),
      f = M`\sum_{n=1}^\infty\frac{(${flip ? a + '-x' : 'x-' + a})^n}{${b}^n n^{${power}}}`
    const l = a - b,
      r = a + b,
      options = [M`$[${l},${r}]$`, M`$(${l},${r}]$`, M`$[${l},${r})$`, M`$(${l},${r})$`]
    const i = power === 2 ? 0 : flip ? 1 : 2
    return [
      q(
        'Find the radius of convergence.',
        f,
        b,
        'Isolate the absolute geometric factor.',
        M`The magnitude ratio tends to $|x-${a}|/${b}$, so the distance from center $${a}$ must be less than $${b}$ for the ratio test to prove convergence.`,
      ),
      mc(
        'Which interval includes exactly the convergent inputs?',
        f,
        [options[i], ...options.filter((_, j) => i !== j)],
        'Evaluate the base at both endpoints before testing the signs.',
        M`The left base equals $${flip ? 1 : -1}$, the right $${flip ? -1 : 1}$. ${power === 2 ? 'The magnitudes are square reciprocals at both ends.' : 'Only the negative base supplies alternating harmonic cancellation. The positive base leaves the divergent harmonic series.'}`,
      ),
    ]
  },
  expansions: ({ a, n, q }) => {
    const f = M`f(x)=\frac{1}{1+${a}x^2}`,
      sign = (-a) ** n
    return [
      q(
        M`Find the coefficient of $x^{${2 * n}}$ about zero.`,
        f,
        sign,
        'What takes the role of the geometric ratio?',
        M`Inside $|x|<1/\sqrt{${a}}$, use powers of $-${a}x^2$. Index $${n}$ gives the requested power.`,
      ),
      q(
        M`Find the coefficient of $x^{${2 * n + 1}}$ in $F(x)=\int_0^x f(t)\,dt$.`,
        f,
        sign / (2 * n + 1),
        'Integrate the term of one lower degree.',
        M`The exponent increases from $${2 * n}$ to $${2 * n + 1}$, and its old coefficient $${sign}$ is divided by that new exponent. The radius is unchanged.`,
        frac(sign, 2 * n + 1),
      ),
    ]
  },
  taylor: ({ b, n, q }) => {
    const f = M`f(x)=x^2e^{${b}x}`,
      fac = [1, 1, 2, 6, 24, 120][n]
    return [
      q(
        M`Find the Maclaurin coefficient of $x^{${n + 2}}$.`,
        f,
        b ** n / fac,
        'Let the leading square supply two powers.',
        M`Use the exponential term of degree $${n}$. Its coefficient is $${b}^{${n}}/${n}!$.`,
        frac(b ** n, fac),
      ),
      q(
        M`Find $f^{(${n + 2})}(0)$.`,
        f,
        (n + 2) * (n + 1) * b ** n,
        'Now undo the factorial of the full degree.',
        M`Multiply the coefficient by $${n + 2}!$. The factorial quotient reduces to $${n + 2}\cdot ${n + 1}$, leaving the factor $${b}^{${n}}$.`,
      ),
    ]
  },
  error: ({ a, b, q }) => {
    const f = M`f(x)=\ln(1+${a}x),\quad x=\frac{1}{${a * b}}`
    return [
      q(
        'Evaluate the degree-two Maclaurin polynomial at the indicated x.',
        f,
        (2 * b - 1) / (2 * b * b),
        'Apply the logarithm expansion to the entire inner increment.',
        M`The increment is $1/${b}$. The first two terms of $\ln(1+u)$ give $u-u^2/2$.`,
        frac(2 * b - 1, 2 * b * b),
      ),
      q(
        'Give the next-term upper bound for the absolute error of this approximation.',
        f,
        1 / (3 * b ** 3),
        'The third coefficient of the logarithm expansion is one third.',
        M`At $u=1/${b}$ the magnitudes decrease to zero. The next term is positive, so the true value is above the polynomial by at most $u^3/3$.`,
        frac(1, 3 * b ** 3),
      ),
    ]
  },
  frame: ({ a, b, q }) => {
    const f = M`r(t)=(${a}\cos t,${a}\sin t,${b}t)`
    return [
      q(
        'Find the z-component of the unit binormal at zero.',
        f,
        M`${a}/sqrt(${a * a + b * b})`,
        'Cross velocity with acceleration, in that order.',
        M`The cross product at zero is $${a}(0,-${b},${a})$. Normalizing removes the outer factor and divides by $\sqrt{${a * a + b * b}}$.`,
        M`\frac{${a}}{\sqrt{${a * a + b * b}}}`,
      ),
      q(
        M`The osculating plane at zero contains $(0,${a},z)$. Find $z$.`,
        f,
        b,
        'Use the binormal as a plane normal through the initial point.',
        M`An equation is $-${b}y+${a}z=0$. Substitution of $y=${a}$ yields $z=${b}$.`,
      ),
    ]
  },
  slices: ({ a, q, pick }) => {
    const leg = pick([false, true]),
      f = M`x^2+y^2\le ${a * a}`
    const prompt = M`Right isosceles sections perpendicular to the x-axis use the base chord as ${leg ? 'a leg' : 'the hypotenuse'}.`
    const k = leg ? 2 : 1
    return [
      q(
        prompt + ' Find the central section area.',
        f,
        k * a * a,
        'The central chord is the full diameter.',
        M`The area is the squared chord divided by $${leg ? 2 : 4}$. The central chord is $${2 * a}$.`,
      ),
      q(
        prompt + ' Compute the volume.',
        f,
        (4 * k * a ** 3) / 3,
        'Express the squared chord as four times the squared half-width.',
        M`At coordinate $x$ the area is $${leg ? '2' : ''}(${a * a}-x^2)$. Integrate from $-${a}$ to $${a}$ using even symmetry.`,
        frac(4 * k * a ** 3, 3),
      ),
    ]
  },
  average: ({ a, b, q }) => {
    const f = M`f(x)=${a}x^2+${b},\quad 0\le x\le ${b}`
    return [
      q(
        'Find the integral average.',
        f,
        (a * b * b) / 3 + b,
        'Divide the integral by the interval width.',
        M`The quadratic contributes $${a}(${b})^2/3$ and the constant contributes its own value.`,
        frac(a * b * b + 3 * b, 3),
      ),
      q(
        'Find the point c in this interval where the function equals its average.',
        f,
        M`${b}/sqrt(3)`,
        'Cancel the constant before solving.',
        M`The equation reduces to $c^2=${b * b}/3$. Only its positive root belongs to the interval.`,
        M`\frac{${b}}{\sqrt3}`,
      ),
    ]
  },
}
