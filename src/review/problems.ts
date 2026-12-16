import { coef, frac, M, pi, plus, type Generator } from '../practice/base'
import { solve, step } from '../practice/method'

// In each group the first variant is a diagnostic, the middle two train the
// operations, and the fourth is reserved for transfer in the closed-book check.
export const foundations: Generator[] = [
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Evaluate without a calculator.',
        M`${a * a}^{-3/2}`,
        1 / a ** 3,
        'Take the positive square root first.',
        M`The root is $${a}$. Cube it and take the reciprocal.`,
        frac(1, a ** 3),
      )
    if (v === 1)
      return q(
        'Give the exponent of the resulting single power.',
        M`\frac{x^{${n}} \sqrt{x}}{x^{${a}/3}},\quad x>0`,
        n + 0.5 - a / 3,
        'Use a common denominator of six.',
        M`Combine exponents as $${n}+1/2-${a}/3$. Subtract the entire denominator exponent.`,
        frac(6 * n + 3 - 2 * a, 6),
      )
    if (v === 2)
      return q(
        M`For $x\ne${a}$, find the constant term after simplification.`,
        M`\frac{x^3-${a ** 3}}{x-${a}}+${b}`,
        a * a + b,
        'Factor the difference of cubes.',
        M`The quotient becomes $x^2+${a}x+${a * a}$. Add the outside constant. The original hole remains.`,
      )
    return solve(
      q(
        'After simplifying into powers, what coefficient multiplies $1/x$?',
        M`\frac{(${a}x+${b})(x-${c})}{x^2},\quad x\ne0`,
        b - a * c,
        'Which numerator degree becomes negative one?',
        M`The linear terms are $-${a * c}x$ and $${b}x$. Only those terms yield a reciprocal after division.`,
      ),
      step('Which exponent of the numerator gives $1/x$?', 1, 'Subtract two from each exponent.'),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the missing constant.',
        M`x^2-${2 * a}x+${b}=(x-${a})^2+C`,
        b - a * a,
        'Compare constants after expanding.',
        M`The square contributes $${a * a}$, so $C=${b}-${a * a}$.`,
      )
    if (v === 1)
      return q(
        'Give the value of the simplified expression at zero by continuous extension.',
        M`\frac{\sqrt{${a * a}+${b}x}-${a}}{x}`,
        b / (2 * a),
        'Multiply top and bottom by the conjugate.',
        M`The product on top is $${b}x$. Cancel $x$ before substituting zero into the remaining denominator.`,
        frac(b, 2 * a),
      )
    if (v === 2)
      return q(
        'Find the maximum of the radicand.',
        M`\sqrt{${c}+${2 * a * n}x-${n}x^2}`,
        c + n * a * a,
        'Pull out the negative coefficient before completing the square.',
        M`The expression under the root is $${c + n * a * a}-${n}(x-${a})^2$. Its peak occurs at $x=${a}$.`,
      )
    return solve(
      q(
        'Find the width of the real domain.',
        M`y=\sqrt{${b * b} - (${a}x-${c})^2}`,
        (2 * b) / a,
        'Impose a nonnegative radicand and solve a double inequality.',
        M`From $-${b}\le ${a}x-${c}\le ${b}$ the endpoints are $(${c}\pm ${b})/${a}$. The shift cancels in their difference.`,
        frac(2 * b, a),
      ),
      step(
        'What is the largest allowed magnitude of the linear expression?',
        b,
        'Take the positive root of the constant.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the remainder on polynomial division.',
        M`\frac{x^2+${b}x+${c}}{x-${a}}`,
        a * a + b * a + c,
        'Set the divisor to zero in the polynomial identity.',
        M`In $N(x)=(x-${a})Q(x)+R$, evaluate $N(${a})$.`,
      )
    if (v === 1)
      return q(
        'Find the constant $B$.',
        M`D=x^2+${2 * b}x+${b * b + c},\quad ${2 * a}x+${c}=A D'+B`,
        c - 2 * a * b,
        'Match the coefficient of x first.',
        M`Since $D'=2x+${2 * b}$, $A=${a}$ and $B=${c}-${2 * a * b}$.`,
      )
    if (v === 2)
      return q(
        'Find the coefficient $B$ of the repeated factor.',
        M`\frac{${b}x+${c}}{(x-${a})^2(x+${n})}\quad=\frac A{x-${a}}+\frac B{(x-${a})^2}+\frac C{x+${n}}`,
        (a * b + c) / (a + n),
        'Clear every denominator. Only one term survives at the repeated root.',
        M`Plug in $x=${a}$ after clearing. This gives $${a * b + c}=${a + n}B$.`,
        frac(a * b + c, a + n),
      )
    const rem = c - a * b
    return solve(
      q(
        'After division, find $B$ for constants $Q,A,B$.',
        M`D=x^2+${b}x+${n},\quad ${a}x^2+${c}x+1=QD+A D'+B`,
        1 - a * n - (rem * b) / 2,
        'Q is constant. Subtract QD and then remove a multiple of the derivative.',
        M`$Q=${a}$ leaves $${coef(rem)}x${plus(1 - a * n)}$. Thus $A=${frac(rem, 2)}$ and $B=${1 - a * n}-${b}A$.`,
        frac(2 - 2 * a * n - rem * b, 2),
      ),
      step('What is the polynomial quotient $Q$?', a, 'Divide leading terms.'),
      step(
        'What multiplier $A$ matches the linear remainder term?',
        rem / 2,
        'Match the residual linear coefficient against twice A.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find $f(g(0))$.',
        M`f(t)=t^2-${a},\quad g(x)=${b}-x`,
        b * b - a,
        'Start with the inner function.',
        M`$g(0)=${b}$, so square $${b}$ and subtract $${a}$.`,
      )
    if (v === 1)
      return q(
        M`Evaluate $f^{-1}(${a * a})$.`,
        M`f(x)=(x-${b})^2,\quad x\le ${b}`,
        b - a,
        'The given branch determines the square root sign.',
        M`$x-${b}$ must be nonpositive, so $x=${b}-${a}$.`,
      )
    if (v === 2)
      return q(
        'Give the lower endpoint of the domain.',
        M`f(x)=\ln\!\left(\frac{x+${a}}{${b}-x}\right)`,
        -a,
        'Make a sign chart at the numerator zero and the pole.',
        M`The quotient is positive exactly on $(-${a},${b})$. Both endpoints are excluded.`,
      )
    return solve(
      q(
        'Find the length of the interval where both functions exist.',
        M`f(x)=\sqrt{x-${c}},\quad g(x)=\ln(${a * a}-(x-${c + n})^2)`,
        a + Math.min(a, n),
        'Intersect the two domains before measuring.',
        M`The lower bound is the greater of $${c}$ and $${c + n - a}$. The upper bound is $${c + n + a}$. Subtract even when an endpoint is open.`,
      ),
      step(
        'What is the upper endpoint for the logarithm?',
        c + n + a,
        'Solve for the center plus the radius.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Solve for $x$.',
        M`\ln x+\ln ${b}=\ln ${a * b}`,
        a,
        'Combine the logs as a product.',
        M`Exponentiating gives $${b}x=${a * b}$ with $x>0$.`,
      )
    if (v === 1)
      return q(
        'Solve for $x$.',
        M`${a}^{2x-${c}}=${a ** n}`,
        (c + n) / 2,
        'Express both sides with the same base.',
        M`The right side is $${a}^{${n}}$, hence $2x-${c}=${n}$.`,
        frac(c + n, 2),
      )
    if (v === 2)
      return q(
        'Evaluate exactly.',
        M`\sinh(\ln ${a})`,
        (a * a - 1) / (2 * a),
        'Use the two exponentials in the definition.',
        M`$e^{\ln ${a}}=${a}$ and $e^{-\ln ${a}}=1/${a}$. Take half their difference.`,
        frac(a * a - 1, 2 * a),
      )
    return solve(
      q(
        'Find $e^t$.',
        M`\cosh t=${frac(a * a + 1, 2 * a)},\quad t<0`,
        1 / a,
        'Find the sign of sinh before using the difference of squares.',
        M`$\sinh t=${frac(1 - a * a, 2 * a)}$ since $t<0$. Add it to $\cosh t$ to recover $e^t$.`,
        frac(1, a),
      ),
      step(
        'What is the signed value of $\\sinh t$?',
        (1 - a * a) / (2 * a),
        'Take the negative root of $\\cosh^2t-1$.',
      ),
    )
  },
  ({ a, b, c, n, pick, q }, v) => {
    const d = pick([3, 4, 6])
    if (v === 0)
      return q(
        'Convert to radians.',
        M`${30 * a}^\circ`,
        a + '*pi/6',
        'Multiply degrees by $\\pi/180$.',
        M`Divide $${30 * a}$ by $180$ before multiplying by $\pi$.`,
        pi(a, 6),
      )
    if (v === 1)
      return q(
        'Return the principal angle in radians.',
        M`\arcsin\!\left(\sin\left(${pi((2 * b + 1) * d + 1, d)}\right)\right)`,
        '-pi/' + d,
        'Remove whole turns, then reflect into the output interval.',
        M`The reduced angle is $\pi+\pi/${d}$. Its sine is negative. The principal angle is $-\pi/${d}$.`,
        pi(-1, d),
      )
    if (v === 2)
      return q(
        'Find the polar angle in $[0,2\\pi)$ for positive radius.',
        M`(x,y)=(-${a}\cos(\pi/${d}),-${a}\sin(\pi/${d}))`,
        d + 1 + '*pi/' + d,
        'Read the signs of both coordinates.',
        M`Both are negative. Add $\pi$ to the reference angle $\pi/${d}$.`,
        pi(d + 1, d),
      )
    return solve(
      q(
        'Find the largest solution in radians.',
        M`\cos(${n}t)=\cos(\pi/${d}),\quad 0\le t<${2 * c}\pi`,
        2 * c * n * d - 1 + '*pi/' + n * d,
        'Work in the angle nt and look just below the final whole turn.',
        M`The last match has $${n}t=${2 * c * n}\pi-\pi/${d}$. Divide every term by $${n}$.`,
        pi(2 * c * n * d - 1, n * d),
      ),
      step(
        'How many turns does the argument traverse?',
        c * n,
        'Multiply the number of turns by the angular frequency.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the squared secant.',
        M`\tan t=${a}`,
        1 + a * a,
        'Divide the circle identity by cosine squared.',
        M`$\sec^2t=1+\tan^2t=1+${a * a}$.`,
      )
    if (v === 1)
      return q(
        'Compute $\\cos(2t)$.',
        M`\sin t=${frac(a, a + b)}`,
        1 - (2 * a * a) / (a + b) ** 2,
        'Choose the double angle form that uses only sine.',
        M`Use $1-2\sin^2t$ so no quadrant choice is needed.`,
        frac((a + b) ** 2 - 2 * a * a, (a + b) ** 2),
      )
    if (v === 2)
      return q(
        M`Find the coefficient of $\sin(${b}x)$ after expanding into positive frequencies.`,
        M`${a}\sin(${c}x)\cos(${c + b}x)`,
        -a / 2,
        'The difference of the two angles is negative.',
        M`Product to sum gives $\tfrac{${a}}2[\sin(${2 * c + b}x)+\sin(-${b}x)]$. Sine is odd.`,
        frac(-a, 2),
      )
    return solve(
      q(
        'After reducing all powers, find the constant term.',
        M`${a}\sin^2(${n}t)\cos^2(${n}t)+${b}\cos^2t`,
        a / 8 + b / 2,
        'Use the double-angle identity on the product first.',
        M`The product becomes $(1-\cos(${4 * n}t))/8$. The last term adds $${b}/2$ to the constant.`,
        frac(a + 4 * b, 8),
      ),
      step(
        'Which positive frequency occurs in the product after reduction?',
        4 * n,
        'The double angle and the power reduction each double the frequency.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the larger intersection abscissa.',
        M`y=x^2,\quad y=${a}x`,
        a,
        'Equate and factor.',
        M`$x(x-${a})=0$. Keep both roots until choosing the larger one.`,
      )
    if (v === 1)
      return q(
        'Find the vertical gap between the curves at the indicated point.',
        M`y=|x-${a + b}|,\quad y=${b + c},\quad x=${a}`,
        c,
        'Evaluate each height first.',
        M`The absolute value gives $${b}$. The horizontal line is $${b + c}$ units above the axis. Subtract.`,
      )
    if (v === 2)
      return q(
        'Evaluate using symmetry.',
        M`f(x)=x^3\cos x+${a}x^2,\quad f(${b})+f(-${b})`,
        2 * a * b * b,
        'Cosine is even. Its product with a cube is odd.',
        M`Only the even part survives twice, giving $2(${a})(${b})^2$.`,
      )
    const m = n + c
    return solve(
      q(
        'Find the horizontal slice length in the bounded region at the given height.',
        M`y=x^2,\quad y=${m}x,\quad y_{\rm slice}=${n * n}`,
        n - (n * n) / m,
        'Solve for the two x coordinates at the same height.',
        M`The right endpoint is $${n}$. The line gives $x=${frac(n * n, m)}$ on the left. Subtract left from right.`,
        frac(n * c, m),
      ),
      step(
        'What is the left x coordinate?',
        (n * n) / m,
        'The bounded region lies in the first quadrant. Invert the line.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Evaluate the limit.',
        M`\lim_{x\to ${a}}\frac{x^2-${a * a}}{x-${a}}`,
        2 * a,
        'Factor the numerator.',
        M`Off the hole the quotient is $x+${a}$. Approach the point in this simpler formula.`,
      )
    if (v === 1)
      return q(
        'Find the left-hand limit.',
        M`\lim_{x\to ${a}^-}\frac{${b}|x-${a}|}{x-${a}}`,
        -b,
        'On the left, the signed difference is negative.',
        M`There $|x-${a}|=-(x-${a})$. Cancel to get a negative constant.`,
      )
    if (v === 2)
      return q(
        'Find $k$ for continuity at the join.',
        M`f(x)=\begin{cases}${a}x-${c}&x<${n}\\ k+x^2&x\ge ${n}\end{cases}`,
        a * n - c - n * n,
        'Match the two formulas at the boundary.',
        M`The left limit is $${a * n - c}$ and the right value is $k+${n * n}$. Set them equal.`,
      )
    return solve(
      q(
        'Find the right-hand limit.',
        M`\lim_{x\to ${a * a}^+}\frac{|x-${a * a}|}{\sqrt x-${a}}\cdot\frac1{x+${b}}`,
        (2 * a) / (a * a + b),
        'Resolve the absolute value, then use a conjugate.',
        M`From the right the numerator is $x-${a * a}$. Dividing by the root difference leaves $\sqrt x+${a}$. Divide its limit by $${a * a + b}$.`,
        frac(2 * a, a * a + b),
      ),
      step(
        'What is the limiting value of the conjugate?',
        2 * a,
        'In the sum of the roots, substitute directly.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Evaluate the limit.',
        M`\lim_{x\to\infty}\frac{${a}x^2-1}{${b}x^2+x}`,
        a / b,
        'Divide through by the highest power.',
        M`After division by $x^2$, the reciprocal terms vanish. Only the leading coefficients remain.`,
        frac(a, b),
      )
    if (v === 1)
      return q(
        'Evaluate in radians.',
        M`\lim_{x\to0}\frac{\sin(${a}x)}{e^{${b}x}-1}`,
        a / b,
        'Divide the top and bottom by x and use two standard limits.',
        M`The top over $x$ tends to $${a}$ and the bottom over $x$ tends to $${b}$.`,
        frac(a, b),
      )
    if (v === 2)
      return q(
        'Evaluate the limit, watching the direction.',
        M`\lim_{x\to-\infty}\frac{\sqrt{${a * a}x^2+${c}}}{${n}x}`,
        -a / n,
        'The positive square root of x squared is negative x here.',
        M`Factor $|x|$ out of the root. The ratio $|x|/x$ is $-1$, so the leading ratio is negative.`,
        frac(-a, n),
      )
    return solve(
      q(
        'Evaluate the limit.',
        M`\lim_{x\to+\infty}x^2\left(1-\cos\frac{${a}}{${n}x}\right)`,
        (a * a) / (2 * n * n),
        'Let the small angle be u. Use a half-angle identity.',
        M`$1-\cos u=2\sin^2(u/2)$. Since $\sin(u/2)/(u/2)\to1$, the limit is $${a}^2/(2\cdot ${n}^2)$.`,
        frac(a * a, 2 * n * n),
      ),
      step('What is the limit of $(1-\\cos u)/u^2$ at zero?', 0.5, 'Reduce by the half-angle identity.'),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        M`Find $f'(1)$.`,
        M`f(x)=${a}x^{${n}}-${b}x`,
        a * n - b,
        'Bring down the exponent.',
        M`$f'(x)=${a * n}x^{${n - 1}}-${b}$. Substitute $1$.`,
      )
    if (v === 1)
      return q(
        M`Find $f'(0)$.`,
        M`f(x)=(x+${a})e^{\sin(${b}x)}`,
        1 + a * b,
        'Use the product rule before the two chain rules.',
        M`At zero the first term is $1$. The other term multiplies $${a}$ by $e^0\cos(0)\cdot ${b}$.`,
      )
    if (v === 2)
      return q(
        M`Find $f'(1)$.`,
        M`f(x)=\frac{(${a}x+1)^2}{x+${c}}`,
        (2 * a * (a + 1) * (1 + c) - (a + 1) ** 2) / (1 + c) ** 2,
        'Apply the quotient rule and differentiate the squared numerator as a chain.',
        M`At $1$ the numerator has value $${(a + 1) ** 2}$ and derivative $${2 * a * (a + 1)}$. Form $(vu'-uv')/v^2$ with $v=${c + 1}$ and $v'=1$.`,
        frac(2 * a * (a + 1) * (1 + c) - (a + 1) ** 2, (1 + c) ** 2),
      )
    return solve(
      q(
        M`Given the data, find $H'(${c})$.`,
        M`H(x)=f(g(x)^2),\quad g(${c})=${a},\quad g'(${c})=-${b},\quad f'(${a * a})=${n}`,
        -2 * a * b * n,
        'Differentiate the squaring operation too.',
        M`$H'=f'(g^2)\,2g\,g'$. The outer derivative is evaluated at $${a * a}$, so multiply $${n}$ by $${-2 * a * b}$.`,
      ),
      step(
        'What is the derivative of the inner square at the given point?',
        -2 * a * b,
        'Multiply twice the inner value by its derivative.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        M`Find $f'(0)$.`,
        M`f(x)=\ln|${a}x-${b}|`,
        -a / b,
        'Divide the inner derivative by the signed inner value.',
        M`The derivative is $${a}/(${a}x-${b})$. The sign of the denominator survives.`,
        frac(-a, b),
      )
    if (v === 1)
      return q(
        M`Use logarithmic differentiation to find $y'(${b})$.`,
        M`y=x^{x-${b}},\quad x>0`,
        'ln(' + b + ')',
        'Take logs before differentiating the variable power.',
        M`$y'/y=\ln x+(x-${b})/x$. At $x=${b}$ the second term vanishes and $y=1$.`,
        M`\ln ${b}`,
      )
    if (v === 2)
      return q(
        'Find the multiplier $C$.',
        M`\frac{d}{dx}\left[C\arcsin\!\left(\frac{${a}x}{${b}}\right)\right]\quad=\frac1{\sqrt{${b * b}-${a * a}x^2}}`,
        1 / a,
        'Pull the positive scale out of the radical.',
        M`The chain factor $${a}/${b}$ combines with the $${b}$ from the root. The numerator becomes $${a}C$.`,
        frac(1, a),
      )
    return solve(
      q(
        'Determine the constant $B$ that makes the identity true.',
        M`F(x)=B\arctan\!\left(\frac{${a}x-${c}}{${b}}\right),\quad F'(x)=\frac{${n}}{${b * b}+(${a}x-${c})^2}`,
        n / (a * b),
        'Differentiate the candidate, then multiply numerator and denominator by the scale squared.',
        M`The inner derivative is $${frac(a, b)}$. Clearing the fraction in $1+u^2$ makes the numerator $${a * b}B$. Match it to $${n}$.`,
        frac(n, a * b),
      ),
      step(
        'With $B=1$, what numerator appears over the stated denominator?',
        a * b,
        'Multiply the inner derivative by the square of the scale.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the speed at $t=0$.',
        M`x=${a}t,\quad y=${b}t+t^2`,
        'sqrt(' + (a * a + b * b) + ')',
        'Compute the two velocity components.',
        M`The velocity is $(${a},${b})$ at zero. Take its Euclidean length.`,
        M`\sqrt{${a * a + b * b}}`,
      )
    if (v === 1)
      return q(
        'Find the slope at the marked point.',
        M`x^2+y^2=${a * a + b * b},\quad P=(${a},${b})`,
        -a / b,
        'Differentiate both sides with respect to x.',
        M`$2x+2yy'=0$ gives $y'=-x/y$. Evaluate at the marked point.`,
        frac(-a, b),
      )
    if (v === 2)
      return q(
        'Use the differential to estimate the change in y.',
        M`y=x^3,\quad x=${a},\quad dx=${frac(c, 100)}`,
        (3 * a * a * c) / 100,
        'Use the local tangent slope times the input change.',
        M`$dy=3x^2\,dx$. Multiply $${3 * a * a}$ by $${frac(c, 100)}$. This is the linear prediction.`,
        frac(3 * a * a * c, 100),
      )
    return solve(
      q(
        'Find the second derivative with respect to x at $t=1$.',
        M`x=${a}t^2,\quad y=${b}t^3`,
        (3 * b) / (4 * a * a),
        'Simplify the slope as a function of time before differentiating it.',
        M`$dy/dx=${frac(3 * b, 2 * a)}t$. Its time derivative still needs division by $dx/dt=${2 * a}t$. Set $t=1$ last.`,
        frac(3 * b, 4 * a * a),
      ),
      step('Find the slope at $t=1$.', (3 * b) / (2 * a), 'Divide vertical velocity by horizontal velocity.'),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the stationary input.',
        M`f(x)=x^2-${2 * a}x+${b}`,
        a,
        'Set the derivative equal to zero.',
        M`Solve $2x-${2 * a}=0$. The positive second derivative confirms a minimum.`,
      )
    if (v === 1)
      return q(
        'Where is the local maximum? Enter its x coordinate.',
        M`f'(x)=(x+${a})(x-${b})`,
        -a,
        'Make a sign chart of the derivative.',
        M`The signs run positive, negative, positive. At $-${a}$ the function changes from increasing to decreasing.`,
      )
    if (v === 2)
      return q(
        'Find the inflection abscissa.',
        M`f(x)=x^3-${3 * a}x^2+${b}x`,
        a,
        'Check the sign of the second derivative on both sides.',
        M`$f''=6x-${6 * a}$ changes from negative to positive at $x=${a}$.`,
      )
    const m = a + n
    return solve(
      q(
        'Find the absolute maximum value on the given interval.',
        M`f(x)=x^3-${3 * a * a}x,\quad -${a + 1}\le x\le ${m}`,
        Math.max(2 * a ** 3, m ** 3 - 3 * a * a * m),
        'Compare the interior peak with the right endpoint.',
        M`$f'=3(x+${a})(x-${a})$ gives a peak at $-${a}$ and a trough at $${a}$. The left endpoint is on the increasing approach to the peak. Compare $${2 * a ** 3}$ with $${m ** 3 - 3 * a * a * m}$.`,
      ),
      step(
        'At what input is the interior local maximum?',
        -a,
        'Locate the positive-to-negative change of derivative.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the subinterval width for an equal partition.',
        M`[${-a},${b}],\quad n=${n}`,
        (a + b) / n,
        'Divide the length by the count.',
        M`The total length is $${b}-(-${a})=${a + b}$.`,
        frac(a + b, n),
      )
    if (v === 1)
      return q(
        'Evaluate this right-endpoint sum for the function $f(x)=x$.',
        M`\sum_{i=1}^{${n}}\left(\frac{${a}i}{${n}}\right)\frac{${a}}{${n}}`,
        (a * a * (n + 1)) / (2 * n),
        'Extract the constant factors and use the sum of the first n integers.',
        M`Multiply $${(n * (n + 1)) / 2}$ by the square of the width $${frac(a, n)}$.`,
        frac(a * a * (n + 1), 2 * n),
      )
    if (v === 2)
      return q(
        'A particle has the velocity below. Compute the total distance traveled.',
        M`v(t)=t-${a},\quad 0\le t\le ${a + b}`,
        (a * a + b * b) / 2,
        'Sketch the line. Add the two unsigned triangles.',
        M`It reverses at $t=${a}$. Both triangles have equal base and height within each one, giving $(${a}^2+${b}^2)/2$.`,
        frac(a * a + b * b, 2),
      )
    return solve(
      q(
        M`Find $A'(1)$.`,
        M`A(x)=\int_{x^2}^{${a}x}(t^2+${b})\,dt`,
        a * (a * a + b) - 2 * (1 + b),
        'Each moving endpoint contributes its height times its rate.',
        M`The upper edge gives $${a}(${a * a}+${b})$. Subtract the lower contribution $2(1+${b})$.`,
      ),
      step(
        'What is the lower contribution before subtraction?',
        2 * (1 + b),
        'Evaluate the integrand at the lower edge and multiply by its rate.',
      ),
    )
  },
  ({ a, b, c, n, q }, v) => {
    if (v === 0)
      return q(
        'Find the squared distance.',
        M`P=(1,2,3),\quad Q=(${1 + a},${2 - b},${c + 3})`,
        a * a + b * b + c * c,
        'Subtract corresponding coordinates.',
        M`The displacement is $(${a},-${b},${c})$. Add the three squares and stop before taking a root.`,
      )
    if (v === 1)
      return q(
        'Find $k$ so the directions are perpendicular.',
        M`u=(${a},1,-${b}),\quad v=(${c},k,${n})`,
        b * n - a * c,
        'The sum of component products should vanish.',
        M`$${a * c}+k-${b * n}=0$. Solve for the middle coefficient.`,
      )
    if (v === 2)
      return q(
        'Holding y fixed, find the x slope at the given point.',
        M`z=x^2y+${a}y^2,\quad (x,y)=(${b},${c})`,
        2 * b * c,
        'First substitute the fixed y coordinate alone.',
        M`The second term becomes constant. Differentiate $${coef(c)}x^2$ at $x=${b}$.`,
      )
    return solve(
      q(
        'Find the signed component of w in the direction from P to Q.',
        M`P=(1,1),\quad Q=(${3 * n + 1},${1 - 4 * n}),\quad w=(${a},${b})`,
        (3 * a - 4 * b) / 5,
        'Normalize the displacement before taking the dot product.',
        M`The displacement is $(${3 * n},-${4 * n})$, with length $${5 * n}$. Thus the unit vector is $(3/5,-4/5)$ and the component is $(${3 * a}-${4 * b})/5$.`,
        frac(3 * a - 4 * b, 5),
      ),
      step('How long is the displacement?', 5 * n, 'Use the Pythagorean theorem.'),
    )
  },
]
