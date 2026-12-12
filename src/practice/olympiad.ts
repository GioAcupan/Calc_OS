import { method, solve, step } from './method'
import { M, frac, pi } from './base'
const source = 'Original extension · integration strategy'
export const olympiad = [
  method(
    'sub',
    'Unwind three nested logarithms',
    M`Look for a chain of increasing logarithmic depth. The derivative of $\ln(\ln x)$ already contains both $x$ and $\ln x$ in the denominator.`,
    M`Treat $x$, $\ln x$ and $\ln(\ln x)$ as stations. Once the innermost pair pays for the derivative, inspect the rational function left in the final coordinate. The logarithm and arctangent may both be needed. Keep the domain $x>1$ throughout.`,
    source,
    ({ a, b, anti }) =>
      solve(
        anti(
          M`\frac{${2 * b}\ln(\ln x)+${a}}{x\ln x\left[${a * a}+\ln^2(\ln x)\right]}`,
          `${b}*ln(${a * a}+ln(ln(x))^2)+atan(ln(ln(x))/${a})`,
          M`${b}\ln\!\left(${a * a}+\ln^2(\ln x)\right)+\arctan\frac{\ln(\ln x)}{${a}}`,
          'Which part of the denominator pays for two logarithms?',
          M`With $u=\ln(\ln x)$, split $(${2 * b}u+${a})/(u^2+${a * a})$. One term contains the derivative of the quadratic. Normalize the other by $u=${a}v$.`,
          [1.25, 9],
        ),
        step(
          M`At $x=e$, what is $u=\ln(\ln x)$?`,
          0,
          M`The inner log equals 1. The differential is $dx/(x\ln x)$.`,
        ),
        step(
          'What multiplier of the log of the resulting quadratic is needed?',
          b,
          M`Divide the coefficient of $u$ by two. The remaining numerator equals the positive scale of the arctangent.`,
        ),
      ),
  ),
  method(
    'forms',
    'Turn a circular denominator into a quadratic',
    M`When both sine and cosine appear linearly below a fraction, try the tangent of the half-angle. Save the interval map before simplifying.`,
    M`Put $t=\tan(x/2)$. Then $\sin x=2t/(1+t^2)$, $\cos x=(1-t^2)/(1+t^2)$ and $dx=2\,dt/(1+t^2)$. A full interval crossing an odd multiple of $\pi$ must be split at the coordinate break.`,
    source,
    ({ a, b, q }) => {
      const d = a * a + b * b + 1
      return solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{\pi/2}\frac{dx}{${d}+${2 * b}\sin x+${d - 2}\cos x}`,
          `(atan(${b + 1}/${a})-atan(${b}/${a}))/${a}`,
          'Try a rational trigonometric substitution, then translate.',
          M`The integral is $\int_0^1 dt/((t+${b})^2+${a * a})$. Scale by $${a}$, use the inverse tangent and evaluate at both endpoints.`,
          M`\frac1{${a}}\left(\arctan\frac{${b + 1}}{${a}}-\arctan\frac{${b}}{${a}}\right)`,
        ),
        step(
          M`Set $t=\tan(x/2)$. What is the upper bound?`,
          1,
          M`The upper half-angle is $\pi/4$. Its tangent is one.`,
        ),
        step(
          M`After clearing $1+t^2$, what coefficient multiplies $t^2$ in the denominator before canceling constants?`,
          2,
          M`The constant term contributes $${d}t^2$ and the cosine term contributes $-${d - 2}t^2$.`,
        ),
        step(
          'After factoring out 2 below, what constant remains above the fraction?',
          1,
          M`The factor of two from the differential cancels the two in the denominator.`,
        ),
      )
    },
  ),
  method(
    'definite',
    'Use the mean position of a symmetric weight',
    M`A factor of $x$ can be eliminated when the remaining weight is symmetric on a finite interval. Integrate the pair with complementary positions.`,
    M`For $w(a-x)=w(x)$, the first moment $\int_0^a xw(x)\,dx$ equals $(a/2)\int_0^a w(x)\,dx$. This is the same fact as the center of mass lying at the midpoint. Verify the symmetry after every shift.`,
    source,
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{${2 * a}}\frac{x}{${b * b}+(x-${a})^2}\,dx`,
          `${2 * a}/${b}*atan(${a}/${b})`,
          'Reflect about the midpoint. One part cancels by parity.',
          M`Write $u=x-${a}$. The odd part integrates to zero. The constant part gives $${2 * a}\int_0^{${a}}du/(${b * b}+u^2)$.`,
          M`${frac(2 * a, b)}\arctan\frac{${a}}{${b}}`,
        ),
        step(
          'What constant can replace x in the numerator without changing the integral?',
          a,
          M`The two reflected positions add to $${2 * a}$, so use their average.`,
        ),
        step(
          'What is the integral of the odd part after translation?',
          0,
          M`The bounds are opposites and the denominator never vanishes.`,
        ),
      ),
  ),
  method(
    'parts',
    'Integrate the inverse function, twice',
    M`A square of an inverse trigonometric function can be easier after using the angle itself as variable. Keep the Jacobian.`,
    M`For $u=\arcsin(x/r)$ one has $x=r\sin u$ on the principal branch. Two powers of the angle multiply a cosine. Lower the polynomial degree using parts and check each boundary before repeating.`,
    source,
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{${a}}${b}\left(\arcsin\frac{x}{${a}}\right)^2dx`,
          `${a * b}*(pi^2/4-2)`,
          'Switch to the inverse angle and keep its differential.',
          M`The first integration gives $[\ u^2\sin u\ ]_0^{\pi/2}-2\int_0^{\pi/2}u\sin u\,du$. The last integral equals 1. Restore the scale $${a * b}$.`,
          M`${a * b}\left(\frac{\pi^2}4-2\right)`,
        ),
        step(
          M`After setting $x=${a}\sin u$, what factor multiplies $u^2\cos u\,du$?`,
          a * b,
          M`The interval becomes $[0,\pi/2]$. The derivative contributes $${a}\cos u$.`,
        ),
        step(
          M`Compute $\int_0^{\pi/2}u\sin u\,du$.`,
          1,
          M`Parts gives $-u\cos u+\sin u$. Only the upper sine survives.`,
        ),
      ),
  ),
  method(
    'powers',
    'Cross two frequencies',
    M`An integral of a polynomial times a product of oscillations often becomes two short integrations by parts after a product-to-sum identity.`,
    M`Use $2\sin A\cos B=\sin(A+B)+\sin(A-B)$. The smaller frequency can be negative. Retain its sign, since sine is odd. Integer multiples of $\pi$ then make the endpoint terms collapse.`,
    source,
    ({ a, n, q }) => {
      const m = 2 * n + a
      return solve(
        q(
          'Evaluate exactly.',
          M`\int_0^\pi x\sin(${a + n}x)\cos(${n}x)\,dx`,
          `${(-1) ** (a + 1)}*pi/2*(1/${m}+1/${a})`,
          'Turn the product into a sum before using parts.',
          M`For integer $j>0$, parts gives $\int_0^\pi x\sin(jx)\,dx=-\pi(-1)^j/j$. The two frequencies have the same parity. Average the two signed results.`,
          pi((m + a) * (-1) ** (a + 1), 2 * m * a),
        ),
        step(
          'What is the lower positive frequency after applying the product identity?',
          a,
          M`Compute $${a + n}-${n}$. The upper frequency is $${m}$.`,
        ),
        step(
          M`Find $\cos(${m}\pi)$.`,
          (-1) ** m,
          M`Even integer multiples give 1 and odd multiples give $-1$. The sign appears in the boundary term.`,
        ),
      )
    },
  ),
  method(
    'roots',
    'Rationalize a sum with its own radical',
    M`For $\sqrt{x^2+a^2}+x$, call that entire sum $t$. Its conjugate is $a^2/t$. Adding and subtracting solve for both original quantities at once.`,
    M`Because $2x=t-a^2/t$, differentiation gives $dx=(1+a^2/t^2)dt/2$. This is an Euler substitution. The original sum is positive for $a>0$, so logarithms of $t$ require no absolute values.`,
    source,
    ({ a, b, anti }) => {
      const T = `(x+sqrt(x^2+${a * a}))`
      return solve(
        anti(
          M`\frac{${b}}{x+\sqrt{x^2+${a * a}}}`,
          `${b}/2*ln(${T})-${a * a * b}/(4*${T}^2)`,
          M`${frac(b, 2)}\ln t-\frac{${b * a * a}}{4t^2},\quad t=x+\sqrt{x^2+${a * a}}`,
          'Set the denominator equal to t, and obtain its conjugate.',
          M`Integrate $(${b}/2)(t^{-1}+${a * a}t^{-3})$. Replace both copies of $t$ with the original denominator. Equivalent answers can differ by a constant.`,
          [-3, 4],
        ),
        step(
          M`If $t=x+\sqrt{x^2+${a * a}}$, what constant is $t(\sqrt{x^2+${a * a}}-x)$?`,
          a * a,
          M`Subtract the square $x^2$ from the radicand.`,
        ),
        step(
          M`In $2dx=(1+B/t^2)dt$, find $B$.`,
          a * a,
          M`Subtract the conjugate from the sum to get $2x=t-${a * a}/t$, then differentiate.`,
        ),
      )
    },
  ),
  method(
    'fractions',
    'Exploit reciprocal symmetry before splitting',
    M`A palindromic quartic divided by $x^2$ becomes a polynomial in $x-1/x$ when the coefficient is adjusted by two. Inspect the numerator for the differential of that same expression.`,
    M`For $x>0$ the map $u=x-1/x$ is strictly increasing from $-\infty$ to $\infty$. Its differential $(1+1/x^2)dx$ arises automatically when $x^2+1$ is divided by $x^2$. This bypasses a full quartic decomposition.`,
    source,
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate the improper integral.',
          M`\int_0^\infty\frac{${b}(x^2+1)}{x^4+${a * a - 2}x^2+1}\,dx`,
          `${b}*pi/${a}`,
          'Divide by x squared throughout. Look for a derivative and a square at once.',
          M`The transformed integral is $${b}\int_{-\infty}^\infty du/(u^2+${a * a})$. Each half contributes the same finite arctangent change.`,
          pi(b, a),
        ),
        step(
          M`Complete $x^2+${a * a - 2}+x^{-2}=(x-1/x)^2+C$. Find $C$.`,
          a * a,
          M`The square contributes $-2$ to the constant. Add two to compensate.`,
        ),
        step(
          M`What is the transformed value of the splitting point $x=1$?`,
          0,
          M`As $x$ rises from zero to 1 the new variable rises from negative infinity to zero. The remaining half covers the positive axis.`,
        ),
      ),
  ),
  method(
    'improper',
    'Use a logarithmic coordinate at infinity',
    M`A tail containing $dx/x$ is often measured on a logarithmic scale. Translate its lower endpoint by setting $u=\ln x$.`,
    M`The interval from 1 to infinity becomes a positive half-line. A positive quadratic remains after substitution. Factor the denominator and keep a shared cutoff if the separate log terms diverge.`,
    source,
    ({ a, b, q }) => {
      const c = a + b
      return solve(
        q(
          'Evaluate the improper integral.',
          M`\int_1^\infty\frac{dx}{x(\ln x+${a})(\ln x+${c})}`,
          `ln(${c}/${a})/${b}`,
          'Use the logarithm as variable, then decompose.',
          M`The transformed primitive is $(1/${b})\ln((u+${a})/(u+${c}))$. Its limit at infinity is zero. Subtract its value at zero.`,
          M`\frac{1}{${b}}\ln\frac{${c}}{${a}}`,
        ),
        step(
          M`In $u=\ln x$, what lower endpoint corresponds to $x=1$?`,
          0,
          M`The differential is $du=dx/x$. Neither new factor vanishes on the interval.`,
        ),
        step(
          M`What is the coefficient of $1/(u+${a})$ in the decomposition?`,
          1 / b,
          M`Cover that factor and evaluate the other at $u=-${a}$. The opposite coefficient keeps the logarithms together.`,
          frac(1, b),
        ),
      )
    },
  ),
  method(
    'strategy',
    'Differentiate a family under the integral',
    M`When a parameter occurs inside a logarithm, differentiate with respect to that parameter to free a rational integrand. Recover the constant from a simple base value.`,
    M`Define $F(s)=\int_0^1\ln(1+s^2x^2)/x^2\,dx$. At $x=0$ extend by the limit $s^2$. On every bounded parameter interval the integrand and its parameter derivative extend continuously, so differentiation under the integral sign is valid. Thus $F'(s)=2\arctan s$ and $F(0)=0$.`,
    source,
    ({ a, b, q }) =>
      solve(
        q(
          'Find the exact value.',
          M`\int_0^1\frac{${b}\ln(1+${a * a}x^2)}{x^2}\,dx`,
          `${2 * a * b}*atan(${a})-${b}*ln(${1 + a * a})`,
          'Treat the coefficient inside the log as a squared parameter, or integrate by parts using the reciprocal square.',
          M`Integrate $2\arctan s$ from zero to $${a}$ by parts. The primitive $2s\arctan s-\ln(1+s^2)$ vanishes at zero. Multiply by $${b}$.`,
          M`${2 * a * b}\arctan ${a}-${b}\ln ${1 + a * a}`,
        ),
        step(
          M`Compute $\lim_{x\to0}\ln(1+${a * a}x^2)/x^2$.`,
          a * a,
          M`Use $\ln(1+h)/h\to1$. The apparent singularity is removable.`,
        ),
        step(
          M`Let $F(s)$ be the integral with $${a * a}$ replaced by $s^2$ and outside multiplier removed. Find $F'(1)$.`,
          'pi/2',
          M`Integrate $2s/(1+s^2x^2)$ with respect to $x$ from 0 to 1, then set $s=1$.`,
          M`\pi/2`,
        ),
      ),
  ),
  method(
    'strategy',
    'Pair logs on a quarter circle',
    M`A log of a product turns multiplication into addition. On $[0,\pi/2]$, reflecting a sine integral supplies its cosine partner.`,
    M`Let $J=\int_0^{\pi/2}\ln(\sin x)dx$. It converges because near zero the singularity resembles $\ln x$. Add the reflected integral and use $2\sin x\cos x=\sin 2x$. After doubling the angle the transformed integral contains exactly $J$ again. Solve the resulting linear equation.`,
    source,
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate the improper integral.',
          M`\int_0^{\pi/2}\ln\!\left(${a}\sin^{${b}}x\right)dx`,
          `pi/2*(ln(${a})-${b}*ln(2))`,
          'Separate the log first. Reflect the difficult term, then double the angle.',
          M`Pairing gives $2J=J-(\pi/2)\ln2$. The target is $(\pi/2)\ln ${a}+${b}J$. Combine the logarithms.`,
          M`\frac{\pi}{2}\ln\frac{${a}}{${2 ** b}}`,
        ),
        step(
          M`In the expansion, what coefficient multiplies $\ln(\sin x)$?`,
          b,
          M`The exponent becomes a factor. The constant integrates over an interval of length $\pi/2$.`,
        ),
        step(
          M`How many copies of $J$ equal $\tfrac12\int_0^\pi\ln(\sin u)\,du$?`,
          1,
          M`The two halves agree by reflection about $\pi/2$. The factor of one half exactly cancels the doubling.`,
        ),
      ),
  ),
]
