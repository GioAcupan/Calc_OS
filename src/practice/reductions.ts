import { method, notes, mid, solve, step } from './method'
import { M, frac } from './base'
export const reductions = [
  method(
    'definite',
    'Reconstruct a Riemann sum',
    M`First identify the width and sample point together. If $i/n$ appears everywhere, consider the unit interval before changing coordinates.`,
    M`Factor exactly one $1/n$ outside each summand. Writing $t=i/n$ converts the rest into a continuous function on $[0,1]$. Compare the first and last heights with your proposed integrand before integrating. A rescaled interval works too if its width changes consistently.`,
    mid('65–73'),
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate the limit.',
          M`\lim_{n\to\infty}\sum_{i=1}^{n}\frac{${b}i}{${a}n^2+i^2}`,
          `${b}/2*ln(${a + 1}/${a})`,
          'Divide numerator and denominator by the highest power of n underneath.',
          M`The integral is $\int_0^1 ${b}t/(${a}+t^2)\,dt$. Set $u=${a}+t^2$. The bounds become $${a}$ and $${a + 1}$, giving the log ratio.`,
          M`${frac(b, 2)}\ln\frac{${a + 1}}{${a}}`,
        ),
        step(
          M`Using $t=i/n$ and width $1/n$, what is the rightmost sample height?`,
          b / (a + 1),
          M`At $i=n$ the summand equals $${b}/(${a + 1}n)$. Strip off the width.`,
          frac(b, a + 1),
        ),
        step(
          M`After substituting $u=${a}+t^2$, what factor multiplies $du/u$?`,
          b / 2,
          M`The differential is $2t\,dt$. Never substitute the top endpoint twice.`,
          frac(b, 2),
        ),
      ),
  ),
  method(
    'definite',
    'Both endpoints move',
    M`An integral with two moving bounds is the difference of two accumulations. An outside multiplier may also vary.`,
    M`Write $H(x)=G(v(x))-G(u(x))$ with $G'=f$. Apply the chain rule twice. If both bounds meet at the test point, $H$ vanishes there but its derivative can be large. Do not differentiate an identity that holds at just one point.`,
    mid('74–87'),
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Compute $F''(0)$.`,
          M`F(x)=(1+${k}x)\int_{1+${a}x}^{1+${a + b}x} (t^2+${b})\,dt`,
          2 * k * b * (1 + b) + 2 * ((a + b) ** 2 - a * a),
          'Call the integral H. Evaluate its first two derivatives at zero before the product rule.',
          M`Since $F''(0)=${2 * k}H'(0)+H''(0)$, add the two contributions. A product of two changing factors produces two identical cross terms.`,
        ),
        step(
          M`Let $H$ be the integral. Find $H'(0)$.`,
          b * (1 + b),
          M`At 1 the integrand is $${1 + b}$. Multiply by the upper speed minus the lower speed, $${b}$.`,
        ),
        step(
          M`Find $H''(0)$.`,
          2 * ((a + b) ** 2 - a * a),
          M`The integrand derivative at 1 is 2. Each constant endpoint speed enters twice, giving $2(${a + b}^2-${a}^2)$.`,
        ),
      ),
  ),
  method(
    'parts',
    'Build a tabular descent',
    M`A polynomial times a function with easy repeated primitives is a finite integration-by-parts chain. Differentiate the polynomial column all the way to zero.`,
    M`Each integration contributes a scale factor. Multiply the derivative column by the next entry in the primitive column with alternating signs, starting positive. This is repeated $uv-\int v\,du$. Test the cancellation by differentiating two adjacent diagonal products.`,
    notes('62–63'),
    ({ a, b, anti }) =>
      solve(
        anti(
          M`(x^2+${b})e^{${a}x}`,
          `exp(${a}*x)*((x^2+${b})/${a}-2*x/${a * a}+2/${a ** 3})`,
          M`e^{${a}x}\left(\frac{x^2+${b}}{${a}}-\frac{2x}{${a * a}}+\frac{2}{${a ** 3}}\right)`,
          'Differentiate the polynomial until zero. Repeatedly integrate the exponential.',
          M`The diagonals are $(x^2+${b})/${a}$, $-2x/${a * a}$ and $2/${a ** 3}$, all multiplied by the same exponential. Stop when the next derivative is zero.`,
          [-0.5, 1.1],
        ),
        step(
          M`After factoring out the exponential, what is the coefficient of $x$ in the primitive polynomial?`,
          -2 / (a * a),
          M`The second diagonal has a negative sign, derivative $2x$, and two divisions by $${a}$.`,
          frac(-2, a * a),
        ),
        step(
          'What constant does the third diagonal contribute inside those parentheses?',
          2 / a ** 3,
          M`The second derivative is 2. The third primitive of the exponential divides by $${a}^3$.`,
          frac(2, a ** 3),
        ),
      ),
  ),
  method(
    'parts',
    'Close the cycle',
    M`An exponential times a sine or cosine never runs out of derivatives. Integrate by parts twice and solve the resulting equation for the original integral.`,
    M`For $I=\int e^{ax}\cos(bx)\,dx$ and $J$ the sine analogue, $aI=e^{ax}\cos(bx)+bJ$ and $aJ=e^{ax}\sin(bx)-bI$. Eliminate $J$ before adding the constant. The returning term moves across the equals sign, so the denominator is a sum of squares.`,
    mid('88–100'),
    ({ a, b, anti }) =>
      solve(
        anti(
          M`e^{${a}x}\cos(${b}x)`,
          `exp(${a}*x)*(${a}*cos(${b}*x)+${b}*sin(${b}*x))/${a * a + b * b}`,
          M`\frac{e^{${a}x}(${a}\cos(${b}x)+${b}\sin(${b}x))}{${a * a + b * b}}`,
          'Integrate the exponential twice, naming the two integrals.',
          M`After substitution the sine and cosine terms share one exponential. Divide by $${a * a + b * b}$. Differentiating the answer cancels the two sine terms.`,
          [-0.4, 1],
        ),
        step(
          M`Let $I$ be this integral and $J$ its sine version. In $${a}I=e^{${a}x}\cos(${b}x)+mJ$, find $m$.`,
          b,
          M`The minus in parts cancels the minus in the cosine derivative.`,
        ),
        step(
          M`After eliminating $J$, what coefficient multiplies $I$ when the right side is $e^{${a}x}(${a}\cos(${b}x)+${b}\sin(${b}x))$?`,
          a * a + b * b,
          M`The term $-${b * b}I$ moves left to join $${a * a}I$.`,
        ),
      ),
  ),
  method(
    'parts',
    'Lower a logarithmic power',
    M`On $(0,1)$, powers of the log grow near zero. Let the polynomial supply a vanishing primitive and differentiate the log.`,
    M`For $I_n=\int_0^1 x^p(\ln x)^n\,dx$ and $p>-1$, integrate from a positive cutoff. The boundary vanishes for $n>0$ since $x^{p+1}$ beats the logarithm. Thus $I_n=-nI_{n-1}/(p+1)$. Always compute $I_0$ separately.`,
    notes('62–63'),
    ({ a, n, q }) => {
      const f = [1, 1, 2, 6, 24, 120][n] * (-1) ** n
      return solve(
        q(
          'Evaluate the improper integral.',
          M`\int_0^1 x^{${a}}(\ln x)^{${n}}\,dx`,
          f / (a + 1) ** (n + 1),
          'Recur on the log exponent. Keep a positive lower cutoff.',
          M`Apply the recurrence $${n}$ times, then multiply by $I_0=1/${a + 1}$. The sign follows the parity of the original log power.`,
          frac(f, (a + 1) ** (n + 1)),
        ),
        step(
          M`What is $\lim_{t\to0^+}t^{${a + 1}}(\ln t)^{${n}}$?`,
          0,
          M`Put $t=e^{-s}$. The decaying exponential wins over the polynomial.`,
        ),
        step(
          M`Find $I_{${n}}/I_{${n - 1}}$.`,
          -n / (a + 1),
          M`Differentiate the log power and integrate $x^{${a}}$. The factor $1/x$ restores the original power of $x$.`,
          frac(-n, a + 1),
        ),
      )
    },
  ),
  method(
    'powers',
    'Remove a pair at a time',
    M`For even powers over a quarter period, reduction can be shorter than repeated half-angle expansions.`,
    M`Write $S_n=\int_0^{\pi/2}\sin^n u\,du$. Integrate the final sine and differentiate the other $n-1$ copies. The boundary cancels and $\cos^2 u=1-\sin^2u$ gives $S_n=(n-1)(S_{n-2}-S_n)$. Hence $S_n=(n-1)S_{n-2}/n$ for $n\ge2$.`,
    'TC7 §7.2 · Stewart §7.2',
    ({ n, b, q }) => {
      let p = 1,
        d = 2 * b
      for (let i = 1; i <= n; i++) {
        p *= 2 * i - 1
        d *= 2 * i
      }
      return solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{\pi/${2 * b}}\sin^{${2 * n}}(${b}x)\,dx`,
          `pi*${p}/${d}`,
          'Normalize the angle, then lower the exponent by two.',
          M`Descend to $S_0=\pi/2$. Multiply all odd-over-even ratios and divide by the frequency $${b}$.`,
          M`${frac(p, d)}\pi`,
        ),
        step(
          M`For $u=${b}x$, what is the upper endpoint in radians?`,
          'pi/2',
          'The frequency cancels that part of the denominator.',
          M`\pi/2`,
        ),
        step(
          M`Find the ratio $S_{${2 * n}}/S_{${2 * n - 2}}$.`,
          (2 * n - 1) / (2 * n),
          M`Collect both copies of the original integral before dividing by $${2 * n}$.`,
          frac(2 * n - 1, 2 * n),
        ),
      )
    },
  ),
  method(
    'powers',
    'Save a tangent–secant pair',
    M`An odd tangent power paired with an odd secant power gives a differential of secant. Set aside one of each.`,
    M`The remaining even tangent powers are powers of $\sec^2x-1$. Expanding before removing the differential can obscure this structure. For even secant powers, try saving $\sec^2x$ instead.`,
    'TC7 §7.2 · Stewart §7.2',
    ({ a, n, anti }) => {
      const m = 2 * n
      return solve(
        anti(
          M`${a}\tan^3x\sec^{${m + 1}}x`,
          `${a}*sec(x)^${m + 3}/${m + 3}-${a}*sec(x)^${m + 1}/${m + 1}`,
          M`${frac(a, m + 3)}\sec^{${m + 3}}x-${frac(a, m + 1)}\sec^{${m + 1}}x`,
          'Save one secant times one tangent.',
          M`With $u=\sec x$ the polynomial is $${a}(u^{${m + 2}}-u^{${m}})$. Integrate term by term.`,
          [-1.1, 1.1],
        ),
        step(
          M`After reserving $\sec x\tan x$, what power of secant is left?`,
          m,
          M`Exactly one factor of each is needed for $du$.`,
        ),
        step(
          M`After expansion, what signed coefficient multiplies $u^{${m}}$?`,
          -a,
          M`Use $\tan^2x=u^2-1$. The constant is negative.`,
        ),
      )
    },
  ),
]
