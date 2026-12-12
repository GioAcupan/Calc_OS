import { method, step, solve } from './method'
import { M, frac } from './base'
export const vectorsAdvanced = [
  method(
    'vectors',
    'Recover a hidden direction',
    M`The sum and difference of two endpoints separate the midpoint from the displacement. For a fixed length, any direction ratio still needs normalization.`,
    M`Write the endpoints as $P=M-hu$ and $Q=M+hu$, with $u$ a unit vector and $2h$ the total length. A direction ratio such as $(2,-1,2)$ is three units long. Skipping the division by three triples every displacement.`,
    'Peterson §§165–168',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`A segment of length $${6 * k}$ has midpoint $M$. The direction from P to Q is parallel to $d$ and has positive first component. Find $|Q|^2$ measured from the origin.`,
          M`M=(${a},-${b},1),\quad d=(2,-1,2)`,
          (a + 2 * k) ** 2 + (b + k) ** 2 + (1 + 2 * k) ** 2,
          'Work from the midpoint. Use half the segment length.',
          M`The endpoint is $(${a + 2 * k},-${b + k},${1 + 2 * k})$. Sum its squared components, including the full midpoint shift.`,
        ),
        step(
          'What is the first direction cosine?',
          2 / 3,
          M`The vector norm is 3. Choose the sign that points toward increasing x.`,
          '2/3',
        ),
        step(
          'What is the signed y-coordinate of Q?',
          -b - k,
          M`From the midpoint move $${3 * k}$ units along the unit direction. Its second component is $-1/3$.`,
        ),
      ),
  ),
  method(
    'dot',
    'Minimize a residual by projection',
    M`A point on a line has the form $A+tv$. The closest such point to $P$ makes the residual perpendicular to $v$.`,
    M`Expand $\|P-A-tv\|^2$. This upward quadratic has its minimum at $t=(P-A)\cdot v/\|v\|^2$. For a segment, clamp this parameter to the given interval. The coefficient of a non-unit direction is not a distance.`,
    'Stewart §§12.3, 12.5',
    ({ a, b, k, q }) => {
      const D = a + 2 * b - 2 * k,
        L = a * a + b * b + k * k
      return solve(
        q(
          'Find the minimum squared norm over all real t.',
          M`\|(${a},${b},${k})-t(1,2,-2)\|^2`,
          (9 * L - D * D) / 9,
          'Find when the residual is perpendicular to the direction.',
          M`The squared length removed is $(${D})^2/9$. Subtract this from $${L}$ by the Pythagorean theorem.`,
          frac(9 * L - D * D, 9),
        ),
        step(
          'Find the dot product of the two fixed vectors.',
          D,
          M`The last component contributes $-${2 * k}$. Keep that sign until after summing.`,
        ),
        step(
          'Find the minimizing parameter.',
          D / 9,
          M`Divide the dot product by $1+4+4$. The direction has length 3, not 1.`,
          frac(D, 9),
        ),
      )
    },
  ),
  method(
    'cross',
    'Use a triple product as a height detector',
    M`A cross product gives an oriented area vector. A third vector contributes only the component along this normal.`,
    M`The scalar triple product is a signed box volume. A triangular base halves the parallelogram. A pyramid occupies one third of the prism with that base and height. A tetrahedron therefore takes one sixth of the absolute determinant.`,
    'Stewart §12.4',
    ({ a, b, k, q }) =>
      solve(
        q(
          'The origin and the tips of these three vectors form a tetrahedron. Find its volume.',
          M`u=(${a},1,0),\quad v=(0,${b},1),\quad w=(1,0,${k})`,
          (a * b * k + 1) / 6,
          'Take a cross product first. Account for both the triangular base and the pyramid.',
          M`The normal is $(1,-${a},${a * b})$. Dotting with $w$ gives $${a * b * k + 1}$. Divide the magnitude by six.`,
          frac(a * b * k + 1, 6),
        ),
        step(
          M`What is the middle component of $u\times v$?`,
          -a,
          M`Use $u_zv_x-u_xv_z$. Reversing the cross product flips all three signs.`,
        ),
        step(
          M`Find $(u\times v)\cdot w$.`,
          a * b * k + 1,
          M`The first and third components contribute. The middle component is multiplied by zero.`,
        ),
      ),
  ),
  method(
    'lines',
    'Project onto a common normal',
    M`For two nonparallel lines, the cross product of their directions is perpendicular to both. Any connecting segment has the same component along that common normal.`,
    M`Slide each endpoint along its own line. These adjustments can remove everything in the span of the two directions, leaving just the component orthogonal to both. A zero component means intersecting lines. Parallel lines require a different construction because the cross product vanishes.`,
    'Stewart §12.5',
    ({ a, b, k, q }) =>
      solve(
        q(
          'Find the squared distance between the lines.',
          M`L_1=t(1,1,0),\quad L_2=(${a},-${b},${k})+s(0,1,1)`,
          (a + b + k) ** 2 / 3,
          'Find a direction orthogonal to both lines, then project one connector.',
          M`Divide the square of the signed dot product by the squared normal length, 3. The result is independent of the points chosen on the lines.`,
          frac((a + b + k) ** 2, 3),
        ),
        step(
          'For the first direction crossed with the second, find the y-component.',
          -1,
          M`The cross product is $(1,-1,1)$. Dot it with each direction to check.`,
        ),
        step(
          'Find the dot product of that normal with the connector from the origin to the second base point.',
          a + b + k,
          M`The negative second coordinate contributes positively to the dot product.`,
        ),
      ),
  ),
  method(
    'planes',
    'Reflect a point through a plane',
    M`The signed plane equation measures a scaled distance. To reach the perpendicular foot, remove the residual times the normal divided by its squared length.`,
    M`Along $P-tn$, the plane expression decreases by $t\|n\|^2$. Set it equal to zero for the foot. Double that displacement for a reflection. The midpoint of the original and reflected points must satisfy the plane equation.`,
    'Peterson §§170–172',
    ({ a, b, k, q }) => {
      const d = 2 * a + b + 2 * k - 1
      return solve(
        q(
          'Reflect P through the plane. Give the reflected z-coordinate.',
          M`P=(${a},${b},${k}),\quad 2x+y+2z=1`,
          (9 * k - 4 * d) / 9,
          'Find the foot and keep traveling the same distance.',
          M`The reflected point is $P-2(${d}/9)(2,1,2)$. Its z displacement is $-4(${d})/9$.`,
          frac(9 * k - 4 * d, 9),
        ),
        step(
          'Find the signed residual after subtracting the right side.',
          d,
          M`Insert all coordinates before subtracting one.`,
        ),
        step(
          M`With $n=(2,1,2)$, find $t$ so that $P-tn$ is on the plane.`,
          d / 9,
          M`The plane expression drops by $9t$. This reaches the foot, halfway to the reflection.`,
          frac(d, 9),
        ),
      )
    },
  ),
  method(
    'motion',
    'Recover motion from acceleration',
    M`A nonzero initial time shifts every integration constant. Definite integrals from the initial time automatically enforce the initial conditions.`,
    M`Integrate the vector componentwise to get velocity, then integrate velocity to get displacement. The length of a displacement can be smaller than the total travel distance. To measure actual travel, integrate speed instead.`,
    'Stewart §13.4',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Given $v(1)=(${b},0)$ and $r(1)=(0,${a})$, find $\|r(3)\|^2$.`,
          M`r''(t)=(${a},${6 * k}(t-1))`,
          (2 * b + 2 * a) ** 2 + (a + 8 * k) ** 2,
          'Introduce elapsed time u equal to t minus one.',
          M`For elapsed time $u$, the position is $(${b}u+${frac(a, 2)}u^2,${a}+${k}u^3)$. Substitute $u=2$ before squaring and adding.`,
        ),
        step(
          'What is the vertical velocity at time 3?',
          12 * k,
          M`Integrate the linear vertical acceleration from $u=0$ to 2 to get $${3 * k}u^2$.`,
        ),
        step(
          'What is the horizontal displacement between times 1 and 3?',
          2 * b + 2 * a,
          M`Initial horizontal velocity supplies $${2 * b}$ units and constant acceleration adds $${2 * a}$.`,
        ),
      ),
  ),
  method(
    'curvature',
    'Separate speed change from turning',
    M`A reparametrized helix can accelerate along its tangent while keeping exactly the same curvature. Use the simple angle parameter on a regular interval.`,
    M`Under a smooth monotone change $u=g(t)$, the extra term $r_u g''$ in the acceleration is parallel to the velocity. It disappears in the cross product. The remaining factor $|g'|^3$ also appears in the cube of speed. Curvature is therefore independent of the speed of traversal.`,
    'Stewart §13.3',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Find the curvature at $t=${k}$.`,
          M`r(t)=(${a}\cos(t^2),${a}\sin(t^2),${b}t^2)`,
          a / (a * a + b * b),
          'Use the polar angle itself as parameter near this nonzero t.',
          M`The angle velocity and angle acceleration are perpendicular. Thus $\kappa=\|r_{uu}\|/\|r_u\|^2$. The result does not depend on the chosen nonzero time.`,
          frac(a, a * a + b * b),
        ),
        step(
          M`Use $u=t^2$. What is $\|r_u\|^2$?`,
          a * a + b * b,
          M`The two circular terms contribute $${a * a}$ in total and the axial term adds $${b * b}$.`,
        ),
        step(
          M`What is $\|r_{uu}\|$?`,
          a,
          M`The axial contribution vanishes and the two circular components form a vector of constant length $${a}$.`,
        ),
      ),
  ),
]
