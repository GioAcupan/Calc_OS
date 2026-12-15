import { M, frac, pi } from '../practice/base'
import { bridge, type Bridge } from './pair'

export const integration: Record<string, Bridge> = {
  anti: bridge(
    'Recover the whole motion',
    'Math 21 lectures 4.1–4.2',
    M`An initial position fixes a vertical shift. Once velocity changes sign, total distance also needs the turning point. Make a sign chart first. This catches an object that returns home after traveling a long way.`,
    ({ a, b, q }) => {
      const formula = M`s'(t)=${a}(t-${b}),\quad s(0)=${a + b}`
      return [
        q(
          M`Find the position at $t=${b}$.`,
          formula,
          a + b - (a * b * b) / 2,
          'Integrate velocity from the initial instant.',
          M`Add the signed displacement to $s(0)$. The area below the axis is a triangle with base $${b}$ and height $${a * b}$.`,
        ),
        q(
          M`How far does the particle travel from $0$ to $${2 * b}$?`,
          formula,
          a * b * b,
          'The velocity graph crosses the axis halfway.',
          M`The two triangles have opposite signs but equal areas. The displacement is zero and the distance is twice $${a * b * b}/2$.`,
        ),
      ]
    },
  ),
  sub: bridge(
    'Bring the leftover power along',
    'Math 21 lecture 4.1 · Math 22 §1.6 I.6',
    M`If $x^3dx$ accompanies a function of $x^2$, spend $x\,dx$ on the differential. Rewrite the remaining $x^2$ in the new coordinate. Any old variable left in the integral signals unfinished work.`,
    ({ a, n, q }) => {
      const formula = M`\int_0^1 2x^3(x^2+${a})^{${n}}\,dx`
      return [
        q(
          M`After $u=x^2+${a}$, find the coefficient of $u^{${n}}$ in the new integrand.`,
          formula,
          -a,
          'Reserve one x with the differential.',
          M`The integrand becomes $(u-${a})u^{${n}}$. Its two coefficients are $1$ and $-${a}$.`,
        ),
        q(
          'Evaluate the integral.',
          formula,
          M`((${a + 1}^${n + 2}-${a}^${n + 2})/${n + 2}-${a}*(${a + 1}^${n + 1}-${a}^${n + 1})/${n + 1})`,
          'Move both endpoints to the new axis.',
          M`Integrate $u^{${n + 1}}-${a}u^{${n}}$ between $${a}$ and $${a + 1}$. Combine the fractions before rounding.`,
          frac(
            (n + 1) * ((a + 1) ** (n + 2) - a ** (n + 2)) - a * (n + 2) * ((a + 1) ** (n + 1) - a ** (n + 1)),
            (n + 1) * (n + 2),
          ),
        ),
      ]
    },
  ),
  forms: bridge(
    'Split a shifted numerator',
    'Math 21 lectures 4.2–4.3',
    M`Complete the square before reaching for an inverse function. A numerator can contain both a multiple of the denominator’s derivative and a constant. Each piece produces a different family of primitives.`,
    ({ a, b, q }) => {
      const formula = M`\int_{${a}}^{${a + b}}\frac{2x}{x^2-${2 * a}x+${a * a + b * b}}\,dx`
      return [
        q(
          'What constant remains when you subtract the denominator’s derivative from the numerator?',
          formula,
          2 * a,
          'Differentiate the whole quadratic.',
          M`Its derivative is $2(x-${a})$. The missing constant is $${2 * a}$.`,
        ),
        q(
          'Evaluate the integral.',
          formula,
          M`ln(2)+${a}*pi/${2 * b}`,
          'Use u = x − the center of the square.',
          M`In the shifted variable the denominator is $u^2+${b * b}$. The derivative part gives $\ln 2$. For the rest, $\arctan(u/${b})$ increases by $\pi/4$ and its multiplier is $${frac(2 * a, b)}$.`,
          M`\ln 2+${pi(a, 2 * b)}`,
        ),
      ]
    },
  ),
  definite: bridge(
    'Build a tangent to an accumulation graph',
    'Math 21 lecture 4.4',
    M`The tangent needs a height and a slope. Look for a point where the moving limits meet. The height then costs nothing, even when integrating the function directly would be difficult.`,
    ({ a, b, q }) => {
      const formula = M`F(x)=\int_{x}^{x^{${b}}}\sqrt{${a}+t^4}\,dt`
      return [
        q(
          'Find the tangent slope at $x=1$.',
          formula,
          M`${b - 1}*sqrt(${a + 1})`,
          'Take the upper endpoint contribution minus the lower one.',
          M`Both integrand values are $\sqrt{${a + 1}}$. The endpoint speeds are $${b}$ and $1$, so their difference supplies the multiplier.`,
          M`(${b - 1})\sqrt{${a + 1}}`,
        ),
        q(
          'Where does that tangent meet the vertical axis? Enter its y-coordinate.',
          formula,
          M`-${b - 1}*sqrt(${a + 1})`,
          'The tangent passes through (1,0).',
          M`At $x=1$ both limits equal one. The line is $y=F'(1)(x-1)$, so its intercept is the negative of the slope.`,
          M`-(${b - 1})\sqrt{${a + 1}}`,
        ),
      ]
    },
  ),
  parts: bridge(
    'Make an integral return',
    'Math 22 §§1.1, 1.6 I.1–2 · slides 01',
    M`When differentiating a trigonometric factor only changes its phase, a second pass can recover the original integral. Keep the endpoint terms on paper and solve the resulting linear equation.`,
    ({ a, b, q }) => {
      const f = M`I=\int_0^\pi e^{${a}x}\sin(${2 * b}x)\,dx`
      return [
        q(
          M`Put $J=\int_0^\pi e^{${a}x}\cos(${2 * b}x)\,dx$. What multiplies $J$ in the equation for $I$ after integrating the exponential?`,
          f,
          (-2 * b) / a,
          'Both sine boundary values vanish.',
          M`The exponential contributes a divisor of $${a}$. The derivative of sine supplies $${2 * b}$ and integration by parts supplies the minus sign.`,
          frac(-2 * b, a),
        ),
        q(
          M`Find $I/(e^{${a}\pi}-1)$.`,
          f,
          (-2 * b) / (a * a + 4 * b * b),
          'Write a second equation for J. Cosine now contributes at both ends.',
          M`Writing $D=e^{${a}\pi}-1$ gives $${a}I=-${2 * b}J$ and $${a}J=D+${2 * b}I$. Eliminate $J$ to get $${a * a + 4 * b * b}I=-${2 * b}D$. The negative sign fits the heavier last half-wave.`,
          frac(-2 * b, a * a + 4 * b * b),
        ),
      ]
    },
  ),
  powers: bridge(
    'Look through the logarithm',
    'Math 22 §1.2.5 · slides 02 · Handout 02, cases 4–5',
    M`First strip off the inner derivative. For sine and cosine save one copy of an odd factor, or reduce both even powers with half-angles. For tangent and secant save $\sec^2 u$ when the secant power is positive and even. An odd tangent power also offers $\sec u\tan u$ when a secant is present. With even tangent and odd secant, reduce to odd secant powers and integrate by parts. Cotangent and cosecant have the same pattern with negative derivatives.`,
    ({ a, n, q }) => {
      const f = M`\int_1^{e^{\pi/4}}\tan^{${2 * n - 1}}(\ln x)\sec^4(\ln x)\,\frac{${a}}x\,dx`
      return [
        q(
          M`After $u=\tan(\ln x)$, what is the highest power of $u$ in the polynomial?`,
          f,
          2 * n + 1,
          'Reserve one factor of secant squared.',
          M`The second $\sec^2$ becomes $1+u^2$. Multiply this by $${a}u^{${2 * n - 1}}$.`,
        ),
        q(
          'Compute the integral.',
          f,
          a / (2 * n) + a / (2 * n + 2),
          'At the upper limit the tangent equals one.',
          M`On $[0,1]$ integrate $${a}(u^{${2 * n - 1}}+u^{${2 * n + 1}})$. The answers add to $${a}/${2 * n}+${a}/${2 * n + 2}$.`,
          frac(a * (4 * n + 2), 2 * n * (2 * n + 2)),
        ),
      ]
    },
  ),
  roots: bridge(
    'Shift the triangle first',
    'Math 22 §§1.3, 1.6 I.14 · slides 03',
    M`Once a quadratic is a sum of squares, draw the right triangle with the shifted variable on the opposite side. On the principal tangent branch the secant is positive, so taking the square root introduces no untracked sign.`,
    ({ a, b, q }) => {
      const f = M`\int_{${a}}^{${a + b}}\frac{dx}{(x^2-${2 * a}x+${a * a + b * b})^{3/2}}`
      return [
        q(
          M`Use $x-${a}=${b}\tan\theta$. What multiplies $\cos\theta\,d\theta$?`,
          f,
          1 / (b * b),
          'Count the scale factors in dx and in the cube of the radical.',
          M`The denominator is $${b ** 3}\sec^3\theta$ and $dx=${b}\sec^2\theta\,d\theta$.`,
          frac(1, b * b),
        ),
        q(
          'Evaluate the integral.',
          f,
          M`sqrt(2)/${2 * b * b}`,
          'Convert the bounds to angles.',
          M`The shifted coordinate runs from zero to $${b}$, hence $\theta$ runs from zero to $\pi/4$. Evaluate $\sin\theta/${b * b}$ at these limits.`,
          M`\frac{\sqrt2}{${2 * b * b}}`,
        ),
      ]
    },
  ),
  fractions: bridge(
    'Expose a repeated pole',
    'Math 22 §§1.4, 1.6 I.17–19 · slides 04',
    M`Multiplying by the highest power of a repeated factor isolates one coefficient at the root. Differentiate that cleared equation once before substituting to recover the adjacent coefficient. A term still carrying the squared factor disappears both times.`,
    ({ a, b, q }) => {
      const f = M`\int_1^2\frac{${a}x+${b}}{x^2(x+${b})}\,dx`
      return [
        q(
          M`In $A/x+B/x^2+C/(x+${b})$, find $A$.`,
          f,
          (a - 1) / b,
          'Differentiate the integrand multiplied by x², then set x to zero.',
          M`After clearing $x^2$, the right side is $Ax+B+Cx^2/(x+${b})$. The derivative at zero of the left side is $(${a}-1)/${b}$.`,
          frac(a - 1, b),
        ),
        q(
          'Evaluate the integral.',
          f,
          M`1/2+${a - 1}/${b}*ln(${2 * (b + 1)}/${b + 2})`,
          'The double-pole coefficient is one. The two logarithmic coefficients are opposites.',
          M`At zero the cleared equation gives $B=1$. Comparing the quadratic terms after clearing all factors gives $C=-A$. Integrate to $A\ln(x/(x+${b}))-1/x$ and subtract the boundary values.`,
          M`\frac12+${frac(a - 1, b)}\ln\frac{${2 * (b + 1)}}{${b + 2}}`,
        ),
      ]
    },
  ),
  improper: bridge(
    'Turn a finite endpoint into an infinite tail',
    'Math 22 §§1.5, 1.6 II.2 · slides 05',
    M`A substitution may move the singular end a long way. Keep a positive cutoff until both the differential and the orientation are settled. For an interior pole, test both one-sided integrals independently before adding.`,
    ({ a, b, q }) => {
      const f = M`\int_0^{e^{-${b}}}\frac{${a}\,dx}{x(${b * b}+\ln^2 x)}`
      return [
        q(
          M`Use $u=-\ln x$ and reverse the bounds. What is the new finite lower bound?`,
          f,
          b,
          'Which endpoint tends to positive infinity?',
          M`The cutoff maps to $-\ln\varepsilon\to+\infty$, and the upper endpoint maps to $${b}$. Reversal cancels the minus in $dx/x=-du$.`,
        ),
        q(
          'Find the convergent integral.',
          f,
          M`${a}*pi/${4 * b}`,
          'Use an inverse tangent and take its limit.',
          M`The primitive in the new coordinate is $(${a}/${b})\arctan(u/${b})$. The angle increases from $\pi/4$ to $\pi/2$.`,
          pi(a, 4 * b),
        ),
      ]
    },
  ),
  strategy: bridge(
    'Find the missing point on the circle',
    'Math 22 §3.3 IX · §1.6',
    M`Draw a line of slope $t$ through $(-1,0)$ on the unit circle. Its other intersection has coordinates $((1-t^2)/(1+t^2),2t/(1+t^2))$. The slope is $\tan(\theta/2)$, so $d\theta=2\,dt/(1+t^2)$. The missing point at angle $\pi$ is where this substitution sends the boundary to infinity.`,
    ({ a, b, q }) => {
      const f = M`\int_0^\pi\frac{d\theta}{${a + b}+${b}\cos\theta}`
      return [
        q(
          M`Using $t=\tan(\theta/2)$, write the transformed integrand as $2/(A+Bt^2)$. Find $B$.`,
          f,
          a,
          'The numerator of cosine has a negative quadratic term.',
          M`The denominator becomes $${a + b}(1+t^2)+${b}(1-t^2)$. Thus $A=${a + 2 * b}$ and $B=${a}$.`,
        ),
        q(
          'Evaluate the integral.',
          f,
          M`pi/sqrt(${a * (a + 2 * b)})`,
          'Rescale t until the denominator is proportional to one plus a square.',
          M`Use $v=t\sqrt{${a}/${a + 2 * b}}$. The remaining integral is twice the arctangent change from zero to infinity divided by $\sqrt{${a * (a + 2 * b)}}$.`,
          M`\frac{\pi}{\sqrt{${a * (a + 2 * b)}}}`,
        ),
      ]
    },
  ),
  area: bridge(
    'One boundary, two measurements',
    'Math 21 lecture 4.5',
    M`For area, integrate the gap. For perimeter, walk every exposed edge once, including any closing segments. A straight chord and a circular arc can share endpoints without contributing equal lengths.`,
    ({ a, b, q }) => {
      const f = M`y=${b}+\sqrt{${a * a}-x^2},\quad y=${b}`
      return [
        q(
          'Find the enclosed area.',
          f,
          M`${a * a}*pi/2`,
          'The translation cancels from the gap.',
          M`Subtract $${b}$ to expose an upper semicircle of radius $${a}$. Half the disk has the required area.`,
          pi(a * a, 2),
        ),
        q(
          'Find the full perimeter of that region.',
          f,
          M`${a}*pi+${2 * a}`,
          'Trace the lower edge too.',
          M`The arc contributes $\pi$ times the radius. The horizontal segment spans the full diameter $${2 * a}$.`,
          M`${a}\pi+${2 * a}`,
        ),
      ]
    },
  ),
  volume: bridge(
    'Spin around an outside axis',
    'Math 21 lecture 4.6',
    M`Sketch the axis beside the region. For a vertical axis the shell radius measures horizontal separation. A shift adds the same distance to each radius, so the change in volume should be proportional to the original area.`,
    ({ a, b, q }) => {
      const f = M`0\le y\le x^2,\quad 0\le x\le ${a},\quad x_{\rm axis}=-${b}`
      return [
        q(
          'What is the shell radius at the right edge?',
          f,
          a + b,
          'Subtract the axis position from x.',
          M`At $x=${a}$ the axis sits another $${b}$ units to the left of zero.`,
        ),
        q(
          'Compute the swept volume divided by $\\pi$.',
          f,
          a ** 4 / 2 + (2 * b * a ** 3) / 3,
          'Integrate twice the shell radius times its height.',
          M`The shell height is $x^2$. Integrate $2(x+${b})x^2$ on $[0,${a}]$ to get $${a}^4/2+${2 * b}\cdot ${a}^3/3$.`,
          frac(3 * a ** 4 + 4 * b * a ** 3, 6),
        ),
      ]
    },
  ),
}
