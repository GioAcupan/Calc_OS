import { M, frac } from './base'
import { solve, step } from './method'
import { problem } from './synthesis'
export const corePaper = [
  problem('curvature', 'Remove the change of speed', ({ a, b, k, q }) => {
    const d = a * a + b * b
    return solve(
      q(
        M`Find the curvature of this trajectory at $t=${k}$.`,
        M`\mathbf r(t)=\langle ${a}\cos t^2,${a}\sin t^2,${b}t^2\rangle`,
        a / d,
        'Ask which part of acceleration merely changes the clock.',
        M`For $u=t^2$, the curve is a helix with constant speed in $u$. Its acceleration is perpendicular to its velocity. Divide the acceleration magnitude by the squared speed in that same parameter. The answer should not depend on the specified positive time.`,
        frac(a, d),
      ),
      step(
        M`With respect to $u=t^2$, find $\|\mathbf r_u\|^2$.`,
        d,
        M`The two trigonometric squares sum to one. Add the square of the vertical component. The substitution is regular near $t=${k}$.`,
      ),
      step(
        M`What is $\|\mathbf r_{uu}\|$?`,
        a,
        M`The vertical component disappears. The vector points toward the helix axis and has constant length.`,
      ),
    )
  }),
  problem('lines', 'Measure a gap between skew lines', ({ a, b, k, q }) => {
    const d = a * a * b * b + b * b + 1
    return solve(
      q(
        'Find the minimum distance between the two lines.',
        M`L_1(s)=(s,${a}s,0)\quad L_2(t)=(0,t,${k}+${b}t)`,
        `${k}/sqrt(${d})`,
        'The two parameters need not be equal at the closest pair.',
        M`The cross product is perpendicular to both directions. Project the displacement $(0,0,${k})$ onto its unit vector and take the magnitude. Moving either endpoint along its line leaves that component unchanged.`,
        M`\frac{${k}}{\sqrt{${d}}}`,
      ),
      step(
        'Cross the first direction with the second. What is the y-component?',
        -b,
        M`Using $(1,${a},0)$ and $(0,1,${b})$ gives $(${a * b},-${b},1)$. Watch the cofactor sign.`,
      ),
      step(
        'Find the squared length of that common normal.',
        d,
        M`Sum the three component squares. The dot product with the displacement is just its last component times $${k}$.`,
      ),
    )
  }),
  problem('gradient', 'Project before normalizing', ({ a, b, k, q }) => {
    const D = 2 * a * a + b * b
    return solve(
      q(
        M`Find the greatest directional derivative of $f$ at the origin along a unit direction in the plane.`,
        M`f=${a}x-${a}y+${b}z+xyz,\quad x+y+${k}z=0`,
        `sqrt(${D}-${b * b * k * k}/${2 + k * k})`,
        'The full gradient is not usually a legal direction. Subtract its normal projection.',
        M`Decompose the gradient into perpendicular components. Only its part in the plane contributes to the directional derivative. By Cauchy–Schwarz the maximum is the length of that part. Use the Pythagorean identity to avoid calculating three projected coordinates.`,
        M`\sqrt{${D}-${frac(b * b * k * k, 2 + k * k)}}`,
      ),
      step(
        'What is the squared gradient length at the origin?',
        D,
        M`The product contributes no first-order term at the origin. The remaining gradient is $(${a},-${a},${b})$.`,
      ),
      step(
        'Find the squared length of the component along the plane normal.',
        (b * b * k * k) / (2 + k * k),
        M`The dot product with $(1,1,${k})$ is $${b * k}$. Square it and divide by the squared normal length.`,
      ),
    )
  }),
  problem('polarcalc', 'Subtract a circle only on the exposed arc', ({ a, b, q }) =>
    solve(
      q(
        'Find the area inside the first curve and outside the second.',
        M`r=${a + b}+${a}\cos\theta,\quad r=${a + b}`,
        `${2 * a * (a + b)}+${a * a}*pi/4`,
        'Place a ray where the first radius is largest. Trace only until the order reverses.',
        M`Integrate half the difference of squared radii from $-\pi/2$ to $\pi/2$. The constant terms cancel. The cosine integrates to $2$, while its square integrates to $\pi/2$. Both radii are positive, so no negative branch adds a second region.`,
        M`${2 * a * (a + b)}+${frac(a * a, 4)}\pi`,
      ),
      step(
        'What is the first positive crossing angle?',
        'pi/2',
        M`Equating the radii forces $\cos\theta=0$. The desired interval contains zero.`,
        M`\pi/2`,
      ),
      step(
        M`After including the area factor $1/2$, what coefficient multiplies $\cos\theta$?`,
        a * (a + b),
        M`The cross term contributes twice the product before halving. Subtracting radii before squaring would lose it.`,
      ),
    ),
  ),
  problem('absolute', 'Compare a vertex against both edges', ({ a, b, k, q }) => {
    const h = k + 1
    return solve(
      q(
        'Find the global maximum of the function on this closed disk.',
        M`f(x,y)=${h}y^2+${2 * k * b}x\quad (x-${a})^2+y^2\le ${4 * b * b}`,
        `${4 * h * b * b + 2 * k * b * a}+${k * k * b * b}/${h}`,
        'For a fixed x, decide whether the middle or ends of its vertical chord maximize f.',
        M`Set $u=x-${a}$. For each $u$, the maximum uses $y^2=${4 * b * b}-u^2$. The resulting concave quadratic has its vertex inside $[-${2 * b},${2 * b}]$, so it beats both endpoints. Evaluate there, or complete the square to read the maximum.`,
        frac((4 * h * b * b + 2 * k * b * a) * h + k * k * b * b, h),
      ),
      step(
        M`What is the coefficient of $u^2$ after inserting the upper possible $y^2$?`,
        -h,
        M`The coefficient of $y^2$ is positive, so use the full squared height of the chord.`,
      ),
      step(
        M`At what $u$ is the resulting derivative zero?`,
        (k * b) / h,
        M`Solve $-${2 * h}u+${2 * k * b}=0$. This is a shifted coordinate. Restore the shift when evaluating the linear term.`,
      ),
    )
  }),
  problem('surfaces', 'Integrate the surface scale on a disk', ({ a, b, q }) => {
    const d = 4 * a * a * b * b + 1
    return solve(
      q(
        M`Find the area of the portion of the paraboloid below the indicated horizontal plane.`,
        M`z=${a}(x^2+y^2),\quad z\le ${a * b * b}`,
        `pi*(${d}^(3/2)-1)/${6 * a * a}`,
        'Parameterize by radius and angle. One tangent has length proportional to the radius.',
        M`The radial and angular tangents are perpendicular. Their length product is $r\sqrt{1+${4 * a * a}r^2}$. Integrate the angle for $2\pi$, then substitute $u=1+${4 * a * a}r^2$ from 1 to $${d}$. Check that the answer exceeds the projected disk area.`,
        M`\frac{\pi}{${6 * a * a}}\left(${d}^{3/2}-1\right)`,
      ),
      step(
        'What is the projection radius?',
        b,
        M`On the rim $${a}r^2=${a * b * b}$. Radius must be nonnegative.`,
      ),
      step(
        M`Find the squared length of the radial tangent at $r=1$.`,
        1 + 4 * a * a,
        M`Differentiate $(r\cos\theta,r\sin\theta,${a}r^2)$ in $r$. Keep the angular tangent length separate.`,
      ),
    )
  }),
  problem('chain', 'Find a mixed derivative on a level surface', ({ a, b, k, q }) => {
    const d = k + 2
    return solve(
      q(
        M`The equation locally defines $z=z(x,y)$ near $(0,0,1)$. Find $z_{xy}(0,0)$.`,
        M`z^2+(${k}+${a}x)z+${b}y=${k + 1}`,
        (a * b * k) / d ** 3,
        'Differentiate once, keep z as a function, then differentiate that relation again.',
        M`The first relation is $(2z+${k}+${a}x)z_x+${a}z=0$. Its $y$ derivative at the point gives $${d}z_{xy}+(2z_x+${a})z_y=0$. The coefficient of the mixed derivative is nonzero, which also justifies the local graph.`,
        frac(a * b * k, d ** 3),
      ),
      step(
        M`At the point, find $z_x$.`,
        -a / d,
        M`Hold $y$ fixed. The term $${a}xz$ contributes both a product derivative and a term in $z_x$.`,
      ),
      step(
        M`At the point, find $z_y$.`,
        -b / d,
        M`The derivative with respect to $y$ holding $z$ fixed is $${b}$. Divide its negative by $2z+${k}+${a}x$.`,
      ),
    )
  }),
  problem('length', 'Choose the shorter parametrization', ({ a, b, q }) =>
    solve(
      q(
        'Find the length of one arch from the first parameter value to the last.',
        M`x=${a}(${b}t-\sin ${b}t),\quad y=${a}(1-\cos ${b}t),\quad 0\le t\le 2\pi/${b}`,
        8 * a,
        'Expand the squared speed. Check the sign after a half-angle identity.',
        M`Speed is $${2 * a * b}|\sin(${b}t/2)|$. The half-angle runs from zero to $\pi$, so the sine is nonnegative throughout. The frequency cancels when changing variables. Endpoint stalls do not add an extra arch.`,
      ),
      step(
        M`Factor the squared speed as $A(1-\cos ${b}t)$. Find $A$.`,
        2 * a * a * b * b,
        M`Expand $(1-\cos u)^2+\sin^2u$ and preserve the squared chain factor.`,
      ),
      step(
        M`For $u=${b}t/2$, what constant multiplies $\sin u\,du$ in the length integral?`,
        4 * a,
        M`The square root doubles the original scale and $dt=2\,du/${b}$.`,
      ),
    ),
  ),
]
