import { M, frac } from './base'
import { solve, step } from './method'
import { problem, evaluate } from './synthesis'
export const finalPaper = [
  problem('improper', 'Keep logarithmic tails together', ({ a, b, k, q }) => {
    const d = a + b,
      D = d * d - a * a
    return solve(
      q(
        evaluate,
        M`\int_0^\infty\frac{${k}x}{(x^2+${a * a})(x^2+${d * d})}\,dx`,
        `${k}/${D}*ln(${d}/${a})`,
        'Cut off the tail at a common finite endpoint. Do not integrate two divergent tails separately.',
        M`The original integrand decays as $x^{-3}$. After the substitution, combine logs as $\ln[(u+${a * a})/(u+${d * d})]$ before taking the limit. The upper term vanishes. At zero, the ratio of squares doubles the logarithm and cancels the half in the differential.`,
        M`${frac(k, D)}\ln\frac{${d}}{${a}}`,
      ),
      step(
        M`For $u=x^2$, what constant multiplies the rational function of $u$?`,
        k / 2,
        M`The numerator is a constant multiple of $du=2x\,dx$.`,
      ),
      step(
        M`Without that constant, find the coefficient of $1/(u+${a * a})$.`,
        1 / D,
        M`Cover that factor and substitute $u=-${a * a}$. The other coefficient has opposite sign.`,
      ),
      step(
        'What does the combined logarithm approach at infinity?',
        0,
        M`Both arguments grow at the same rate. Their ratio tends to 1.`,
      ),
    )
  }),
  problem('volume', 'Count coincident shells once', ({ a, b, q }) =>
    solve(
      q(
        M`Rotate the region between the curve and the $x$-axis about $x=${a}$. Find its volume.`,
        M`y=${b}x(${2 * a}-x),\quad 0\le x\le ${2 * a}`,
        `${b * a ** 4}*pi/2`,
        'Two strips at the same distance from the axis sweep exactly the same shell.',
        M`Use only the right half. The shell integral is $2\pi\int_0^{${a}}r\cdot ${b}(${a * a}-r^2)\,dr$. A second check uses disks. Radius squared is $${a * a}-y/${b}$, which decreases linearly to zero, so the solid fills half its enclosing cylinder.`,
        M`${frac(b * a ** 4, 2)}\pi`,
      ),
      step(
        'What is the maximum height of the region?',
        b * a * a,
        M`Completing the square puts the vertex on the axis of rotation.`,
      ),
      step(
        M`Set $x=${a}+r$. What coefficient multiplies $r^2$ in the shell height?`,
        -b,
        M`The two factors become $(${a}+r)(${a}-r)$. The height on the other side is identical.`,
      ),
    ),
  ),
  problem('work', 'Pump layers with changing weight density', ({ a, b, k, q }) => {
    return solve(
      q(
        M`A full inverted cone has height $${b}$ m and rim radius $${a}$ m. At height $y$ above the tip the weight density is $1+${k}y/${b}$ N/m³. Find the work in joules to pump every layer to the rim.`,
        M`0\le y\le ${b}`,
        `${a * a * b * b * (5 + 3 * k)}*pi/60`,
        'Use height as a fraction of the full height. Weight density already includes gravity.',
        M`Each layer contributes weight times the distance to the rim. Pull out $\pi\cdot ${a * a * b * b}$ and integrate $u^2(1-u)(1+${k}u)$ from 0 to 1. Its two integrals are $1/12$ and $${k}/20$. The scale contains two lengths from area, one from thickness and one from lift.`,
        M`${frac(a * a * b * b * (5 + 3 * k), 60)}\pi`,
      ),
      step(
        M`Put $u=y/${b}$. What is the cross-sectional area at $u=1/2$?`,
        `${a * a}*pi/4`,
        M`Similar triangles give radius $${a}u$. Square the radius, not the diameter.`,
        M`${frac(a * a, 4)}\pi`,
      ),
      step(
        M`What factor multiplies $(1-u)\,du$ in the product of lift distance and thickness?`,
        b * b,
        M`The lift is $${b}(1-u)$ and $dy=${b}\,du$.`,
      ),
      step(
        M`Evaluate $\int_0^1 u^3(1-u)\,du$.`,
        1 / 20,
        M`The density correction uses $1/4-1/5$, in addition to the constant-density contribution.`,
      ),
    )
  }),
  problem('multiple', 'Reverse a curved strip', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^{${a * a}}\int_{\sqrt{x}}^{${a}}\frac{${b}}{1+y^3}\,dy\,dx`,
        `${b}/3*ln(${1 + a ** 3})`,
        'The inside looks like partial fractions. Draw the horizontal slice before splitting it.',
        M`Hold $y$ fixed and multiply the integrand by the width $y^2$. This gives $\int_0^{${a}}${b}y^2/(1+y^3)\,dy$. The new bounds for $1+y^3$ are $1$ and $${1 + a ** 3}$. A rectangle of width $${a * a}$ would count points to the right of the parabola.`,
        M`${frac(b, 3)}\ln ${1 + a ** 3}`,
      ),
      step(
        M`At $y=${a}/2$, what is the rightmost value of $x$?`,
        (a * a) / 4,
        M`Rewrite $y\ge\sqrt{x}$ as $0\le x\le y^2$. Here $0\le y\le ${a}$.`,
      ),
      step(
        M`After putting $t=1+y^3$, what factor multiplies $dt/t$?`,
        b / 3,
        M`The factor $3y^2$ in the differential absorbs the slice width.`,
      ),
    ),
  ),
  problem('area', 'Separate the two lobes at a diagonal', ({ a, b, q }) =>
    solve(
      q(
        M`Find the total area between these curves over the indicated interval.`,
        M`y=${b}\sqrt{${a * a}-x^2},\quad y=${b}x,\quad 0\le x\le ${a}`,
        `${a * a * b}/2`,
        'Pull out the common vertical scale. Signed area subtracts one of the lobes.',
        M`After removing the common scale, the left lobe is a circular sector of angle $\pi/4$. The total signed area is $${a * a}(\pi/4-1/2)$. Subtract that signed area from twice the left lobe, then restore the scale. The circular terms cancel.`,
        M`${frac(a * a * b, 2)}`,
      ),
      step(
        'What is the x-coordinate of the crossing?',
        `${a}/sqrt(2)`,
        M`Both sides are nonnegative, so squaring gives $2x^2=${a * a}$.`,
        M`\frac{${a}}{\sqrt2}`,
      ),
      step(
        'Before applying the vertical scale, what is the area of the left lobe?',
        `${a * a}*pi/8`,
        M`Use half the squared radius times the angle between the positive vertical axis and the diagonal.`,
        M`${frac(a * a, 8)}\pi`,
      ),
    ),
  ),
  problem('roots', 'Carry an infinite limit into an angle', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^\infty\frac{${b}x^2}{(x^2+${a * a})^2}\,dx`,
        `${b}*pi/${4 * a}`,
        'The repeated quadratic and the numerator simplify at once in a tangent coordinate.',
        M`For a finite cutoff $R$, the upper bound is $\arctan(R/${a})$. Apply $\tan^2 t/\sec^2t=\sin^2t$. Taking the limit now leaves a quarter-turn integral of $\sin^2 t$. Its average over that interval is $1/2$.`,
        M`${frac(b, 4 * a)}\pi`,
      ),
      step(
        M`Use $x=${a}\tan t$. What factor multiplies $\sin^2 t\,dt$?`,
        b / a,
        M`The numerator contributes two powers of the scale and the differential one. The denominator removes four.`,
      ),
      step(
        'What is the limiting upper angle?',
        'pi/2',
        M`Approach the pole from below, staying on the principal branch.`,
        M`\pi/2`,
      ),
    ),
  ),
  problem('multiple', 'Weight a sloping roof', ({ a, b, q }) =>
    solve(
      q(
        'Evaluate the mass integral.',
        M`\int_0^{${a}}\int_0^{${a}-x}\int_0^{${a}-x-y}${b}xz\,dz\,dy\,dx`,
        `${b * a ** 5}/120`,
        'Treat x as a fixed parameter twice. The last integral is a short integration by parts.',
        M`At fixed $x$ the integrated slice is $${b}x(${a}-x)^3/6$. In the final integral choose $u=x$ and integrate the cubic. The endpoint term vanishes at both ends, leaving one fourth of the integral of a fourth power. Mass should scale as length to the fifth power.`,
        M`${frac(b * a ** 5, 120)}`,
      ),
      step(
        M`After integration in $z$, what coefficient multiplies $x(${a}-x-y)^2$?`,
        b / 2,
        M`Integrating a linear density over the height introduces one half.`,
      ),
      step(
        M`Next integrate in $y$. Find the coefficient of $x(${a}-x)^3$.`,
        b / 6,
        M`The width is $${a}-x$. Substitute the distance to the edge and integrate the square.`,
      ),
    ),
  ),
  problem('fractions', 'Clear a radical before decomposing', ({ a, b, k, q }) => {
    const d = a + b
    return solve(
      q(
        evaluate,
        M`\int_0^{${k * k}}\frac{dx}{x+${2 * a + b}\sqrt{x}+${a * d}}`,
        `(${2 * d}*ln(${d + k}/${d})-${2 * a}*ln(${a + k}/${a}))/${b}`,
        'Factor only after changing variables. The differential adds a linear numerator.',
        M`With $t=\sqrt x$ the bounds become $0$ and $${k}$. The coefficients of $1/(t+${a})$ and $1/(t+${d})$ sum to 2. Integrate each fraction as a logarithm of the ratio of endpoint values. The answer must be positive.`,
        M`${frac(2 * d, b)}\ln\frac{${d + k}}{${d}}-${frac(2 * a, b)}\ln\frac{${a + k}}{${a}}`,
      ),
      step(
        M`Write the denominator as $(t+p)(t+q)$ with $p<q$. Find $p$.`,
        a,
        M`The roots are negative. The two positive shifts have sum $${2 * a + b}$ and product $${a * d}$.`,
      ),
      step(
        M`What is the coefficient on $1/(t+${a})$?`,
        (-2 * a) / b,
        M`The differential is $2t\,dt$. Clear the denominator and put $t=-${a}$.`,
      ),
    )
  }),
]
