export const arguments3 = String.raw`
#fields|Intersect the restrictions
For a function of two variables, every operation restricts the same pair $(x,y)$. A logarithm needs a strictly positive argument, an even root needs a nonnegative radicand, and a denominator cannot vanish. Draw each boundary and keep only the points satisfying all conditions.
f(x,y)=\frac{\ln(4-x^2-y^2)}{\sqrt{y-x}}\quad x^2+y^2<4,\quad y>x
In this example the domain is the open part of a disk above a diagonal. Both boundaries are excluded for different reasons. Testing the point $(0,1)$ gives a finite value, while the center fails because the square root is in the denominator.
To read a level set, set the output to a constant, simplify and intersect with this domain again. A level curve is drawn in the input plane. Its counterpart at height $c$ on the graph is a horizontal cross section.
-The origin belongs to the domain of $\sqrt{xy}/(x^2+y^2)$ because the radicand is zero.
The denominator also vanishes. The origin is excluded, while all other points on either coordinate axis are allowed.

#paths|Balance powers before trying a path
For a limit at the origin, any pair of admissible approaches that yield different values proves failure. The converse is harder. Checking a long list of straight lines gives no uniform control over curved approaches.
\frac{x^2y}{x^4+y^2}\bigg|_{y=cx^2}=\frac{c}{1+c^2}\quad (x\ne0)
The denominator suggests matching $y^2$ to $x^4$. With $c=1$ the quotient is $1/2$, but along $y=0$ it is zero. By contrast, every straight line through the origin gives limit zero. Matching powers exposes the hidden exceptional behavior.
For a positive proof, seek a bound in the distance $r=\sqrt{x^2+y^2}$. For example $|x^2y|/(x^2+y^2)\le |y|\le r$. Since this bound holds for every direction and tends to zero, it proves the limit.
+If the absolute error is at most $3\sqrt{x^2+y^2}$ near the origin, it tends to zero.
Choose a distance smaller than $\epsilon/3$. The error is then less than $\epsilon$ independently of the direction of approach.

#partial|What is held fixed changes at each step
Define the first partial in $x$ by freezing $y$ and taking an ordinary one-variable derivative. A mixed derivative comes from differentiating that entire new function with respect to the other variable. Quantities treated as constants in the first pass may now participate in product and chain rules.
f(x,y)=x^2e^{xy}\quad f_x=e^{xy}(2x+x^2y)
For the next derivative in $y$, the exponential contributes $x e^{xy}$ and the bracket contributes $x^2$. Combining yields $f_{xy}=e^{xy}(3x^2+x^3y)$. Starting instead with $f_y=x^3e^{xy}$ gives the same result after differentiation in $x$.
Continuous second partial derivatives in a neighborhood guarantee equality of the mixed orders there. At a piecewise-defined point, start from the difference quotient if the usual formula is unavailable. Substituting a point too early can erase a needed term.
-The existence of both first partial derivatives at a point guarantees continuity there.
Define $f=xy/(x^2+y^2)$ off the origin and zero at the origin. Both axes give zero, yet $y=x$ gives $1/2$ away from the origin.

#linear|What a tangent plane promises
Take a step $(h,k)$ in the input plane. The linear prediction adds the two coordinate changes multiplied by their partial derivatives at the base point. Differentiability demands that the error divided by the step length approaches zero from every direction.
f(a+h,b+k)=f(a,b)+f_x(a,b)h+f_y(a,b)k\quad{}+o(\sqrt{h^2+k^2})
The little $o$ means that the remainder divided by the displayed distance tends to zero. For $f=xy$, expansion gives the exact remainder $hk$. Since $2|hk|\le h^2+k^2$, its relative size compared to the step length does tend to zero.
For an error estimate, multiply each maximum measurement error by the absolute value of the corresponding partial and add. This is a first-order bound on the differential. A rigorous bound on the actual error needs control of the derivatives throughout the uncertainty region.
+For $f=xy$, halving both increments divides the exact linearization error by four.
The remainder is the product $hk$. Replacing it by $(h/2)(k/2)$ gives a quarter of its original signed value.

#chain|Count every dependency path
Draw arrows from the independent variable to each intermediate quantity and onward to the output. Multiply local derivatives along a path and add across paths. If the independent variable also enters the output directly, it contributes its own path.
z=f(x(t),y(t),t)\quad\frac{dz}{dt}=f_x x'+f_y y'+f_t
For $z=x^2y+t$, $x=t^2$ and $y=\sin t$, the three contributions are $4t^3\sin t$, $t^4\cos t$ and 1. Substituting into the original first gives $t^4\sin t+t$ and confirms the same derivative.
An implicit constraint is a special case. Along $F(x,y,z(x,y))=0$, differentiation in $x$ with $y$ fixed gives $F_x+F_z z_x=0$. Division requires $F_z\ne0$. If it vanishes, consider solving locally for a different variable.
-When $z=f(x(t),t)$, the partial derivative $f_t$ always equals the total derivative of $z$.
Take $f(x,t)=x+t$ with $x=t$. The partial is 1, but the total derivative is 2 because both paths contribute.

#gradient|Derive the direction of steepest ascent
Walk from $P$ in a unit direction $u$ so your path is $P+su$. The chain rule makes the derivative of height at the starting point a dot product. A unit direction matters because then $s$ measures actual distance.
D_uf(P)=\nabla f(P)\cdot u=\|\nabla f(P)\|\cos\theta
At a nonzero gradient the largest possible value is its length. The smallest is the negative of that length. Every perpendicular direction gives zero first-order change. A path confined to a level surface has constant output, so its tangent is perpendicular to the gradient.
A zero first-order change says little about higher orders. At the origin of $f=x^2+y^2$ the gradient is zero, although walking in any straight direction eventually increases height. At a zero gradient there is no unique direction selected by the first derivative.
+Multiplying a direction vector by any positive number leaves the derivative per unit distance unchanged.
Normalization cancels the multiplier. A negative multiplier would reverse the unit direction and negate the directional derivative.

#critical|Use the quadratic part when it decides
Near a stationary point the linear terms vanish. The quadratic terms then supply the first available model. The mixed coefficient appears twice inside the symmetric quadratic form because two mixed derivative paths contribute.
Q(h,k)=\tfrac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)
Complete the square in $h$ when $f_{xx}\ne0$. The remaining coefficient of $k^2$ is $D/(2f_{xx})$, where $D=f_{xx}f_{yy}-f_{xy}^2$. A positive determinant gives matching signs. A negative determinant allows both signs and signals a saddle.
When the determinant vanishes, a direction may have no quadratic change. Compare $x^2+y^4$ and $x^2-y^4$. Both have the same second-order data at the origin. The first has a strict minimum and the second changes sign. A path along a curved valley may be needed.
-A zero Hessian determinant at a critical point proves it is a saddle.
The function $x^4+y^4$ is nonnegative everywhere and vanishes only at the origin. All second partials vanish there, yet it has a strict minimum.

#absolute|Why a boundary changes the search
A continuous function on a closed bounded region attains a maximum and a minimum. The theorem guarantees existence, but the candidates need separate arguments in the interior and on the boundary. An interior differentiable extremum has zero gradient. A boundary extremum can have a nonzero gradient pointing outside the allowed region.
f(x,y)=xy,\quad x,y\ge0,\quad x+y\le4
Inside the triangle the gradient $(y,x)$ never vanishes. Both coordinate edges give constant value zero. The diagonal lies on $y=4-x$, so its restriction is $4x-x^2$ on $[0,4]$. The vertex of this parabola gives maximum 4 at $(2,2)$.
A safe candidate table includes interior stationary points, nonsmooth points, stationary points on each smooth edge, and every endpoint or corner. Record the actual objective value for each. If the domain is open, check whether a limiting value is attained before calling it an extremum.
+The minimum in the example is attained along two entire edges.
Every feasible product is nonnegative. Either coordinate equal to zero gives the minimum, so the minimizer is far from unique.

#lagrange|Why two normals become parallel
Suppose $g(x,y)=c$ is a smooth constraint and its gradient is nonzero. Every allowed tangent direction is perpendicular to $\nabla g$. At a constrained extremum the derivative of the objective along that tangent is also zero. Both gradients therefore lie along the same normal line.
\nabla f=\lambda\nabla g\quad g=c
For $f=xy$ on $x^2+y^2=2$, the equations are $y=2\lambda x$ and $x=2\lambda y$. Neither coordinate can vanish in this system because the other would vanish too. Multiply by $x$ and $y$ respectively and compare to find $x^2=y^2$. The four candidates give values 1 and $-1$.
Dividing by a coordinate without checking zero first can erase solutions. Inspect singular constraint points and any endpoints separately. The multiplier condition supplies candidates under its regularity assumptions. Evaluate them to distinguish maxima and minima.
-The multiplier must be positive at a constrained maximum.
Maximize $-x$ on the unit circle with $g=x^2+y^2$. At $(-1,0)$ the multiplier for this particular convention is positive. Reverse the constraint function to $g=-(x^2+y^2)$ and the multiplier is negative for the same maximum.

#surfaces|Turn a parameter rectangle into an area
Fix a point $(u,v)$ on the parameter domain. A short horizontal step produces a displacement approximately $r_u\,du$. A short vertical step contributes $r_v\,dv$. The little image patch is closely approximated by the parallelogram they span when the parametrization is smooth and regular.
dS=\|r_u\times r_v\|\,du\,dv
For a graph $r=(u,v,f(u,v))$, the tangents are $(1,0,f_u)$ and $(0,1,f_v)$. Their cross product is $(-f_u,-f_v,1)$. A sloped graph therefore stretches area by $\sqrt{1+f_u^2+f_v^2}$ relative to its horizontal projection.
For a parametrization covering the same patch several times, the integral counts multiplicity. Check the angular range. Reversing the order of the cross product reverses the orientation of a normal but leaves this unsigned area unchanged.
+For the plane $z=3x+4y$, every unit of horizontal projected area corresponds to $\sqrt{26}$ units of surface area.
The derivatives are 3 and 4. The normal $(-3,-4,1)$ has length $\sqrt{9+16+1}$. The scale is constant on this plane.

#area|One slice decides the bounds
A thin vertical slice measures top minus bottom. A thin horizontal slice measures right minus left. The simpler direction is often the one that keeps the same two boundary functions across the whole region. Find intersections algebraically and then test which graph lies above.
A=\int_0^1(\sqrt x-x^2)\,dx=\int_0^1(\sqrt y-y^2)\,dy
The curves $y=\sqrt x$ and $y=x^2$ meet at 0 and 1. A test at $x=1/4$ identifies the square root as the upper boundary. The first integral gives $2/3-1/3=1/3$. The horizontal description agrees because these curves are inverses on the chosen interval.
For an implicit curve, solving for $y$ may give two branches. Keep track of the requested quadrant. When both branches enclose a region, their difference can be twice the positive root. A single branch gives only half in that symmetric case.
-Taking the absolute value of one signed integral always gives the geometric area.
On $[-1,1]$, the integral of $x$ is zero. The area between the line and the axis is 1. Split where the sign changes or integrate the absolute value pointwise.

#volume|Two views of the same solid
Rotate the region under $y=x$ for $0\le x\le2$ about the vertical axis. A vertical strip makes a shell with radius $x$, height $x$ and thickness $dx$. A horizontal strip runs from $x=y$ to $x=2$ and makes a washer of outer radius 2 and inner radius $y$.
V=2\pi\int_0^2x^2\,dx=\pi\int_0^2(4-y^2)\,dy=\frac{16\pi}{3}
The two integrals use different measures of the same pieces of space. Draw a strip before memorizing a formula. A strip parallel to the axis gives a shell, while a perpendicular strip gives a disk or washer. Label the radii as distances from the actual axis.
For a shifted axis, check whether the region lies entirely to one side. If it straddles the axis, symmetric shells may overlap. Track the union of the swept cross sections to avoid counting the same point twice.
-A washer with radii 5 and 3 has area $4\pi$.
Subtract the disk areas to obtain $(25-9)\pi=16\pi$. Squaring the difference of radii would give a disk of radius 2.

#work|Build the integral from one physical unit
For a spring obeying $F=kx$, the extension $x$ is measured from the natural length. Use a stated force and extension to infer $k$ with units of force per length. Convert all lengths before integrating. Multiplying final force by the entire extension overestimates the work when the force rises from zero.
W=\int_a^b kx\,dx=\tfrac12 k(b^2-a^2)
For a hanging rope, different pieces travel different distances. A short segment of length $dy$ at depth $y$ weighs $w\,dy$ when $w$ is weight per length. Raising it to the top requires work $wy\,dy$. Integrating from zero to length $L$ gives $wL^2/2$.
In a tank, replace the rope segment by a layer of volume $A(y)dy$. If given mass density, multiply by gravitational acceleration to obtain weight density. If given weight density already, multiplying by gravity again breaks the units.
+For a uniform rope hanging freely, pulling the entire rope up to its support does work equal to total weight times half its length, neglecting friction.
The top travels almost no distance and the bottom travels the full length. The weighted average distance is $L/2$, agreeing with $wL^2/2$.

#multiple|Read limits from the outside inward
To interpret an iterated integral, read the outermost limits first. Fix a value of that variable and draw the slice permitted by the inner limits. To compute, reverse this reading order. Treat the outer variable as a constant during the inner integration, including when evaluating the inner endpoints.
\int_0^1\int_{x^2}^1 f(x,y)\,dy\,dx=\int_0^1\int_0^{\sqrt y} f(x,y)\,dx\,dy
The left description means $0\le x\le1$ and $x^2\le y\le1$. A horizontal slice begins at zero and ends where $x^2=y$. The negative root is inadmissible. For continuous $f$ on this closed region the two orders agree.
Use $f=1$ as a diagnostic. Both descriptions must give area $2/3$. In three dimensions, one more bound adds depth. Fix the two outer variables and identify the floor and ceiling before integrating the innermost variable. A variable limit must not depend on a variable already eliminated.
-A separable integrand $g(x)h(y)$ can always be integrated by multiplying two independent one-dimensional integrals over the coordinate projections.
Take $g=h=1$ on a triangle of area $1/2$ with both projections equal to $[0,1]$. The product gives 1 because it measures the entire enclosing square.
`
