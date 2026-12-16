import { M, frac, pi, coef, type Generator } from '../practice/base'
import { solve, step } from '../practice/method'

// Level 8 is a closed-book transfer question per topic. The saved item ID
// identifies its generator. Keep the seed and random draws stable on reload.
export const checkpoint: Record<string, Generator> = {
  anti: ({ a, b, c, q }) =>
    solve(
      q(
        M`Find $F(4)$ on the positive axis.`,
        M`F'(x)=\frac{(${a}\sqrt x+${b})^2}{x},\quad F(1)=${c}`,
        `${c + 3 * a * a + 4 * a * b}+${b * b}*ln(4)`,
        'Expand the square before dividing. Use the change from 1 to 4.',
        M`The terms are $${a * a}$, $${2 * a * b}/\sqrt x$ and $${b * b}/x$. Their changes are $${3 * a * a}$, $${4 * a * b}$ and $${b * b}\ln4$. Add the initial value.`,
        M`${c + 3 * a * a + 4 * a * b}+${b * b}\ln4`,
      ),
      step(
        'What coefficient multiplies the reciprocal term?',
        b * b,
        'The constant in the expanded numerator supplies this term.',
      ),
    ),
  sub: ({ a, b, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_0^{\sqrt{${a}}}\frac{${2 * b}x^3}{(${a}+x^2)^2}\,dx`,
        `${b}*(ln(2)-1/2)`,
        'Use the quadratic inside the denominator. Save a single factor of x.',
        M`After the shift the integrand is $${b}(1/u-${a}/u^2)$. Evaluate $${b}[\ln u+${a}/u]_{${a}}^{${2 * a}}$.`,
        M`${b}(\ln 2-\tfrac12)`,
      ),
      step(
        M`With $u=${a}+x^2$, find the upper bound.`,
        2 * a,
        'Square the original endpoint and add the constant.',
      ),
      step(
        'What coefficient multiplies $u^{-2}$ after substitution?',
        -a * b,
        'Write the leftover square as u minus its shift.',
      ),
    ),
  forms: ({ a, b, c, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_{-${b}}^{${a - b}}\frac{${2 * c}x+${2 * c * b + a}}{x^2+${2 * b}x+${a * a + b * b}}\,dx`,
        `${c}*ln(2)+pi/4`,
        'Shift to the center of the quadratic. Split the new numerator.',
        M`Set $u=x+${b}$. Integrate $(${2 * c}u+${a})/(u^2+${a * a})$ from zero to $${a}$. The log sees a ratio of two, and the arctangent ends at argument one.`,
        M`${coef(c)}\ln2+\pi/4`,
      ),
      step(
        'What constant remains after subtracting the derivative multiple?',
        a,
        'Subtract the linear coefficient divided by two times the denominator derivative.',
      ),
    ),
  definite: ({ a, b, c, q }) =>
    solve(
      q(
        M`Find $H'(1)$.`,
        M`H(x)=x\int_x^{${b}x}(${a}t+${c})\,dt`,
        (3 * a * (b * b - 1)) / 2 + 2 * c * (b - 1),
        'Apply the product rule. Both bounds are moving.',
        M`At one, the product rule adds the integral itself to $${b}(${a * b + c})-(${a + c})$. Alternatively expand $H$ as a cubic plus a quadratic.`,
        frac(3 * a * (b * b - 1) + 4 * c * (b - 1), 2),
      ),
      step(
        'Find the integral alone at one.',
        (a * (b * b - 1)) / 2 + c * (b - 1),
        'Use the endpoint average height times the width.',
      ),
    ),
  work: ({ a, b, c, q }) =>
    solve(
      q(
        'A uniform cable hangs over a roof edge. Find the work in joules to pull the stated length onto the roof. Ignore friction.',
        M`L=${a + b}\,\mathrm m,\quad w=${c + 2}\,\mathrm{N/m},\quad s=${b}\,\mathrm m`,
        ((c + 2) * b * (2 * a + b)) / 2,
        'After pulling a distance x, the hanging cable is shorter by x.',
        M`The force falls linearly from $${(c + 2) * (a + b)}$ to $${(c + 2) * a}$ newtons. Multiply their average by $${b}$ meters.`,
        frac((c + 2) * b * (2 * a + b), 2),
      ),
      step(
        'What is the final hanging weight in newtons?',
        (c + 2) * a,
        'Multiply the remaining length by weight per meter.',
      ),
    ),
  parts: ({ a, b, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_0^{${frac(b, a)}} x e^{${a}x}\,dx`,
        `((${b - 1})*exp(${b})+1)/${a * a}`,
        'Differentiate x. Integrate the exponential twice.',
        M`The primitive is $e^{${a}x}(${a}x-1)/${a * a}$. Its lower value is negative, so subtracting it adds a constant.`,
        M`\frac{${coef(b - 1)}e^{${b}}+1}{${a * a}}`,
      ),
      step(
        'What coefficient multiplies the remaining exponential integral after the first boundary term?',
        -1 / a,
        'Parts gives a minus sign and the first integration divides by the inner rate.',
      ),
    ),
  powers: ({ a, n, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_0^{\pi/2}${a}\cos^3x\sin^{${2 * n + 1}}x\,dx`,
        a / (2 * n + 2) - a / (2 * n + 4),
        'Keep one cosine for the differential.',
        M`With $u=\sin x$ the bounds become zero and one. Integrate $${a}(u^{${2 * n + 1}}-u^{${2 * n + 3}})$ term by term.`,
        frac(2 * a, (2 * n + 2) * (2 * n + 4)),
      ),
      step(
        'What is the largest exponent after the sine substitution?',
        2 * n + 3,
        'The remaining cosine squared contributes one minus sine squared.',
      ),
    ),
  roots: ({ a, b, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_0^{${a}}\frac{${b}x^2}{(${a * a}+x^2)^{3/2}}\,dx`,
        `${b}*(ln(1+sqrt(2))-sqrt(2)/2)`,
        'Use a tangent substitution, then rewrite the sine square.',
        M`The transformed integral is $${b}\int_0^{\pi/4}(\sec t-\cos t)\,dt$. Use $\ln|\sec t+\tan t|-\sin t$ at both endpoints.`,
        M`${b}\left(\ln(1+\sqrt2)-\tfrac{\sqrt2}{2}\right)`,
      ),
      step(
        M`For $x=${a}\tan t$, find the upper angle.`,
        'pi/4',
        'Use the branch with positive cosine.',
        M`\pi/4`,
      ),
    ),
  fractions: ({ a, b, q }) =>
    solve(
      q(
        'Evaluate exactly.',
        M`\int_0^{${a}}\frac{${a * a * b}}{(x+${a})(x+${2 * a})^2}\,dx`,
        `${b}*(ln(4/3)-1/6)`,
        'Scale by the first shift, then keep both powers of the repeated factor.',
        M`Put $u=x/${a}$. The integrand becomes $${b}[1/(u+1)-1/(u+2)-1/(u+2)^2]$. Combine the two logarithms before evaluating from zero to one. The reciprocal contributes $-${frac(b, 6)}$.`,
        M`${b}\left(\ln(4/3)-\tfrac16\right)`,
      ),
      step(
        M`After $u=x/${a}$, find the coefficient of $(u+2)^{-2}$.`,
        -b,
        'Clear denominators and evaluate at negative two.',
      ),
    ),
  improper: ({ a, b, n, q }) =>
    solve(
      q(
        'Evaluate the improper integral.',
        M`\int_1^\infty\frac{${a}}{x(${b}+\ln x)^{${n}}}\,dx`,
        a / ((n - 1) * b ** (n - 1)),
        'Use a finite upper cutoff. Shift the logarithm.',
        M`Substitute $u=${b}+\ln x$. Integrate $${a}u^{-${n}}$ starting at $${b}$. The upper endpoint vanishes because the primitive has negative exponent.`,
        frac(a, (n - 1) * b ** (n - 1)),
      ),
      step('What exponent occurs in the primitive in u?', 1 - n, 'Increase the negative power by one.'),
    ),
  strategy: ({ a, b, n, q }) =>
    solve(
      q(
        'Evaluate without expanding the denominator.',
        M`\int_0^{${a}}\frac{${b}x^{${n}}}{x^{${n}}+(${a}-x)^{${n}}}\,dx`,
        (a * b) / 2,
        'Reflect about the midpoint. Add the two integrands.',
        M`Substitution $u=${a}-x$ leaves the denominator unchanged. The original and reflected numerators sum to $${b}$ times that denominator. Thus $2I=${a * b}$.`,
        frac(a * b, 2),
      ),
      step(
        'What is the sum of the original and reflected integrands?',
        b,
        'Compare the combined numerator with the denominator.',
      ),
    ),
  area: ({ a, b, q }) =>
    solve(
      q(
        'Find the total enclosed area across both lobes.',
        M`y=${b}x^3,\quad y=${b * a * a}x`,
        (b * a ** 4) / 2,
        'Locate all crossings. Use symmetry for unsigned area.',
        M`The curves cross at $0,\pm${a}$. On the positive lobe integrate $${b}(${a * a}x-x^3)$ from zero to $${a}$ and double.`,
        frac(b * a ** 4, 2),
      ),
      step(
        'Find the positive crossing.',
        a,
        'Remove the common linear factor and keep its root on your sketch.',
      ),
    ),
  param: ({ a, b, c, q }) =>
    solve(
      q(
        M`Find $d^2y/dx^2$ at $t=1$.`,
        M`x=${a}t^2,\quad y=${b}t^3-${c}t`,
        (3 * b + c) / (4 * a * a),
        'Take the time derivative of the simplified slope, then divide by horizontal velocity.',
        M`The slope is $(${3 * b}t-${c}/t)/${2 * a}$. Its time derivative at one is $${frac(3 * b + c, 2 * a)}$. Divide once more by $${2 * a}$.`,
        frac(3 * b + c, 4 * a * a),
      ),
      step(
        'Find the slope at the specified time.',
        (3 * b - c) / (2 * a),
        'Form the velocity ratio only after differentiating both coordinates.',
      ),
    ),
  length: ({ a, b, q }) =>
    solve(
      q(
        'Find the area swept about the horizontal axis.',
        M`x=${a}t,\quad y=${b}+${a}t,\quad 0\le t\le1`,
        `${a * (2 * b + a)}*sqrt(2)*pi`,
        'Multiply circumference by speed, then integrate.',
        M`Speed is constant and the radius averages $${frac(2 * b + a, 2)}$. Multiply the average circumference by the slant length $${a}\sqrt2$.`,
        M`${a * (2 * b + a)}\sqrt2\pi`,
      ),
      step(
        'What is the average radius?',
        (2 * b + a) / 2,
        'The radius is linear, so average its endpoint values.',
      ),
    ),
  polar: ({ a, b, q }) =>
    solve(
      q(
        'Find the squared distance from the origin to the center of the traced circle.',
        M`r=${2 * a}\cos\theta-${2 * b}\sin\theta`,
        a * a + b * b,
        'Multiply by r and complete two squares.',
        M`In Cartesian form $x^2+y^2=${2 * a}x-${2 * b}y$. Its center is $(${a},-${b})$. Square and add the coordinates.`,
      ),
      step('What is the signed vertical center coordinate?', -b, 'Halve the sine coefficient with its sign.'),
    ),
  polarcalc: ({ a, b, q }) =>
    solve(
      q(
        'Find the entire enclosed area over one complete trace.',
        M`r=${a + b}+${a}\cos\theta`,
        `${2 * (a + b) ** 2 + a * a}*pi/2`,
        'The radius stays positive. Expand the squared radius over a full turn.',
        M`The cosine term cancels. The constant integrates over $2\pi$ and $\cos^2\theta$ integrates to $\pi$. Multiply the total by one half.`,
        pi(2 * (a + b) ** 2 + a * a, 2),
      ),
      step('What is the minimum radius?', b, 'Set cosine equal to negative one to check for an inner loop.'),
    ),
  space: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the area of the circular section.',
        M`x^2+y^2+z^2-${2 * a}x+${2 * b}y=${c * c + 1},\quad z=${c}`,
        `${a * a + b * b + 1}*pi`,
        'Fix the height, then restore both missing square constants.',
        M`The height removes $${c * c}$ from the right side. Completing both squares leaves a radius squared of $1+${a * a}+${b * b}$. Multiply by $\pi$.`,
        pi(a * a + b * b + 1),
      ),
      step('What is the x coordinate of the center?', a, 'Halve and negate the linear x coefficient.'),
    ),
  volume: ({ a, b, q }) =>
    solve(
      q(
        M`Rotate the bounded region around $x=-${b}$. Find its volume.`,
        M`y=${a}x,\quad y=x^2`,
        `${a ** 3 * (a + 2 * b)}*pi/6`,
        'Use vertical shells. Include the axis shift.',
        M`Integrate $2\pi(x+${b})(${a}x-x^2)$ from zero to $${a}$. The two moments inside the factor $2\pi$ are $${frac(a ** 4, 12)}$ and $${frac(b * a ** 3, 6)}$.`,
        pi(a ** 3 * (a + 2 * b), 6),
      ),
      step(
        'At the rightmost intersection, what is the shell radius?',
        a + b,
        'Find the positive crossing and add the offset.',
      ),
    ),
  quadrics: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the area enclosed by the horizontal trace.',
        M`\frac{x^2}{${a * a}}+\frac{y^2}{${b * b}}-z^2=1,\quad z=${c}`,
        `${a * b * (1 + c * c)}*pi`,
        'Fix z. Divide by the full positive right side before reading the axes.',
        M`Both semiaxes acquire a factor of $\sqrt{${1 + c * c}}$. Their product is $${a * b * (1 + c * c)}$. Multiply by $\pi$.`,
        pi(a * b * (1 + c * c)),
      ),
      step(
        'What is the squared x semiaxis?',
        a * a * (1 + c * c),
        'Set y to zero in the horizontal section.',
      ),
    ),
  revolve: ({ a, b, q }) =>
    solve(
      q(
        'Rotate the profile around the z-axis. Find the area of the annular section at z equal to zero.',
        M`(x-${a + b})^2+z^2=${b * b},\quad y=0`,
        `${4 * b * (a + b)}*pi`,
        'Read both radial distances from the center of rotation.',
        M`The outer radius is $${a + 2 * b}$ and the inner one is $${a}$. Subtract the disk areas to leave the annulus.`,
        pi(4 * b * (a + b)),
      ),
      step('Find the inner radius.', a, 'Subtract the tube radius from the center distance.'),
    ),
  vectors: ({ a, b, c, q }) =>
    solve(
      q(
        M`Start at P and travel $${c + 1}$ units toward Q. Find the final z coordinate.`,
        M`P=(1,-1,${b}),\quad Q=(${1 + 2 * a},${-1 + a},${b - 2 * a})`,
        b - (2 * (c + 1)) / 3,
        'Normalize the displacement before prescribing the travel distance.',
        M`The unit direction is $(2,1,-2)/3$. Multiply the last component by $${c + 1}$ and add the initial height $${b}$.`,
        frac(3 * b - 2 * (c + 1), 3),
      ),
      step(
        'What is the length of the displacement from P to Q?',
        3 * a,
        'Subtract coordinates and take the Euclidean norm.',
      ),
    ),
  dot: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the minimum squared residual over all real t.',
        M`\|(${a},${b},${c})-t(1,-1,1)\|^2`,
        a * a + b * b + c * c - (a - b + c) ** 2 / 3,
        'At the minimum the residual is perpendicular to the fixed direction.',
        M`Subtract the squared projection $(${a - b + c})^2/3$ from the original squared length $${a * a + b * b + c * c}$.`,
        frac(3 * (a * a + b * b + c * c) - (a - b + c) ** 2, 3),
      ),
      step(
        'Which t minimizes the expression?',
        (a - b + c) / 3,
        'Divide the dot product by the squared length of the direction.',
      ),
    ),
  cross: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the volume of the tetrahedron with the origin and the three given vertices.',
        M`A=(${a},1,0),\quad B=(0,${b},1),\quad C=(1,0,${c})`,
        (a * b * c + 1) / 6,
        'Take one sixth of the absolute scalar triple product.',
        M`$A\times B=(1,-${a},${a * b})$. Dot with C to obtain $${1 + a * b * c}$, then divide by six.`,
        frac(a * b * c + 1, 6),
      ),
      step(
        'What is the signed middle component of the cross product of A with B?',
        -a,
        'Negate the determinant formed from the outside columns.',
      ),
    ),
  lines: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the shortest distance between the lines.',
        M`L(t)=t(1,1,0),\quad M(s)=(${a},-${b},${c})+s(0,1,1)`,
        `${a + b + c}/sqrt(3)`,
        'Project the vector between the two base points onto a unit common normal.',
        M`The direction cross product is $(1,-1,1)$. Its dot product with the offset is $${a + b + c}$. Divide by $\sqrt3$.`,
        M`\frac{${a + b + c}}{\sqrt3}`,
      ),
      step(
        'What is the squared norm of the direction cross product?',
        3,
        'Cross the direction vectors in their displayed order.',
      ),
    ),
  planes: ({ a, b, c, n, q }) =>
    solve(
      q(
        'Reflect P in the plane. Find the reflected x coordinate.',
        M`P=(${a},${b},${c}),\quad x+2y-2z=${n}`,
        a - (2 * (a + 2 * b - 2 * c - n)) / 9,
        'Remove twice the signed normal displacement.',
        M`Write $n=(1,2,-2)$. Use $P-2((P\cdot n-${n})/9)n$. The first component of the normal is one.`,
        frac(9 * a - 2 * (a + 2 * b - 2 * c - n), 9),
      ),
      step(
        'What is the signed plane residual at P?',
        a + 2 * b - 2 * c - n,
        'Substitute the point into the left side and subtract the given right side.',
      ),
    ),
  multiple: ({ a, b, q }) =>
    solve(
      q(
        'Evaluate exactly by choosing the easier order.',
        M`\int_0^{${a * a}}\int_{\sqrt x}^{${a}}\frac{${3 * b}}{1+y^3}\,dy\,dx`,
        `${b}*ln(${1 + a ** 3})`,
        'Sketch the square-root boundary. The reversed width supplies the missing derivative.',
        M`At fixed y, x runs from zero to $y^2$. This gives $\int_0^{${a}} ${3 * b}y^2/(1+y^3)\,dy$. Put $u=1+y^3$.`,
        M`${b}\ln ${1 + a ** 3}`,
      ),
      step(
        'At height one, what is the horizontal width?',
        1,
        'Invert the boundary and restrict to the given first-quadrant strip.',
      ),
    ),
  motion: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the distance traveled over one full turn.',
        M`r(t)=(${a}\cos ${b}t,${a}\sin ${b}t,${c}t),\quad 0\le t\le 2\pi/${b}`,
        `2*pi*sqrt(${(a * b) ** 2 + c * c})/${b}`,
        'Integrate speed. The angular frequency affects both speed and period.',
        M`The horizontal speed is $${a * b}$ and the vertical speed is $${c}$. Multiply their combined magnitude by the time for one revolution.`,
        M`\frac{2\pi\sqrt{${(a * b) ** 2 + c * c}}}{${b}}`,
      ),
      step(
        'What is the squared speed?',
        (a * b) ** 2 + c * c,
        'Use sine squared plus cosine squared after differentiating.',
      ),
    ),
  curvature: ({ a, b, n, q }) =>
    solve(
      q(
        M`Find curvature at $t=${n}$.`,
        M`r(t)=(${a}t,${b}t^2,0)`,
        `${2 * a * b}/${a * a + 4 * b * b * n * n}^(3/2)`,
        'Use the velocity cross acceleration formula, even though the path is planar.',
        M`The cross product has magnitude $${2 * a * b}$. Divide by the cube of speed. At this time the speed squared is $${a * a + 4 * b * b * n * n}$.`,
        M`\frac{${2 * a * b}}{${a * a + 4 * b * b * n * n}^{3/2}}`,
      ),
      step(
        'What is the vertical component of acceleration?',
        2 * b,
        'Differentiate the second coordinate twice.',
      ),
    ),
  fields: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the area enclosed by the indicated level curve.',
        M`f=\ln(${a + b}-x^2-${c * c}y^2),\quad f=\ln ${b}`,
        `${a}*pi/${c}`,
        'Undo the logarithm and check the sign of the remaining constant.',
        M`The level gives $x^2+${c * c}y^2=${a}$. The semiaxes are $\sqrt{${a}}$ and $\sqrt{${a}}/${c}$. Multiply their product by $\pi$.`,
        pi(a, c),
      ),
      step(
        'What is the squared horizontal semiaxis?',
        a,
        'Set y to zero after matching the logarithm arguments.',
      ),
    ),
  paths: ({ a, b, n, q }) =>
    solve(
      q(
        'Find the limit along the specified path only.',
        M`f=\frac{${a}x^2y}{x^4+${b}y^2},\quad y=-${n}x^2,\quad x\to0`,
        (-a * n) / (1 + b * n * n),
        'Match the powers after substitution. Keep the sign of the path.',
        M`Cancel $x^4$ away from zero to obtain the constant $-${a * n}/${1 + b * n * n}$. Along the x-axis the value is zero, disproving the unrestricted limit.`,
        frac(-a * n, 1 + b * n * n),
      ),
      step(
        'What is the coefficient of the fourth power in the denominator after substitution?',
        1 + b * n * n,
        'Square the full path expression.',
      ),
    ),
  partial: ({ a, b, c, q }) =>
    solve(
      q(
        M`Find $f_{xy}(1,0)$.`,
        M`f(x,y)=x^{${b}}e^{${a}xy}+${c}xy`,
        a * (b + 1) + c,
        'Differentiate in y first. The mixed derivatives agree for this smooth function.',
        M`At $y=0$ the y derivative as a function of x is $${a}x^{${b + 1}}+${c}x$. Differentiate this with respect to x and set x to one.`,
      ),
      step(
        'What power of x accompanies the exponential in the y derivative?',
        b + 1,
        'The inner exponent contributes another x.',
      ),
    ),
  linear: ({ a, b, c, q }) =>
    solve(
      q(
        'For the indicated change, find actual change minus the differential.',
        M`f=${a}x^2+${b}xy+y^2,\quad P=(1,2),\quad (\Delta x,\Delta y)=(1,-${c})`,
        a - b * c + c * c,
        'The linear terms cancel. Keep only quadratic terms in the increments.',
        M`For this quadratic the remainder is exactly $${a}(\Delta x)^2+${b}\Delta x\Delta y+(\Delta y)^2$. Substitute the two signed increments.`,
      ),
      step(
        'What is the partial derivative with respect to x at P?',
        2 * a + 2 * b,
        'Hold y at two before differentiating.',
      ),
    ),
  chain: ({ a, b, c, q }) =>
    solve(
      q(
        M`Find $dz/dt$ at the given instant.`,
        M`x^2+${a}yz+z^2=${a + 2},\quad (x,y,z)=(1,1,1),\quad x'=${b},\ y'=-${c}`,
        (a * c - 2 * b) / (a + 2),
        'Differentiate the whole constraint in time, including both terms in the product.',
        M`Substitute into $2xx'+${a}(y'z+yz')+2zz'=0$. The known terms sum to $${2 * b - a * c}$ and the multiplier on the unknown rate is $${a + 2}$.`,
        frac(a * c - 2 * b, a + 2),
      ),
      step(
        'Find the coefficient of the unknown rate.',
        a + 2,
        'Collect contributions from the product and the square of z.',
      ),
    ),
  gradient: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the greatest rate of increase per unit distance in the indicated plane.',
        M`f=${a}x-${b}y+${c}z,\quad x+y=0`,
        `sqrt(${(a + b) ** 2 + 2 * c * c}/2)`,
        'Subtract the component normal to the plane before taking a norm.',
        M`Project the gradient onto the span of $(1,-1,0)$ and $(0,0,1)$. The squared length is $(${a + b})^2/2+${c * c}$. Take the positive square root.`,
        M`\sqrt{${frac((a + b) ** 2 + 2 * c * c, 2)}}`,
      ),
      step(
        'What is the dot product with the normal $(1,1,0)$?',
        a - b,
        'Use the negative sign on the y coefficient.',
      ),
    ),
  critical: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the function value at its local minimum.',
        M`f=x^3-${3 * a * a}x+${b}(y-${c})^2`,
        -2 * a ** 3,
        'Find both stationary x coordinates and use the sign of the second derivative.',
        M`Stationarity gives $x=\pm${a}$, $y=${c}$. The positive x coordinate gives two positive diagonal Hessian entries with zero cross term. Substitute it.`,
      ),
      step('Which x coordinate gives a local minimum?', a, 'The second derivative in x is six times x.'),
    ),
  absolute: ({ a, b, q }) =>
    solve(
      q(
        'Find the absolute maximum over the triangle.',
        M`f=x^2+${b}xy,\quad x,y\ge0,\quad x+y\le ${a}`,
        (a * a * b * b) / (4 * (b - 1)),
        'For a fixed positive x, raise y until it reaches the slanted edge.',
        M`On that edge $f=${a * b}x-${coef(b - 1)}x^2$. Its vertex lies on the closed segment, possibly at its endpoint, and gives the maximum.`,
        frac(a * a * b * b, 4 * (b - 1)),
      ),
      step(
        'At which x is the edge quadratic maximal?',
        (a * b) / (2 * (b - 1)),
        'Set its derivative to zero and check the interval.',
      ),
    ),
  lagrange: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the greatest possible value.',
        M`f=xy,\quad ${a * a}x^2+${b * b}y^2=${2 * c}`,
        c / (a * b),
        'Compare the two nonnegative square terms. Equality determines the extremizer.',
        M`The inequality $(${a}x-${b}y)^2\ge0$ bounds $${2 * a * b}xy$ by $${2 * c}$. Equality is feasible for equal signed scaled coordinates. Axis candidates give zero.`,
        frac(c, a * b),
      ),
      step(
        'At a maximum, what is the first square term worth?',
        c,
        'Each scaled square term supplies half of the budget.',
      ),
    ),
  surfaces: ({ a, b, c, q }) =>
    solve(
      q(
        'Find the area of the parametrized patch.',
        M`r(u,v)=(u,v,${a}u-${b}v),\quad 0\le u\le ${c},\quad 0\le v\le u`,
        `${c * c}*sqrt(${1 + a * a + b * b})/2`,
        'The area factor is constant, but the parameter domain is triangular.',
        M`The cross product is $(-${a},${b},1)$. Multiply its length by the area of the parameter triangle.`,
        M`${frac(c * c, 2)}\sqrt{${1 + a * a + b * b}}`,
      ),
      step(
        'What is the area of the parameter domain?',
        (c * c) / 2,
        'Use half the square on the upper u bound.',
      ),
    ),
}
