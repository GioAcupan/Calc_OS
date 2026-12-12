import { method, finals, step, solve } from './method'
import { M, frac, pi } from './base'

export const regions = [
  method(
    'area',
    'Choose one branch of an implicit curve',
    M`An equation in $y^2$ usually describes two branches. A quadrant condition can remove one. Sketch the allowed signs before taking the square root.`,
    M`On the first quadrant $x\ge0$ and $y\ge0$, so $\sqrt{x^2}=x$. Find the intercepts from the original equation and verify that the radicand stays nonnegative in between. Reflect the result only if the question asks for other quadrants.`,
    finals('2025–26 §1.3'),
    ({ a, b, q }) =>
      solve(
        q(
          'Find the area enclosed with the x-axis in the first quadrant.',
          M`y^2=${b * b}x^2(${a * a}-x^2)^3`,
          (b * a ** 5) / 5,
          'Take the positive square root, then look inside the remaining power.',
          M`The integral of $${b}x(${a * a}-x^2)^{3/2}$ becomes $(${b}/2)\int_0^{${a * a}}u^{3/2}du$. The power rule supplies the factor $2/5$.`,
          frac(b * a ** 5, 5),
        ),
        step(
          'Find the positive x-intercept.',
          a,
          M`The cubed factor vanishes at $x=${a}$. On the interior the upper branch is positive.`,
        ),
        step(
          M`For $u=${a * a}-x^2$, what signed factor multiplies $u^{3/2}du$ before reversing the bounds?`,
          -b / 2,
          M`Use $du=-2x\,dx$ and keep the square root of $${b * b}$.`,
          frac(-b, 2),
        ),
      ),
  ),
  method(
    'area',
    'Split at an interior crossing',
    M`The difference of two graphs is a signed height. Locate every sign change in the stated interval before integrating its absolute value.`,
    M`Subtracting the functions often reveals a factored polynomial. Use a test point in each open subinterval. You may keep one primitive for the difference throughout, reversing the sign of a contribution where the difference is negative.`,
    finals('2025–26 §1.4'),
    ({ a, b, q }) =>
      solve(
        q(
          M`Find the total enclosed area between these graphs on $[0,${2 * a}]$.`,
          M`y=x^2+${b}x,\quad y=${a + b}x`,
          a ** 3,
          'Factor the difference and locate the crossing away from zero.',
          M`The difference $x(x-${a})$ changes sign. Integrate its negative on $[0,${a}]$ and itself on $[${a},${2 * a}]$. The two areas are $${frac(a ** 3, 6)}$ and $${frac(5 * a ** 3, 6)}$.`,
        ),
        step(
          'Where do the graphs cross again after zero?',
          a,
          M`The common linear term cancels. Solve $x(x-${a})=0$.`,
        ),
        step(
          'What is the positive area of just the first piece?',
          a ** 3 / 6,
          M`Use the line minus the parabola. Evaluate $${a}x^2/2-x^3/3$ at the crossing.`,
          frac(a ** 3, 6),
        ),
      ),
  ),
  method(
    'volume',
    'Rotate around a displaced line',
    M`A vertical axis suggests cylindrical shells from vertical strips. The radius is horizontal distance to the axis, even when the axis lies outside the region.`,
    M`A shell unwraps into a thin rectangle of width $2\pi r$ and height equal to the vertical gap. Multiply by thickness $dx$. When the axis crosses the region, strips on opposite sides can sweep the same material. Check for overlap before integrating.`,
    finals('2025–26 §1.5'),
    ({ a, b, q }) =>
      solve(
        q(
          M`Rotate the region between the two curves about $x=-${b}$. Find its volume.`,
          M`y=${a}x,\quad y=x^2`,
          `pi*${a ** 3 * (a + 2 * b)}/6`,
          'Use vertical shells. Neither the radius nor the height is constant.',
          M`Integrate $2\pi(x+${b})(${a}x-x^2)$ from zero to $${a}$. The two contributions inside $2\pi$ are $${a ** 4}/12$ and $${b * a ** 3}/6$.`,
          pi(a ** 3 * (a + 2 * b), 6),
        ),
        step(
          'How far is the rightmost intersection from the axis?',
          a + b,
          M`The right endpoint is $${a}$, and the axis is another $${b}$ units left of zero.`,
        ),
        step(
          M`Expand radius times height. What is the signed coefficient of $x^2$?`,
          a - b,
          M`The terms are $${a}x^2$ and $-${b}x^2$. The cubic coefficient is $-1$.`,
        ),
      ),
  ),
  method(
    'volume',
    'Measure the hole in a washer',
    M`A horizontal slice spinning about a vertical axis sweeps a washer. Express both its left and right boundaries as functions of height.`,
    M`The cross section subtracts two disk areas, $\pi(R^2-r^2)$. Squaring the gap would omit the material swept by transporting the gap around the inner radius. Verify the section shrinks to zero wherever the curves meet.`,
    finals('2025–26 §1.5'),
    ({ a, b, q }) =>
      solve(
        q(
          'Revolve the bounded region about the y-axis. Find its volume.',
          M`x=${b}+y^2,\quad x=${b + a * a}`,
          `pi*${12 * a ** 5 + 20 * b * a ** 3}/5*2/3`,
          'Factor the difference of squares. The cross section is even in y.',
          M`Integrate $\pi[(${b + a * a})^2-(${b}+y^2)^2]$ from $-${a}$ to $${a}$. The quartic term contributes $-2\pi(${a}^5)/5$ and the quadratic contributes $-4\pi(${b})(${a}^3)/3$.`,
          pi(24 * a ** 5 + 40 * b * a ** 3, 15),
        ),
        step(
          'At what positive height does the washer close?',
          a,
          M`Solve $y^2=${a * a}$. Both signs contribute to the volume.`,
        ),
        step(
          M`Find the cross-sectional area at $y=0$, divided by $\pi$.`,
          (b + a * a) ** 2 - b * b,
          M`The inner radius is $${b}$ and the outer radius is $${b + a * a}$. Subtract their squares.`,
        ),
      ),
  ),
  method(
    'work',
    'Every layer travels a different distance',
    M`For a liquid in a tank, move one thin layer at a time. A layer of area $A(y)$ and thickness $dy$ weighs $\gamma A(y)dy$ when $\gamma$ is weight per unit volume.`,
    M`Use one vertical origin for the radius function and the lift distance. Similar triangles give radius proportional to height in an inverted cone. The distance to the outlet decreases upward. Multiply weight by distance, then sum. Check the final units in newton-metres.`,
    finals('2025–26 §1.6') + ' · Stewart §6.4',
    ({ a, b, k, q }) =>
      solve(
        q(
          M`A full inverted cone has height $${a}$ m and top radius $${b}$ m. Pump the liquid $${k}$ m above its rim. With weight density $10{,}000$ N/m³, find the work in joules.`,
          M`r(0)=0,\quad r(${a})=${b}`,
          `pi*${10000 * b * b * a * (a + 4 * k)}/12`,
          'Measure y up from the tip. Use similar triangles.',
          M`Integrate $10000\pi(${b}/${a})^2 y^2(${a + k}-y)$ from zero to $${a}$. A second check uses the cone volume and a centroid three quarters of the height up from the tip.`,
          pi(10000 * b * b * a * (a + 4 * k), 12),
        ),
        step(
          'What is the radius halfway up in metres?',
          b / 2,
          M`The similar triangles have ratio $1/2$, so the area there is a quarter of the top area.`,
          frac(b, 2),
        ),
        step(
          'What is the lift distance at that midpoint in metres?',
          a / 2 + k,
          M`Subtract the layer height from the outlet height $${a + k}$.`,
          frac(a + 2 * k, 2),
        ),
      ),
  ),
  method(
    'multiple',
    'Reverse the order to unlock the primitive',
    M`An inner integral with no elementary primitive is a signal to draw the domain and cut it the other way.`,
    M`Read the stacked bounds from outside inward to reconstruct the region. To reverse them, project the region onto the new outer axis. Trace one slice from its starting boundary to its ending boundary. Integrate the inside variable first, treating the other as a constant. On a triangle this can create a missing factor.`,
    finals('workbook p. 8 · 2025–26 §1.2'),
    ({ a, b, q }) =>
      solve(
        q(
          'Evaluate the double integral.',
          M`\int_0^{${a}}\int_x^{${a}} ${b}e^{-y^2}\,dy\,dx`,
          `${b}/2*(1-exp(-${a * a}))`,
          'Describe the region with y fixed. The exponential will then be constant along the slice.',
          M`Integrate in $x$ first to obtain $\int_0^{${a}}${b}y e^{-y^2}dy$. Let $u=y^2$. The exponential now has an elementary primitive.`,
          M`${frac(b, 2)}(1-e^{-${a * a}})`,
        ),
        step(
          M`Fix $y=${a}/2$. What length of the horizontal slice is inside $0\le x\le y\le ${a}$?`,
          a / 2,
          M`The slice runs from the vertical axis to $x=y$.`,
          frac(a, 2),
        ),
        step(
          M`After reversing the order and setting $u=y^2$, what constant multiplies $e^{-u}du$?`,
          b / 2,
          M`From $du=2y\,dy$, the slice length pays for the derivative.`,
          frac(b, 2),
        ),
      ),
  ),
  method(
    'multiple',
    'Integrate a moving triangular section',
    M`In a triple integral, freeze the outer variable and make a two-dimensional sketch of the other bounds.`,
    M`A product integrand alone does not justify multiplying three separate one-dimensional answers. The limits must also be independent. With a sloping roof, first integrate a vertical column, then a whole slice, then the stack.`,
    finals('workbook p. 8 · 2025–26 §1.2'),
    ({ a, b, q }) =>
      solve(
        q(
          'Compute this mass integral.',
          M`\int_0^{${a}}\int_0^{${a}-x}\int_0^{${a}-x-y}${b}z\,dz\,dy\,dx`,
          (b * a ** 4) / 24,
          'Keep each upper limit grouped when you raise it to a power.',
          M`One more integration gives $${b}\int_0^{${a}}(${a}-x)^3/6\,dx$. The factor $1/4$ arrives from the last power rule.`,
          frac(b * a ** 4, 24),
        ),
        step(
          M`After the $z$ integration what coefficient multiplies $(${a}-x-y)^2$?`,
          b / 2,
          M`Evaluate $${b}z^2/2$ at the roof and at zero.`,
          frac(b, 2),
        ),
        step(
          M`After integrating in $y$, what is the value of that slice at $x=0$?`,
          (b * a ** 3) / 6,
          M`Use $u=${a}-x-y$ and reverse the bounds. The slice is $${b}(${a}-x)^3/6$.`,
          frac(b * a ** 3, 6),
        ),
      ),
  ),
]
