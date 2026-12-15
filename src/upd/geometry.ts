import { M, frac, pi } from '../practice/base'
import { bridge, type Bridge } from './pair'
export const geometry: Record<string, Bridge> = {
  param: bridge(
    'Intersection or collision?',
    'Math 22 §3.3 X',
    M`Allow two clocks when looking for a common point. Synchronize them to test a collision. Even if two particles traverse exactly the same trace, a fixed time lag can keep them apart forever.`,
    ({ a, b, q, pick }) => {
      const t = pick([b, b + 1, b + 2]),
        f = M`P(u)=(u,u^2),\quad Q(v)=(${b},${b * b + a * t}-${a}v)`
      return [
        q(
          'When does Q reach the unique intersection? Both times are nonnegative.',
          f,
          t,
          'Find the height of the parabola at the fixed horizontal coordinate.',
          M`The shared point is $(${b},${b * b})$. Solve $${b * b + a * t}-${a}v=${b * b}$ for $v$.`,
        ),
        q(
          'When P reaches the crossing, how far apart are the particles if they started together?',
          f,
          a * (t - b),
          'Check both positions at the same time.',
          M`At $u=v=${b}$ both horizontal coordinates agree. The vertical gap is $${a}|${t}-${b}|$. ${t === b ? 'The particles collide.' : 'The second particle is still above the crossing.'}`,
        ),
      ]
    },
  ),
  length: bridge(
    'Spot a square inside the speed',
    'Math 22 §§3.2.3, 3.3 V',
    M`A polynomial curve can have elementary arc length even when the square root looks forbidding. Before trying a substitution, combine the two squared velocities. Look for a Pythagorean triple written in a variable.`,
    ({ a, b, q }) => {
      const f = M`x=\tfrac13t^3-${a * a}t,\quad y=${a}t^2`
      return [
        q(
          M`Find the speed at $t=${b}$.`,
          f,
          b * b + a * a,
          'Square the two velocity components and collect powers.',
          M`The sum is $(t^2-${a * a})^2+${4 * a * a}t^2=(t^2+${a * a})^2$. Its positive square root is speed.`,
        ),
        q(
          M`Find the distance traveled on $[-${b},${b}]$.`,
          f,
          (2 * b ** 3) / 3 + 2 * a * a * b,
          'Use even symmetry of speed.',
          M`Integrate twice the speed from $0$ to $${b}$. The primitive on that half is $t^3/3+${a * a}t$. A reversal in one coordinate does not reverse distance.`,
          frac(2 * b ** 3 + 6 * a * a * b, 3),
        ),
      ]
    },
  ),
  polar: bridge(
    'Locate a loop with signed radii',
    'Math 22 §§4.1–4.4 · §4.6 I–II',
    M`A negative radius draws across the pole. A limaçon with a negative interval traces an inner loop there. Find its endpoints with $r=0$, then test a direction inside the interval to place the loop on the right side of the sketch.`,
    ({ a, q }) => {
      const f = M`r=${a}+${2 * a}\cos\theta`
      return [
        q(
          M`At $\theta=\pi$, find the Cartesian x-coordinate.`,
          f,
          a,
          'Multiply the signed radius by cosine.',
          M`Here $r=-${a}$ and $\cos\pi=-1$. The point sits on the positive horizontal axis.`,
        ),
        q(
          M`Find the length of the angular interval with $r<0$ in one turn, in radians.`,
          f,
          '2*pi/3',
          'Locate both zeros of the radius.',
          M`The zero angles are $2\pi/3$ and $4\pi/3$. Between them cosine is less than $-1/2$. The negative-radius loop takes one third of a turn.`,
          M`2\pi/3`,
        ),
      ]
    },
  ),
  polarcalc: bridge(
    'Cut a lens with two circular arcs',
    'Math 22 §§4.5.2–4.5.3, 4.6 V–VI',
    M`For the area common to two disks, follow the shorter radius on each ray. A perimeter follows the two bounding arcs. Check the pole separately since the curves may reach it at different angles.`,
    ({ a, q }) => {
      const f = M`r=${2 * a}\sin\theta,\quad r=${2 * a}\cos\theta`
      return [
        q(
          'Find the perimeter of the common region.',
          f,
          M`${a}*pi`,
          'The two circles have the same radius and meet at right angles.',
          M`The common part lies in the first quadrant. Split at $\pi/4$. Each arc has constant polar speed $${2 * a}$ over an angle of $\pi/4$. Both return paths meet at the pole.`,
          pi(a),
        ),
        q(
          'Find the area of the common region.',
          f,
          M`${a * a}*(pi/2-1)`,
          'Integrate the smaller squared radius on the first half and double the result.',
          M`The two halves cancel the factor $1/2$ in the area formula. Multiply $\int_0^{\pi/4}\sin^2\theta\,d\theta=\pi/8-1/4$ by $${4 * a * a}$.`,
          M`${a * a}(\pi/2-1)`,
        ),
      ]
    },
  ),
  space: bridge(
    'Slice a shifted sphere',
    'Math 22 §§5.1–5.4',
    M`Complete squares in all three coordinates. A plane parallel to a coordinate plane spends a fixed amount of the squared radius. A positive remainder gives a circle, zero a point and a negative remainder an empty trace.`,
    ({ a, b, q }) => {
      const f = M`x^2+y^2+z^2-${2 * a}x-${2 * b}z=${a * a + 2 * b * b}`
      return [
        q(
          'Find the squared radius of the sphere.',
          f,
          2 * a * a + 3 * b * b,
          'Add the squares of both half-coefficients to both sides.',
          M`The center is $(${a},0,${b})$. Completing the squares adds $${a * a + b * b}$ to the right side.`,
        ),
        q(
          M`Find the squared radius of the trace on $z=${2 * b}$.`,
          f,
          2 * a * a + 2 * b * b,
          'Use distance to the center plane.',
          M`The plane is $${b}$ units above the center. A right triangle subtracts $${b * b}$ from the squared sphere radius.`,
        ),
      ]
    },
  ),
  quadrics: bridge(
    'Track a trace as the plane moves',
    'Math 22 §§5.4–5.5, 5.7, 5.8 VI',
    M`When a variable is absent the same trace repeats, giving a cylinder. Here every variable matters. Hold the shifted coordinate fixed and read the family of ellipses. A positive minimum section distinguishes a waist from two disconnected sheets.`,
    ({ a, b, q }) => {
      const f = M`x^2+\frac{y^2}{${a * a}}-(z-${b})^2=1`
      return [
        q(
          'At what height is the horizontal section smallest?',
          f,
          b,
          'Minimize the right side after moving the negative square.',
          M`The scale squared is $1+(z-${b})^2$. It reaches one at the center height and never reaches zero. This is a one-sheet hyperboloid.`,
        ),
        q(
          'Find the area of its trace interior on the xy-plane.',
          f,
          M`${a * (1 + b * b)}*pi`,
          'Both semiaxes scale with the square root of the right side.',
          M`At zero height the semiaxes are $\sqrt{${1 + b * b}}$ and $${a}\sqrt{${1 + b * b}}$. Multiply both by each other and by $\pi$.`,
          pi(a * (1 + b * b)),
        ),
      ]
    },
  ),
  revolve: bridge(
    'Extrude or rotate the same graph',
    'Math 22 §§5.5–5.6, 5.8 I–II',
    M`When the profile is extruded along the missing coordinate its points turn into parallel lines. When it spins about the vertical axis its points turn into circles. Use the horizontal trace to see which operation occurred.`,
    ({ a, b, q }) => {
      const f = M`y=${a + b * b}-x^2,\quad z=0`
      return [
        q(
          M`Extrude the profile along $z$. At $y=${a}$, how far apart are the two straight traces?`,
          f,
          2 * b,
          'Solve for both x-values at that height.',
          M`At that height $x^2=${b * b}$. Each of $x=\pm ${b}$ extends along the full z-direction.`,
        ),
        q(
          M`Instead rotate the original profile about the y-axis. At $y=${a}$, find the enclosed section area.`,
          f,
          M`${b * b}*pi`,
          'Replace x squared by the squared distance from the y-axis.',
          M`The surface satisfies $x^2+z^2=${a + b * b}-y$. At the chosen height the trace is a circle of radius $${b}$.`,
          pi(b * b),
        ),
      ]
    },
  ),
  vectors: bridge(
    'Reverse a direction at fixed length',
    'Math 22 §§6.1, 6.2.1, 6.5 I–II',
    M`First strip off the original length, then choose orientation and magnitude separately. The direction cosines are the components of a unit vector, so their squares must sum to one.`,
    ({ a, b, q }) => {
      const f = M`v=(${2 * a},-${a},${2 * a})`
      return [
        q(
          'Find the cosine of the angle with the positive y-axis.',
          f,
          -1 / 3,
          'Divide the signed component by the norm.',
          M`The length is $${3 * a}$, so the y-component of the unit vector is $-${a}/${3 * a}$.`,
          frac(-1, 3),
        ),
        q(
          M`A vector of length $${3 * b}$ points opposite to $v$. Find its x-component.`,
          f,
          -2 * b,
          'Negate the unit vector before scaling.',
          M`The original unit direction is $(2,-1,2)/3$. Its opposite has x-component $-2/3$. Multiply by $${3 * b}$.`,
        ),
      ]
    },
  ),
  dot: bridge(
    'Subtract the shadow',
    'Math 22 §§6.2.2, 6.5 II',
    M`Write a vector as a parallel projection plus a perpendicular residual. The residual must have zero dot product with the target direction. Check the two squared lengths add back to the original squared length.`,
    ({ a, b, q }) => {
      const f = M`v=(${a},${b},${a + b}),\quad u=(1,0,1)`
      return [
        q(
          'Find the first coordinate of the projection of v onto u.',
          f,
          (2 * a + b) / 2,
          'Divide the dot product by u dot u.',
          M`The scalar multiplying $u$ is $${2 * a + b}/2$ and the first coordinate of $u$ is one.`,
          frac(2 * a + b, 2),
        ),
        q(
          'Find the squared distance from v to the line spanned by u.',
          f,
          1.5 * b * b,
          'Subtract the full vector projection.',
          M`The residual is $(-${b}/2,${b},${b}/2)$. The outer components cancel in the dot product with $u$. Sum the three squares.`,
          frac(3 * b * b, 2),
        ),
      ]
    },
  ),
  cross: bridge(
    'Keep the orientation until the end',
    'Math 22 §§6.2.3, 6.5 II',
    M`An ordered pair of edges defines an oriented area vector. Swapping the edges flips its direction. For the area of a triangle take half the norm only after computing all components.`,
    ({ a, b, q }) => {
      const f = M`u=(${a},0,${a}),\quad v=(0,${b},${b})`
      return [
        q(
          M`Find the y-component of $u\times v$.`,
          f,
          -a * b,
          'Use the cyclic order z, x for the middle component.',
          M`The middle component is $u_zv_x-u_xv_z=0-${a * b}$.`,
        ),
        q(
          'Find the triangle area for edges u and v.',
          f,
          M`${a * b}*sqrt(3)/2`,
          'Test the full cross product against both edges.',
          M`The cross product is $${a * b}(-1,-1,1)$. It is perpendicular to both edges. Its norm gives the full parallelogram.`,
          M`\frac{${a * b}\sqrt{3}}{2}`,
        ),
      ]
    },
  ),
  lines: bridge(
    'Read incidence from one scalar equation',
    'Math 22 §§6.3–6.5 III–IV',
    M`Substitute the line into the plane. The coefficient of the parameter is the direction dotted with the normal. If it vanishes, test the base point to separate a disjoint parallel line from a line contained in the plane.`,
    ({ a, b, q }) => {
      const f = M`r(t)=(${a}+2t,1,${b}-t),\quad 2x+y-z=${2 * a + 1 + 4 * b}`
      return [
        q(
          'At which parameter does the line meet the plane?',
          f,
          b,
          'Collect the coefficient of t first.',
          M`Substitution gives $${2 * a + 1 - b}+5t=${2 * a + 1 + 4 * b}$. The nonzero coefficient guarantees a unique crossing.`,
        ),
        q(
          'Find the distance along the line from its base point to the crossing.',
          f,
          M`${b}*sqrt(5)`,
          'A unit of parameter need not be a unit of length.',
          M`The direction $(2,0,-1)$ has length $\sqrt5$. Multiply by the absolute change in parameter.`,
          M`${b}\sqrt5`,
        ),
      ]
    },
  ),
  planes: bridge(
    'Fit a sphere to a plane',
    'Math 22 §§5.3, 6.4–6.5 III',
    M`The radius to the point of tangency follows a plane normal. The scalar distance uses a unit normal, while a displacement written in the original normal direction needs a second division by its norm.`,
    ({ a, b, q }) => {
      const f = M`C=(${a},${b},0),\quad 2x+y+2z=${2 * a + 10 * b}`
      return [
        q(
          'Find the radius of the sphere centered at C and tangent to the plane.',
          f,
          3 * b,
          'Divide the absolute residual by the normal length.',
          M`The residual magnitude is $${9 * b}$ and the normal $(2,1,2)$ has length three.`,
        ),
        q(
          'Find the z-coordinate of the point of contact.',
          f,
          2 * b,
          'Move from C toward the plane along its normal.',
          M`Adding $t(2,1,2)$ increases the left side by $9t$. Thus $t=${b}$ and the vertical change is $${2 * b}$.`,
        ),
      ]
    },
  ),
  motion: bridge(
    'Differentiate the swept area vector',
    'Math 22 §§7.1–7.2, 7.7 III',
    M`A short displacement sweeps out a thin triangle with the position vector. Twice its oriented area per unit time is $r\times v$. The product rule keeps the factor order, and a vector crossed with itself vanishes.`,
    ({ a, b, q }) => {
      const f = M`r(t)=(${a}+t,t^2,${b}t)`
      return [
        q(
          M`Find the y-component of $r\times r'$ at zero.`,
          f,
          -a * b,
          'Write position and velocity at zero first.',
          M`Use $r(0)=(${a},0,0)$ and $v(0)=(1,0,${b})$. The middle component is $0-${a * b}$.`,
        ),
        q(
          M`Find the z-component of $(r\times r')'$ at zero.`,
          f,
          2 * a,
          'The term containing two velocities vanishes.',
          M`Only $r\times r''$ survives. Crossing the initial position with $(0,2,0)$ gives $(0,0,${2 * a})$.`,
        ),
      ]
    },
  ),
  curvature: bridge(
    'Change clocks on a straight path',
    'Math 22 §§7.4–7.6, 7.7 VII–VIII',
    M`A nonlinear clock may hide straight motion. If position is a fixed point plus a scalar function times a fixed vector, the tangent direction is constant wherever that scalar increases. Curvature can vanish while tangential acceleration remains large.`,
    ({ a, b, q }) => {
      const f = M`r(t)=(${a}+2\ln t,-\ln t,${b}+2\ln t),\quad t\ge1`
      return [
        q(
          M`Find the arc length from $t=1$ to $t=e^{${b}}$.`,
          f,
          3 * b,
          'Factor the common time dependence out of the velocity.',
          M`Velocity is $(2,-1,2)/t$, so speed is $3/t$. Accumulated distance from the starting point is $s=3\ln t$.`,
        ),
        q(
          M`Starting at $t=1$, travel $${3 * a}$ units forward along this path. Find your z-coordinate.`,
          f,
          b + 2 * a,
          'Invert distance for the logarithm directly.',
          M`Set $\ln t=s/3$ to get $z=${b}+2s/3$. As a check, the derivative of the full position with respect to distance is $(2,-1,2)/3$, of unit length.`,
        ),
      ]
    },
  ),
}
