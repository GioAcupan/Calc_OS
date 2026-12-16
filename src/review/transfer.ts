import { M, frac, type Generator } from '../practice/base'
import { solve, step } from '../practice/method'

// These longer variants take the final drill slot after a clean diagnostic.
export const transfer: Generator[] = [
  ({ a, b, q }) =>
    solve(
      q(
        'After expansion into powers of x, what coefficient multiplies the reciprocal term?',
        M`\frac{(${a}\sqrt x-${b})^3}{x^2},\quad x>0`,
        -3 * a * a * b,
        'Find the term containing exactly two square roots.',
        M`There are three ways to choose the constant $-${b}$ once and the root twice. The numerator term is $-${3 * a * a * b}x$, so division produces $-${3 * a * a * b}/x$.`,
      ),
      step(
        'How many root factors must appear in the numerator term?',
        2,
        'The desired numerator exponent is one.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'A change of variable gives the identity below. Determine the positive scale k.',
        M`x^2-${2 * a}x+${a * a + b * b}=${b * b}(1+u^2),\quad u=k(x-${a})`,
        1 / b,
        'The coefficient of the shifted square must equal one.',
        M`The left side equals $(x-${a})^2+${b * b}$. This requires $${b * b}k^2=1$. Choose the positive root.`,
        frac(1, b),
      ),
      step('What is the minimum of the left side?', b * b, 'Substitute the center of the square.'),
    ),
  ({ a, b, c, n, q }) =>
    solve(
      q(
        'Find $A$, the coefficient of the first-power term at the repeated root.',
        M`\frac{${a}x+${b}}{(x-${c})^2(x+${n})}\quad=\frac A{x-${c}}+\frac B{(x-${c})^2}+\frac C{x+${n}}`,
        (a * n - b) / (c + n) ** 2,
        'Start at the negative root. Then match the leading powers.',
        M`Clearing and substituting $-${n}$ isolates $C$. The quadratic terms on the right must cancel, so $A=-C$.`,
        frac(a * n - b, (c + n) ** 2),
      ),
      step(
        'What is $C$?',
        (b - a * n) / (c + n) ** 2,
        'The square factor at the negative root is the square of the sum of the root magnitudes.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find the total length of the allowed inputs.',
        M`y=\ln\!\left(\frac{(x-${a})^2-${b * b}}{${(b + c) ** 2}-(x-${a})^2}\right)`,
        2 * c,
        'Let the absolute distance from the center be r. Locate positive ratios on the nonnegative r axis.',
        M`The quotient is positive only for $${b}<|x-${a}|<${b + c}$. Each side of the center contributes an interval of length $${c}$.`,
      ),
      step(
        'What is the outer radius of the valid set?',
        b + c,
        'A zero denominator marks the outer boundary.',
      ),
    ),
  ({ a, b, n, q }) =>
    solve(
      q(
        'Find the sum of the two real solutions.',
        M`e^{2x}-${a + b + 7}e^x+${a * (b + 7)}=0`,
        'ln(' + a * (b + 7) + ')',
        'Treat the equation as quadratic in the exponential.',
        M`Factor the quadratic in $u=e^x$ as $(u-${a})(u-${b + 7})=0$. Both roots are positive. Adding their logs gives the log of their product.`,
        M`\ln ${a * (b + 7)}`,
      ),
      step(
        'What is the product of the two exponential roots?',
        a * (b + 7),
        'Use the constant term of the monic quadratic.',
      ),
    ),
  ({ a, n, pick, q }) => {
    const d = pick([3, 4, 6])
    return solve(
      q(
        'At what angle in $[0,2\\pi)$ does a positive radius reach this same point?',
        M`(r,\theta)=(-${a},${n * 2}\pi-\pi/${d})`,
        d - 1 + '*pi/' + d,
        'A negative radius puts the point on the opposite ray.',
        M`Reduce the angle to $-\pi/${d}$. Changing the radius sign requires another half turn.`,
        M`${frac(d - 1, d)}\pi`,
      ),
      step(
        'How many radians must be added to reverse a ray in a half turn?',
        'pi',
        'Half a revolution is half of $2\\pi$.',
        M`\pi`,
      ),
    )
  },
  ({ a, b, c, q }) =>
    solve(
      q(
        M`Set $u=\cos x$. After rewriting as a polynomial times $du$, find the coefficient of $u^{${b + 2}}$.`,
        M`${a}\sin^5 x\cos^{${b}}x\,dx`,
        2 * a,
        'Save one sine factor for the differential.',
        M`$du=-\sin x\,dx$, leaving $-${a}(1-u^2)^2u^{${b}}$. The middle term carries two minus signs.`,
      ),
      step('How many powers of sine remain after saving the differential?', 4, 'Reserve one sine.'),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'A horizontal strip is rotated about the given vertical axis. Give the cross-sectional area divided by $\\pi$.',
        M`y=x^2,\quad y=${2 * a}x,\quad y_{\rm slice}=${a * a},\quad x_{\rm axis}=${2 * a + b}`,
        (2 * a + b - a / 2) ** 2 - (a + b) ** 2,
        'Find both distances to the axis. Subtract the squared radii.',
        M`The slice reaches from $${frac(a, 2)}$ to $${a}$. The left end is farther from the axis, so subtract $${a + b}^2$ from $(${frac(3 * a + 2 * b, 2)})^2$.`,
        frac((3 * a + 2 * b) ** 2 - 4 * (a + b) ** 2, 4),
      ),
      step('Find the outer radius.', 2 * a + b - a / 2, 'Subtract the smaller x coordinate from the axis.'),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Which value of k allows a continuous extension? The sign function gives −1 for negative inputs and 1 for positive inputs.',
        M`f(x)=\frac{${a}(x-${b})+k|x-${b}|}{x-${b}}+${c}\,\operatorname{sgn}(x-${b})`,
        -c,
        'The sign function is minus one on the left and plus one on the right.',
        M`The expression reduces to $${a}+(k+${c})\operatorname{sgn}(x-${b})$. The coefficient of the jump must vanish.`,
      ),
      step(
        'For the right side, what is the ratio of the absolute difference to the signed difference?',
        1,
        'On the right the difference is positive.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find the limit by rationalizing.',
        M`\lim_{x\to+\infty}\left(\sqrt{${a * a}x^2+${b}x+${c}}-${a}x\right)`,
        b / (2 * a),
        'Multiply by the conjugate and divide the remaining ratio by x.',
        M`The numerator becomes $${b}x+${c}$. The denominator divided by $x$ tends to $${2 * a}$.`,
        frac(b, 2 * a),
      ),
      step('What coefficient of x survives in the rationalized numerator?', b, 'The quadratic terms cancel.'),
    ),
  ({ a, b, n, q }) =>
    solve(
      q(
        'Find the coefficient $K$ for the change of variable.',
        M`u=(${a}x^2+${b})^{${n}},\quad x(${a}x^2+${b})^{${n - 1}}\,dx=K\,du`,
        1 / (2 * a * n),
        'Differentiate the proposed substitution, including the inner quadratic.',
        M`$du=${2 * a * n}x(${a}x^2+${b})^{${n - 1}}\,dx$. Divide to isolate the requested factor.`,
        frac(1, 2 * a * n),
      ),
      step(
        'What constant multiplies the variable factors in $du$?',
        2 * a * n,
        'Multiply the outer exponent by the inner derivative coefficient.',
      ),
    ),
  ({ a, b, c, n, q }) =>
    solve(
      q(
        'Choose B for the stated derivative, with A constant.',
        M`F=A\ln(x^2+${a * a})+B\arctan(x/${a}),\quad F'=\frac{${2 * b}x+${c}}{x^2+${a * a}}`,
        c / a,
        'Combine both derivatives over the same denominator.',
        M`The combined numerator is $2Ax+${a}B$. Compare the constant with $${c}$.`,
        frac(c, a),
      ),
      step(
        'What constant A matches the linear term?',
        b,
        'Only the logarithmic derivative has a linear numerator.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find the rate of change of y with time at this instant.',
        M`x^2+y^2=${a * a + b * b},\quad (x,y)=(${a},${b}),\quad \frac{dx}{dt}=${c}`,
        (-a * c) / b,
        'Both x and y depend on time.',
        M`Differentiate the constraint to get $x\dot x+y\dot y=0$. The point moves right on the upper arc, so the vertical rate is negative.`,
        frac(-a * c, b),
      ),
      step(
        'What is the slope of the tangent with respect to x?',
        -a / b,
        'Divide the negative horizontal coordinate by the vertical coordinate.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find the smallest value on the constraint.',
        M`f=x^2+y^2,\quad x+y=${a + b}`,
        (a + b) ** 2 / 2,
        'Substitute for y. Complete the square in x.',
        M`The restriction is $2(x-${frac(a + b, 2)})^2+${frac((a + b) ** 2, 2)}$. Its minimum occurs at equal coordinates.`,
        frac((a + b) ** 2, 2),
      ),
      step(
        'What x gives the stationary point?',
        (a + b) / 2,
        'Differentiate the restricted quadratic.',
        frac(a + b, 2),
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find the limit of the right-endpoint sums.',
        M`\lim_{n\to\infty}\sum_{i=1}^n\left(${b}+\frac{${a}i}{n}\right)^2\frac{${a}}{n}`,
        a * b * b + a * a * b + a ** 3 / 3,
        'Expand first and sum the constant, linear and square terms separately.',
        M`The limits of the three terms are $${a * b * b}$, $${a * a * b}$ and $${frac(a ** 3, 3)}$. They also sum to the area under $x^2$ from $${b}$ to $${a + b}$.`,
        frac((a + b) ** 3 - b ** 3, 3),
      ),
      step(
        'What is the limit of the sum of the square terms in i alone?',
        a ** 3 / 3,
        'Use the leading cubic term of the sum of squares.',
      ),
    ),
  ({ a, b, c, q }) =>
    solve(
      q(
        'Find t where this line meets the plane.',
        M`(x,y,z)=(1,0,2)+t(${a},-1,${b}),\quad x-y+z=${c + 4}`,
        (c + 1) / (a + b + 1),
        'Substitute the three line coordinates into the plane equation.',
        M`The equation becomes $3+${a + 1 + b}t=${c + 4}$. Solve for the parameter.`,
        frac(c + 1, a + 1 + b),
      ),
      step(
        'What is the coefficient of t in the plane equation after substitution?',
        a + b + 1,
        'The subtraction of the negative y component gives a positive contribution.',
      ),
    ),
]
