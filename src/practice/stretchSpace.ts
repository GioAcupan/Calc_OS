import { M, frac, pi, type Generator } from './base'
export const stretchSpace: Record<string, Generator> = {
  vectors: ({ a, b, c, q }) =>
    q(
      'Find the magnitude of u + v.',
      M`\|u\|=${a},\quad\|v\|=${b},\quad\|u-v\|=\sqrt{${a * a + b * b - a * b}}`,
      `sqrt(${a * a + b * b + a * b})`,
      'Expand the squared sum and difference, then add them.',
      M`The parallelogram identity gives $\|u+v\|^2+\|u-v\|^2=2(\|u\|^2+\|v\|^2)$. Subtract $${a * a + b * b - a * b}$ and take the positive root.`,
      M`\sqrt{${a * a + b * b + a * b}}`,
    ),
  dot: ({ a, b, c, q }) =>
    q(
      'Find the minimum value as t ranges over the real line.',
      M`\|(${a},${b},0)-t(1,1,${c})\|^2`,
      a * a + b * b - (a + b) ** 2 / (2 + c * c),
      'At the closest point the residual is perpendicular to the direction.',
      M`Project the first vector onto $(1,1,${c})$. Its squared projected length is $${(a + b) ** 2}/${2 + c * c}$. Subtract this from $${a * a + b * b}$ to find the squared residual.`,
      frac((a * a + b * b) * (2 + c * c) - (a + b) ** 2, 2 + c * c),
    ),
  cross: ({ a, b, k, q }) =>
    q(
      'Find the area of the parallelogram spanned by the new pair.',
      M`\|u\times v\|=${k},\quad p=${a}u+v,\quad q=u+${b}v`,
      (a * b - 1) * k,
      'Use bilinearity. A vector crossed with itself is zero.',
      M`Only $${a * b}(u\times v)+(v\times u)$ survives. Swapping order flips the sign. Multiply the original area by $${a * b - 1}$.`,
    ),
  lines: ({ a, b, k, q }) =>
    q(
      'Find the shortest distance from the origin to the line of intersection.',
      M`x+y=${2 * a},\quad z=${b}`,
      `sqrt(${2 * a * a + b * b})`,
      'The z-coordinate is fixed. Minimize the sum of the other two squares.',
      M`Write $x=${a}+t$ and $y=${a}-t$. Then the squared distance is $${2 * a * a + b * b}+2t^2$. It is smallest at $t=0$.`,
      M`\sqrt{${2 * a * a + b * b}}`,
    ),
  planes: ({ a, b, n, q }) =>
    q(
      M`Reflect $P=(${a},${b},${n})$ across the plane. Find the new z-coordinate.`,
      M`x+2y+2z=1`,
      (9 * n - 4 * (a + 2 * b + 2 * n - 1)) / 9,
      'Go twice the signed projection in the negative normal direction.',
      M`Let $N=(1,2,2)$. The reflection is $P-2N(N\cdot P-1)/9$. The signed residual is $${a + 2 * b + 2 * n - 1}$, and the third component of N is 2.`,
      frac(9 * n - 4 * (a + 2 * b + 2 * n - 1), 9),
    ),
  motion: ({ a, b, n, q }) =>
    q(
      'At what positive time is the speed smallest?',
      M`r(t)=(t^2-${2 * a}t,\ ${b}t^2,\ ${n}t)`,
      a / (1 + b * b),
      'Minimize squared speed to avoid a radical.',
      M`The velocity gives squared speed $4(t-${a})^2+${4 * b * b}t^2+${n * n}$. Its derivative is $8((1+${b * b})t-${a})$. The leading quadratic coefficient is positive.`,
      frac(a, 1 + b * b),
    ),
  curvature: ({ a, b, k, q }) =>
    q(
      M`Find the radius of curvature at $t=${k}$.`,
      M`r(t)=(${a}\cos(t^2),${a}\sin(t^2),${b}t^2)`,
      (a * a + b * b) / a,
      'Curvature ignores regular changes in speed. Use u = t².',
      M`At positive t this reparametrization is regular. In u the helix has speed squared $${a * a + b * b}$ and normal acceleration $${a}$. The requested radius is the reciprocal of curvature.`,
      frac(a * a + b * b, a),
    ),
  fields: ({ a, b, c, q }) =>
    q(
      'Find the area of the domain.',
      M`f=\sqrt{\ln\frac{${a * a + b * b}}{x^2+y^2}}`,
      `${a * a + b * b}pi`,
      'The quotient must be positive and its logarithm nonnegative.',
      M`The admissible points satisfy $0<x^2+y^2\le ${a * a + b * b}$. The excluded center has area zero. Use the disk area formula.`,
      pi(a * a + b * b),
    ),
  paths: ({ a, n, b, q }) =>
    q(
      'Find the limit.',
      M`\lim_{(x,y)\to(0,0)}\frac{1-\cos(${a}x^2+${a * b}y^2)}{(x^2+${b}y^2)^2}`,
      (a * a) / 2,
      'Collapse the elliptic level sets into one positive variable.',
      M`Set $s=x^2+${b}y^2$. The ratio is $2\sin^2(${a}s/2)/s^2$. Apply the sine limit. This substitution works on every path because $s$ vanishes only at the origin.`,
      frac(a * a, 2),
    ),
  partial: ({ a, b, c, q }) =>
    q(
      M`Find $f_{xy}(0,0)$.`,
      M`f=\ln(1+${a}x+${b}y+${c}xy)`,
      c - a * b,
      'Let the log argument be g. Apply the quotient rule to the first partial.',
      M`$f_{xy}=g_{xy}/g-g_xg_y/g^2$. At the origin $g=1$ and the three derivatives are $${c},${a},${b}$, respectively.`,
    ),
  linear: ({ a, b, c, q }) =>
    q(
      'Find the volume of the tetrahedron formed by the tangent plane and coordinate planes.',
      M`z=\frac{${a}}{xy},\quad (x,y)=(${b},${c})`,
      (9 * a) / 2,
      'Set two coordinates to zero at a time in the tangent plane.',
      M`Let $h=${a}/${b * c}$. The plane is $x/${b}+y/${c}+z/h=3$. Its intercepts are $${3 * b},${3 * c},3h$. The tetrahedron volume is one sixth of their product, so both base coordinates cancel.`,
      frac(9 * a, 2),
    ),
  chain: ({ a, b, k, q }) =>
    q(
      M`Evaluate $z_{xy}$ at $(0,0,1)$.`,
      M`z^2+${a}xz+${b}yz=1`,
      (a * b) / 4,
      'Differentiate the first implicit identity once more before plugging in the point.',
      M`Here $z_x=-${a}/2$ and $z_y=-${b}/2$. Differentiate $(2z+${a}x+${b}y)z_x+${a}z=0$ in y. Since $2z_y+${b}=0$ at the point, only $2z_{xy}+${a}z_y=0$ remains.`,
      frac(a * b, 4),
    ),
  gradient: ({ a, b, c, q }) =>
    q(
      'Find the greatest directional derivative among unit directions tangent to the plane.',
      M`f=${a}x+${b}y+${c}z,\quad x+y=0`,
      `sqrt(${(a - b) ** 2 + 2 * c * c}/2)`,
      'Only the projection of the gradient onto the plane contributes.',
      M`Subtract the normal component along $(1,1,0)$ from the gradient. Its remaining squared length is $${a * a + b * b + c * c}-(${a + b})^2/2$. Choose the unit vector along the projection.`,
      M`\sqrt{${frac((a - b) ** 2 + 2 * c * c, 2)}}`,
    ),
  critical: ({ a, b, c, q }) =>
    q(
      'How many strict local minima are there in the entire plane?',
      M`f=(x^2-${a})^2+(y^2-${b})^2+${c}`,
      4,
      'Separate the coordinates. Each derivative has three roots.',
      M`Each coordinate has a double well, with local minima at the positive and negative square roots and a one-dimensional local maximum at zero. The independent combinations of minima give four strict minima. The other five stationary points are saddles or a local maximum.`,
    ),
  absolute: ({ a, b, c, q }) =>
    q(
      M`Find the maximum on the disk $x^2+y^2\le ${a * a}$.`,
      M`f=(x-${b})^2+(y+${c})^2`,
      `(${a}+sqrt(${b * b + c * c}))^2`,
      'Read the objective as squared distance to a fixed point.',
      M`The triangle inequality bounds the distance by $${a}+\sqrt{${b * b + c * c}}$. Equality occurs at the boundary point in the direction opposite $(${b},-${c})$. Square the distance.`,
      M`(${a}+\sqrt{${b * b + c * c}})^2`,
    ),
  lagrange: ({ a, b, c, q }) =>
    q(
      'Find the maximum product under both constraints.',
      M`x+y+z=0,\quad x^2+y^2+z^2=${6 * a * a},\quad f=xyz`,
      2 * a ** 3,
      'Subtract pairs of multiplier equations. At least two coordinates must coincide.',
      M`Subtracting yields $(y-x)(z+2\lambda)=0$ and its cyclic versions. If all coordinates differed they would all equal $-2\lambda$, impossible. Put $x=y=t,z=-2t$. Then $6t^2=${6 * a * a}$ and $f=-2t^3$. Choose $t=-${a}$. The circle is compact and regular.`,
    ),
  surfaces: ({ a, b, c, q }) =>
    q(
      'Find the area of the surface for both parameters between zero and one.',
      M`r(u,v)=(u,${b}v,${a}u^2)`,
      `${b}*(sqrt(${1 + 4 * a * a})/2+ln(${2 * a}+sqrt(${1 + 4 * a * a}))/${4 * a})`,
      'The cross product length depends only on u. Use a hyperbolic substitution.',
      M`The tangents cross to $(-${2 * a * b}u,0,${b})$. Integration in v contributes one. Substitute $t=${2 * a}u$ and use $\int\sqrt{1+t^2}dt=(t\sqrt{1+t^2}+\ln(t+\sqrt{1+t^2}))/2+C$.`,
      M`${b}\left(\frac{\sqrt{${1 + 4 * a * a}}}{2}+\frac{\ln(${2 * a}+\sqrt{${1 + 4 * a * a}})}{${4 * a}}\right)`,
    ),
}
