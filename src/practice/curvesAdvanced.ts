import { method, step, solve } from './method'
import { M, frac } from './base'
export const curvesAdvanced = [
  method(
    'param',
    'Recover a tangent when velocity vanishes',
    M`If $x'=y'=0$, a quotient of velocities gives no answer at the point itself. Factor the displacement from the point, then inspect nearby slopes.`,
    M`A tangent line can exist even when a parametrization stalls. For the second derivative, differentiate the simplified slope with respect to $t$ and divide by $x'$ away from the stall, then take the limit. Confirm the two sides give the same local graph.`,
    'TC7 §9.1 · Stewart §10.2',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Find the limiting value of $d^2y/dx^2$ as $t\to0$.`,
          M`x=${a}t^3,\quad y=${b}t^3+${k}t^6`,
          (2 * k) / (a * a),
          'Cancel powers of the parameter before setting it to zero.',
          M`Divide $(${6 * k}/${a})t^2$ by $${3 * a}t^2$. Independently, $y=(${b}/${a})x+(${k}/${a * a})x^2$ is a parabola.`,
          frac(2 * k, a * a),
        ),
        step(
          'What slope does the tangent approach?',
          b / a,
          M`Cancel $3t^2$ in the velocity quotient. The slope is $(${b}+${2 * k}t^3)/${a}$.`,
          frac(b, a),
        ),
        step(
          M`In $d(dy/dx)/dt$, what coefficient multiplies $t^2$?`,
          (6 * k) / a,
          M`Differentiating the surviving cubic gives a factor of three. One more division by the horizontal velocity converts to an x derivative.`,
          frac(6 * k, a),
        ),
      ),
  ),
  method(
    'length',
    'Spot a perfect square in speed',
    M`Arc length uses a positive speed. A difference of two powers in the derivative can form a perfect square after adding one.`,
    M`If $uv=1/4$, then $1+(u-v)^2=(u+v)^2$. Take the absolute value before deciding the sign. For positive $x$ and positive powers or reciprocals, the positive sum is safe. This trick can avoid an elaborate trigonometric substitution.`,
    'TC7 §6.1 · Stewart §8.1',
    ({ a, b, q }) =>
      solve(
        q(
          'Find the exact arc length.',
          M`y=\frac{${a}x^2}{2}-\frac{\ln x}{${4 * a}},\quad 1\le x\le ${b}`,
          `${a * (b * b - 1)}/2+ln(${b})/${4 * a}`,
          'Differentiate and try changing the middle sign inside the square.',
          M`The speed is $${a}x+1/(${4 * a}x)$. Integrating reverses the sign of the logarithm compared with the original curve.`,
          M`${frac(a * (b * b - 1), 2)}+\frac{\ln ${b}}{${4 * a}}`,
        ),
        step(
          M`Let $u=${a}x$ and $v=1/(${4 * a}x)$. What is $4uv$?`,
          1,
          M`The difference of the two candidate squares is exactly one.`,
        ),
        step(
          'What is the speed at the left endpoint?',
          a + 1 / (4 * a),
          M`Both terms are positive. Use the sum after taking the square root.`,
          frac(4 * a * a + 1, 4 * a),
        ),
      ),
  ),
  method(
    'polar',
    'Track a negative radius',
    M`A negative radius places the point on the opposite ray. Two equations can meet at different parameter angles even when the same-angle equation has no such solution.`,
    M`Use $x=r\cos\theta$, $y=r\sin\theta$ and $x^2+y^2=r^2$ to recognize a circle. When multiplying a polar equation by $r$, check the origin separately. For a chord shared by two circles, subtract their Cartesian equations to eliminate the quadratic terms.`,
    'TC7 §9.3 · Stewart §10.3',
    ({ a, b, q }) =>
      solve(
        q(
          'These circles intersect at the origin and P. Find the squared distance OP².',
          M`r=${2 * a}\cos\theta,\quad r=-${2 * b}\sin\theta`,
          (4 * a * a * b * b) / (a * a + b * b),
          'Find the common chord in Cartesian coordinates.',
          M`The shared equation is $${a}x=-${b}y$. Substitute $y=-${frac(a, b)}x$ into $x^2+y^2=${2 * a}x$. The nonzero solution yields $OP^2=${2 * a}x$.`,
          frac(4 * a * a * b * b, a * a + b * b),
        ),
        step(
          'What is the slope of OP?',
          -a / b,
          M`Both expressions for $r^2$ describe the same point, so equate $${2 * a}x$ with $-${2 * b}y$.`,
          frac(-a, b),
        ),
        step(
          'Find the x-coordinate of the nonzero intersection.',
          (2 * a * b * b) / (a * a + b * b),
          M`Cancel the nonzero $x$ to get $(1+${frac(a * a, b * b)})x=${2 * a}$.`,
          frac(2 * a * b * b, a * a + b * b),
        ),
      ),
  ),
  method(
    'polarcalc',
    'Clip a petal with a circle',
    M`Draw the positive central lobe first. An area outside a circle begins and ends where the radial distances agree, not at the zeros of the rose.`,
    M`For points inside one curve and outside another, integrate half the difference of squared radii on the angles where the outer radius is larger. The radial segment itself has length $R-r$, but squaring that difference would measure the wrong sectors.`,
    'Stewart §10.4',
    ({ a, n, q }) =>
      solve(
        q(
          M`Find the area inside the petal centered on $\theta=0$ and outside the circle.`,
          M`r=${2 * a}\cos(${n}\theta),\quad r=${a}`,
          `${a * a}/${n}*(pi/3+sqrt(3)/2)`,
          'Solve for the boundary of just the visible cap, then exploit symmetry.',
          M`Symmetry cancels the sector factor of one half. Set $u=${n}\theta$ and integrate $(${a * a}/${n})(1+2\cos 2u)$ from 0 to $\pi/3$.`,
          M`${frac(a * a, n)}\left(\frac{\pi}{3}+\frac{\sqrt3}{2}\right)`,
        ),
        step(
          'What is the positive endpoint angle in radians?',
          `pi/${3 * n}`,
          M`Divide the radii equation by $${2 * a}$. The nearest positive solution has $${n}\theta=\pi/3$.`,
          M`\pi/${3 * n}`,
        ),
        step(
          M`Find the constant term of $4\cos^2u-1$ after power reduction.`,
          1,
          M`Twice the cosine double-angle formula leaves $1+2\cos 2u$.`,
        ),
      ),
  ),
  method(
    'space',
    'Read a focus from a translated section',
    M`Separate an ellipsoid from a planar trace. A plane parallel to a coordinate plane changes the common right-hand side and scales both semiaxes.`,
    M`In an ellipse the squared focal distance is the difference of squared semiaxes. Translating the center moves both foci equally, preserving their distance. For a hyperbola the corresponding squares add. Check for a positive, zero or negative right-hand side before calling the trace an ellipse.`,
    'Stewart §§10.5, 12.6',
    ({ a, b, q }) => {
      const d = a + b
      return solve(
        q(
          M`In the trace at $z=${b}$, find the squared distance between the two foci.`,
          M`\frac{(x-${a})^2}{${d * d}}+\frac{(y+${b})^2}{${a * a}}+\frac{z^2}{${4 * b * b}}=1`,
          3 * (d * d - a * a),
          'Normalize the trace before computing the focal distance.',
          M`The squared semiaxes are $3(${d * d})/4$ and $3(${a * a})/4$. The distance between the foci is twice the focal distance, so square the factor of two.`,
        ),
        step(
          'What remains on the right after the fixed coordinate term moves over?',
          0.75,
          M`The fixed term consumes a quarter of the total.`,
          '3/4',
        ),
        step(
          'What is the square of the longer semiaxis?',
          (3 * d * d) / 4,
          M`Divide the trace by $3/4$. This multiplies each denominator by $3/4$.`,
          frac(3 * d * d, 4),
        ),
      )
    },
  ),
  method(
    'quadrics',
    'Reconstruct a surface from slices',
    M`A circular trace gives a squared radius, not a radius. If that square is affine in $z^2$, two sections determine all the others.`,
    M`For $x^2+y^2=A+Bz^2$, positive $A,B$ produce a waist at zero. With $A<0<B$ a central gap appears. If $A=0<B$ the two pieces meet at a cone point. Predict the trace before naming the surface.`,
    'Peterson §§175–176',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`A quadric has the form shown. The radius at $z=0$ is $${a}$ and at $z=${k}$ it is $${a + b}$. Find the area of the disk bounded by the trace at $z=${3 * k}$, divided by $\pi$.`,
          M`x^2+y^2=A+Bz^2`,
          a * a + 9 * ((a + b) ** 2 - a * a),
          'Work with squared radii throughout.',
          M`Tripling the height multiplies the change in squared radius by nine. Add the waist term back once.`,
        ),
        step(M`What is $A$?`, a * a, 'At zero the quadratic term drops out. Square the waist radius.'),
        step(
          M`What is the product $${k * k}B$?`,
          (a + b) ** 2 - a * a,
          M`Subtract the two observed squared radii. This is the change from zero to height $${k}$.`,
        ),
      ),
  ),
  method(
    'revolve',
    'Respect the shifted axis',
    M`To rotate a profile about a line parallel to the vertical axis, replace its horizontal coordinate by the distance to that line. Surface area adds a second factor, the length of the meridian element.`,
    M`For $z=x^2$ rotated about the z-axis, $dS=2\pi x\sqrt{1+4x^2}\,dx$ on the positive branch. Translating the axis and the profile together leaves the area invariant. Counting both the positive and negative branches would sweep the same surface twice.`,
    'Peterson §137 · Stewart §8.2',
    ({ a, b, q }) =>
      solve(
        q(
          M`Rotate the indicated arc around the vertical line $x=${b}$ in its plane. Find the curved surface area divided by $\pi$.`,
          M`y=(x-${b})^2,\quad ${b}\le x\le ${b + a}`,
          `((${1 + 4 * a * a})^(3/2)-1)/6`,
          'Write the radius as distance from the new axis.',
          M`Set $r=x-${b}$. Integrate $2r\sqrt{1+4r^2}$ from 0 to $${a}$. With $u=1+4r^2$, one quarter of the power integral remains.`,
          M`\frac{${1 + 4 * a * a}^{3/2}-1}{6}`,
        ),
        step('Find the largest radius.', a, 'Subtract the axis coordinate from the endpoint.'),
        step(
          M`What is the upper bound after $u=1+4r^2$?`,
          1 + 4 * a * a,
          M`At the rim $r=${a}$. The lower bound is 1, not zero.`,
        ),
      ),
  ),
]
