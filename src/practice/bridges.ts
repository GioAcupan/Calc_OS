import { method, step, solve } from './method'
import { M, frac } from './base'
export const bridges = [
  method(
    'algebra',
    'Expose a hidden square',
    M`Two similar radicals in a difference invite the conjugate. Use the identity $(A-B)(A+B)=A^2-B^2$ before taking limits or simplifying nested fractions.`,
    M`Conjugation changes the form only where the new denominator is nonzero. Cancel a factor at nearby points, then return to the original domain. The squared expression may have lost a sign, so verify it once numerically.`,
    'Prerequisite · algebra',
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate the limit.',
          M`\lim_{x\to0}\frac{\sqrt{${a * a}+${b}x}-${a}}{\sqrt{${b * b}+${a}x}-${b}}`,
          (b * b) / (a * a),
          'Rationalize both differences separately.',
          M`After cancellation, the quotient is $(${b}/${a})(\sqrt{${b * b}+${a}x}+${b})/(\sqrt{${a * a}+${b}x}+${a})$. Substitute zero.`,
          frac(b * b, a * a),
        ),
        step(
          'After rationalizing just the numerator difference, what coefficient multiplies x upstairs?',
          b,
          M`Squaring the radical and subtracting $${a * a}$ leaves $${b}x$.`,
        ),
        step(
          'What is the limit of the conjugate of the original denominator?',
          2 * b,
          M`Both terms tend to $${b}$. The denominator conjugate moves to the top of the final quotient.`,
        ),
      ),
  ),
  method(
    'function',
    'Undo a composition with a domain',
    M`Invert from the outside inward. A square root makes its outputs nonnegative and a reciprocal excludes a zero denominator.`,
    M`An inverse must return a point of the original domain. Squaring both sides is reversible only when both sides were nonnegative. For increasing functions, the two interval endpoints also exchange roles with their images.`,
    'Prerequisite · inverse functions',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Find $f^{-1}(${k})$ on the domain $0\le x<${a}$.`,
          M`f(x)=\sqrt{\frac{${b}x}{${a}-x}}`,
          (a * k * k) / (b + k * k),
          'Square the output. Keep the x inside the denominator when clearing it.',
          M`Solve $${k * k}(${a}-x)=${b}x$. The solution lies strictly between zero and $${a}$, so the square root has the right sign.`,
          frac(a * k * k, b + k * k),
        ),
        step(
          'What must the radicand equal?',
          k * k,
          'The requested output is positive. Its square is the input to the outer square root.',
        ),
        step(
          'After moving all x terms to the right, what positive coefficient multiplies x?',
          b + k * k,
          M`The term $-${k * k}x$ crosses the equals sign.`,
        ),
      ),
  ),
  method(
    'trig',
    'Recover a double angle without a triangle',
    M`When tangent is given, divide both sine and cosine double-angle identities by $\cos^2\theta$. Work with ratios and keep the quadrant.`,
    M`The identities $\cos 2\theta=(1-t^2)/(1+t^2)$ and $\sin 2\theta=2t/(1+t^2)$ with $t=\tan\theta$ also explain why tangent of a half-angle turns rational trig expressions into rational functions.`,
    'Prerequisite · trigonometry',
    ({ a, b, q }) =>
      solve(
        q(
          M`If $\tan\theta=-${a}/${b}$, evaluate the expression.`,
          M`\sin(2\theta)+\cos(2\theta)`,
          (b * b - a * a - 2 * a * b) / (a * a + b * b),
          'Use a common denominator equal to the squared hypotenuse.',
          M`Add the numerators over $${a * a + b * b}$. Tangent fixes the doubled angle modulo a full turn, so there is no quadrant ambiguity here.`,
          frac(b * b - a * a - 2 * a * b, a * a + b * b),
        ),
        step(
          M`Find $\sin(2\theta)$.`,
          (-2 * a * b) / (a * a + b * b),
          M`Twice the signed product of the legs gives $-${2 * a * b}$.`,
          frac(-2 * a * b, a * a + b * b),
        ),
        step(
          M`Find $\cos(2\theta)$.`,
          (b * b - a * a) / (a * a + b * b),
          M`Subtract the squared opposite leg from the squared adjacent leg, then divide by their sum.`,
          frac(b * b - a * a, a * a + b * b),
        ),
      ),
  ),
  method(
    'diff',
    'Change a variable exponent into a product',
    M`If both the base and the exponent change, take a logarithm before differentiating. Work near a point where the base stays positive.`,
    M`For $y=u^v$, $\ln y=v\ln u$. Differentiating gives $y'/y=v'\ln u+vu'/u$. Recover $y'$ by multiplying by the original value. Substituting too early loses one of the two terms.`,
    'Prerequisite · logarithmic differentiation',
    ({ a, b, q }) =>
      solve(
        q(
          M`Find $f'(0)$.`,
          M`f(x)=(${a}+x)^{${b}+x}`,
          `${a ** b}*(ln(${a})+${b}/${a})`,
          'Differentiate the natural log of the whole function.',
          M`The logarithmic derivative is $\ln(${a}+x)+(${b}+x)/(${a}+x)$. Multiply by $f(0)$.`,
          M`${a ** b}\left(\ln ${a}+${frac(b, a)}\right)`,
        ),
        step(M`Find $f(0)$.`, a ** b, 'Evaluate the original power, retaining the factor for the last step.'),
        step(
          'What is the contribution to the logarithmic derivative from differentiating only the log of the base at zero?',
          b / a,
          M`The exponent contributes a multiplier $${b}$. The derivative of the log factor is $1/${a}$.`,
          frac(b, a),
        ),
      ),
  ),
  method(
    'limit',
    'Cancel the linear term',
    M`When a numerator vanishes along with its first derivative, compare second derivatives. Confirm the indeterminate form again before a second pass.`,
    M`Two applications of the derivative rule for a zero-over-zero limit are justified when both quotient limits meet the hypotheses. Alternatively, the exponential has expansion $e^t=1+t+t^2/2+o(t^2)$. Both routes expose the same leading coefficient.`,
    'Prerequisite · limits',
    ({ a, b, q }) =>
      solve(
        q(
          'Find the limit.',
          M`\lim_{x\to0}\frac{e^{${a}x}-1-${a}x}{1-\cos(${b}x)}`,
          (a * a) / (b * b),
          'Test what remains after one derivative of each expression.',
          M`The second denominator derivative is $${b * b}\cos(${b}x)$. Divide the second derivatives and pass to the limit.`,
          frac(a * a, b * b),
        ),
        step(
          'What does the first derivative of the numerator approach?',
          0,
          M`At zero, $${a}e^{${a}x}-${a}$ vanishes. So does the first derivative of the denominator.`,
        ),
        step(
          'What does the second derivative of the numerator approach?',
          a * a,
          M`Differentiating the exponential a second time gives a second inner factor $${a}$.`,
        ),
      ),
  ),
]
