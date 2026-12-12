import { M, coef, frac, pi, plus, type Generator } from './base'
export const integrals: Record<string, Generator> = {
  anti: ({ a, b, n, k, q, anti }, l) => {
    if (!l)
      return anti(
        M`${a}x^{${n}}+${b}\cos x`,
        `${a}*x^${n + 1}/${n + 1}+${b}*sin(x)`,
        M`${frac(a, n + 1)}x^{${n + 1}}+${b}\sin x`,
        'Use linearity. Which function differentiates to cosine?',
        M`Raise the power to $${n + 1}$ and divide by it. The other term integrates to $${b}\sin x$. Differentiate to verify both terms.`,
      )
    if (l === 1)
      return q(
        M`If $F(1)=${b}$, find $F(4)$.`,
        M`F'(x)=\frac{${a}x+${k}\sqrt x}{x}`,
        b + 3 * a + 2 * k,
        'Divide through by x and use the net change from 1 to 4.',
        M`A primitive is $${a}x+${2 * k}\sqrt x$. From 1 to 4 the change is $3(${a})+2(${k})$. Add the initial $${b}$.`,
      )
    return anti(
      M`\frac{(${a}x^2-${b})^2}{x^2}`,
      `${a * a}*x^3/3-${2 * a * b}*x-${b * b}/x`,
      M`${frac(a * a, 3)}x^3-${2 * a * b}x-\frac{${b * b}}{x}`,
      'Square the numerator first, then divide all three terms.',
      M`The integrand is $${a * a}x^2-${2 * a * b}+${b * b}x^{-2}$. Raising the last exponent to $-1$ introduces a minus sign. Work away from zero.`,
    )
  },
  sub: ({ a, b, n, k, q, anti }, l) => {
    if (!l)
      return anti(
        M`${2 * a}x(${a}x^2+${b})^{${n}}`,
        `(${a}*x^2+${b})^${n + 1}/${n + 1}`,
        M`\frac{(${a}x^2+${b})^{${n + 1}}}{${n + 1}}`,
        'Match the derivative of the bracket.',
        M`With $u=${a}x^2+${b}$ the remaining factor is exactly $du$. Integrate $u^{${n}}$ and replace the bracket.`,
      )
    if (l === 1)
      return anti(
        M`\frac{${a}\cos x}{${b}+\sin x}`,
        `${a}*ln(${b}+sin(x))`,
        M`${a}\ln(${b}+\sin x)`,
        'Differentiate the denominator.',
        M`Put $u=${b}+\sin x$. The integral becomes $${a}\int du/u$. Since $${b}>1$ the argument is positive.`,
      )
    const p = (b + 1) ** (k + 2) - b ** (k + 2),
      s = (b + 1) ** (k + 1) - b ** (k + 1)
    return q(
      'Evaluate the integral.',
      M`\int_0^1 x^3(${b}+x^2)^{${k}}\,dx`,
      (p * (k + 1) - b * s * (k + 2)) / (2 * (k + 1) * (k + 2)),
      'Keep one x dx and translate the spare square.',
      M`Let $u=${b}+x^2$. Then $x^3dx=(u-${b})du/2$. Compute $\tfrac12[u^{${k + 2}}/${k + 2}-${b}u^{${k + 1}}/${k + 1}]_{${b}}^{${b + 1}}$.`,
      frac(p * (k + 1) - b * s * (k + 2), 2 * (k + 1) * (k + 2)),
    )
  },
  forms: ({ a, b, c, anti, q, pick }, l) => {
    if (!l)
      return pick([true, false])
        ? anti(
            M`\frac{${b}}{x^2+${a * a}}`,
            `${b}/${a}*atan(x/${a})`,
            M`${frac(b, a)}\arctan(x/${a})`,
            'Normalize to a unit sum of squares.',
            M`With $u=x/${a}$, the denominator is $${a * a}(1+u^2)$ and $dx=${a}du$. The net multiplier is $${frac(b, a)}$.`,
          )
        : anti(
            M`\frac{${b}}{\sqrt{${a * a}-x^2}}`,
            `${b}*asin(x/${a})`,
            M`${b}\arcsin(x/${a})`,
            'An inverse sine derivative has a square root.',
            M`Factor $${a}$ outside the root. The differential of $x/${a}$ absorbs the reciprocal factor on $|x|<${a}$.`,
            [-a, a],
          )
    if (l === 1)
      return q(
        'Evaluate.',
        M`\int_0^{\ln ${a}} ${b}\cosh x\,dx`,
        (b * (a * a - 1)) / (2 * a),
        'Write the primitive in exponentials.',
        M`Use $${b}\sinh x$ and $\sinh(\ln ${a})=(${a}-1/${a})/2$. The lower endpoint vanishes.`,
        frac(b * (a * a - 1), 2 * a),
      )
    return anti(
      M`\frac{${2 * a}x+${2 * a * b + c}}{x^2+${2 * b}x+${b * b + 1}}`,
      `${a}*ln((x+${b})^2+1)+${c}*atan(x+${b})`,
      M`${a}\ln((x+${b})^2+1)+${coef(c)}\arctan(x+${b})`,
      'Split the numerator into a multiple of the denominator derivative and a remainder.',
      M`Set $D=(x+${b})^2+1$. The numerator equals $${a}D'+${c}$. The first piece gives a logarithm, the second an arctangent.`,
    )
  },
  definite: ({ a, b, n, k, q }, l) => {
    if (!l)
      return q(
        'Evaluate the signed integral.',
        M`\int_{-${a}}^{${a}} (${b}x^{${2 * n + 1}}+${k}x^2)\,dx`,
        (2 * k * a ** 3) / 3,
        'Split by parity.',
        M`The odd power cancels across the origin. Double the positive half of the even term to obtain $2(${k})${a}^3/3$.`,
        frac(2 * k * a ** 3, 3),
      )
    if (l === 1)
      return q(
        M`Find $G'(${k})$.`,
        M`G(x)=\int_{x}^{x^2}\sqrt{t+${a}}\,dt`,
        `${2 * k}*sqrt(${k * k + a})-sqrt(${k + a})`,
        'Both endpoints move. Each contributes a chain factor.',
        M`Use $G'(x)=2x\sqrt{x^2+${a}}-\sqrt{x+${a}}$. Evaluate at $${k}$ and keep the lower-end subtraction.`,
        M`${2 * k}\sqrt{${k * k + a}}-\sqrt{${k + a}}`,
      )
    return q(
      'Compute the limit.',
      M`\lim_{m\to\infty}\sum_{j=1}^m\frac{${a}}m\left|\frac{${a}j}m-${b}\right|`,
      (b * b + (a - b) * Math.abs(a - b)) / 2,
      'See the right endpoints of a partition on the interval starting at zero.',
      M`Read $\int_0^{${a}}|x-${b}|dx$. An antiderivative is $(x-${b})|x-${b}|/2$. This handles the sign even if the zero is outside.`,
      frac(b * b + (a - b) * Math.abs(a - b), 2),
    )
  },
  parts: ({ a, b, n, k, anti, q, pick }, l) => {
    if (!l)
      return anti(
        M`${a}xe^x`,
        `${a}*(x-1)*exp(x)`,
        M`${a}(x-1)e^x`,
        'Differentiate the polynomial and integrate the exponential.',
        M`Start with $uv=${a}xe^x$. Subtract $\int ${a}e^x dx$ and factor out $${a}e^x$.`,
      )
    if (l === 1)
      return q(
        'Evaluate the improper integral.',
        M`\int_0^1 ${a}x^{${n}}\ln x\,dx`,
        -a / (n + 1) ** 2,
        'Choose the log as u and integrate the power.',
        M`The boundary term $${a}x^{${n + 1}}\ln x/${n + 1}$ vanishes at both ends by a limit at zero. The remainder is $-${a}/${n + 1}$ times $\int_0^1x^{${n}}dx$.`,
        frac(-a, (n + 1) ** 2),
      )
    if (pick([true, false]))
      return anti(
        M`e^{${k}x}\sin(${b}x)`,
        `exp(${k}x)*(${k}sin(${b}x)-${b}cos(${b}x))/${k * k + b * b}`,
        M`\frac{e^{${k}x}(${k}\sin(${b}x)-${b}\cos(${b}x))}{${k * k + b * b}}`,
        'Integrate the exponential twice. Name the original integral I.',
        M`After two passes $I=e^{${k}x}(\sin(${b}x)/${k}-${b}\cos(${b}x)/${k * k})-(${b * b}/${k * k})I$. Collect the copies of $I$ on the left.`,
      )
    return q(
      'Evaluate.',
      M`\int_0^1 ${a}x^{${n}}\ln^2 x\,dx`,
      (2 * a) / (n + 1) ** 3,
      'Repeat parts to lower the log power twice.',
      M`The endpoint products vanish. Each pass divides by $${n + 1}$ and costs a minus sign. The two derivatives of the log powers supply $2$ then $1$, and the last power integral divides by $${n + 1}$ once more.`,
      frac(2 * a, (n + 1) ** 3),
    )
  },
  powers: ({ a, b, c, n, k, q, anti }, l) => {
    if (!l)
      return anti(
        M`\sin^{${n}}x\cos x`,
        `sin(x)^${n + 1}/${n + 1}`,
        M`\frac{\sin^{${n + 1}}x}{${n + 1}}`,
        'Save cosine for the differential.',
        M`Set $u=\sin x$. The integral becomes $\int u^{${n}}du$ and raises the exponent to $${n + 1}$.`,
      )
    if (l === 1)
      return q(
        'Evaluate.',
        M`\int_0^{\pi/2}${a}\sin^3x\cos^{${b}}x\,dx`,
        (2 * a) / ((b + 1) * (b + 3)),
        'Reserve one sine and convert its square to a cosine expression.',
        M`With $u=\cos x$ reverse the bounds. This leaves $${a}\int_0^1(u^{${b}}-u^{${b + 2}})du=${a}(1/${b + 1}-1/${b + 3})$.`,
        frac(2 * a, (b + 1) * (b + 3)),
      )
    const p = 2 * c + 1
    return q(
      'Evaluate.',
      M`\int_0^{\pi/4}${k}\tan^{${p}}x\sec^6x\,dx`,
      k * (1 / (p + 1) + 2 / (p + 3) + 1 / (p + 5)),
      'Save a secant square. Rewrite the two remaining pairs.',
      M`With $u=\tan x$ integrate $${k}u^{${p}}(1+u^2)^2$ from 0 to 1. The three terms contribute $${k}(1/${p + 1}+2/${p + 3}+1/${p + 5})$.`,
      frac(k * ((p + 3) * (p + 5) + 2 * (p + 1) * (p + 5) + (p + 1) * (p + 3)), (p + 1) * (p + 3) * (p + 5)),
    )
  },
  roots: ({ a, b, n, q, anti }, l) => {
    if (!l)
      return q(
        'Evaluate.',
        M`\int_0^{${a}/2}\frac{${b}}{\sqrt{${a * a}-x^2}}\,dx`,
        `${b}*pi/6`,
        'Try a sine substitution.',
        M`Set $x=${a}\sin t$. Cosines cancel, and $x=${a}/2$ gives $t=\pi/6$. Integrate the constant $${b}$.`,
        pi(b, 6),
      )
    if (l === 1)
      return anti(
        M`\frac{${b}}{(${a * a}+x^2)^{3/2}}`,
        `${b}*x/(${a * a}*sqrt(${a * a}+x^2))`,
        M`\frac{${b}x}{${a * a}\sqrt{${a * a}+x^2}}`,
        'Set x equal to a scaled tangent.',
        M`Put $x=${a}\tan t$. The factor left is $(${b}/${a * a})\cos t\,dt$. A right triangle returns $\sin t=x/\sqrt{${a * a}+x^2}$.`,
      )
    return q(
      'Evaluate the improper integral.',
      M`\int_{${n}}^\infty\frac{${a}\sqrt{x^2-${n * n}}}{x^3}\,dx`,
      `${a}*pi/${4 * n}`,
      'A secant substitution maps the tail onto a finite quadrant.',
      M`Let $x=${n}\sec t$. Combine the radical, differential and denominator to get $(${a}/${n})\sin^2 t$. The bounds become $0,\pi/2$ in the limit. Power reduction gives $\pi/4$ before scaling.`,
      pi(a, 4 * n),
    )
  },
  fractions: ({ a, b, c, n, q, anti }, l) => {
    if (!l)
      return q(
        M`Find the coefficient of $1/(x+${b})$ after decomposition.`,
        M`\frac{${a}x+${a * b + c}}{(x+${b})(x+${b + n})}`,
        c / n,
        M`Clear the denominators and use $x=-${b}$.`,
        M`The other term vanishes there. The numerator is $${c}$ and the remaining factor is $${n}$, so divide.`,
        frac(c, n),
      )
    if (l === 1)
      return anti(
        M`\frac{${a + b}x+${a * c}}{x(x+${c})}`,
        `${a}ln(abs(x))+${b}ln(abs(x+${c}))`,
        M`${a}\ln|x|+${b}\ln|x+${c}|`,
        'Substitute each root in the cleared identity.',
        M`The split is $${a}/x+${b}/(x+${c})$. Check the constant term by multiplying back. Each gives a log.`,
        [0.1, 4],
      )
    return q(
      'Evaluate the convergent tail.',
      M`\int_0^\infty \frac{${a}}{(x+${b})(x+${b + 1})^2}\,dx`,
      `${a}*(ln(${b + 1}/${b})-1/${b + 1})`,
      'Let u be the second linear factor. Include both powers of u.',
      M`With $u=x+${b + 1}$ split into $${a}(1/(u-1)-1/u-1/u^2)$. A primitive is $${a}(\ln((u-1)/u)+1/u)$, which tends to zero. Subtract the lower value.`,
      M`${a}\left(\ln\frac{${b + 1}}{${b}}-\frac1{${b + 1}}\right)`,
    )
  },
  improper: ({ a, b, c, n, k, q, mc, pick }, l) => {
    if (!l)
      return q(
        'Find the integral.',
        M`\int_{${k}}^\infty\frac{${a}}{x^{${n}}}\,dx`,
        a / ((n - 1) * k ** (n - 1)),
        'Replace infinity with R. Integrate before taking the limit.',
        M`The upper endpoint power $R^{${1 - n}}$ vanishes. The remaining term is $${a}/((${n}-1)${k}^{${n - 1}})$.`,
        frac(a, (n - 1) * k ** (n - 1)),
      )
    if (l === 1) {
      const p = pick([1, 2, 0.5, 1.5]),
        good = p < 1
      return mc(
        'How does this ordinary improper integral behave?',
        M`\int_{-${b}}^{${c + 1}}\frac{dx}{|x-${c}|^{${p}}}`,
        good
          ? ['Converges to a positive value', 'Diverges', 'Equals zero']
          : ['Diverges', 'Equals zero', 'Converges to a positive value'],
        'Look for a singularity strictly inside the interval.',
        M`Split at $x=${c}$. Each side looks like $\int_0^\epsilon u^{-${p}}du$. The exponent $p=${p}$ ${good ? 'is below' : 'is at least'} one, so the local test gives ${good ? 'convergence' : 'divergence'}.`,
      )
    }
    return q(
      'Evaluate.',
      M`\int_1^\infty\frac{${a}}{x(${b}+\ln x)^{${n}}}\,dx`,
      a / ((n - 1) * b ** (n - 1)),
      'The slow logarithmic tail hides a power integral.',
      M`Take $u=${b}+\ln x$. The bounds become $${b},\infty$. The resulting power $u^{-${n}}$ is integrable at infinity. The upper primitive limit is zero.`,
      frac(a, (n - 1) * b ** (n - 1)),
    )
  },
  strategy: ({ a, b, c, n, k, q }, l) => {
    if (!l)
      return q(
        'Evaluate by reflection.',
        M`\int_0^{${a}}\frac{x^{${b}}}{x^{${b}}+(${a}-x)^{${b}}}\,dx`,
        a / 2,
        'Swap the endpoints with a linear change of variable.',
        M`Substitute $x=${a}-t$. The two numerators add to the denominator, so twice the integral equals the interval length $${a}$.`,
        frac(a, 2),
      )
    if (l === 1)
      return q(
        'Evaluate.',
        M`\int_0^{${n * n}}\frac{${a}}{${b}+\sqrt{x}}\,dx`,
        `${2 * a}*(${n}-${b}ln(${n + b}/${b}))`,
        'Let the radical itself be the variable.',
        M`Set $x=t^2$. The new integrand is $${2 * a}(1-${b}/(t+${b}))$ on $[0,${n}]$. Integrate the constant and the log separately.`,
        M`${2 * a}(${n}-${b}\ln\frac{${n + b}}{${b}})`,
      )
    return q(
      'Evaluate without finding a primitive.',
      M`\int_0^\infty\frac{${a}\,dx}{(1+x^2)(1+x^{${2 * c + k}})}`,
      `${a}*pi/4`,
      'Try inversion. Notice what the Jacobian does to the quadratic.',
      M`This converges by comparison with $${a}/(1+x^2)$. Inversion $x=1/t$ restores the denominator but inserts $t^{${2 * c + k}}$ into the numerator. Add the two forms to get $2I=${a}\int_0^\infty dt/(1+t^2)=${a}\pi/2$.`,
      pi(a, 4),
    )
  },
}
