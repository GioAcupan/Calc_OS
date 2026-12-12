import { M, frac, kit } from './base'
import { solve, step, type Chain } from './method'

export type Case = { id: string; title: string; make: (g: ReturnType<typeof kit>) => Chain }
export const problem = (id: string, title: string, make: Case['make']): Case => ({ id, title, make })
export const evaluate = 'Evaluate exactly.'
// These are original, mixed-skill transfer problems. Level 6 is separate from
// level 5 so historical Nightmare seeds remain valid. Keep indices stable.
export const midPaper = [
  problem('parts', 'A logarithm with a hidden differential', ({ a, b, k, q }) => {
    const x = M`e^{${k}/${a}}`
    return solve(
      q(
        evaluate,
        M`\int_1^{${x}}\frac{${a * b}x^{${a - 1}}\ln x}{(1+x^{${a}})^2}\,dx`,
        `${b}/${a}*(ln(2/(1+exp(-${k})))-${k}/(1+exp(${k})))`,
        'Make the logarithm the factor you differentiate. Choose a primitive that tends to zero at infinity.',
        M`Subtract the remaining integral in the parts formula. Its sign is positive here. Use $\ln t-\ln(1+t)$ at $t=1,e^{${k}}$. As a check, the original integrand is positive and the answer must be smaller than $${b}\ln(2)/${a}$.`,
        M`\frac{${b}}{${a}}\left(\ln\frac{2}{1+e^{-${k}}}-\frac{${k}}{1+e^{${k}}}\right)`,
      ),
      step(
        M`Take $u=\ln x$. For $v=A/(1+x^{${a}})$ find $A$.`,
        -b,
        M`Differentiating the reciprocal costs a minus sign and supplies $${a}x^{${a - 1}}$.`,
      ),
      step(
        M`What is $[uv]_1^{${x}}$?`,
        `-${b * k}/(${a}*(1+exp(${k})))`,
        M`Only the upper logarithm survives. Its argument raised to power $${a}$ is $e^{${k}}$.`,
        M`-\frac{${b * k}}{${a}(1+e^{${k}})}`,
      ),
      step(
        M`In the remaining positive integral use $t=x^{${a}}$. What coefficient multiplies $dt/[t(1+t)]$?`,
        b / a,
        M`Logarithmic differentiation gives $dt/t=${a}\,dx/x$. Split the new fraction as $1/t-1/(1+t)$.`,
      ),
    )
  }),
  problem('sub', 'Recover a lost power under a radical', ({ a, b, q }) => {
    const R = a * a + b * b
    return solve(
      q(
        evaluate,
        M`\int_0^{${b}}\frac{x^3}{(${a * a}+x^2)^{3/2}}\,dx`,
        `sqrt(${R})+${a * a}/sqrt(${R})-${2 * a}`,
        'Replace the entire square root. Reserve only one x for the differential.',
        M`The primitive in the new coordinate is $u+${a * a}/u$. Subtract the lower value, not zero. Regrouping gives $(\sqrt{${R}}-${a})^2/\sqrt{${R}}$, making positivity explicit.`,
        M`\frac{(\sqrt{${R}}-${a})^2}{\sqrt{${R}}}`,
      ),
      step(
        M`For $u=\sqrt{${a * a}+x^2}$, what is the lower bound?`,
        a,
        M`The square root is positive. Differentiation gives $x\,dx=u\,du$.`,
      ),
      step(
        M`Write the transformed integrand as $1+A/u^2$. Find $A$.`,
        -a * a,
        M`Replace the extra $x^2$ by $u^2-${a * a}$, then cancel one power of $u$.`,
      ),
    )
  }),
  problem('forms', 'Divide after a hyperbolic substitution', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^{\ln ${b}}\frac{${a}\sinh^3 x}{1+\cosh^2 x}\,dx`,
        `${a}*((${b * b + 1}/${2 * b})-1-2*atan(${b * b + 1}/${2 * b})+pi/2)`,
        'Save one hyperbolic sine. Inspect the degrees after substitution.',
        M`Use $u-2\arctan u$ at both ends and restore the factor $${a}$. At the lower endpoint $\arctan 1=\pi/4$. The answer is small for a short interval because the numerator begins at cubic order.`,
        M`${a}\left(${frac((b - 1) ** 2, 2 * b)}-2\arctan ${frac(b * b + 1, 2 * b)}+\frac{\pi}{2}\right)`,
      ),
      step(
        M`With $u=\cosh x$, what is the upper limit?`,
        (b * b + 1) / (2 * b),
        M`Use $(e^x+e^{-x})/2$. The lower limit is $1$.`,
      ),
      step(
        M`After removing $${a}$, the quotient is $1+A/(1+u^2)$. Find $A$.`,
        -2,
        M`The hyperbolic identity gives $\sinh^2 x=u^2-1$. Subtract the denominator from the numerator.`,
      ),
    ),
  ),
  problem('definite', 'Read a sum before integrating by parts', ({ a, b, q }) =>
    solve(
      q(
        'Compute the limit.',
        M`\lim_{n\to\infty}\frac{${b}}{n^2}\sum_{j=1}^n j\ln\!\left(1+\frac{${a}j}{n}\right)`,
        `${b}*((1-1/${a * a})*ln(${a + 1})/2-1/4+1/${2 * a})`,
        'Extract the mesh and identify the sampled coordinate. Then differentiate the logarithm.',
        M`With $x=j/n$, continuity gives $${b}\int_0^1 x\ln(1+${a}x)\,dx$. Parts leaves a rational integral. Integrate its linear, constant and reciprocal terms. Check that the result lies between zero and $${frac(b, 2)}\ln ${a + 1}$.`,
        M`${b}\left(${frac(a * a - 1, 2 * a * a)}\ln ${a + 1}-\frac14+\frac1{${2 * a}}\right)`,
      ),
      step(
        M`After factoring out $${b}$, what is the boundary term with $dv=x\,dx$?`,
        `ln(${a + 1})/2`,
        M`The mesh accounts for one $1/n$ and $x$ accounts for the other. At $x=1$, multiply $\ln ${a + 1}$ by $1/2$.`,
        M`\tfrac12\ln ${a + 1}`,
      ),
      step(
        M`Divide $${a}x^2/(1+${a}x)=x+A+B/(1+${a}x)$. Find $A$.`,
        -1 / a,
        M`Cancel the linear term after multiplying through. The constant then forces $B=-A$. Subtract half the integral of this quotient.`,
      ),
    ),
  ),
  problem('powers', 'Parts before power reduction', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^{\pi/${2 * a}} ${b}x\sin(${a}x)\cos^3(${a}x)\,dx`,
        `${3 * b}*pi/${64 * a * a}`,
        'The product of sine and an odd cosine power has a short primitive. Let the x disappear.',
        M`Both boundary terms vanish, one by the factor $x$ and one by cosine. Change scale to $t=${a}x$. Only the constant Fourier term of $\cos^4t$ survives a quarter turn, giving $3\pi/16$. The two factors of $1/${a}$ come from different steps.`,
        M`${frac(3 * b, 64 * a * a)}\pi`,
      ),
      step(
        M`For $u=${b}x$, take $v=A\cos^4(${a}x)$. Find $A$.`,
        -1 / (4 * a),
        M`Differentiate the fourth power. It contributes both a factor of four and the negative inner slope.`,
      ),
      step(
        M`What constant term appears in $\cos^4 t$?`,
        3 / 8,
        M`Square $(1+\cos 2t)/2$ and reduce the second square. The remaining cosines integrate to zero.`,
      ),
    ),
  ),
  problem('definite', 'Carry both moving endpoints through a product', ({ a, b, k, q }) => {
    const d = a - 2
    return solve(
      q(
        M`Find $F''(1)$.`,
        M`F(x)=x^{-${k}}\int_{x^2}^{e^{${a}(x-1)}}\ln(1+${b}t)\,dt`,
        `${(a * a - 4) * b}/${b + 1}+${a * a - 2 - 2 * k * d}*ln(${b + 1})`,
        'Write the integral as G(x). Evaluate G, its first derivative and its second derivative at 1 separately.',
        M`At 1 the endpoints agree, so $G(1)=0$. Apply the product rule twice. The surviving terms are $G''(1)-${2 * k}G'(1)$. Even matching endpoint velocities need not imply matching accelerations.`,
        M`${frac((a * a - 4) * b, b + 1)}+(${a * a - 2 - 2 * k * d})\ln ${b + 1}`,
      ),
      step(
        M`What is $G'(1)$?`,
        `${d}*ln(${b + 1})`,
        M`The integrand at both limits is $\ln ${b + 1}$. Multiply by upper velocity minus lower velocity.`,
        M`${d}\ln ${b + 1}`,
      ),
      step(
        M`For $f(t)=\ln(1+${b}t)$, what coefficient multiplies $f'(1)$ in $G''(1)$?`,
        a * a - 4,
        M`Differentiating $f(h)h'$ gives $f'(h)(h')^2+f(h)h''$. Subtract the squared velocities.`,
      ),
      step(
        M`What coefficient multiplies $f(1)$ in $G''(1)$?`,
        a * a - 2,
        M`Subtract the accelerations of the two limits. Here $f'(1)=${frac(b, b + 1)}$.`,
      ),
    )
  }),
  problem('forms', 'Normalize the exponential twice', ({ a, b, anti }) =>
    solve(
      anti(
        M`\frac{e^{${2 * b}x}}{e^{${2 * b}x}+${2 * a}e^{${b}x}+${2 * a * a}}`,
        `(ln((exp(${b}*x)+${a})^2+${a * a})/2-atan((exp(${b}*x)+${a})/${a}))/${b}`,
        M`\frac1{${2 * b}}\ln\!\left((e^{${b}x}+${a})^2+${a * a}\right)\quad-\frac1{${b}}\arctan\frac{e^{${b}x}+${a}}{${a}}`,
        'Replace the smaller exponential first. Translate the resulting quadratic.',
        M`Write $u=e^{${b}x}+${a}$. The integral is $1/${b}$ times the integral of $(u-${a})/(u^2+${a * a})$. Split it into the log derivative and a scaled arctangent. The quadratic is positive on the whole real line.`,
        [-0.4, 0.65],
      ),
      step(
        M`With $t=e^{${b}x}$, what coefficient multiplies $t\,dt$ in the numerator?`,
        1 / b,
        M`Replace $dx$ by $dt/(${b}t)$. One factor of $t$ cancels.`,
      ),
      step(
        M`After the shift $u=t+${a}$, the denominator is $u^2+D$. Find $D$.`,
        a * a,
        M`The completed square absorbs half the original constant. Express the numerator in the shifted variable too.`,
      ),
    ),
  ),
  problem('parts', 'Close a cycle with two nonzero boundaries', ({ a, b, q }) =>
    solve(
      q(
        evaluate,
        M`\int_0^{\pi/${2 * b}} e^{${a}x}\cos(${b}x)\,dx`,
        `(${b}*exp(${a}*pi/${2 * b})-${a})/${a * a + b * b}`,
        'Name the companion sine integral. Integrate the exponential in both.',
        M`Let $E=e^{${a}\pi/${2 * b}}$. The boundary equations are $${a}I=-1+${b}J$ and $${a}J=E-${b}I$. Eliminate $J$. A negative answer would contradict the signs of both factors on this interval.`,
        M`\frac{${b}e^{${a}\pi/${2 * b}}-${a}}{${a * a + b * b}}`,
      ),
      step(
        M`If $J$ uses sine instead of cosine, what is $${a}I-${b}J$?`,
        -1,
        M`The product $e^{${a}x}\cos(${b}x)$ vanishes at the top and equals one at zero.`,
      ),
      step(
        M`What is $${a}J+${b}I$?`,
        `exp(${a}*pi/${2 * b})`,
        M`The sine product survives only at the upper bound. Differentiate that product to verify the plus sign.`,
        M`e^{${a}\pi/${2 * b}}`,
      ),
    ),
  ),
]
