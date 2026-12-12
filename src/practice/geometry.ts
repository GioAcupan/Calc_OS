import { M, frac, coef, pi, type Generator } from './base'
export const geometry: Record<string, Generator> = {
  param: ({ a, b, n, k, q }, l) => {
    const t = k
    if (!l)
      return q(
        M`Find $dy/dx$ at $t=${t}$.`,
        M`x=${a}t^2,\quad y=${b}t^3-t`,
        (3 * b * t * t - 1) / (2 * a * t),
        'Divide vertical speed by horizontal speed.',
        M`The ratio is $(${3 * b}t^2-1)/(${2 * a}t)$. At $${t}$ the denominator is $${2 * a * t}$, so the tangent is finite.`,
        frac(3 * b * t * t - 1, 2 * a * t),
      )
    if (l === 1)
      return q(
        M`Find $d^2y/dx^2$ at $t=${t}$.`,
        M`x=t^2,\quad y=${b}t^3+${a}t`,
        (3 * b * t * t - a) / (4 * t ** 3),
        'Apply the slope operator twice.',
        M`First slope is $(${3 * b}t+${a}/t)/2$. Differentiate in time and divide once more by $2t$ to get $(${3 * b}t^2-${a})/(4t^3)$.`,
        frac(3 * b * t * t - a, 4 * t ** 3),
      )
    return q(
      'Find the positive slope at the self-intersection.',
      M`x=t^2+${b},\quad y=${a}t(t^2-${n * n})`,
      a * n,
      'Which opposite nonzero parameters give the same height?',
      M`Only $t=\pm ${n}$ produce the same point at two times. Divide $${a}(3t^2-${n * n})$ by $2t$. The slopes are $\pm ${a * n}$.`,
    )
  },
  length: ({ a, b, k, n, q }, l) => {
    if (!l)
      return q(
        'Compute total arc length.',
        M`x=${a}t,\ y=${b}t,\quad 0\le t\le ${k}`,
        `${k}sqrt(${a * a + b * b})`,
        'Compute speed and integrate it.',
        M`Velocity is the constant pair $(${a},${b})$. Its magnitude is $\sqrt{${a * a + b * b}}$. Multiply by elapsed time.`,
        M`${k}\sqrt{${a * a + b * b}}`,
      )
    if (l === 1)
      return q(
        'Find the area swept about the x-axis, excluding caps.',
        M`x=${a}t,\ y=${b}t,\quad 0\le t\le ${k}`,
        `pi*${b * k * k}sqrt(${a * a + b * b})`,
        'The circumference changes, while speed stays fixed.',
        M`Use $2\pi\int_0^{${k}} ${b}t\sqrt{${a * a + b * b}}\,dt$. This is the curved area of a cone.`,
        M`${b * k * k}\pi\sqrt{${a * a + b * b}}`,
      )
    return q(
      'Find the arc length of one arch.',
      M`x=${a}(t-\sin t),\quad y=${a}(1-\cos t),\quad 0\le t\le2\pi`,
      8 * a,
      'Reduce the squared speed with the half-angle identity.',
      M`Speed squared is $${2 * a * a}(1-\cos t)$. The speed is $${2 * a}\sin(t/2)$ since the half-angle lies in $[0,\pi]$. Integrate over the full arch.`,
    )
  },
  polar: ({ a, b, n, k, q, pick }, l) => {
    if (!l)
      return q(
        'Find the Cartesian y-coordinate.',
        M`(r,\theta)=(-${2 * a},${pick([1, 5])}\pi/6)`,
        -a,
        'Keep the sign of r.',
        M`Use $y=r\sin\theta$. Here $\sin\theta=1/2$ and $r=-${2 * a}$.`,
      )
    if (l === 1) {
      const m = pick([2, 3, 4, 5, 6, 7, 8, 9])
      return q(
        'How many distinct petals does the rose have?',
        M`r=${a}\cos(${m}\theta)`,
        m % 2 ? m : 2 * m,
        'Check the parity of the angular frequency.',
        M`The frequency $${m}$ is ${m % 2 ? 'odd so opposite half-turns repeat the same petals' : 'even so negative-radius intervals add new petals'}. The amplitude changes only their size.`,
      )
    }
    return q(
      'Find the radius of this circle.',
      M`r=${2 * a}\cos\theta-${2 * b}\sin\theta`,
      `sqrt(${a * a + b * b})`,
      'Multiply by r and complete two squares.',
      M`The equation becomes $x^2+y^2=${2 * a}x-${2 * b}y$. Thus $(x-${a})^2+(y+${b})^2=${a * a + b * b}$.`,
      M`\sqrt{${a * a + b * b}}`,
    )
  },
  polarcalc: ({ a, b, n, k, q }, l) => {
    if (!l)
      return q(
        M`Find the slope at $\theta=\pi/2$.`,
        M`r=${a}+${b}\cos\theta`,
        b / a,
        'Differentiate both Cartesian coordinates with respect to the angle.',
        M`Here $r=${a},r'=-${b}$. Thus $x'=-${a}$ and $y'=-${b}$. Divide the second by the first.`,
        frac(b, a),
      )
    if (l === 1)
      return q(
        'Find the area of one petal.',
        M`r=${a}\cos(${n}\theta)`,
        `${a * a}pi/${4 * n}`,
        'Bracket the petal on the positive horizontal axis by consecutive zeros.',
        M`Integrate $(${a * a}/2)\cos^2(${n}\theta)$ from $-\pi/${2 * n}$ to $\pi/${2 * n}$. The mean of the squared cosine on this interval is $1/2$.`,
        pi(a * a, 4 * n),
      )
    return q(
      'Find the area inside the first curve and outside the second.',
      M`r=${2 * k}\cos\theta,\qquad r=${k}`,
      `${k * k}*(pi/3+sqrt(3)/2)`,
      'Factor out the common length scale. Find the directions where the radii coincide.',
      M`Intersections are at $\pm\pi/3$. By symmetry integrate $${k * k}(4\cos^2\theta-1)$ from zero to $\pi/3$. Use $4\cos^2\theta-1=1+2\cos2\theta$.`,
      M`${k * k}(\pi/3+\sqrt3/2)`,
    )
  },
  space: ({ a, b, c, n, q }, l) => {
    if (!l)
      return q(
        'Compute the distance between the two points.',
        M`P=(${a},-${b},0),\quad Q=(0,${b},${c})`,
        `sqrt(${a * a + 4 * b * b + c * c})`,
        'Subtract corresponding coordinates first.',
        M`The displacement is $(-${a},${2 * b},${c})$. Sum the squares and take the positive root.`,
        M`\sqrt{${a * a + 4 * b * b + c * c}}`,
      )
    if (l === 1)
      return q(
        'Find the distance between the foci.',
        M`\frac{(x-${n})^2}{${(a + b) ** 2}}+\frac{y^2}{${b * b}}=1`,
        `2sqrt(${(a + b) ** 2 - b * b})`,
        'The translation leaves focal distance unchanged.',
        M`Subtract squared semiaxes to obtain $c^2=${(a + b) ** 2 - b * b}$. The two foci are $2c$ apart.`,
        M`2\sqrt{${(a + b) ** 2 - b * b}}`,
      )
    return q(
      M`Find the radius of the trace in $z=${n}$.`,
      M`x^2+y^2+z^2-${2 * a}x+${2 * b}y=${n * n + c * c}`,
      `sqrt(${a * a + b * b + c * c})`,
      'Freeze z first. Complete two squares.',
      M`After subtracting $${n * n}$, add $${a * a}+${b * b}$ to both sides to obtain a circle with center $(${a},-${b})$.`,
      M`\sqrt{${a * a + b * b + c * c}}`,
    )
  },
  quadrics: ({ a, b, c, n, q, mc, int }, l) => {
    if (!l) {
      const i = int(0, 5),
        forms = [
          M`${a}x^2+${b}y^2+z^2=1`,
          M`${a}x^2+${b}y^2-z^2=1`,
          M`${a}x^2-${b}y^2-z^2=1`,
          M`z=${a}x^2-${b}y^2`,
          M`z=${a}x^2+${b}y^2`,
          M`${a}x^2+${b}y^2=1`,
        ]
      const names = [
        'Ellipsoid',
        'One-sheet hyperboloid',
        'Two-sheet hyperboloid',
        'Hyperbolic paraboloid',
        'Elliptic paraboloid',
        'Elliptic cylinder',
      ]
      return mc(
        'Name the surface.',
        forms[i],
        [names[i], ...names.filter((_, j) => j !== i)],
        'Count signed squares and look for a missing or linear variable.',
        [
          'All squares are positive and bounded.',
          'The negative z-square produces a waist at zero.',
          'Only x is positive on the left. Its magnitude is bounded away from zero.',
          'The two coordinate parabolas open opposite ways.',
          'All horizontal sections above the vertex are ellipses or circles.',
          'The z-coordinate is completely free.',
        ][i],
      )
    }
    if (l === 1)
      return q(
        M`At $z=${c}$, find the area enclosed by the trace.`,
        M`\frac{x^2}{${a * a}}+\frac{y^2}{${b * b}}-z^2=1`,
        `${a * b * (1 + c * c)}pi`,
        'Normalize the trace to an ellipse.',
        M`Both semiaxes scale by $\sqrt{1+${c * c}}$. Multiply them by each other and by $\pi$.`,
        pi(a * b * (1 + c * c)),
      )
    return q(
      'Find the distance between the vertices of the two sheets.',
      M`z^2-${2 * n}z-${a}x^2-${b}y^2=${c}`,
      `2sqrt(${n * n + c})`,
      'Locate both tips by minimizing the squared axial displacement.',
      M`Completing the square gives $(z-${n})^2=${n * n + c}+${a}x^2+${b}y^2$. Both tips occur at $x=y=0$.`,
      M`2\sqrt{${n * n + c}}`,
    )
  },
  revolve: ({ a, b, n, k, q }, l) => {
    if (!l)
      return q(
        M`Rotate the profile around z. Find the radius at $z=${k}$.`,
        M`x=${a}z^2+${b},\quad y=0`,
        a * k * k + b,
        'Which coordinate stays fixed?',
        M`At the given height the distance from the axis is $|${a}(${k})^2+${b}|$. Rotation preserves this distance.`,
      )
    if (l === 1)
      return q(
        'Rotate about z. What is the smallest distance to that axis?',
        M`(x-${a + b})^2+z^2=${b * b},\quad y=0`,
        a,
        'Find the innermost point of the profile circle.',
        M`The center is $${a + b}$ from the axis and the radius is $${b}$. Subtract to get the hole radius.`,
      )
    return q(
      'Find the area of the torus obtained by rotation about z.',
      M`(x-${a + b})^2+z^2=${b * b},\quad y=0`,
      `${4 * (a + b) * b}pi^2`,
      'Use the profile angle as the parameter.',
      M`The radius is $${a + b}+${b}\cos t$ while $ds=${b}dt$. Integrate $2\pi$ times their product over a full turn. The cosine term vanishes.`,
      M`${4 * (a + b) * b}\pi^2`,
    )
  },
  vectors: ({ a, b, n, k, q }, l) => {
    const d = a * a + b * b + k * k
    if (!l)
      return q(
        'Compute the magnitude.',
        M`v=-${a}\mathbf i+${b}\mathbf j-${k}\mathbf k`,
        `sqrt(${d})`,
        'Square the signed components.',
        M`Sum the squared components $${a * a}+${b * b}+${k * k}$ and take the positive square root.`,
        M`\sqrt{${d}}`,
      )
    if (l === 1)
      return q(
        'Find the cosine of the angle with the positive x-axis.',
        M`v=(-${a},${b},${k})`,
        `-${a}/sqrt(${d})`,
        'Use the first component of the unit vector.',
        M`Length is $\sqrt{${d}}$. The negative component means the requested angle is obtuse.`,
        M`-\frac{${a}}{\sqrt{${d}}}`,
      )
    return q(
      M`Travel $${n}$ units from P toward Q. Find the new y-coordinate.`,
      M`P=(0,${k},0),\quad Q=(${a},${k + b},${k})`,
      `${k}+${n * b}/sqrt(${d})`,
      'Normalize the displacement before scaling.',
      M`The displacement is $(${a},${b},${k})$. Its unit y-component is $${b}/\sqrt{${d}}$. Multiply by step length and add the starting ordinate.`,
      M`${k}+\frac{${n * b}}{\sqrt{${d}}}`,
    )
  },
  dot: ({ a, b, c, k, q }, l) => {
    const val = a * k - b * c + 2,
      den = k * k + c * c + 1
    const tex = M`u=(${a},-${b},2),\quad v=(${k},${c},1)`
    if (!l)
      return q(
        'Find the dot product.',
        tex,
        val,
        'Multiply matching coordinates and add.',
        M`The three products are $${a * k},-${b * c},2$. Their signed sum measures alignment.`,
      )
    if (l === 1)
      return q(
        'Find the signed scalar projection of u onto v.',
        tex,
        `${val}/sqrt(${den})`,
        'Replace v with its unit vector.',
        M`The dot product is $${val}$. Divide by the length $\sqrt{${den}}$ of the target vector.`,
        M`\frac{${val}}{\sqrt{${den}}}`,
      )
    return q(
      'Find the squared distance from u to the line spanned by v.',
      tex,
      a * a + b * b + 4 - (val * val) / den,
      'Subtract the squared length of the projection from the squared length of u.',
      M`Use the right triangle. The squared length of $u$ is $${a * a + b * b + 4}$ and its projection has squared length $(${val})^2/${den}$ using the signed dot product before squaring.`,
      frac((a * a + b * b + 4) * den - val * val, den),
    )
  },
  cross: ({ a, b, n, c, q }, l) => {
    const tex = M`u=(${a},1,0),\quad v=(0,${b},${n})`
    const why = M`Expand in cyclic order. $u\times v=(${n},-${a * n},${a * b})$.`
    if (!l)
      return q(
        M`Find the y-component of $u\times v$.`,
        tex,
        -a * n,
        'Use the third and first components in that order.',
        why,
      )
    if (l === 1) {
      const d = n * n + (a * n) ** 2 + (a * b) ** 2
      return q(
        'Find the area of the triangle with sides u and v from a common vertex.',
        tex,
        `sqrt(${d})/2`,
        'A cross product measures the full parallelogram.',
        why + ' Take half the magnitude.',
        M`\frac{\sqrt{${d}}}{2}`,
      )
    }
    return q(
      M`Find the volume of the tetrahedron with edges $u,v,(${c},0,1)$ from one vertex.`,
      tex,
      (n * c + a * b) / 6,
      'A tetrahedron occupies one sixth of the parallelepiped.',
      why +
        M` Dot this with the third edge to get $${n * c + a * b}$, then divide the absolute value by six.`,
      frac(n * c + a * b, 6),
    )
  },
  lines: ({ a, b, c, n, q }, l) => {
    if (!l)
      return q(
        M`Find z on this line at $x=${a + 2 * c}$.`,
        M`(x,y,z)=(${a},1,${b})+t(2,3,-${n})`,
        b - c * n,
        'Solve for t from the first coordinate.',
        M`$t=(${a + 2 * c}-${a})/2=${c}$. Now compute $${b}-${n}t$.`,
      )
    if (l === 1)
      return q(
        'At what t does the line meet the plane?',
        M`X=t(1,${b},${n}),\quad ${a}x+y+z=${c}`,
        c / (a + b + n),
        'Substitute the three coordinates into the plane.',
        M`Collect $(${a}+${b}+${n})t=${c}$ and divide by its nonzero coefficient.`,
        frac(c, a + b + n),
      )
    return q(
      'Find the shortest distance between these skew lines.',
      M`L=t(1,${b},0),\quad M=(0,0,${a})+s(0,1,${n})`,
      `${a}/sqrt(${(b * n) ** 2 + n * n + 1})`,
      'Project the separation of the anchors onto the common unit normal.',
      M`The directions cross to $(${b * n},-${n},1)$. The dot with anchor displacement is $${a}$. Divide by the normal length.`,
      M`\frac{${a}}{\sqrt{${(b * n) ** 2 + n * n + 1}}}`,
    )
  },
  planes: ({ a, b, c, n, q }, l) => {
    if (!l)
      return q(
        M`Find D so this plane contains $(${n},${c},1)$.`,
        M`${a}x-${b}y+z=D`,
        a * n - b * c + 1,
        'Substitute all three coordinates.',
        M`The normal dotted with the point is $${a * n}-${b * c}+1$.`,
      )
    if (l === 1)
      return q(
        M`Find the distance from $(${n},0,${c})$ to the plane.`,
        M`${a}x+${b}y+z=1`,
        `${a * n + c - 1}/sqrt(${a * a + b * b + 1})`,
        'Divide the absolute residual by the normal length.',
        M`The residual is $${a * n + c - 1}$, and the normal $(${a},${b},1)$ has squared length $${a * a + b * b + 1}$.`,
        M`\frac{${a * n + c - 1}}{\sqrt{${a * a + b * b + 1}}}`,
      )
    const d = (a * b) ** 2 + (b * n) ** 2 + (a * n) ** 2
    return q(
      'Find the distance from the origin to the plane through A, B and C.',
      M`A=(${a},0,0),\ B=(0,${b},0),\ C=(0,0,${n})`,
      `${a * b * n}/sqrt(${d})`,
      'Cross two edges or use intercept form.',
      M`The plane is $x/${a}+y/${b}+z/${n}=1$. Multiply by $${a * b * n}$ to get a normal $(${b * n},${a * n},${a * b})$. Divide the constant by its length.`,
      M`\frac{${a * b * n}}{\sqrt{${d}}}`,
    )
  },
  motion: ({ a, b, c, n, k, q }, l) => {
    if (!l)
      return q(
        M`Find the x-component of velocity at $t=${c}$.`,
        M`r(t)=(${a}t^2-${b}t,t^3,e^t)`,
        2 * a * c - b,
        'Differentiate only the first coordinate.',
        M`$v_x=${2 * a}t-${b}$. Substitute after differentiating.`,
      )
    if (l === 1)
      return q(
        M`Given $x(0)=${k},v_x(0)=-${b}$, find $x(${c})$.`,
        M`a(t)=(${6 * a}t,\cos t,t^2)`,
        a * c ** 3 - b * c + k,
        'Use the two initial conditions on different integration constants.',
        M`Integrating the first component gives $v_x=${3 * a}t^2-${b}$. Integrate again to get $x=${a}t^3-${b}t+${k}$.`,
      )
    const d = (a * n) ** 2 + b * b
    return q(
      'Compute the distance traveled over one full turn.',
      M`r(t)=(${a}\cos ${n}t,${a}\sin ${n}t,${b}t)`,
      `2*pi*sqrt(${d})/${n}`,
      'Find the period of the horizontal motion and the full three-dimensional speed.',
      M`Speed is $\sqrt{(${a * n})^2+${b * b}}=\sqrt{${d}}$. A full turn takes $2\pi/${n}$ time units.`,
      M`\frac{2\pi\sqrt{${d}}}{${n}}`,
    )
  },
  curvature: ({ a, b, n, c, q }, l) => {
    if (!l)
      return q(
        M`How far along the path is $t=${c}$, measured from zero?`,
        M`r(t)=(${a}\cos t,${a}\sin t,${b}t)`,
        `${c}sqrt(${a * a + b * b})`,
        'Integrate the speed.',
        M`Squaring and adding velocity components gives $${a * a + b * b}$. The speed is constant.`,
        M`${coef(c)}\sqrt{${a * a + b * b}}`,
      )
    if (l === 1)
      return q(
        'Find the curvature.',
        M`r(t)=(${a}\cos t,${a}\sin t,${b}t)`,
        a / (a * a + b * b),
        'All acceleration is normal because speed is constant.',
        M`Acceleration has length $${a}$ and speed squared is $${a * a + b * b}$. Divide normal acceleration by squared speed.`,
        frac(a, a * a + b * b),
      )
    return q(
      M`Find the normal component of acceleration at $t=${n}$.`,
      M`r(t)=(${a}t,${b}t^2,0)`,
      `${2 * a * b}/sqrt(${a * a + (2 * b * n) ** 2})`,
      'Take the magnitude of velocity cross acceleration and divide by speed.',
      M`At the given time $v=(${a},${2 * b * n},0)$ and $a=(0,${2 * b},0)$. The cross product has length $${2 * a * b}$.`,
      M`\frac{${2 * a * b}}{\sqrt{${a * a + (2 * b * n) ** 2}}}`,
    )
  },
}
