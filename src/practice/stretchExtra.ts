import { M, frac, pi, type Generator } from './base'
export const stretchExtra: Record<string, Generator> = {
  algebra: ({ a, b, q }) =>
    q(
      'Find the sum of all real solutions.',
      M`\sqrt{x+${a * b + b * b}}=x/${a}`,
      (a / 2) * (a + Math.sqrt(a * a + 4 * a * b + 4 * b * b)),
      'Square only after determining the allowed sign of x.',
      M`The right side must be nonnegative. After squaring, $x^2-${a * a}x-${a * a * (a * b + b * b)}=0$. The negative root is extraneous, so use the positive root from the quadratic formula.`,
      String(a * (a + b)),
    ),
  function: ({ a, b, c, q }) =>
    q(
      M`Let $g=f^{-1}$. Find $g'(${a + b})$.`,
      M`f(x)=${a}x^3+${b}x`,
      1 / (3 * a + b),
      'Solve for the preimage before differentiating.',
      M`Since $f(1)=${a + b}$ and $f'(x)=${3 * a}x^2+${b}>0$, the inverse exists. Differentiate $f(g(y))=y$ and evaluate to obtain $1/f'(1)$.`,
      frac(1, 3 * a + b),
    ),
  trig: ({ a, b, c, q }) =>
    q(
      'Evaluate exactly.',
      M`\cos\left(2\arcsin\frac{${a}}{\sqrt{${a * a + b * b}}}\right)`,
      (b * b - a * a) / (a * a + b * b),
      'Keep the known sine intact.',
      M`Use $\cos(2t)=1-2\sin^2t$. The squared sine is $${a * a}/${a * a + b * b}$. Watch the sign if the inner angle exceeds $\pi/4$.`,
      frac(b * b - a * a, a * a + b * b),
    ),
  diff: ({ a, b, c, q }) =>
    q(
      M`Find $f''(1)$ for $x>0$.`,
      M`f(x)=x^{${a}x}`,
      a * a + a,
      'Differentiate the logarithm, then use the product rule.',
      M`From $\ln f=${a}x\ln x$ obtain $f'=${a}(1+\ln x)f$. At one, $f=1$ and $f'=${a}$. Differentiate the product and add $${a}$ to $${a * a}$.`,
    ),
  limit: ({ a, b, c, q }) =>
    q(
      'Compute the limit.',
      M`\lim_{x\to0}\frac{\sin(${a}x)-${a}x}{x^3}`,
      -(a ** 3) / 6,
      'Differentiate numerator and denominator three times, checking the form each time.',
      M`The quotient remains $0/0$ after the first two differentiations. The third yields $-${a ** 3}\cos(${a}x)/6$, which has a finite limit.`,
      frac(-(a ** 3), 6),
    ),
  area: ({ a, b, k, q }) =>
    q(
      'Find the total area of the two bounded regions.',
      M`y=x^3,\quad y=${a * a}x`,
      a ** 4 / 2,
      'Split at all three intersections.',
      M`The curves meet at $-${a},0,${a}$. Odd symmetry exchanges the lobes. Double $\int_0^{${a}}(${a * a}x-x^3)dx$ to count both positively.`,
      frac(a ** 4, 2),
    ),
  volume: ({ a, b, k, q }) =>
    q(
      M`Rotate the disk about the vertical axis. Find the volume.`,
      M`(x-${a + b})^2+y^2\le ${b * b}`,
      `${2 * (a + b) * b * b}pi^2`,
      'Slice horizontally and subtract the squared radii.',
      M`The radii are $${a + b}\pm\sqrt{${b * b}-y^2}$. Their squared difference is $${4 * (a + b)}\sqrt{${b * b}-y^2}$. The remaining integral from $-${b}$ to $${b}$ is a semicircle area. Multiply by $\pi$ for washers.`,
      M`${2 * (a + b) * b * b}\pi^2`,
    ),
  work: ({ a, b, k, q }) =>
    q(
      M`A cable of length $${a}$ m hangs vertically. Its weight per meter, at depth y meters from the top, is shown below. How much work in joules pulls the whole cable up to the top?`,
      M`w(y)=${b}+${k}y`,
      (3 * b * a * a + 2 * k * a ** 3) / 6,
      'Each slice moves through its own depth.',
      M`A slice weighs $(${b}+${k}y)dy$. Multiply by y and integrate from 0 to $${a}$. The two terms contribute $${b * a * a}/2$ and $${k * a ** 3}/3$.`,
      frac(3 * b * a * a + 2 * k * a ** 3, 6),
    ),
  multiple: ({ a, b, k, q }) =>
    q(
      'Evaluate on the unit cube.',
      M`\iiint_{[0,1]^3} x^{${a}}y^{${b}}z^{${k}}\,dV`,
      1 / ((a + 1) * (b + 1) * (k + 1)),
      'All bounds are constants and the factors separate.',
      M`Multiply the three one-variable integrals. Each gives the reciprocal of one plus its exponent.`,
      frac(1, (a + 1) * (b + 1) * (k + 1)),
    ),
}
