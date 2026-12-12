export const optimization = String.raw`
#critical
Does a flat tangent mean you are at the top?
At a differentiable interior local extremum every directional slope must be zero. Solve $f_x=f_y=0$ simultaneously. Also investigate points in the domain where derivatives fail. Classifying a stationary point requires looking at how the graph bends in every direction.
D=f_{xx}f_{yy}-(f_{xy})^2
Assuming continuous second derivatives near the stationary point, $D>0$ means the quadratic approximation bends the same way in every direction. Positive $f_{xx}$ gives a local minimum, negative gives a local maximum. If $D<0$ the graph rises along some directions and falls along others, giving a saddle.
If $D=0$ the test is silent. Factor, compare paths or use inequalities. For example $x^4+y^4$ and $x^4-y^4$ both have zero Hessian at the origin. Only the first has a minimum there. Local means nearby. Absolute means the entire specified domain.
?Classify the stationary points of $f(x,y)=x^3-3x+y^2-4y$.
>Set $3x^2-3=0$ and $2y-4=0$, giving $(1,2)$ and $(-1,2)$.
>The second derivatives are $6x,2,0$ for $xx,yy,xy$. Thus $D=12x$.
>At $(1,2)$ both $D$ and $f_{xx}$ are positive so there is a local minimum. At $(-1,2)$ the determinant is negative so there is a saddle. The cubic is unbounded in both directions.
!You must square the mixed derivative. Large off-diagonal terms can turn an apparent bowl into a saddle.
@Training a model can stall at a point with zero gradient even when moving in a diagonal direction reduces the error.
~Why is $x^2+4xy+y^2$ deceptive at the origin?|Both coordinate axes rise but $y=-x$ gives $-2x^2$. The determinant $4-16$ confirms a saddle.

#absolute
Where else could the best value hide?
On a nonempty closed bounded region a continuous function attains both an absolute maximum and an absolute minimum. An interior test checks only part of that region. On each boundary piece there are fewer directions of motion and new candidates.
\text{Interior critical points}\qquad\cup\ \text{edge candidates}\qquad\cup\ \text{corners}
Sketch the feasible set and solve the interior equations. Discard points outside. Parameterize each boundary piece on its actual interval, then differentiate the one-variable restriction. Include stationary points, nondifferentiable points and endpoints. Compare the original function values across the entire list.
For a circular boundary set $x=R\cos t,y=R\sin t$, or use multipliers. On open or unbounded regions check limiting behavior separately. A supremum need not be attained, as with $x$ on $(0,1)$.
?Find the extremes of $f=x^2+y^2-2x-4y$ on $x,y\ge0,\ x+y\le2$.
>The unrestricted stationary point $(1,2)$ lies outside. The three corners give $0,0,-4$ at $(0,0),(2,0),(0,2)$ respectively.
>Along $y=0$ the interior edge minimum is $-1$ at $x=1$. Along $x=0$ the minimum occurs at the endpoint $y=2$.
>On $y=2-x$ the restriction is $2x^2-2x-4$. At $x=1/2$ it gives $-9/2$, the absolute minimum. Both corners with value zero attain the maximum.
!Do not confuse the best value with its location. Report every point that attains a tied extreme.
@Optimizing a production plan means checking capacity boundaries and the cases where a product line is turned off.
~How would completing squares explain the minimum geometrically?|The function is $(x-1)^2+(y-2)^2-5$. Project $(1,2)$ onto the feasible triangle. The nearest point is $(1/2,3/2)$.

#lagrange
Why do contours touch at a constrained optimum?
At a smooth constrained extremum you cannot gain by moving along a feasible tangent. Thus the objective gradient is normal to every feasible tangent, so it lines up with the constraint gradient. The multiplier is a signed scale factor.
\nabla f=\lambda\nabla g,\qquad g=c
Write one component equation per variable plus the constraint. Retain zero cases before dividing. Substitute all candidates back into the original objective and compare. Check singular points with $\nabla g=0$ and endpoints separately. Necessity alone does not classify a point.
For two independent constraints in three variables use $\nabla f=\lambda\nabla g+\mu\nabla h$ and both constraint equations. Check places where the gradients lose independence. For $f=z$ on $x+y=2$ and $x^2+y^2+z^2=6$, writing $x=1+t,y=1-t$ gives $z^2=4-2t^2$. The extreme heights are $\pm2$ at $t=0$.
?Maximize and minimize $xy$ subject to $x^2+4y^2=8$.
>The ellipse is compact and regular. The equations are $y=2\lambda x,\ x=8\lambda y$. Neither coordinate can be zero because that forces both to vanish.
>Multiply the first by $x$ and the second by $y$. Since $\lambda\ne0$, $x^2=4y^2$. Use the constraint to obtain $x=\pm2,y=\pm1$.
>Check all four sign pairs. Matching signs give maximum $2$ and opposite signs give minimum $-2$. The inequality $4|xy|\le x^2+4y^2$ verifies the bound.
!Dividing by a variable can discard an entire family of candidates. Set it to zero and test feasibility before canceling it.
@A designer maximizing area under a fixed material budget looks for the last area contour that still touches the feasible designs.
~What is the quickest check for a linear objective on a sphere of radius $R$ centered at zero?|The dot-product bound gives $|a\cdot x|\le R\|a\|$. Equality occurs along the two directions parallel to nonzero $a$.

#surfaces
How can two numbers describe a curved sheet in space?
A surface parametrization maps a pair $(u,v)$ to a point $\mathbf r(u,v)=(x,y,z)$. Varying only one parameter at a time draws two coordinate curves. Their tangents span a plane wherever their cross product is nonzero.
n=\mathbf r_u\times\mathbf r_v\qquad dS=\|\mathbf r_u\times\mathbf r_v\|\,du\,dv
A small rectangle in parameter space maps approximately to a parallelogram with edges $\mathbf r_u du$ and $\mathbf r_v dv$. Its area gives the local multiplier. Integrate over a domain covering the patch once. For $\mathbf r=(u,v,f(u,v))$ this multiplier is $\sqrt{1+f_u^2+f_v^2}$.
For a surface of revolution one parameter travels along the profile and the other turns around the axis. At a collapsed circle the cross product may vanish even on a smooth surface. Check another parametrization before concluding that the shape is singular.
?Parameterize the upper hemisphere of radius $a>0$ and recover its area.
>Use $\mathbf r=(a\sin u\cos v,a\sin u\sin v,a\cos u)$, with $0\le u\le\pi/2$ from the north pole and $0\le v<2\pi$.
>The coordinate tangents are perpendicular with lengths $a$ and $a\sin u$. Their cross product therefore has magnitude $a^2\sin u$.
>Integrate over longitude to get $2\pi$ and over $u$ to get $\int_0^{\pi/2}\sin u\,du=1$. The curved area is $2\pi a^2$.
!Swapping the cross product order reverses orientation but leaves area unchanged. Omitting the magnitude leaves a vector.
@A flat texture stretched over a globe shrinks near the poles. The area multiplier quantifies how much the printed grid distorts.
~What happens at $u=0$ in the example?|Every longitude maps to the pole. One tangent vanishes because the coordinates collapse there, even though a sphere has a well-defined tangent plane.
`
