import { M, frac, pi, coef, type Generator } from './base'
export const fields: Record<string, Generator> = {
  fields: ({ a, b, n, c, k, q }, l) => {
    if (!l)
      return q(
        'Find the largest possible value of f.',
        M`f(x,y)=\sqrt{${a * a}-x^2-${n}y^2}`,
        a,
        'Minimize the two squares.',
        M`Both squares vanish at the origin, which is in the domain. The root then gives $\sqrt{${a * a}}$.`,
      )
    if (l === 1)
      return q(
        'Find the area of the domain.',
        M`f(x,y)=\ln(${a * a * b * b}-${a * a}x^2-${b * b}y^2)`,
        `${a * b}pi`,
        'The logarithm must have positive input.',
        M`Normalize the inequality to $x^2/${b * b}+y^2/${a * a}<1$. The open ellipse has semiaxes $${b},${a}$. Excluding its boundary leaves the area unchanged.`,
        pi(a * b),
      )
    return q(
      M`At level $\ln ${c}$, find the radius of the contour.`,
      M`f=\ln(${a * a + b * b + k + c}-x^2-y^2+${2 * a}x-${2 * b}y)`,
      `sqrt(${2 * a * a + 2 * b * b + k})`,
      'Exponentiate first, then translate the center.',
      M`The log argument must be $${c}$. Completing both squares gives $(x-${a})^2+(y+${b})^2=${2 * a * a + 2 * b * b + k}$.`,
      M`\sqrt{${2 * a * a + 2 * b * b + k}}`,
    )
  },
  paths: ({ a, b, c, n, k, q, mc, pick }, l) => {
    if (!l)
      return q(
        M`Find the limit along $y=${b}x$ as $x\to0$.`,
        M`f=\frac{${a}xy}{x^2+y^2}`,
        (a * b) / (1 + b * b),
        'Substitute the prescribed path.',
        M`Both terms have an $x^2$ factor after substitution. It cancels away from zero, leaving a constant that depends on the path.`,
        frac(a * b, 1 + b * b),
      )
    if (l === 1) {
      const extra = pick([0, 1])
      return mc(
        'Choose the limit.',
        M`\lim_{(x,y)\to(0,0)}\frac{${a}x^{${n + extra}}y}{x^{${2 * n}}+y^2}`,
        extra
          ? ['Zero', 'Does not exist', 'Positive infinity', 'One']
          : ['Does not exist', 'Zero', 'One', 'Positive infinity'],
        'Balance the denominator terms. Then try a uniform bound.',
        extra
          ? M`Use $2|x^{${n}}y|\le x^{${2 * n}}+y^2$. The absolute value is at most $${a}|x|/2$, which tends to zero.`
          : M`Along $y=0$ get zero, but $y=x^{${n}}$ gives $${a}/2$. Straight paths would miss the disagreement.`,
      )
    }
    return q(
      'Choose C for continuity at the origin where f is defined to equal C.',
      M`f(x,y)=\frac{e^{${a}x^2+${a * b}y^2}-1}{x^2+${b}y^2}`,
      a,
      'Find the shared inner variable.',
      M`Set $u=x^2+${b}y^2$. Since $u\to0^+$ along every approach, $(e^{${a}u}-1)/u$ tends to the derivative of $e^{${a}u}$ at zero.`,
    )
  },
  partial: ({ a, b, n, k, c, q }, l) => {
    if (!l)
      return q(
        M`Evaluate $f_x(1,${c})$.`,
        M`f=${a}x^{${n}}y^2+${b}y`,
        a * n * c * c,
        'Regard y as constant.',
        M`$f_x=${a * n}x^{${n - 1}}y^2$. The linear y term drops out.`,
      )
    if (l === 1)
      return q(
        M`Find $f_{xy}(${k},0)$.`,
        M`f=x^{${n}}e^{${a}xy}`,
        a * (n + 1) * k ** n,
        'Smoothness lets you choose the shorter differentiation order.',
        M`Start with $f_y=${a}x^{${n + 1}}e^{${a}xy}$. Differentiate in x. Terms carrying a factor y vanish at zero, leaving $${a * (n + 1)}(${k})^{${n}}$.`,
      )
    return q(
      M`Evaluate $f_{xxy}(1,${b})$.`,
      M`f=x^{${a}y},\quad x>0`,
      a * (2 * a * b - 1),
      'Differentiate twice in x before taking the y derivative.',
      M`$f_{xx}=${a}y(${a}y-1)x^{${a}y-2}$. At $x=1$ the exponential derivative in y carries $\ln1=0$. Differentiate the polynomial coefficient to get $${a}(2\cdot ${a}y-1)$.`,
    )
  },
  linear: ({ a, b, n, c, q }, l) => {
    const f = a * n * n + b * c * c
    if (!l)
      return q(
        M`Find $dz$ at $(${n},${c})$ for $dx=0.01,dy=-0.02$.`,
        M`z=${a}x^2+${b}y^2`,
        (2 * a * n - 4 * b * c) / 100,
        'Use the signed increments.',
        M`At the base $dz=${2 * a * n}\,dx+${2 * b * c}\,dy$. Substitute the two changes.`,
        frac(2 * a * n - 4 * b * c, 100),
      )
    if (l === 1)
      return q(
        M`Use the tangent plane at $(${n},${c})$ to estimate $f(${n}.1,${c}.2)$.`,
        M`f=${a}x^2+${b}y^2`,
        (10 * f + 2 * a * n + 4 * b * c) / 10,
        'Include the value at the base.',
        M`Add $${f}+${2 * a * n}(0.1)+${2 * b * c}(0.2)$. Squared increments are omitted in a linear estimate.`,
        frac(10 * f + 2 * a * n + 4 * b * c, 10),
      )
    return q(
      M`At $(${n},${c})$ both inputs can err by at most $0.01$. Find the worst first-order absolute error.`,
      M`f=${a}x^2y-${b}xy^2`,
      (Math.abs(2 * a * n * c - b * c * c) + Math.abs(a * n * n - 2 * b * n * c)) / 100,
      'Bound the two contributions separately.',
      M`The partials are $${2 * a * n * c - b * c * c}$ and $${a * n * n - 2 * b * n * c}$. Add their absolute values and multiply by $0.01$.`,
      frac(Math.abs(2 * a * n * c - b * c * c) + Math.abs(a * n * n - 2 * b * n * c), 100),
    )
  },
  chain: ({ a, b, c, n, k, q }, l) => {
    if (!l)
      return q(
        M`Find $dz/dt$ at $t=${k}$.`,
        M`z=x^2y,\quad x=${a}t,\quad y=t^{${n}}`,
        a * a * (n + 2) * k ** (n + 1),
        'Substitution first is faster here.',
        M`The composite is $${a * a}t^{${n + 2}}$. Differentiate to get $${a * a * (n + 2)}t^{${n + 1}}$.`,
      )
    if (l === 1)
      return q(
        M`At $(1,${b},${c})$ find $z_x$.`,
        M`${a}xz+y^2+z^2=${a * c + b * b + c * c}`,
        (-a * c) / (a + 2 * c),
        'Differentiate through z with y fixed.',
        M`The constraint gives $${a}z+(${a}x+2z)z_x=0$. Solve for $z_x$ at the point.`,
        frac(-a * c, a + 2 * c),
      )
    return q(
      M`On the given surface $x'=${k},y'=-${b}$. Find $z'$ at $(1,1,1)$.`,
      M`x^2y+${a}yz+${n}xz=${1 + a + n}`,
      ((1 + a) * b - (2 + n) * k) / (a + n),
      'The time derivative of the entire left side vanishes.',
      M`At this point the partials are $(${2 + n},${1 + a},${a + n})$. Take the dot product with $(${k},-${b},z')$ and set it to zero.`,
      frac((1 + a) * b - (2 + n) * k, a + n),
    )
  },
  gradient: ({ a, b, c, k, q }, l) => {
    if (!l)
      return q(
        'Find the maximum directional derivative at (1,1).',
        M`f=${a}x^2-${b}y^2`,
        `2sqrt(${a * a + b * b})`,
        'Measure the gradient length.',
        M`The gradient is $(${2 * a},-${2 * b})$. The greatest slope occurs along its own unit direction.`,
        M`2\sqrt{${a * a + b * b}}`,
      )
    if (l === 1)
      return q(
        M`Find the slope at $(1,1)$ toward $(${c + 1},${1 - k})$.`,
        M`f=${a}xy+${b}y^2`,
        `${a * c - (a + 2 * b) * k}/sqrt(${c * c + k * k})`,
        'Subtract the base point, then normalize.',
        M`Dot the gradient $(${a},${a + 2 * b})$ with the unit vector $(${c},-${k})/\sqrt{${c * c + k * k}}$.`,
        M`\frac{${a * c - (a + 2 * b) * k}}{\sqrt{${c * c + k * k}}}`,
      )
    return q(
      'Where does the normal line at (1,1,1) meet the xy-plane? Enter its x-coordinate.',
      M`${a}x^2+${b}y^2+${c}z^2=${a + b + c}`,
      (c - a) / c,
      'Use a direction parallel to the gradient.',
      M`Divide the gradient by two to get $(${a},${b},${c})$. Solve $1+${c}t=0$ and put that parameter in $x=1+${a}t$.`,
      frac(c - a, c),
    )
  },
  critical: ({ a, b, c, k, n, q, mc, pick }, l) => {
    if (!l)
      return q(
        'Find the Hessian determinant at the origin.',
        M`f=${a}x^2+${b}xy+${c}y^2`,
        4 * a * c - b * b,
        'Use second derivatives, including the mixed one.',
        M`Compute $(${2 * a})(${2 * c})-${b}^2$. The mixed term is squared.`,
      )
    if (l === 1) {
      const i = pick([0, 1, 2, 3]),
        names = ['Strict local minimum', 'Strict local maximum', 'Saddle point', 'Non-strict minimum']
      return mc(
        'Classify the origin.',
        [M`${a}x^4+${b}y^2`, M`-${a}x^4-${b}y^2`, M`${a}x^4-${b}y^2`, M`(${a}x-${b}y)^2`].map(
          (x) => 'f=' + x,
        )[i],
        [names[i], ...names.filter((_, j) => j !== i)],
        'A zero determinant needs a direct sign argument.',
        [
          'Both terms are nonnegative and vanish together only at the origin.',
          'The value is strictly negative at every other point.',
          'One axis rises and the other falls.',
          'The square vanishes along an entire line and cannot become negative.',
        ][i],
      )
    }
    return q(
      'Find the function value at the local minimum.',
      M`f=x^3-${3 * k * k}x+y^2-${2 * n}y`,
      -2 * k ** 3 - n * n,
      'There are two stationary points. Classify both.',
      M`The candidates have $x=\pm ${k},y=${n}$. The determinant $12x$ selects the positive branch for a minimum. Evaluate $-2(${k})^3-${n}^2$.`,
    )
  },
  absolute: ({ a, b, c, n, k, q }, l) => {
    if (!l)
      return q(
        'Find the maximum on the rectangle.',
        M`f=${a}x-${b}y,\quad 0\le x\le ${k},\ -${c}\le y\le1`,
        a * k + b * c,
        'Which corner increases both terms?',
        M`The function increases with x and decreases with y. Use $(${k},-${c})$.`,
      )
    if (l === 1)
      return q(
        M`Maximize $xy$ on $x,y\ge0$ with $${a}x+${b}y\le ${n}$.`,
        '',
        (n * n) / (4 * a * b),
        'The axes give zero. Restrict to the slanted edge.',
        M`Substitute $y=(${n}-${a}x)/${b}$. The concave quadratic peaks at $x=${n}/${2 * a},y=${n}/${2 * b}$.`,
        frac(n * n, 4 * a * b),
      )
    return q(
      M`Find the minimum on $x,y\ge0,\ x+y\le ${a}$.`,
      M`f=(x-${a})^2+(y-${a + c})^2`,
      c > a ? a * a + c * c : (a + c) ** 2 / 2,
      'Project the center onto the hypotenuse. Is the projection on the edge?',
      M`The unconstrained minimizer lies beyond the diagonal. On the diagonal the candidate has $x=(${a}-${c})/2$. ${c > a ? 'This is negative, so use the nearer endpoint at x = 0.' : 'It is on the segment, so the two squared displacements are equal.'} The nearest feasible point must lie on this edge since increasing either coordinate up to the edge reduces the distance.`,
      c > a ? String(a * a + c * c) : frac((a + c) ** 2, 2),
    )
  },
  lagrange: ({ a, b, c, k, n, q }, l) => {
    if (!l)
      return q(
        'Find the maximum subject to the constraint.',
        M`f=${a}x+${b}y,\quad x^2+y^2=${n * n}`,
        `${n}sqrt(${a * a + b * b})`,
        'Where is the radius parallel to the objective gradient?',
        M`The gradients align at the two points along $(${a},${b})$. In the positive direction the dot product equals radius times gradient length.`,
        M`${n}\sqrt{${a * a + b * b}}`,
      )
    if (l === 1)
      return q(
        'Find the maximum of the product.',
        M`f=xy,\qquad ${a * a}x^2+${b * b}y^2=${n}`,
        n / (2 * a * b),
        'At equality the two scaled squares coincide.',
        M`Use $(${a}x-${b}y)^2\ge0$ to get $${2 * a * b}xy\le ${n}$. Equality is feasible with matching signs.`,
        frac(n, 2 * a * b),
      )
    return q(
      M`Given both constraints, find the maximum z-coordinate.`,
      M`x+y=${2 * a},\quad x^2+y^2+z^2=${2 * a * a + b * b + c}`,
      `sqrt(${b * b + c})`,
      'Minimize the contribution of x and y to the sphere equation.',
      M`Put $x=${a}+t,y=${a}-t$. The sphere reduces to $2t^2+z^2=${b * b + c}$. Both signs occur at $t=0$. Take the positive height.`,
      M`\sqrt{${b * b + c}}`,
    )
  },
  surfaces: ({ a, b, c, n, q }, l) => {
    if (!l)
      return q(
        M`Find the z-component of $r_u\times r_v$.`,
        M`r=(${a}u,${b}v,u^2+v^2)`,
        a * b,
        'Use the first two coordinates of each tangent.',
        M`The relevant minor is $${a}\cdot ${b}-0\cdot0$. Orientation matters.`,
      )
    if (l === 1)
      return q(
        M`Find the area factor $\|r_u\times r_v\|$ at $(1,1)$.`,
        M`r=(u,v,${a}u^2-${b}v^2)`,
        `sqrt(${1 + 4 * (a * a + b * b)})`,
        'Use the graph area element.',
        M`The normal at this point is $(-${2 * a},${2 * b},1)$. Take its length.`,
        M`\sqrt{${1 + 4 * (a * a + b * b)}}`,
      )
    return q(
      M`Find the area on $0\le u\le ${n}$ and $0\le v\le\pi$.`,
      M`r=(u\cos v,u\sin v,${a}u)`,
      `pi*${n * n}*sqrt(${1 + a * a})/2`,
      'The coordinate curves meet at right angles.',
      M`The generator tangent has length $\sqrt{${1 + a * a}}$. The angular tangent has length $u$. Integrate their product using the two parameter intervals.`,
      M`\frac{${n * n}\pi\sqrt{${1 + a * a}}}{2}`,
    )
  },
}
