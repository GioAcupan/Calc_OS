import { M, frac } from './base'
import { solve, step } from './method'
import { problem, evaluate } from './synthesis'
export const ftcPaper = [
  problem('strategy', 'Invert the scale, then add', ({ a, b, k, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^\infty\frac{${b}\,dx}{(${a * a}+x^2)(1+(x/${a})^{${2 * k}})}`,
        `${b}*pi/${4 * a}`,
        'First scale x so the quadratic has constant term one. Which substitution exchanges zero and infinity?',
        M`Scale by $x=${a}t$ and then invert $t=1/u$ in a second copy. The differential over the quadratic is invariant after reversing bounds. Add the two copies. The weights sum to one, leaving a single arctangent. The original tail decays at least as fast as $x^{-2}$, so the pairing is valid.`,
        M`${frac(b, 4 * a)}\pi`,
      ),
      step(
        'What constant sits outside the normalized integral?',
        b / a,
        M`The scale enters once from $dx$ and twice from the quadratic.`,
      ),
      step(
        M`What is the sum of the original and inverted weights $1/(1+t^{${2 * k}})$ and $1/(1+t^{-${2 * k}})$?`,
        1,
        M`Multiply the second fraction above and below by $t^{${2 * k}}$. Divide the paired answer by two.`,
      ),
    ),
  ),
  problem('powers', 'Extract a moment from a half wave', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_1^{e^{\pi/${2 * a}}}\frac{${b}\ln x}{x}\sin^2(${a}\ln x)\,dx`,
        `${b}/${a * a}*(pi^2/16+1/4)`,
        'Substitute the whole angle. A first moment is sensitive to which side of the interval is heavier.',
        M`With $u=${a}\ln x$, split $\sin^2u=(1-\cos 2u)/2$. The first part integrates to $\pi^2/16$. For the second, parts gives a zero boundary product and a negative sine integral. The sign flips when the cosine term is subtracted.`,
        M`${frac(b, a * a)}\left(\frac{\pi^2}{16}+\frac14\right)`,
      ),
      step(
        M`What coefficient multiplies $u\sin^2u\,du$?`,
        b / (a * a),
        M`The logarithm and the differential each contribute the reciprocal of the scale.`,
      ),
      step(
        M`Evaluate $\int_0^{\pi/2}u\cos(2u)\,du$.`,
        -1 / 2,
        M`Take $dv=\cos(2u)\,du$. The sine vanishes at both ends and its integral on the interval is one.`,
      ),
    ),
  ),
  problem('lagrange', 'Maximize a product without losing the axes', ({ a, b, q }) =>
    solve(
      q(
        'Find the greatest possible value.',
        M`x^2y,\quad\frac{x^2}{${a * a}}+\frac{y^2}{${b * b}}=1`,
        `${2 * a * a * b}/(3*sqrt(3))`,
        'Eliminate the squared variable instead of dividing by an unknown coordinate.',
        M`Set $v=y/${b}$. The objective becomes $${a * a * b}(v-v^3)$ on $[-1,1]$. The endpoints yield zero, the negative stationary value gives the minimum and the positive one gives the maximum. Both signs of $x$ attain it.`,
        M`\frac{${2 * a * a * b}}{3\sqrt3}`,
      ),
      step(
        M`For $v=y/${b}$, what is $x^2$ when $v=0$?`,
        a * a,
        M`Solving the constraint gives $x^2=${a * a}(1-v^2)$.`,
      ),
      step(
        M`What positive $v$ makes the derivative vanish?`,
        '1/sqrt(3)',
        M`Cancel the positive scale in the derivative and solve $1-3v^2=0$.`,
        M`1/\sqrt3`,
      ),
    ),
  ),
  problem('polarcalc', 'Overlap two rotated petals', ({ a, k, q }) => {
    const n = 2 * k
    return solve(
      q(
        'Find the total area common to both filled roses.',
        M`r=${a}\sin(${n}\theta),\quad r=${a}\cos(${n}\theta)`,
        `${a * a}*(pi/2-1)`,
        'Both frequencies are even. On a ray, take the smaller squared radius.',
        M`Even frequency makes opposite petals identical, so absolute radius works on every ray. Substitute $u=${n}\theta$. Over whole periods the mean of the smaller squared trigonometric factor is $(1-2/\pi)/2$. Multiply by $${a * a}$ and by half the full angle. Frequency changes the number of petals but cancels out of the area.`,
        M`${a * a}\left(\frac{\pi}{2}-1\right)`,
      ),
      step(
        M`Write $\min(\sin^2u,\cos^2u)=A(1-|\cos 2u|)$. Find $A$.`,
        1 / 2,
        M`Use both double-angle identities. Taking the smaller sign introduces the absolute value.`,
      ),
      step(
        M`What is the mean of $|\cos 2u|$ over a full period?`,
        '2/pi',
        M`One positive arch of cosine integrates to two over an interval of length $\pi$ in its argument.`,
        M`2/\pi`,
      ),
    )
  }),
  problem('partial', 'Differentiate a moving integral twice', ({ a, b, q }) =>
    solve(
      q(
        M`Evaluate $F_{xy}(1,1)$.`,
        M`F(x,y)=\int_0^{x^{${a}}y^{${b}}}e^{-t^2}\,dt`,
        `-${a * b}/e`,
        'Differentiate the endpoint before looking for an antiderivative.',
        M`Set $u=x^{${a}}y^{${b}}$. Then $F_x=e^{-u^2}u_x$ and $F_{xy}=e^{-u^2}(u_{xy}-2uu_xu_y)$. At $(1,1)$, the product $u_xu_y$ equals $u_{xy}$. The exponential changes the sign of the final result.`,
        M`-\frac{${a * b}}e`,
      ),
      step(M`Find $u_{xy}(1,1)$ for the upper endpoint.`, a * b, M`Both powers contribute their exponents.`),
      step(
        M`At $u=1$, what is the derivative of $e^{-u^2}$ with respect to $u$?`,
        '-2/e',
        M`The second differentiation hits both the exponential and $u_x$.`,
        M`-2/e`,
      ),
    ),
  ),
  problem('improper', 'Cancel the endpoint before parts', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^1\frac{x^{${a - 1}}(1-x^{${3 * b}})\ln x}{1-x^{${b}}}\,dx`,
        `-1/${a * a}-1/${(a + b) ** 2}-1/${(a + 2 * b) ** 2}`,
        'Use a finite factorization. Examine the other endpoint after cancellation.',
        M`Use $(1-t^3)/(1-t)=1+t+t^2$ at $t=x^{${b}}$. For each term, parts on $[\varepsilon,1]$ gives $\int_0^1 x^{p-1}\ln x\,dx=-1/p^2$ since $x^p\ln x$ tends to zero for $p>0$. All three contributions are negative.`,
        M`-\frac1{${a * a}}-\frac1{${(a + b) ** 2}}-\frac1{${(a + 2 * b) ** 2}}`,
      ),
      step(
        'After cancellation, what is the largest exponent of x outside the logarithm?',
        a + 2 * b - 1,
        M`The largest term of the quotient is $x^{${2 * b}}$.`,
      ),
      step(
        M`Evaluate $\int_0^1 x^{${a - 1}}\ln x\,dx$.`,
        -1 / (a * a),
        M`Take the logarithm as $u$ and integrate the power. The boundary term is zero at both ends.`,
      ),
    ),
  ),
  problem('roots', 'An angle hiding inside a derivative', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^{${a}}\frac{${b}\arcsin(x/${a})}{\sqrt{${a * a}-x^2}}\,dx`,
        `${b}*pi^2/8`,
        'Read the radical as the derivative of the inverse angle. Approach the endpoint from the left.',
        M`Choose $u=\arcsin(x/${a})$. The inner slope cancels the scale from the square root. The integral becomes $${b}\int_0^{\pi/2}u\,du$. The finite transformed endpoint proves convergence of the original improper integral.`,
        M`${frac(b, 8)}\pi^2`,
      ),
      step(
        M`What factor multiplies $dx/\sqrt{${a * a}-x^2}$ in $du$?`,
        1,
        M`Differentiate the inverse sine and pull the positive scale out of the radical.`,
      ),
      step(
        'What is the limiting upper angle?',
        'pi/2',
        M`The ratio tends to one from below. Use the principal arc.`,
        M`\pi/2`,
      ),
    ),
  ),
  problem('absolute', 'Optimize a rectangle after translating a parabola', ({ a, b, q }) =>
    solve(
      q(
        M`A rectangle has its base on the $x$-axis and its top corners on this parabola. Its sides are parallel to the coordinate axes. Find its greatest possible area.`,
        M`y=${a * a}-(x-${b})^2`,
        `${4 * a ** 3}/(3*sqrt(3))`,
        'Use half the width. Equal heights enforce symmetry about the vertical axis of the parabola.',
        M`At height $${a * a}-u^2$, the two horizontal coordinates differ by $2u$. Differentiate $2u(${a * a}-u^2)$ and compare the positive stationary point with both endpoints. Translation affects the position and leaves the optimum area unchanged.`,
        M`\frac{${4 * a ** 3}}{3\sqrt3}`,
      ),
      step(
        'What is the largest possible half-width including degenerate rectangles?',
        a,
        M`At zero height, the two roots are equally far from the axis of symmetry.`,
      ),
      step(
        'At the positive stationary point, what is the squared half-width?',
        (a * a) / 3,
        M`The derivative is $${2 * a * a}-6u^2$. Both endpoints give zero area.`,
      ),
    ),
  ),
]
