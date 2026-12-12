import { method, notes, mid, solve, step } from './method'
import { M, frac } from './base'
export const algebraic = [
  method(
    'anti',
    'Make the exceptional power visible',
    M`When the denominator is a single power, divide each term before choosing a rule. Scan for the exponent $-1$.`,
    M`The usual power formula would divide by zero there. Integrating $1/x$ gives $\ln|x|$ on either side of zero. For a quick independent check, expand just the middle term of the square. It controls whether a logarithm survives.`,
    notes('1–10'),
    ({ a, b, anti }) =>
      solve(
        anti(
          M`\frac{(${a}x^2-${b})^2}{x^3}`,
          `${a * a}*x^2/2-${2 * a * b}*ln(abs(x))-${b * b}/(2*x^2)`,
          M`${frac(a * a, 2)}x^2-${2 * a * b}\ln|x|-\frac{${b * b}}{2x^2}`,
          'Expand before dividing. Inspect the cross term.',
          M`The integrand is $${a * a}x-${2 * a * b}/x+${b * b}x^{-3}$. Integrate all three separately. The last sign comes from dividing by $-2$.`,
          [0.4, 4],
        ),
        step(
          M`What is the coefficient of $x^2$ in the numerator?`,
          -2 * a * b,
          M`The two outer terms of the product give $-2(${a})(${b})x^2$.`,
        ),
        step(
          M`After dividing, what is the exponent of the last term?`,
          -3,
          M`The constant $${b * b}$ becomes $${b * b}x^{-3}$. Its primitive carries $x^{-2}$.`,
        ),
      ),
  ),
  method(
    'anti',
    'Collapse a trigonometric quotient',
    M`When a denominator is $1+\cos x$ or $1-\cos x$, its conjugate can manufacture a square.`,
    M`Multiplying by the conjugate gives a denominator of $\sin^2 x$. Look for a derivative of a quotient or split into $\csc^2 x$ and $\csc x\cot x$. A removable hole introduced by the conjugate must not be treated as a new pole of the original function. The half-angle formula avoids that hole.`,
    notes('11–15'),
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate exactly.',
          M`\int_0^{\pi/${3 * b}}\frac{${a}}{1+\cos(${b}x)}\,dx`,
          `${a}/(${b}*sqrt(3))`,
          'Use the cosine double-angle formula.',
          M`The primitive is $(${a}/${b})\tan(${b}x/2)$. The top angle becomes $\pi/6$, and the lower endpoint gives zero.`,
          M`\frac{${a}}{${b}\sqrt3}`,
        ),
        step(
          M`Write $1+\cos t=A\cos^2(t/2)$. Find $A$.`,
          2,
          M`Solve $\cos t=2\cos^2(t/2)-1$ for the entire denominator.`,
        ),
        step(
          M`Let $u=${b}x/2$. What is the multiplier in $dx=m\,du$?`,
          2 / b,
          M`The factor $2/${b}$ cancels the 2 in the denominator. Integrate $\sec^2 u$.`,
          frac(2, b),
        ),
      ),
  ),
  method(
    'sub',
    'Fit the missing derivative',
    M`For $\int x^m(a+x^n)^p dx$, reserve $x^{n-1}dx$. Express any leftover multiple of $x^n$ as $u-a$.`,
    M`A near match can be better than a perfect one. Substituting a whole binomial removes the root and replaces the leftover power by a linear function. If the remaining exponent is not a multiple of $n$, test a different substitution before expanding.`,
    notes('16–26, 56–61'),
    ({ a, k, anti }) =>
      solve(
        anti(
          M`\frac{x^{${2 * k - 1}}}{\sqrt{x^{${k}}+${a}}}`,
          `2/(3*${k})*(x^${k}+${a})^(3/2)-${2 * a}/${k}*sqrt(x^${k}+${a})`,
          M`\frac{2}{${3 * k}}(x^{${k}}+${a})^{3/2}-${frac(2 * a, k)}\sqrt{x^{${k}}+${a}}`,
          'Spend just enough x to create du.',
          M`With $u=x^{${k}}+${a}$, integrate $(u^{1/2}-${a}u^{-1/2})/${k}$. Differentiation restores the missing factor $u-${a}$.`,
          [0.3, 2.3],
        ),
        step(
          M`For $u=x^{${k}}+${a}$, how many powers of $x$ remain after setting aside $du$?`,
          k,
          M`Remove the exponent $${k - 1}$ from $${2 * k - 1}$. The remainder becomes $u-${a}$.`,
        ),
        step(
          M`In the transformed integrand, find the signed coefficient of $u^{-1/2}$.`,
          -a / k,
          M`First divide by $${k}$. Then distribute $u^{-1/2}$ across both terms.`,
          frac(-a, k),
        ),
      ),
  ),
  method(
    'sub',
    'Clear a ladder of radicals',
    M`A root appears both alone and inside a rational expression. Name the smallest common root so every occurrence becomes a power.`,
    M`If $t=\sqrt{x}$, then $x=t^2$ and $dx=2t\,dt$. The differential often cancels the denominator you feared. For square and cube roots together, $x=t^6$ clears both. Keep $t\ge0$ on a real square-root interval.`,
    notes('56–61') + ' · AYM finals workbook p. 2',
    ({ a, b, anti }) =>
      solve(
        anti(
          M`\frac{x+${b}}{x+${a}\sqrt x}`,
          `x-${2 * a}*sqrt(x)+${2 * (a * a + b)}*ln(sqrt(x)+${a})`,
          M`x-${2 * a}\sqrt x+${2 * (a * a + b)}\ln(\sqrt x+${a})`,
          'Set t equal to the square root, then cancel before dividing.',
          M`After cancellation, $2(t^2+${b})/(t+${a})$ is the integrand. Divide to get $2t-${2 * a}+${2 * (a * a + b)}/(t+${a})$. Integrate and undo the root.`,
          [0.2, 9],
        ),
        step(
          M`Set $t=\sqrt x$. After canceling $t$, what coefficient multiplies $(t^2+${b})/(t+${a})$?`,
          2,
          M`Since $dx=2t\,dt$, the denominator $t(t+${a})$ loses one factor.`,
        ),
        step(
          M`Divide $t^2+${b}$ by $t+${a}$. What is the constant remainder?`,
          a * a + b,
          M`Evaluate the numerator at $t=-${a}$. This remainder controls the logarithm.`,
        ),
      ),
  ),
  method(
    'sub',
    'Unnest an exponential',
    M`Several exponentials with commensurate slopes can hide a rational function. Identify the common base before trying parts.`,
    M`With $u=e^x$ the differential costs a factor $1/u$. Count it before dividing. When the numerator and denominator have equal degree, peel off their ratio of leading coefficients. The remainder may be an inverse tangent.`,
    notes('22–28, 59–60'),
    ({ a, b, anti }) =>
      solve(
        anti(
          M`\frac{${b}e^{3x}}{${a * a}+e^{2x}}`,
          `${b}*exp(x)-${a * b}*atan(exp(x)/${a})`,
          M`${b}e^x-${a * b}\arctan(e^x/${a})`,
          'Factor out one exponential for the differential.',
          M`Integrate $${b}(1-${a * a}/(u^2+${a * a}))$. The inverse tangent absorbs one factor of $${a}$ in the denominator.`,
        ),
        step(
          M`Let $u=e^x$. After using $dx=du/u$, which exponent of $u$ survives upstairs?`,
          2,
          M`Three copies enter, one pays for the change of variable.`,
        ),
        step(
          M`Write the new integrand as $${b}+B/(u^2+${a * a})$. Find $B$.`,
          -b * a * a,
          M`Subtract $${b}(u^2+${a * a})$ from $${b}u^2$. The difference is constant.`,
        ),
      ),
  ),
  method(
    'forms',
    'Split a stubborn linear numerator',
    M`A linear numerator over a quadratic can contain two integrals at once. Match the leading term of the derivative first, even when the constant looks wrong.`,
    M`Write $N=AQ'+B$ and complete the square in $Q$. Now $A$ multiplies a logarithm. The leftover $B$ multiplies an inverse tangent for a positive square sum, a logarithmic ratio for a difference of squares, or a negative power for a repeated root. The sign of the constant after completing the square decides.`,
    notes('27–41'),
    ({ a, b, k, c, anti }) => {
      const m = 2 * a * k + b,
        Q = M`x^2+${2 * a}x+${a * a + c * c}`
      return solve(
        anti(
          M`\frac{${2 * k}x+${m}}{${Q}}`,
          `${k}*ln((x+${a})^2+${c * c})+${b}/${c}*atan((x+${a})/${c})`,
          M`${k}\ln(${Q})+${frac(b, c)}\arctan\frac{x+${a}}{${c}}`,
          'Match the derivative of the denominator. Do not discard the leftover constant.',
          M`The first term integrates to $${k}\ln Q$. The rest is $${b}\int dt/(t^2+${c * c})$ with $t=x+${a}$. Differentiate both pieces to reconstruct the original numerator.`,
        ),
        step(
          M`Let $Q=${Q}$. Write the numerator as $AQ'+B$. Find $B$.`,
          b,
          M`Matching $x$ gives $A=${k}$. Subtract $${2 * a * k}$ from $${m}$.`,
        ),
        step(
          M`Complete $Q=(x+h)^2+r^2$ with $r>0$. Find $r$.`,
          c,
          M`The shift is $${a}$. Subtract its square and take the positive square root.`,
        ),
        step(
          M`What coefficient multiplies the normalized arctangent?`,
          b / c,
          M`With $u=(x+${a})/${c}$, $dx=${c}\,du$ consumes one of the two scale factors underneath.`,
          frac(b, c),
        ),
      )
    },
  ),
  method(
    'forms',
    'Read the sign under the radical',
    M`A concave quadratic under a root should suggest a shifted semicircle. Its numerator may mix the derivative of that quadratic with a constant.`,
    M`For $Q=r^2-t^2$, the $Q'$ part produces $2\sqrt Q$ and the constant produces $\arcsin(t/r)$. The scale cancels because both the radical and the differential contribute one power of $r$. Keep the argument inside $(-1,1)$ for the derivative.`,
    notes('42–46'),
    ({ a, b, k, anti }) => {
      const r = a + b,
        Q = M`${r * r - b * b}+${2 * b}x-x^2`
      return solve(
        anti(
          M`\frac{x+${k}}{\sqrt{${Q}}}`,
          `-sqrt(${r * r}-(x-${b})^2)+${b + k}*asin((x-${b})/${r})`,
          M`-\sqrt{${Q}}+${b + k}\arcsin\frac{x-${b}}{${r}}`,
          'Translate the center first.',
          M`Put $t=x-${b}$. The numerator becomes $t+${b + k}$. Integrating $t/\sqrt{${r * r}-t^2}$ gives a negative radical. The remaining constant multiplies the inverse sine.`,
          [b - r + 0.2, b + r - 0.2],
        ),
        step(
          M`Complete the square. Find the positive radius $r$ in $r^2-(x-h)^2$.`,
          r,
          M`Add $${b * b}$ to $${r * r - b * b}$ to compensate the square.`,
        ),
        step(
          M`Write $x+${k}=A Q'+B$ for the radicand $Q$. Find $A$.`,
          -0.5,
          M`Since $Q'=${2 * b}-2x$, the derivative term is negative. The leftover constant is $${b + k}$.`,
          '-1/2',
        ),
      )
    },
  ),
  method(
    'forms',
    'Distinguish two logarithms',
    M`A difference of squares splits into two real factors. Keep both logarithms until the signs are settled.`,
    M`Differentiating $\ln|u-r|-\ln|u+r|$ yields $2r/(u^2-r^2)$. Reversing the denominator reverses the sign. If a definite integral crosses either root, the primitive alone does not justify evaluating across it.`,
    notes('47–50'),
    ({ a, b, k, anti }) =>
      solve(
        anti(
          M`\frac{${k}x+${k * b + a}}{(x+${b})^2-${a * a}}`,
          `${k}/2*ln(abs((x+${b})^2-${a * a}))+1/2*ln(abs((x+${b}-${a})/(x+${b}+${a})))`,
          M`${frac(k, 2)}\ln|(x+${b})^2-${a * a}|+\frac12\ln\left|\frac{x+${b}-${a}}{x+${b}+${a}}\right|`,
          'Translate x and split the new numerator.',
          M`The $${k}u$ term yields half its coefficient times the log of the denominator. The constant term adds half the log of the absolute factor ratio. Work on one interval away from the poles.`,
          [a + 1, a + 5],
        ),
        step(
          M`After $u=x+${b}$, find the constant term in the numerator.`,
          a,
          M`Subtract $${k * b}$ from $${k * b + a}$.`,
        ),
        step(
          M`For the residual $${a}/(u^2-${a * a})$, what coefficient multiplies $1/(u+${a})$?`,
          -0.5,
          M`Multiply by $u+${a}$ and set $u=-${a}$. The other pole has the opposite coefficient.`,
          '-1/2',
        ),
      ),
  ),
  method(
    'forms',
    'Trade hyperbolic powers for a derivative',
    M`Check the sign in $\cosh^2 t-\sinh^2 t=1$. An odd power of $\cosh t$ leaves a clean differential for $\sinh t$.`,
    M`The identity follows by expanding $\cosh t=(e^t+e^{-t})/2$ and $\sinh t=(e^t-e^{-t})/2$. An extra factor of $\cosh^2$ becomes $1+\sinh^2$, whereas a circular cosine pair would give a minus.`,
    notes('15–16') + ' · ' + mid('49–64'),
    ({ a, b, anti }) =>
      solve(
        anti(
          M`\frac{\cosh^3(${b}x)}{${a * a}+\sinh^2(${b}x)}`,
          `sinh(${b}*x)/${b}-${a * a - 1}/${a * b}*atan(sinh(${b}*x)/${a})`,
          M`\frac{\sinh(${b}x)}{${b}}-${frac(a * a - 1, a * b)}\arctan\frac{\sinh(${b}x)}{${a}}`,
          'Reserve a single cosh as the differential.',
          M`After division integrate $(1+(${1 - a * a})/(u^2+${a * a}))/${b}$. Restore $u=\sinh(${b}x)$.`,
        ),
        step(
          M`With $u=\sinh(${b}x)$ what is $du/dx$ at zero?`,
          b,
          M`The chain rule gives $${b}\cosh(${b}x)$.`,
        ),
        step(
          M`Divide $1+u^2$ by $${a * a}+u^2$. Find the remainder.`,
          1 - a * a,
          M`The leading coefficients agree, so subtract the entire denominator.`,
        ),
      ),
  ),
]
