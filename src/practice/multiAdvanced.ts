import { method, step, solve } from './method'
import { M, frac } from './base'
export const multiAdvanced = [
  method(
    'fields',
    'Read a level set through its domain',
    M`Before squaring a root or exponentiating a log, list which values the inner expression may take. Then check whether the transformed equation satisfies those restrictions.`,
    M`Level sets cut the graph with a horizontal plane. A translated circle can be partly removed by the domain, even when it satisfies the simplified equation. Complete squares to read its center and radius and then impose any missing-point conditions.`,
    'Stewart §14.1',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`Find the area enclosed by the level $f=\ln ${k}$ divided by $\pi$.`,
          M`f(x,y)=\ln(${a * a + b * b + k + 1}+${2 * a}x-${2 * b}y-x^2-y^2)`,
          2 * (a * a + b * b) + 1,
          'Exponentiate before completing both squares.',
          M`The log argument is $${2 * (a * a + b * b) + k + 1}-(x-${a})^2-(y+${b})^2$. Set it equal to $${k}$. This level is strictly inside the log domain.`,
        ),
        step(
          'Find the y-coordinate of the center.',
          -b,
          M`The negative square is $-(y+${b})^2$. The center lies below the x-axis.`,
        ),
        step(
          'Find the maximum value of the expression inside the logarithm.',
          2 * (a * a + b * b) + k + 1,
          M`Completing both squares adds $${a * a + b * b}$ to the original constant. Both negative squares vanish at the center.`,
        ),
      ),
  ),
  method(
    'paths',
    'Match a curved denominator',
    M`If a denominator contains $x^4+y^2$, straight lines can miss the important paths. Balance the powers by setting $y=tx^2$.`,
    M`For $x\ne0$ this change turns a two-variable expression into a function of the ratio $t$. A nonconstant result disproves a limit. If the ratio is also bounded over all real $t$, it can give a sharp estimate on every punctured neighborhood. Check the vertical axis separately.`,
    'Stewart §14.2',
    ({ a, b, q }) =>
      solve(
        q(
          'Find the greatest value attainable arbitrarily close to the origin, excluding the origin.',
          M`f(x,y)=\frac{${a}x^2y}{${b * b}x^4+y^2}`,
          a / (2 * b),
          'Keep y proportional to x squared. Bound the resulting fraction with a square.',
          M`From $(t-${b})^2\ge0$ we get $t^2+${b * b}\ge ${2 * b}t$. Equality on $y=${b}x^2$ gives the sharp upper bound. On $x=0$ the value is zero.`,
          frac(a, 2 * b),
        ),
        step(
          M`What value occurs along $y=0$ for $x\ne0$?`,
          0,
          M`The numerator vanishes. This single path gives no universal limit.`,
        ),
        step(
          M`With $y=tx^2$, solve for positive $t$ making the two denominator terms equal.`,
          b,
          M`Cancel $x^4$ in the denominator terms. Solve $t^2=${b * b}$.`,
        ),
      ),
  ),
  method(
    'partial',
    'Differentiate a product in two directions',
    M`The variable held fixed changes between differentiations. A factor that was a constant in the first pass can require a product rule in the second.`,
    M`For a smooth function, the two orders of mixed differentiation agree. Start in the direction that leaves the shortest intermediate expression, then use the other order to check. Substitute the point last unless an entire variable is fixed for every remaining derivative.`,
    'Peterson §§178–180',
    ({ a, b, q }) =>
      solve(
        q(
          M`Find $f_{xy}(1,0)$, differentiating first in $x$.`,
          M`f(x,y)=x^{${a}} e^{${b}xy}`,
          b * (a + 1),
          'Keep y symbolic until after the last derivative.',
          M`The product rule in $y$ adds $${a * b}$ from the exponential and $${b}$ from the explicit factor of $y$. Reversing the order starts with $f_y=${b}x^{${a + 1}}e^{${b}xy}$.`,
        ),
        step(
          M`In $f_x=e^{${b}xy}(${a}x^{${a - 1}}+B yx^{${a}})$, find $B$.`,
          b,
          M`The inner derivative of the exponent with respect to $x$ is $${b}y$.`,
        ),
        step(
          M`At $(1,0)$, what contribution comes from differentiating just the outside exponential in $f_x$ with respect to $y$?`,
          a * b,
          M`Its derivative there is $${b}$, and the remaining bracket has value $${a}$.`,
        ),
      ),
  ),
  method(
    'linear',
    'Predict and measure linearization error',
    M`For a quadratic the tangent plane captures all terms of degree zero and one in the increments. The second-order remainder can be computed exactly.`,
    M`Substitute $x=x_0+h$ and $y=y_0+k$. Collect terms containing two increments. In particular, $xy$ contributes $hk$, whose sign depends on whether the increments agree in sign. A tangent plane need not lie below a saddle.`,
    'Stewart §14.4',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`For the linearization $L$ of $f$ at $(1,2)$, compute $100[f(1.1,1.8)-L(1.1,1.8)]$.`,
          M`f(x,y)=${a}x^2+${b}xy-${k}y^2`,
          a - 2 * b - 4 * k,
          'Keep only terms quadratic in the increments.',
          M`The exact remainder is $${a}h^2+${b}hk-${k}k^2$ where the increment in y is denoted by $k$. Multiply by 100 after substituting the two signed increments.`,
        ),
        step(
          M`Find $f_x(1,2)$.`,
          2 * a + 2 * b,
          M`Differentiate with $y$ fixed. This is the coefficient of the first-order horizontal change.`,
        ),
        step(
          M`For increments $h=0.1$ and $k=-0.2$, find $100hk$.`,
          -2,
          M`The horizontal and vertical steps have opposite signs. This controls the mixed term.`,
        ),
      ),
  ),
  method(
    'chain',
    'Differentiate the constraint twice',
    M`An implicit relation often determines a slope without an explicit formula. To get curvature information, differentiate the slope equation while retaining its product terms.`,
    M`For $F(x,y(x))=0$ and $F_y\ne0$, first use $F_x+F_y y'=0$. The second pass yields $F_{xx}+2F_{xy}y'+F_{yy}(y')^2+F_y y''=0$. The two mixed terms arise from different products.`,
    'Stewart §14.5',
    ({ a, b, q }) =>
      solve(
        q(
          M`On the branch through $(0,${b})$, compute $y''(0)$.`,
          M`${a}x^2+2xy+y^2=${b * b}`,
          (1 - a) / b,
          'Use the first differentiated identity to determine the slope. Differentiate the identity again.',
          M`After division by two the second equation is $${a}+2y'+(y')^2+(x+y)y''=0$. Insert the point and $y'=-1$.`,
          frac(1 - a, b),
        ),
        step(
          M`Find $F_y$ at $(0,${b})$ for the left side.`,
          2 * b,
          M`Here $F_y=2x+2y$, so the implicit branch has finite slope.`,
        ),
        step(
          M`Find $y'(0)$.`,
          -1,
          M`Use $${a}x+y+(x+y)y'=0$. At the point the two coefficients have equal magnitude.`,
        ),
      ),
  ),
  method(
    'gradient',
    'Steepest ascent along a wall',
    M`For directions restricted to a plane, discard the gradient component normal to the plane. Normalize the remainder to obtain the steepest allowed direction.`,
    M`For every tangent unit vector $u$, the normal component has zero dot product with $u$. Cauchy–Schwarz bounds the remaining dot product by the length of the projected gradient. When that length is zero, every allowed first-order change is zero.`,
    'Stewart §§14.6–14.8',
    ({ a, b, k, q }) => {
      const v = 3 * (a * a + b * b + k * k) - (a - b + k) ** 2
      return solve(
        q(
          'Find the square of the maximum directional derivative among unit vectors parallel to the given plane.',
          M`f=${a}x-${b}y+${k}z,\quad x+y+z=0`,
          v / 3,
          'Project the gradient onto the tangent plane first.',
          M`Subtract the squared normal projection $(${a - b + k})^2/3$ from $\|\nabla f\|^2$. The remaining squared length is attainable by moving along the projected gradient.`,
          frac(v, 3),
        ),
        step(
          'Find the squared length of the unrestricted gradient.',
          a * a + b * b + k * k,
          M`The gradient is constant. Square all three signed coefficients.`,
        ),
        step(
          M`Find the dot product of the gradient with $(1,1,1)$.`,
          a - b + k,
          M`This normal has squared length 3. Divide by 3 when forming the projection coefficient.`,
        ),
      )
    },
  ),
  method(
    'critical',
    'Resolve an inconclusive Hessian',
    M`When the second derivative test gives zero, higher powers can decide the behavior. Search for a shifted square and follow its valley.`,
    M`A curve along which the square vanishes isolates the remaining term. If that term is negative but the perpendicular direction gives positive values, the critical point is a saddle. Checking only coordinate axes may conceal this.`,
    'Stewart §14.7',
    ({ a, b, q }) =>
      solve(
        q(
          M`At each fixed nonzero $x$, let $m(x)$ be the minimum over all $y$. Find $m(x)/x^6$.`,
          M`f(x,y)=y^2-${2 * a}x^2y+${a * a}x^4-${b}x^6`,
          -b,
          'Complete the square in y before taking a derivative.',
          M`The minimum occurs on $y=${a}x^2$ and equals $-${b}x^6$. On $x=0$ the function is positive away from zero. Thus the origin is a saddle despite the zero Hessian determinant.`,
        ),
        step(
          'What is the Hessian determinant at the origin?',
          0,
          M`Only $f_{yy}=2$ survives there. A zero determinant settles nothing.`,
        ),
        step(
          M`The minimizing curve is $y=cx^2$. Find $c$.`,
          a,
          M`Set $f_y=2y-${2 * a}x^2$ equal to zero. The positive second derivative guarantees a minimum for each fixed $x$.`,
        ),
      ),
  ),
  method(
    'absolute',
    'Optimize over a triangle',
    M`The closest point of a compact region may be interior, on an edge or at a vertex. A projection onto the full edge line is a candidate only if it lies on the segment.`,
    M`For a convex distance-squared problem, a perpendicular projection onto the nearest bounding line provides a lower bound. If that projection lies in the region, it attains the bound, certifying global optimality without redundant edge computations.`,
    'Stewart §14.7',
    ({ a, b, q }) => {
      const d = a + b
      return solve(
        q(
          M`Find the minimum on $x\ge0$, $y\ge0$, $x+y\le ${d}$.`,
          M`f(x,y)=(x-${d})^2+(y-${a})^2`,
          (a * a) / 2,
          'Interpret the objective as a squared distance to an exterior point.',
          M`The foot $(${frac(2 * d - a, 2)},${frac(a, 2)})$ belongs to the sloping edge. Each coordinate changes by $-${frac(a, 2)}$, so sum the squares.`,
          frac(a * a, 2),
        ),
        step(
          'By how much does the unconstrained minimizer exceed the upper bound on x + y?',
          a,
          M`At $(${d},${a})$ the function vanishes, but this point is infeasible.`,
        ),
        step(
          'What is the y-coordinate of its perpendicular projection on the sloping edge?',
          a / 2,
          M`Move an equal amount in each coordinate along the normal $(1,1)$. Check both coordinates are nonnegative.`,
          frac(a, 2),
        ),
      )
    },
  ),
  method(
    'lagrange',
    'Preserve the zero-coordinate cases',
    M`Dividing two multiplier equations by a variable can throw away an extremum. Separate the zero cases and the interior case first.`,
    M`With a positive product on a first-quadrant ellipse, the two axis endpoints give zero. In the interior the Lagrange equations often fix a ratio of coordinates. Substitute that ratio back into the constraint, then compare with the endpoints.`,
    'Stewart §14.8',
    ({ a, b, q }) =>
      solve(
        q(
          M`Maximize $x^2y$ for $x,y\ge0$ subject to the ellipse.`,
          M`\frac{x^2}{${a * a}}+\frac{y^2}{${b * b}}=3`,
          2 * a * a * b,
          'Rescale to a circle or eliminate x squared. Check the two endpoints separately.',
          M`Substitution gives $${a * a}(3y-y^3/${b * b})$. Its derivative changes from positive to negative at $y=${b}$. Compare with zero at each endpoint.`,
        ),
        step(
          'What is the objective at either axis endpoint?',
          0,
          'The product contains both coordinates. Keep both boundary cases.',
        ),
        step(
          'Find the positive critical y-coordinate after eliminating x squared.',
          b,
          M`Setting $3-3y^2/${b * b}=0$ gives the candidate. Then $x^2=${2 * a * a}$.`,
        ),
      ),
  ),
  method(
    'surfaces',
    'See the area scale in a cross product',
    M`Parameter rectangles turn into tiny parallelograms. The norm of the tangent cross product accounts for both stretching and the angle between the tangent directions.`,
    M`In polar coordinates on a surface of revolution the angular tangent already has a factor of radius. Multiplying by another polar Jacobian would count it twice. Inspect the cross product before choosing the area element.`,
    'Stewart §16.6',
    ({ a, b, q }) =>
      solve(
        q(
          M`For $0\le u\le ${a}$ and $0\le v\le\pi$, find the surface area divided by $\pi$.`,
          M`r(u,v)=(u\cos v,u\sin v,${b}u^2)`,
          `((${1 + 4 * b * b * a * a})^(3/2)-1)/${12 * b * b}`,
          'Compute the norms of the two orthogonal tangent vectors.',
          M`Integrate $u\sqrt{1+${4 * b * b}u^2}$ in $u$ and multiply by the angle range. Substitution $w=1+${4 * b * b}u^2$ yields the power integral.`,
          M`\frac{(${1 + 4 * b * b * a * a})^{3/2}-1}{${12 * b * b}}`,
        ),
        step(M`What is $\|r_v\|$ at $u=${a}$?`, a, M`The angular derivative is $(-u\sin v,u\cos v,0)$.`),
        step(
          M`What is $\|r_u\|^2$ at $u=1$?`,
          1 + 4 * b * b,
          M`The radial tangent has vertical component $${2 * b}u$. It is perpendicular to $r_v$.`,
        ),
      ),
  ),
]
