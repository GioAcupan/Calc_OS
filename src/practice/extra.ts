import { M, frac, pi, type Generator } from './base'
export const extra: Record<string, Generator> = {
  algebra: ({ a, b, c, n, k, q }, l) => {
    if (!l)
      return q(
        'Find the larger root.',
        M`x^2-${a + b}x+${a * b}=0`,
        Math.max(a, b),
        'Look for a factor pair whose sum is the middle coefficient in magnitude.',
        M`The factorization is $(x-${a})(x-${b})$. Compare the two roots.`,
      )
    if (l === 1)
      return q(
        'Find the minimum value over the real line.',
        M`x^2-${2 * a}x+${a * a + c}`,
        c,
        'Complete the square.',
        M`The expression is $(x-${a})^2+${c}$. Set the square to zero.`,
      )
    return q(
      'Evaluate by rationalizing.',
      M`\lim_{x\to ${a}}\frac{\sqrt{${b}x+${n * n + b * k}}-\sqrt{${b * a + n * n + b * k}}}{x-${a}}`,
      `${b}/(2sqrt(${b * a + n * n + b * k}))`,
      'Multiply by the conjugate.',
      M`The new numerator is $${b}(x-${a})$. Cancel and evaluate the sum of the equal roots below.`,
      M`\frac{${b}}{2\sqrt{${b * a + n * n + b * k}}}`,
    )
  },
  function: ({ a, b, n, c, q }, l) => {
    if (!l)
      return q(
        M`Find $f(g(${n}))$.`,
        M`f(x)=x^2-${a},\quad g(x)=${b}x+1`,
        (b * n + 1) ** 2 - a,
        'Start with the inner function.',
        M`First $g(${n})=${b * n + 1}$. Square this number and subtract $${a}$.`,
      )
    if (l === 1)
      return q(
        M`Find $f^{-1}(\ln ${a})$.`,
        M`f(x)=\ln(${b}x+${c})`,
        (a - c) / b,
        'Exponentiate the given output.',
        M`Solve $${b}x+${c}=${a}$. This satisfies the positive argument condition.`,
        frac(a - c, b),
      )
    return q(
      'Find the real solution.',
      M`\ln(x-${a})+\ln(x+${a})=\ln ${2 * a * b + b * b}`,
      a + b,
      'Combine the logs and check the domain before keeping either sign.',
      M`The arguments require $x>${a}$. Exponentiation gives $x^2-${a * a}=${2 * a * b + b * b}$. Only the positive root survives.`,
    )
  },
  trig: ({ a, b, n, k, q, pick }, l) => {
    if (!l) {
      const m = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11])
      return q(
        'Evaluate in radians.',
        M`${2 * a}\sin\frac{${m}\pi}{6}`,
        `${2 * a}sin(${m}pi/6)`,
        'Find a reference angle, then choose the sign.',
        M`The angle lies in the ${m < 6 ? 'upper' : 'lower'} half. Its reference sine has magnitude $${m % 3 === 0 ? '1' : m % 2 ? '1/2' : M`\sqrt3/2`}$. Scale by $${2 * a}$.`,
        M`${m > 6 ? '-' : ''}${m % 3 === 0 ? 2 * a : m % 2 ? a : M`${a}\sqrt3`}`,
      )
    }
    if (l === 1)
      return q(
        'Evaluate exactly.',
        M`\cos\left(2\arctan\frac{${a}}{${b}}\right)`,
        (b * b - a * a) / (b * b + a * a),
        'Use the double angle formula divided through by cosine squared.',
        M`Write $\cos(2t)=(1-\tan^2t)/(1+\tan^2t)$. Clear denominator $${b * b}$.`,
        frac(b * b - a * a, b * b + a * a),
      )
    return q(
      'Evaluate exactly.',
      M`\sin\left(\arctan ${n}+\arctan ${k}\right)`,
      `${n + k}/sqrt(${(1 + n * n) * (1 + k * k)})`,
      'Build two right triangles with unit adjacent sides.',
      M`Use the sine sum formula. The hypotenuses multiply to $\sqrt{${(1 + n * n) * (1 + k * k)}}$. The two numerator products add to $${n + k}$.`,
      M`\frac{${n + k}}{\sqrt{${(1 + n * n) * (1 + k * k)}}}`,
    )
  },
  diff: ({ a, b, n, c, q }, l) => {
    if (!l)
      return q(
        M`Find $f'(${c})$.`,
        M`f=${a}x^{${n}}-${b}x`,
        a * n * c ** (n - 1) - b,
        'Apply the power rule before substituting.',
        M`$f'=${a * n}x^{${n - 1}}-${b}$. Evaluate at $${c}$.`,
      )
    if (l === 1)
      return q(
        M`Find $dy/dx$ at $(${a},${b})$.`,
        M`x^2+${n}y^2=${a * a + n * b * b}`,
        -a / (n * b),
        'Apply the chain rule to the y term.',
        M`$2x+${2 * n}yy'=0$, so $y'=-x/(${n}y)$.`,
        frac(-a, n * b),
      )
    return q(
      M`Evaluate $f''(0)$.`,
      M`f(x)=e^{${a}x}\cos(${b}x)`,
      a * a - b * b,
      'Use the product rule twice.',
      M`The middle term $-${2 * a * b}e^{${a}x}\sin(${b}x)$ vanishes. The remaining coefficients of $e^{${a}x}\cos(${b}x)$ are $${a * a}$ and $-${b * b}$.`,
    )
  },
  limit: ({ a, b, n, c, q }, l) => {
    if (l === 2) a = Math.min(a, 5)
    if (!l)
      return q(
        'Evaluate.',
        M`\lim_{x\to0}\frac{\sin(${a}x)}{${b}x}`,
        a / b,
        'Make the small angle appear in both numerator and denominator.',
        M`Multiply the standard sine limit by $${a}/${b}$.`,
        frac(a, b),
      )
    if (l === 1)
      return q(
        'Evaluate.',
        M`\lim_{x\to0}\frac{1-\cos(${a}x)}{${b}x^2}`,
        (a * a) / (2 * b),
        'Use a half-angle or apply L’Hôpital twice.',
        M`Differentiating top and bottom yields $${a}\sin(${a}x)/(${2 * b}x)$. The sine limit contributes another factor of $${a}$.`,
        frac(a * a, 2 * b),
      )
    return q(
      'Evaluate.',
      M`\lim_{x\to0}(1+${a}x)^{${n}/x}`,
      `exp(${a * n})`,
      'Take the logarithm of the variable power.',
      M`The log limit becomes $${n}\lim_{x\to0}\ln(1+${a}x)/x=${n * a}$. Exponentiate to return to the original expression.`,
      M`e^{${n * a}}`,
    )
  },
  area: ({ a, b, c, n, q }, l) => {
    if (!l)
      return q(
        'Find the enclosed area.',
        M`y=${a}x,\quad y=x^2`,
        a ** 3 / 6,
        'Find both intersections before integrating.',
        M`The line is higher between $0$ and $${a}$. Integrate $${a}x-x^2$ over this interval.`,
        frac(a ** 3, 6),
      )
    if (l === 1)
      return q(
        'Find the area enclosed between the two curves.',
        M`x=y^2,\quad x=${a * a}+${2 * b}y-${b * b}`,
        (4 * a ** 3) / 3,
        'Complete the square in the horizontal width.',
        M`Right minus left is $${a * a}-(y-${b})^2$. Shift by $${b}$ and integrate from $-${a}$ to $${a}$.`,
        frac(4 * a ** 3, 3),
      )
    return q(
      'Find the area in the first quadrant under this loop.',
      M`y^2=x^2(${a * a}-x^2)^{${2 * c - 1}}`,
      a ** (2 * c + 1) / (2 * c + 1),
      'Take the positive root and substitute the quadratic.',
      M`On $[0,${a}]$ the branch is $x(${a * a}-x^2)^{${2 * c - 1}/2}$. Put $u=${a * a}-x^2$ to obtain $\tfrac12\int_0^{${a * a}} u^{${2 * c - 1}/2}du$.`,
      frac(a ** (2 * c + 1), 2 * c + 1),
    )
  },
  volume: ({ a, b, n, k, q }, l) => {
    if (!l)
      return q(
        'Rotate about x. Find the volume.',
        M`0\le y\le ${a}x^{${n}},\quad 0\le x\le1`,
        `${a * a}pi/${2 * n + 1}`,
        'Use a disk radius at each x.',
        M`The cross section has area $${a * a}\pi x^{${2 * n}}$. Integrate over the unit interval.`,
        pi(a * a, 2 * n + 1),
      )
    if (l === 1)
      return q(
        'Rotate about y. Find the volume.',
        M`x^{${n}}\le y\le x,\quad 0\le x\le1`,
        `2pi*(1/3-1/${n + 2})`,
        'Use shells of radius x.',
        M`Integrate $2\pi x(x-x^{${n}})$ from zero to one. This gives $2\pi(1/3-1/${n + 2})$.`,
        pi(2 * (n - 1), 3 * (n + 2)),
      )
    return q(
      M`Rotate around $x=-${k}$. Find the volume.`,
      M`0\le y\le ${a}x-x^2,\quad 0\le x\le ${a}`,
      `pi*${a ** 3 * (a + 2 * k)}/6`,
      'The shell radius is shifted but its height stays unchanged.',
      M`Integrate $2\pi(x+${k})(${a}x-x^2)$ from zero to $${a}$. The two moments before scaling are $${a}^4/12$ and $${k}\cdot ${a}^3/6$.`,
      pi(a ** 3 * (a + 2 * k), 6),
    )
  },
  work: ({ a, b, n, c, k, q }, l) => {
    if (!l)
      return q(
        M`Force in N acts from $x=0$ to $x=${b}$ m. Find work in J.`,
        M`F(x)=${2 * a}x+${c}`,
        a * b * b + c * b,
        'Integrate the force over position.',
        M`Use the primitive $${a}x^2+${c}x$ between the given endpoints.`,
      )
    if (l === 1)
      return q(
        'A spring has the following force law in SI units. Find work in J to extend it from 2 cm to 10 cm.',
        M`F(x)=${100 * a}x`,
        0.48 * a,
        'Convert both extensions to meters.',
        M`Use $\tfrac12(${100 * a})(0.1^2-0.02^2)$. The lower extension is already present.`,
        frac(48 * a, 100),
      )
    return q(
      M`A full cylindrical tank of height $${n}$ m and radius $${k}$ m drains through a pump at its top. Find ideal work in J.`,
      M`\text{Weight density }=${a * 1000}\ \mathrm{N/m^3}`,
      `${a * 500 * k * k * n * n}pi`,
      'A layer at depth y travels y meters.',
      M`Each meter of depth weighs $${1000 * a * k * k}\pi$ N. Integrate this times depth from zero to $${n}$.`,
      pi(500 * a * k * k * n * n),
    )
  },
  multiple: ({ a, b, n, c, k, q }, l) => {
    if (!l)
      return q(
        'Evaluate the iterated integral.',
        M`\int_0^1\int_0^{${a}} ${b}xy\,dy\,dx`,
        (b * a * a) / 4,
        'Hold x fixed on the inner step.',
        M`The inner integral gives $${b * a * a}x/2$. Integrating in x supplies one more factor of $1/2$.`,
        frac(b * a * a, 4),
      )
    if (l === 1)
      return q(
        'Evaluate by changing order.',
        M`\int_0^1\int_x^1 e^{${k}y^2}\,dy\,dx`,
        `(exp(${k})-1)/${2 * k}`,
        'What x-interval is allowed for a fixed y?',
        M`Integrate in x from zero to y to gain the missing factor $y$. Then $\int_0^1 ye^{${k}y^2}dy=(e^{${k}}-1)/${2 * k}$.`,
        M`\frac{e^{${k}}-1}{${2 * k}}`,
      )
    return q(
      M`Evaluate on $D$ given by $x^2+y^2\le ${b * b}$.`,
      M`\iint_D(x^2+y^2)^{${n}}\,dA`,
      `pi*${b ** (2 * n + 2)}/${n + 1}`,
      'Convert to polar with the area factor.',
      M`Integrate $r^{${2 * n + 1}}$ from zero to $${b}$ and multiply by $2\pi$. The odd exponent includes the Jacobian.`,
      pi(b ** (2 * n + 2), n + 1),
    )
  },
}
