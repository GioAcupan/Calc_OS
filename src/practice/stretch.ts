import { M, frac, pi, plus, type Generator } from './base'
// Each stretch problem combines two techniques. Its hint identifies a useful invariant.
export const stretch: Record<string, Generator> = {
  anti: ({ a, b, k, q }) =>
    q(
      M`On $x>0$, $F(1)=${a}$. Compute $F(${k * k})$.`,
      M`F'(x)=\frac{(\sqrt x+${b})^2}{x^{3/2}}`,
      `${a}+${2 * (k - 1)}+${4 * b}ln(${k})+${2 * b * b}*(1-1/${k})`,
      'Expand the square and look for three distinct power rules.',
      M`The terms are $x^{-1/2}+${2 * b}/x+${b * b}x^{-3/2}$. A primitive is $2\sqrt x+${2 * b}\ln x-${2 * b * b}/\sqrt x$. Take its change from 1 to $${k * k}$ and add $${a}$.`,
      M`${frac((a + 2 * (k - 1)) * k + 2 * b * b * (k - 1), k)}+${4 * b}\ln ${k}`,
    ),
  sub: ({ a, b, n, q }) =>
    q(
      'Evaluate on the real domain.',
      M`\int_0^1\frac{${n * a}x^{${n - 1}}}{(1+x^{${n}})\sqrt{${b}+\ln(1+x^{${n}})}}\,dx`,
      `${2 * a}*(sqrt(${b}+ln(2))-sqrt(${b}))`,
      'Differentiate the entire radicand, one layer at a time.',
      M`The differential of $u=${b}+\ln(1+x^{${n}})$ captures all but $${a}$ and the root. The new bounds are $${b}$ and $${b}+\ln2$. Use $2(${a})\sqrt u$.`,
      M`${2 * a}(\sqrt{${b}+\ln2}-\sqrt{${b}})`,
    ),
  forms: ({ a, b, n, q }) =>
    q(
      'Evaluate the definite integral.',
      M`\int_0^{${a}}\frac{${2 * b}x+${n * a}}{x^2+${a * a}}\,dx`,
      `${b}ln(2)+${n}pi/4`,
      'Separate the odd and constant parts of the numerator.',
      M`The derivative part yields $${b}\ln((${2 * a * a})/${a * a})$. The other part gives $${n}\arctan(x/${a})$ across the bounds. Both pieces simplify without the scale factor.`,
      M`${b}\ln2+${pi(n, 4)}`,
    ),
  definite: ({ a, b, k, q }) =>
    q(
      M`Compute $H''(0)$.`,
      M`H(x)=\int_{1+${b}x}^{e^{${k}x}}\ln(${a}t)\,dt`,
      `${k * k}*(1+ln(${a}))-${b * b}`,
      'Apply the moving-bound rule twice. Keep the derivative of the upper speed.',
      M`The first derivative is $${k}e^{${k}x}(\ln ${a}+${k}x)-${b}\ln(${a}(1+${b}x))$. Differentiate and set $x=0$. The upper term contributes $${k * k}(1+\ln ${a})$ and the lower term contributes $-${b * b}$.`,
      M`${k * k}(1+\ln ${a})-${b * b}`,
    ),
  parts: ({ a, b, n, k, q }) => {
    const m = 2 * n - 1
    const sum = Array.from({ length: n }, (_, j) => (-1) ** j / (m - 2 * j)).reduce((x, y) => x + y, 0)
    return q(
      'Evaluate.',
      M`\int_0^1 ${a}x^{${m}}\arctan x\,dx`,
      (a / (m + 1)) * ((Math.PI / 4) * (1 - (-1) ** n) - sum),
      'Use parts. Divide the even power in the remaining rational integral by one plus x squared.',
      M`Parts with $u=\arctan x$ gives $(${a}/${m + 1})(\pi/4-J_{${n}})$ where $J_j=\int_0^1 x^{2j}/(1+x^2)dx$. The identity $x^{2j}=x^{2j-2}(1+x^2)-x^{2j-2}$ gives $J_j=1/(2j-1)-J_{j-1}$ and $J_0=\pi/4$. Work upward, keeping alternating signs.`,
      M`\frac{${a}}{${m + 1}}\left(${n % 2 ? M`\frac{\pi}{2}` : '0'}${Array.from({ length: n }, (_, j) => M`${j % 2 ? '+' : '-'}\frac{1}{${m - 2 * j}}`).join('')}\right)`,
    )
  },
  powers: ({ a, b, k, q }) => {
    const n = k + 1
    const numerator = Array.from({ length: n }, (_, i) => 2 * i + 1).reduce((x, y) => x * y, a)
    const denominator = Array.from({ length: n }, (_, i) => 2 * i + 2).reduce((x, y) => x * y, 2)
    return q(
      'Find the integral without expanding every power.',
      M`\int_0^{\pi/2}${a}\sin^{${2 * n}}x\,dx`,
      `${numerator}pi/${denominator}`,
      'Keep a single sine as dv and use parts to reduce the exponent by two.',
      M`Write $I_m=\int_0^{\pi/2}\sin^m x\,dx$. For $m>1$, parts gives $I_m=(m-1)(I_{m-2}-I_m)$ using $\cos^2x=1-\sin^2x$. Hence $I_m=(m-1)I_{m-2}/m$. Descend from $${2 * n}$ to $I_0=\pi/2$ and multiply by $${a}$.`,
      pi(numerator, denominator),
    )
  },
  roots: ({ a, b, q }) =>
    q(
      'Evaluate the improper integral.',
      M`\int_0^\infty\frac{${b}x^2}{(x^2+${a * a})^2}\,dx`,
      `${b}pi/${4 * a}`,
      'A tangent substitution leaves a single sine square.',
      M`Put $x=${a}\tan t$. After canceling the secant powers the integrand becomes $(${b}/${a})\sin^2t$. The interval approaches a quadrant. Power reduction gives $\pi/4$ for the remaining integral.`,
      pi(b, 4 * a),
    ),
  fractions: ({ a, b, n, q }) =>
    q(
      'Evaluate the convergent integral.',
      M`\int_0^\infty\frac{${n}\,dx}{(x+${a})(x+${a + b})(x+${a + 2 * b})}`,
      `${n}/${2 * b * b}*ln(${(a + b) ** 2}/${a * (a + 2 * b)})`,
      'The three roots are equally spaced. Try coefficients in the ratio 1, −2, 1.',
      M`Covering each factor gives coefficients $(${n}/${2 * b * b})(1,-2,1)$. Combine the logs before taking the upper limit. Their ratio tends to 1, so subtract only the lower value.`,
      M`\frac{${n}}{${2 * b * b}}\ln\frac{${(a + b) ** 2}}{${a * (a + 2 * b)}}`,
    ),
  improper: ({ a, c, n, q }) =>
    q(
      'Evaluate. Check both endpoints.',
      M`\int_0^1 x^{${a}}\left(-\ln x\right)^{${n}}\,dx`,
      Array.from({ length: n }, (_, i) => i + 1).reduce((p, x) => p * x, 1) / (a + 1) ** (n + 1),
      'Turn the logarithm into a polynomial using x = exp(−t).',
      M`The transformed integral is $\int_0^\infty t^{${n}}e^{-${a + 1}t}dt$. Each integration by parts lowers the power by one and contributes the current power divided by $${a + 1}$. The boundary at infinity vanishes because exponential decay dominates powers. The final constant integral contributes $1/${a + 1}$.`,
      M`\frac{${n}!}{${a + 1}^{${n + 1}}}`,
    ),
  strategy: ({ a, b, c, q }) =>
    q(
      'Evaluate by transforming the interval.',
      M`\int_0^{\pi/2}\frac{x\,dx}{${a}+${b}\sin(2x)}`,
      integralStrategy(a, b),
      'Reflect about π/4, then use t = tan x. Compare a and b before choosing an inverse function.',
      M`The denominator survives reflection. Twice the integral equals $\pi/2$ times the unweighted integral. Set $t=\tan x$ to turn that integral into $\int_0^\infty dt/(${a}t^2+${2 * b}t+${a})$. Then $u=${a}t+${b}$ gives $\int_{${b}}^\infty du/(u^2${plus(a * a - b * b)})$. ${a > b ? 'Use the arctangent primitive.' : a === b ? 'Integrate the reciprocal square directly.' : 'Factor the difference of squares and combine logs before taking the limit.'} Multiply by $\pi/4$.`,
      strategyResult(a, b),
    ),
  param: ({ a, b, k, q }) =>
    q(
      M`Find the curvature of this plane curve at $t=${k}$.`,
      M`x=${a}t^2,\quad y=${b}t^3`,
      `${6 * a * b}/(${k}*(${4 * a * a + 9 * b * b * k * k})^(3/2))`,
      'Treat the plane curve as a space curve with zero z-coordinate.',
      M`The cross product magnitude is $${6 * a * b}t^2$ and the speed for positive t is $t\sqrt{${4 * a * a}+${9 * b * b}t^2}$. Divide by the cube of speed and cancel $t^2$.`,
      M`\frac{${6 * a * b}}{${k}(${4 * a * a + 9 * b * b * k * k})^{3/2}}`,
    ),
  length: ({ a, b, n, q }) =>
    q(
      'Find the arc length of the graph.',
      M`y=\frac{x^2}{${2 * a}}-\frac{${a}}4\ln x,\quad 1\le x\le ${n}`,
      `${n * n - 1}/${2 * a}+${a}/4*ln(${n})`,
      'The product of the two terms of the derivative has magnitude one quarter.',
      M`Write $y'=u-v$ with $u=x/${a},v=${a}/(4x)$. Since $4uv=1$, $1+(u-v)^2=(u+v)^2$. Both terms are positive, so integrate their sum over the interval.`,
      M`${frac(n * n - 1, 2 * a)}+\frac{${a}}4\ln ${n}`,
    ),
  polar: ({ a, b, n, q }) =>
    q(
      'Find the total area enclosed by both loops.',
      M`r^2=${a * a}\cos 2\theta`,
      a * a,
      'Exclude sectors where the right side is negative.',
      M`For one loop take $-\pi/4\le\theta\le\pi/4$ and the positive root. Integrating half the squared radius gives $${a * a}/2$. The other loop has equal area by rotation.`,
    ),
  polarcalc: ({ a, b, n, q }) =>
    q(
      'Find the entire length of this cardioid.',
      M`r=${a}(1-\cos\theta)`,
      8 * a,
      'Reduce the speed squared with a half-angle formula.',
      M`The speed is $${2 * a}|\sin(\theta/2)|$. On $[0,2\pi]$ the absolute value can drop. The integral of $\sin(\theta/2)$ over the turn is four.`,
    ),
  space: ({ a, b, c, k, q }) =>
    q(
      'Find the radius of the circle of intersection.',
      M`x^2+y^2+z^2=${a * a + k * k},\quad x+2y+2z=${3 * k}`,
      a,
      'Compute the perpendicular distance from the sphere center to the plane.',
      M`The normal length is 3. The plane is $${k}$ from the center. Apply the Pythagorean theorem to the trace radius and the perpendicular offset.`,
    ),
  quadrics: ({ a, b, c, n, q }) =>
    q(
      'Find the area of the shadow on the xy-plane of the part of the paraboloid below the plane.',
      M`z=x^2+y^2,\quad z=${2 * a}x+${2 * b}y+${n}`,
      `${a * a + b * b + n}pi`,
      'Eliminate z by requiring the paraboloid to be below the plane.',
      M`Complete squares to obtain $(x-${a})^2+(y-${b})^2\le ${a * a + b * b + n}$. The shadow is a disk.`,
      pi(a * a + b * b + n),
    ),
  revolve: ({ a, b, n, q }) =>
    q(
      'Find the area of the surface formed by spinning this arc around x.',
      M`y=\sqrt{${a * a}-x^2},\quad 0\le x\le ${a}/${n}`,
      `${2 * a * a}pi/${n}`,
      'The radius cancels a square root in the arc factor.',
      M`From $y'=-x/y$, obtain $\sqrt{1+(y')^2}=${a}/y$. Each band contributes $${2 * a}\pi\,dx$. Integrate over width $${a}/${n}$.`,
      pi(2 * a * a, n),
    ),
}
function integralStrategy(a: number, b: number) {
  const d = Math.sqrt(Math.abs(a * a - b * b))
  return (
    (Math.PI / 4) * (a > b ? Math.atan(d / b) / d : a === b ? 1 / b : Math.log((b + d) / (b - d)) / (2 * d))
  )
}
function strategyResult(a: number, b: number) {
  const d = Math.abs(a * a - b * b)
  return a > b
    ? M`\frac{\pi}{4\sqrt{${d}}}\arctan\frac{\sqrt{${d}}}{${b}}`
    : a === b
      ? M`\frac{\pi}{${4 * b}}`
      : M`\frac{\pi}{8\sqrt{${d}}}\ln\frac{${b}+\sqrt{${d}}}{${b}-\sqrt{${d}}}`
}
