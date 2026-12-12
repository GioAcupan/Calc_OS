import { method, notes, finals, solve, step } from './method'
import { M, frac } from './base'
export const contest = [
  method(
    'roots',
    'Translate before drawing the triangle',
    M`Complete the square before naming an angle. For a square sum, $t=r\tan\theta$ gives $\sqrt{t^2+r^2}=r\sec\theta$ on $-\pi/2<\theta<\pi/2$.`,
    M`The angular substitution explains the standard primitive. For $t^2/(t^2+r^2)^{3/2}$ the quotient becomes $\sin^2\theta/\cos\theta=\sec\theta-\cos\theta$. The triangle supplies $\sin\theta=t/\sqrt{t^2+r^2}$. The constant inside the logarithm can be absorbed into $C$.`,
    notes('64–67'),
    ({ a, b, anti }) => {
      const Q = `((x+${b})^2+${a * a})`,
        R = M`\sqrt{(x+${b})^2+${a * a}}`
      return solve(
        anti(
          M`\frac{(x+${b})^2}{(x^2+${2 * b}x+${a * a + b * b})^{3/2}}`,
          `ln(x+${b}+sqrt(${Q}))-(x+${b})/sqrt(${Q})`,
          M`\ln(x+${b}+${R})-\frac{x+${b}}{${R}}`,
          'Center the quadratic. Try tangent.',
          M`The two primitives are $\ln|\sec\theta+\tan\theta|$ and $-\sin\theta$. Use the shifted leg in both. The expression inside the final logarithm is strictly positive.`,
          [-b - 1, 3],
        ),
        step(
          M`Find the scale $r>0$ in $x+${b}=r\tan\theta$ that simplifies the radical.`,
          a,
          M`Subtract $${b * b}$ from $${a * a + b * b}$ and take the square root.`,
        ),
        step(
          M`After substitution, the integrand is $\sec\theta+B\cos\theta$. Find $B$.`,
          -1,
          M`The powers of $${a}$ cancel, and $\tan^2\theta/\sec\theta$ equals $\sec\theta-\cos\theta$.`,
        ),
      )
    },
  ),
  method(
    'roots',
    'Choose a safe branch',
    M`For $x^2-r^2$ on the positive branch, use $x=r\sec\theta$ with $0\le\theta<\pi/2$. The sign in $\sqrt{\tan^2\theta}$ is then known.`,
    M`When an interval begins at the root, check whether the original integrand is bounded there. With the radical upstairs it can vanish cleanly. Convert the endpoints once and stay in the angular variable.`,
    finals('workbook p. 3'),
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_{${a}}^{${2 * a}}\frac{${b}\sqrt{x^2-${a * a}}}{x^2}\,dx`,
          `${b}*(ln(2+sqrt(3))-sqrt(3)/2)`,
          'Use secant on the interval where tangent is nonnegative.',
          M`The transformed integral is $${b}\int_0^{\pi/3}(\sec\theta-\cos\theta)d\theta$. Use $\ln|\sec\theta+\tan\theta|-\sin\theta$ at the endpoints.`,
          M`${b}\left(\ln(2+\sqrt3)-\frac{\sqrt3}{2}\right)`,
        ),
        step(
          M`If $x=${a}\sec\theta$, what is the upper angle?`,
          'pi/3',
          M`Secant equals 2 at this endpoint.`,
          M`\pi/3`,
        ),
        step(
          M`What is the upper value of $\sec\theta+\tan\theta$?`,
          '2+sqrt(3)',
          M`The positive branch gives $\tan\theta=\sqrt{2^2-1}$.`,
          M`2+\sqrt3`,
        ),
      ),
  ),
  method(
    'fractions',
    'Recover a repeated pole',
    M`A repeated linear factor needs every power through its multiplicity. Clear the highest power, evaluate at the pole, then differentiate the cleared identity to get the next coefficient.`,
    M`For $F=A/(x-p)+B/(x-p)^2+R(x)$ with $R$ regular at $p$, the function $(x-p)^2F$ has value $B$ and derivative $A$ at $p$. This gives two coefficients without a large simultaneous system.`,
    finals('workbook pp. 4–5'),
    ({ a, b, k, anti }) => {
      const c = a + b
      return solve(
        anti(
          M`\frac{${k}}{(x-${a})^2(x+${b})}`,
          `${k}/${c * c}*ln(abs((x+${b})/(x-${a})))-${k}/(${c}*(x-${a}))`,
          M`${frac(k, c * c)}\ln\left|\frac{x+${b}}{x-${a}}\right|-\frac{${k}}{${c}(x-${a})}`,
          'Clear the double pole. Its value and slope determine two coefficients.',
          M`The last coefficient, at $x=-${b}$, is $${frac(k, c * c)}$. Combine the simple poles into a log ratio. Integrating the double pole changes its sign.`,
          [a + 0.25, a + 4],
        ),
        step(
          M`What coefficient multiplies $(x-${a})^{-2}$?`,
          k / c,
          M`Multiply by $(x-${a})^2$. Evaluate $${k}/(x+${b})$ at $${a}$.`,
          frac(k, c),
        ),
        step(
          M`What coefficient multiplies $(x-${a})^{-1}$?`,
          -k / (c * c),
          M`Differentiate $${k}/(x+${b})$ and substitute $x=${a}$.`,
          frac(-k, c * c),
        ),
      )
    },
  ),
  method(
    'fractions',
    'A repeated irreducible quadratic',
    M`Each quadratic power needs a linear numerator. For an even rational function with a symmetric denominator, all odd numerator terms must cancel.`,
    M`To integrate $1/(x^2+a^2)^2$, differentiate $x/(x^2+a^2)$ and add $1/(x^2+a^2)$. Their sum is $2a^2/(x^2+a^2)^2$. This manufactures both the rational part and the arctangent.`,
    finals('workbook pp. 6–7'),
    ({ a, b, anti }) => {
      const d = a * a
      return solve(
        anti(
          M`\frac{x^2+${d + 2 * b * d}}{(x^2+${d})^2}`,
          `${b}*x/(x^2+${d})+${b + 1}/${a}*atan(x/${a})`,
          M`\frac{${b}x}{x^2+${d}}+${frac(b + 1, a)}\arctan(x/${a})`,
          'Separate one copy of the quadratic, then try differentiating x over that quadratic.',
          M`Use the differentiated quotient to absorb $${b}$ copies of the rational derivative. The remaining $${b + 1}/(x^2+${d})$ integrates by arctangent.`,
        ),
        step(
          M`With $Q=x^2+${d}$, rewrite as $1/Q+B/Q^2$. Find $B$.`,
          2 * b * d,
          M`Subtract $Q$ once from the numerator.`,
        ),
        step(
          M`What multiplier of $(x/Q)'$ appears after using $(x/Q)'+1/Q=2(${d})/Q^2$?`,
          b,
          M`Divide the leftover numerator by $2(${d})$. The same number multiplies another $1/Q$.`,
        ),
      )
    },
  ),
  method(
    'fractions',
    'Factor a reciprocal quartic',
    M`An even quartic may factor into two conjugate quadratic polynomials. Add and subtract a square to reveal them.`,
    M`For $(x^2+a^2)^2-a^2x^2$, pair $x^2+ax+a^2$ with $x^2-ax+a^2$. Adding their reciprocals produces $2(x^2+a^2)$ upstairs. Each denominator is a shifted square plus $3a^2/4$.`,
    'Stewart §7.4 · integration challenge',
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{${a}}\frac{${b}(x^2+${a * a})}{x^4+${a * a}x^2+${a ** 4}}\,dx`,
          `${b}*pi/(2*${a}*sqrt(3))`,
          'Factor the denominator into two monic quadratics with opposite linear terms.',
          M`The two arctangent changes add to $\pi/2$. The lower angles cancel, and the upper angles are $\pi/3$ and $\pi/6$. Multiplying by $${b}/(${a}\sqrt3)$ finishes.`,
          M`\frac{${b}\pi}{${2 * a}\sqrt3}`,
        ),
        step(
          M`Find $c>0$ such that the denominator equals $(x^2+${a * a})^2-c^2x^2$.`,
          a,
          M`Compare the $x^2$ coefficients. Splitting the difference of squares gives opposite shifts.`,
        ),
        step(
          M`After completing a square, what is the positive scale $r$ in $(x\pm ${frac(a, 2)})^2+r^2$?`,
          `${a}*sqrt(3)/2`,
          M`Subtract one quarter of $${a * a}$ from $${a * a}$. Each reciprocal now integrates to a scaled arctangent.`,
          M`${frac(a, 2)}\sqrt3`,
        ),
      ),
  ),
  method(
    'improper',
    'Remove a false singularity',
    M`A factor that vanishes in both numerator and denominator can be harmless. Examine the order of vanishing on each side before using any symmetry.`,
    M`A removable hole leaves bounded one-sided integrands. A simple pole can have symmetric cancellation but still diverge as an ordinary integral. For an unbounded interval, never split a convergent difference into two divergent integrals. Keep a common finite cutoff.`,
    finals('2025–26 §1.1'),
    ({ a, b, q }) => {
      const d = a + b
      return solve(
        q(
          'Compute the convergent improper integral.',
          M`\int_0^\infty\frac{1}{x-${a}}\left(\frac1{x+${b}}-\frac{${2 * a + b}}{${d}(x+${d})}\right)dx`,
          `-ln(${d}/${b})/${d}`,
          'Combine the inner fractions first. Investigate the point inside the interval.',
          M`Cancel the removable factor, keeping the split at $${a}$. The new integrand is $-${a}/[${d}(x+${b})(x+${d})]$. The primitive is the log of $(x+${d})/(x+${b})$ divided by $${d}$. It tends to zero.`,
          M`-\frac{1}{${d}}\ln\frac{${d}}{${b}}`,
        ),
        step(
          M`Take the common numerator $${d}(x+${d})-${2 * a + b}(x+${b})$. What coefficient multiplies $x-${a}$?`,
          -a,
          M`The linear coefficient is $${d}-${2 * a + b}$. The constant is $${a * a}$.`,
        ),
        step(
          M`As $R\to\infty$, what is $\ln((R+${d})/(R+${b}))$ approaching?`,
          0,
          M`The ratio tends to 1, so its log vanishes. Each logarithm alone would diverge.`,
        ),
      )
    },
  ),
  method(
    'strategy',
    'Pair a weighted reflection',
    M`When swapping sine and cosine preserves the rest of the integrand, add the original and reflected integrals.`,
    M`The change $x\mapsto\pi/2-x$ exchanges the weights. If they sum to one, their average leaves half the symmetric factor. Test the entire interval and the entire residual factor. Symmetry of the denominator alone is insufficient.`,
    'Stewart §7.5 · FTC overlap',
    ({ a, n, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{\pi/2}\frac{\sin^{${a}}x}{\sin^{${a}}x+\cos^{${a}}x}(\sin 2x)^{${2 * n}}\,dx`,
          `pi*${[0, 1, 3, 5, 35, 63][n]}/${[1, 8, 32, 64, 512, 1024][n]}`,
          'Reflect the interval first. Then reduce the remaining even power.',
          M`Adding both copies gives $2I=\tfrac12\int_0^\pi\sin^{${2 * n}}t\,dt=S_{${2 * n}}$. Reduce the quarter-period integral using $S_j=(j-1)S_{j-2}/j$ and $S_0=\pi/2$.`,
          M`${frac([0, 1, 3, 5, 35, 63][n], [1, 8, 32, 64, 512, 1024][n])}\pi`,
        ),
        step(
          'What is the sum of the original fraction and its reflection?',
          1,
          M`Only the sine and cosine powers exchange places. The other factor is unchanged.`,
        ),
        step(
          M`For $S_m=\int_0^{\pi/2}\sin^m t\,dt$, what is $I/S_{${2 * n}}$?`,
          0.5,
          M`Set $t=2x$ and split the resulting half-period into identical quarters. Remember to divide the paired integral by two.`,
          '1/2',
        ),
      ),
  ),
  method(
    'strategy',
    'Invert a reciprocal integral',
    M`On a positive interval whose endpoints are reciprocals, $x=1/t$ may convert a difficult numerator into its missing complement.`,
    M`The factor $1/x$ is special because $dx/x=-dt/t$. Reverse the bounds and the log measure is unchanged. Under inversion, $1/(1+x^p)$ becomes $t^p/(1+t^p)$. Add the two copies before attempting a partial fraction decomposition.`,
    'Demidovich V §4 · FTC overlap',
    ({ a, b, k, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_{1/${a}}^{${a}}\frac{${b}\,dx}{x(1+x^{${2 * k + 1}})}`,
          `${b}*ln(${a})`,
          'Try the reciprocal map. Track both the sign and the order of the endpoints.',
          M`The sum is $${b}\int_{1/${a}}^{${a}}dt/t=2(${b})\ln ${a}$. Divide by two. The exponent did not affect the value.`,
          M`${b}\ln ${a}`,
        ),
        step(
          M`With $x=1/t$, what signed factor multiplies $dt/t$ in $dx/x$ before swapping bounds?`,
          -1,
          M`Use $dx=-dt/t^2$. Multiplication by $1/x=t$ removes one power.`,
        ),
        step(
          M`Over a shared denominator $1+t^{${2 * k + 1}}$, what exponent occurs in the reflected numerator?`,
          2 * k + 1,
          M`Multiply the top and bottom by $t^{${2 * k + 1}}$. The two numerators now sum to the denominator.`,
        ),
      ),
  ),
]
