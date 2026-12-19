export const optimization = String.raw`
#critical
Does a flat tangent mean you are at the top?
Imagine standing at the bottom of a bowl. The ground is flat right under your feet and rises in every direction. Now sit at the center of a saddle. The ground is flat there too, but moving one way takes you up and another takes you down.
^Both $x^2+y^2$ and $x^2-y^2$ have zero gradient at the origin. Try moving along the $y$-axis to see the difference.
^At a smooth interior peak or valley every directional slope must vanish. Solving $f_x=f_y=0$ gives candidates. The second derivatives tell you how the surface bends around them. Check points where derivatives fail separately.
D=f_{xx}f_{yy}-(f_{xy})^2
Once you have a stationary point, evaluate all three second derivatives there. The test below assumes they are continuous nearby.
If $D>0$, the quadratic approximation bends the same way in every direction. Check a single slice to decide which way. Positive $f_{xx}$ gives a local minimum. Negative $f_{xx}$ gives a local maximum.
If $D<0$, you can find a direction that rises and another that falls. That makes the point a saddle.
What if $D=0$? Try comparing paths or factoring the original expression. At the origin both $x^4+y^4$ and $x^4-y^4$ have vanishing second derivatives. The first stays nonnegative. The second changes sign between the axes.
A local conclusion describes nearby points. For an absolute extreme, compare across the entire domain.
?Classify the stationary points of $f(x,y)=x^3-3x+y^2-4y$.
&Where do both partial derivatives vanish together?
>Set $3x^2-3=0$ and $2y-4=0$, giving $(1,2)$ and $(-1,2)$.
&Which second derivatives enter the determinant?
>Differentiate the first partials again. The $x$ slope changes at rate $6x$ and the $y$ slope at rate two. Neither depends on the other variable, so $f_{xy}=0$.
^$D=(6x)(2)-0^2=12x$
&What does the sign of that determinant tell you at each candidate?
>At $(1,2)$ both $D$ and $f_{xx}$ are positive so there is a local minimum. At $(-1,2)$ the determinant is negative so there is a saddle. The cubic is unbounded in both directions.
!You must square the mixed derivative. Large off-diagonal terms can turn an apparent bowl into a saddle.
@Training a model can stall at a point with zero gradient even when moving in a diagonal direction reduces the error.
~Why is $x^2+4xy+y^2$ deceptive at the origin?|Both coordinate axes rise but $y=-x$ gives $-2x^2$. The determinant $4-16$ confirms a saddle.

#absolute
Where else could the best value hide?
Imagine searching for the lowest point in a fenced field. The ground may slope downhill all the way to the fence. If you search only where the ground is level, you might miss the answer.
^For example, $f(x,y)=x+y$ has no stationary point. On the unit square it still has a smallest value of zero and a largest value of two. Both occur at corners.
^A continuous function on a nonempty closed, bounded region attains both extremes. Check the interior, then walk along each boundary. Restricting the function to one edge turns that part of the search into a one-variable problem.
\text{Interior critical points}\qquad\cup\ \text{edge candidates}\qquad\cup\ \text{corners}
Sketch the allowed region. Solve the interior equations, then check the coordinates against every restriction. Write down the function value only for points you can actually reach.
Follow one boundary at a time. On a straight edge, solve for one coordinate and substitute into the function. On a circle centered at the origin, try $x=R\cos t$ and $y=R\sin t$.
Write down the parameter interval for that edge. Include its endpoints and any interior spots where the restricted derivative vanishes or fails to exist.
Compare the original function at every candidate. Keep ties. On an open or unbounded region, check limits separately. For example, $x$ on $(0,1)$ can get as close to one as you like but never reaches one.
?Find the extremes of $f=x^2+y^2-2x-4y$ on $x,y\ge0,\ x+y\le2$.
&Does the unrestricted stationary point belong to the triangle, and what happens at its corners?
>The unrestricted stationary point $(1,2)$ lies outside. The three corners give $0,0,-4$ at $(0,0),(2,0),(0,2)$ respectively.
&What candidates do the two coordinate edges add?
>On $y=0$ the function is $x^2-2x=(x-1)^2-1$, with minimum $-1$ at $x=1$. On $x=0$ it becomes $y^2-4y=(y-2)^2-4$, with minimum $-4$ at the endpoint $y=2$.
&How can you write the slanted edge using just one variable?
>On the slanted edge put $y=2-x$, where $0\le x\le2$. The function becomes $2x^2-2x-4$. Its derivative $4x-2$ vanishes at $x=1/2$, giving $y=3/2$.
^$f(1/2,3/2)=1/2-1-4=-9/2$
^This beats both axis minima. Comparing every candidate, the maximum is zero at $(0,0)$ and $(2,0)$.
!Do not confuse the best value with its location. Report every point that attains a tied extreme.
@Optimizing a production plan means checking capacity boundaries and the cases where a product line is turned off.
~How would completing squares explain the minimum geometrically?|The function is $(x-1)^2+(y-2)^2-5$. Project $(1,2)$ onto the feasible triangle. The nearest point is $(1/2,3/2)$.

#lagrange
Why do contours touch at a constrained optimum?
Imagine trying to reach the highest point on a trail that circles a hill. You may only move along the trail. At its highest point the hillside can still slope upward, but taking that uphill step would leave the trail.
^At a smooth maximum or minimum along the trail, the rate of change in the tangent direction is zero. So the objective gradient is perpendicular to the trail, unless the gradient itself vanishes.
^The trail is a level curve of the constraint $g$. Its nonzero gradient is also perpendicular to the trail. This explains why one gradient must be a scalar multiple of the other. The number $\lambda$ records that multiple.
\nabla f=\lambda\nabla g,\qquad g=c
Write one gradient equation per variable and include the constraint. Before dividing by a variable or by the multiplier, check what would happen if it were zero. Dividing too early can remove an entire group of candidates.
The equations give places to check. To decide which is highest or lowest, evaluate the original objective. Include endpoints and singular points where $\nabla g=0$ separately.
With two independent constraints in three variables, a normal to the allowed curve can be a combination of both normals. Use $\nabla f=\lambda\nabla g+\mu\nabla h$ with both constraint equations. Check places where the two gradients lose independence.
Sometimes you can eliminate a variable instead. To find the extreme $z$ on $x+y=2$ and $x^2+y^2+z^2=6$, put $x=1+t$ and $y=1-t$. The squares of the first two coordinates add to $2+2t^2$, leaving $z^2=4-2t^2$. The heights reach $\pm2$ at $t=0$.
?Maximize and minimize $xy$ subject to $x^2+4y^2=8$.
&What do the gradient equations say if either coordinate is zero?
>The ellipse is compact and regular. The equations are $y=2\lambda x,\ x=8\lambda y$. Neither coordinate can be zero because that forces both to vanish.
&How can you remove the multiplier without losing a sign?
>Multiply the first equation by $x$ and the second by $y$. Both left sides become $xy$, so $2\lambda x^2=8\lambda y^2$. A zero multiplier would force both variables to vanish, violating the constraint.
^Divide by $2\lambda$ to get $x^2=4y^2$. Substituting into the constraint gives $8y^2=8$, hence $y=\pm1$ and $x=\pm2$.
&Which sign combinations give the largest and smallest products?
>Check all four sign pairs. Matching signs give maximum $2$ and opposite signs give minimum $-2$. The inequality $4|xy|\le x^2+4y^2$ verifies the bound.
!Dividing by a variable can discard an entire family of candidates. Set it to zero and test feasibility before canceling it.
@A designer maximizing area under a fixed material budget looks for the last area contour that still touches the feasible designs.
~What is the quickest check for a linear objective on a sphere of radius $R$ centered at zero?|The dot-product bound gives $|a\cdot x|\le R\|a\|$. Equality occurs along the two directions parallel to nonzero $a$.

#surfaces
How can two numbers describe a curved sheet in space?
A globe needs two coordinates to locate a point even though the point lives in three-dimensional space. Hold longitude fixed and move north. Then hold latitude fixed and move east. Each motion traces a curve on the globe.
^A parametrization $\mathbf r(u,v)$ works the same way. Changing just $u$ gives one tangent vector. Changing just $v$ gives another. At a regular point they point in independent directions and span the tangent plane.
^Zoom in on a tiny rectangle in the parameter grid. On the surface it looks like a parallelogram with sides $\mathbf r_u\,du$ and $\mathbf r_v\,dv$. The cross product measures its area.
n=\mathbf r_u\times\mathbf r_v\qquad dS=\|\mathbf r_u\times\mathbf r_v\|\,du\,dv
Start by tracing the edges of the parameter domain. You want to cover the requested patch once. Sweeping it twice doubles the computed area.
For a graph, choose $\mathbf r=(u,v,f(u,v))$. The two tangent vectors are $(1,0,f_u)$ and $(0,1,f_v)$. Crossing them gives $(-f_u,-f_v,1)$.
$dS=\sqrt{1+f_u^2+f_v^2}\,du\,dv$
When both slopes vanish, the multiplier is one. That fits a horizontal patch, where the area matches its projection onto the floor.
For a surface of revolution, let one parameter move along the profile and the other turn around the axis. At a pole, a whole circle may collapse to a point. Try a different parametrization before concluding the surface itself has a singularity.
?Parameterize the upper hemisphere of radius $a>0$ and recover its area.
&Which angle runs down from the pole, and which turns around the axis?
>Use $\mathbf r=(a\sin u\cos v,a\sin u\sin v,a\cos u)$, with $0\le u\le\pi/2$ from the north pole and $0\le v<2\pi$.
&How do the two tangent lengths change with latitude?
>A change in $u$ follows a meridian of radius $a$. A change in $v$ follows a horizontal circle whose radius is $a\sin u$. Those two directions are perpendicular, so the cross product magnitude is the product of their speeds.
^$\|\mathbf r_u\times\mathbf r_v\|=a\cdot a\sin u=a^2\sin u$
&How much surface do you cover by integrating over one full turn?
>Integrate over longitude to get $2\pi$ and over $u$ to get $\int_0^{\pi/2}\sin u\,du=1$. The curved area is $2\pi a^2$.
!Swapping the cross product order reverses orientation but leaves area unchanged. Omitting the magnitude leaves a vector.
@A flat texture stretched over a globe shrinks near the poles. The area multiplier quantifies how much the printed grid distorts.
~What happens at $u=0$ in the example?|Every longitude maps to the pole. One tangent vanishes because the coordinates collapse there, even though a sphere has a well-defined tangent plane.
`
