export const multi = String.raw`
#fields
How can a flat map carry a third coordinate?
On a hiking map, a single dot tells you where you are but leaves out your elevation. Imagine writing the elevation beside every dot. You now have a function of two coordinates, called a scalar field.
^Joining all points at the same elevation gives a contour, or level curve. For the bowl $f(x,y)=x^2+y^2$, walking along the circle $x^2+y^2=4$ keeps you exactly four units high.
^You can picture this by cutting the surface $z=f(x,y)$ with a horizontal plane at $z=c$, then looking straight down. Remember to check which points belong to the domain before drawing the contour.
L_c=\{(x,y):f(x,y)=c\}\qquad S_c=\{(x,y,z):F(x,y,z)=c\}
Start by asking where a value can be computed. A real square root accepts a nonnegative input. A denominator cannot be zero. A log needs a positive argument. Inverse sine needs a value between $-1$ and $1$, inclusive.
Draw each restriction separately, then keep only the overlap. Test a point in each region. For a boundary point, check the original conditions to decide whether the edge belongs.
Now choose what to hold still. In $z=x^2+4y^2$, setting $y=1$ gives the parabola $z=x^2+4$ in a vertical plane.
Holding the height at $z=4$ gives an ellipse in the input plane. At $z=0$ it shrinks to a point. With three inputs, fixing one regular output typically gives a surface.
?Find the domain and level curves of $f(x,y)=\ln(9-x^2-4y^2)$.
&What values can go inside the logarithm?
>The log requires $x^2+4y^2<9$. The boundary ellipse, with semiaxes $3,3/2$, is excluded.
&What happens if the output is held at a fixed number $c$?
>Set $\ln(9-x^2-4y^2)=c$. Undo the logarithm by raising $e$ to both sides. This gives $9-x^2-4y^2=e^c$, so the level curve satisfies
^$x^2+4y^2=9-e^c$
&How high can you raise the cutting plane before it misses the surface?
>The left side is a sum of squares. If $c<\ln9$, the right side is positive and gives an ellipse. At $c=\ln9$ only the origin remains. Any larger $c$ would require a negative sum of squares, so the range is $(-\infty,\ln9]$.
!The boundary of the input domain is not automatically a level curve. The function may be undefined there.
@A weather map joins locations with matching air pressure. Tighter spacing between successive contours means a faster spatial change.
~Can level curves of different values cross?|No. A function can return only one output at a given input. Different branches of the same level can meet.

#paths
How many paths prove a limit?
Suppose two hikers approach the same location from different sides. If their temperature readings approach different numbers, there cannot be one temperature that describes every approach. But two matching readings still leave every other route untested.
^In two dimensions, routes can bend. A function might behave perfectly on every straight road and surprise you on a parabola. To disprove a limit you only need one conflict. To prove one you need control in every direction at once.
^Imagine drawing a small circle around the destination. For any allowed error $\epsilon>0$, you must find a radius $\delta>0$ that keeps the error below $\epsilon$ everywhere inside that circle where the function is defined, except at the center itself.
0<\|(x,y)-(a,b)\|<\delta\qquad\implies |f(x,y)-L|<\epsilon
Try substituting the point when the operations are continuous. If the limit exists and equals the defined value, the function is continuous there.
To look for a conflict, start with the axes and the lines $y=mx$. If these all agree, inspect the powers in the denominator. A path that keeps two terms of comparable size can reveal behavior a line would miss.
For a proof, look for an upper bound on the error that depends only on distance. About the origin use $x=r\cos t$ and $y=r\sin t$. Any remaining dependence on angle must stay under control as $r$ shrinks.
For example, the fraction $x^2/(x^2+y^2)$ is at most one away from the origin. That gives
$\left|\dfrac{x^2y}{x^2+y^2}\right|\le |y|\le r$
The last quantity goes to zero on every approach. Taking $\delta=\epsilon$ proves the limit is zero.
?Does $f(x,y)=x^2y/(x^4+y^2)$ have a limit at the origin?
&What do you see on straight lines through the origin?
>Along $y=0$ the value is zero. Along $y=mx$ for fixed $m\ne0$ the expression becomes $mx/(x^2+m^2)$, also tending to zero.
&How could a curved path keep the denominator terms equally large?
>The denominator contains $x^4$ and $y^2$. Set them equal by choosing $y=x^2$. Now the numerator also has degree four.
^$\dfrac{x^2(x^2)}{x^4+(x^2)^2}=\dfrac{x^4}{2x^4}=\dfrac12\qquad(x\ne0)$
&Can a single limiting value agree with both computations?
>This path gives $1/2$. Two different limits disprove existence. No choice of $f(0,0)$ can restore continuity.
!Even infinitely many straight lines can miss a narrowing ridge. Agreement on paths only suggests a candidate.
@A rendering algorithm can miss a steep feature if it samples only radial spokes. A curved approach can stay on top of the ridge.
~How can you prove $xy/\sqrt{x^2+y^2}\to0$?|Use $2|xy|\le x^2+y^2$. The magnitude is bounded by $r/2$, so $\delta=2\epsilon$ works.

#partial
What slope would you measure along just one coordinate?
A rectangular garden has area $A=xy$. If you make it one meter wider and keep the length $y$ fixed, the new strip has area $y$. If you lengthen it instead, the added area is $x$.
^Both answers are rates of change of the same function. What differs is which input you allow to move.
^$\frac{\partial A}{\partial x}=y\qquad\frac{\partial A}{\partial y}=x$
^On a surface you can picture this as cutting along one coordinate direction and measuring the slope of that slice. Keep the other variable as a symbol. You may want to change it in the next step.
f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}h
When you calculate $f_x$, keep $y$ fixed. For $x^2y^3$, hold the factor $y^3$ in place and differentiate the square. You get $2xy^3$.
A second derivative can ask how this slope changes when you vary the other input. Now hold $x$ still and differentiate $2xy^3$ in $y$ to get $6xy^2$.
In our notation, $f_{xy}=(f_x)_y$ means first $x$, then $y$. In fraction notation the same order reads from the inside outward.
$f_{xy}=\dfrac{\partial^2 f}{\partial y\,\partial x}$
When the second partial derivatives are continuous nearby, the mixed partials agree. Choose the shorter route if that condition holds.
At a point defined by a separate case, use the limit definition with its actual value. Both coordinate slopes can exist even when the function misbehaves along another direction. Check continuity and differentiability separately.
?Find $f_{xy}(1,0)$ for $f=x^2 e^{xy}+y^3$.
&Which terms change when $x$ moves and $y$ stays fixed?
>Hold $y$ fixed. The term $y^3$ is constant. In the product, $x^2$ contributes $2x$ and the exponential contributes $ye^{xy}$ because $xy$ has $x$ derivative $y$.
^$f_x=(2x+x^2y)e^{xy}$
&Which factors now change when you let $y$ move?
>Now hold $x$ fixed. The first factor contributes $x^2$ and the exponent contributes $x$. Both product-rule terms share the exponential.
^$f_{xy}=[x^2+x(2x+x^2y)]e^{xy}$
^Collecting gives $(3x^2+x^3y)e^{xy}$.
&Does the opposite order of differentiation give the same value at this point?
>At $(1,0)$ the result is $3$. Reversing the order starts with the shorter expression $f_y=x^3e^{xy}+3y^2$ and gives the same answer.
!Substituting the point before differentiating can erase terms whose values vanish while their derivatives survive.
@For monthly income depending on price and volume, the mixed derivative measures how the value of selling one more unit changes when you raise the price.
~For positive $x$, why are the two first partials of $x^y$ so different?|$f_x=yx^{y-1}$ uses a fixed power. $f_y=x^y\ln x$ differentiates an exponential with fixed base.

#linear
When is the tangent plane reliable?
Suppose a hillside rises three meters per meter east and falls one meter per meter north at your feet. If you take a small step east and another north, how much height should you expect to gain?
^For steps of $0.02$ east and $0.01$ north, the eastward contribution is $0.06$ and the northward contribution is $-0.01$. Together they predict a rise of $0.05$ meters.
^This is the idea behind a tangent plane. Use the slopes at a point you know well, add the two predicted changes and adjust the original height. For a differentiable function, the error divided by the step length tends to zero as the step shrinks.
L=f(a,b)+f_x(a,b)\Delta x+f_y(a,b)\Delta y
Pick a nearby base point $(a,b)$ where you know the function and its slopes. Write the signed changes as $\Delta x=x-a$ and $\Delta y=y-b$. A step to the left needs its negative sign.
Evaluate both slopes at the base. Multiply each by its corresponding step and add. The differential $dz=f_xdx+f_ydy$ predicts the change. Add the original height to predict the new value.
The tangent plane $z=L(x,y)$ has normal $(f_x,f_y,-1)$ evaluated at the base. Continuous first partials in a neighborhood guarantee differentiability. The exact change $\Delta z$ can still contain smaller effects omitted by the plane.
For errors bounded in magnitude by $h$ and $k$, the two changes could reinforce each other. The first-order worst-case estimate is $|f_x|h+|f_y|k$. Divide by $|f|$ for relative error when $f\ne0$.
?Estimate $\sqrt{(3.02)^2+(3.97)^2}$ without squaring either decimal.
&Which nearby point has an easy exact value and known slopes?
>Use $f(x,y)=\sqrt{x^2+y^2}$ at $(3,4)$, where $f=5$ and $(f_x,f_y)=(3/5,4/5)$.
&How much does each coordinate change contribute?
>Compare each coordinate with the base point. The first rises by $0.02$ and the second falls by $0.03$. The slopes weight these changes differently.
^$dz=(3/5)(0.02)+(4/5)(-0.03)$
^This gives $0.012-0.024=-0.012$. The distance should shrink slightly.
&Is the number you found the new value or just the change?
>Add the base value. The estimate is $4.988$. The exact distance is at least the projection onto the old unit direction, consistent with this lower estimate.
!A differential estimates a change. Add the original height when asked for the new value.
@A workshop uses measurement tolerances on length and width to estimate the worst plausible change in area before cutting.
~What term is missing when $f=xy$ is linearized?|Expand $(x+dx)(y+dy)$. The omitted product $dx\,dy$ is second order.

#chain
How many routes carry a change to the output?
A rectangle can grow wider and longer at the same time. If you watch only one side, you miss some of the area change. Let the width be $x(t)$ and the length be $y(t)$.
^Over a short time, one side adds a strip along the length and the other adds a strip along the width. The tiny corner where the changes meet contributes nothing to the limiting rate.
^$\dfrac{dA}{dt}=y\dfrac{dx}{dt}+x\dfrac{dy}{dt}$
^Each term follows one route from time to area. For any differentiable composition, multiply rates along a route and add the contributions of all routes. Include a direct dependence on time if the final formula also contains $t$ itself.
\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}\qquad \frac{\partial z}{\partial s}=f_x x_s+f_y y_s
List all the ways time can affect the output. If $z=f(x,y,t)$ and both $x$ and $y$ depend on time, there are three contributions. The last one measures the effect of time with both other inputs frozen.
$\dfrac{dz}{dt}=f_x\,x'+f_y\,y'+f_t$
Evaluate all partial derivatives at the same point. If there is more than one starting parameter, follow one parameter at a time and hold the others fixed.
For an equation $F(x,y,z)=0$, check that the given point satisfies it. Continuous first partials nearby and $F_z\ne0$ at that point let you treat $z$ locally as a function of $x,y$.
Hold $y$ fixed and differentiate the equation. You get $F_x+F_z z_x=0$ because the level stays constant. Isolate $z_x$. Then repeat for the other variable.
$z_x=-F_x/F_z\quad z_y=-F_y/F_z$
?Given $xz+y^2+z^2=7$ near $(1,2,1)$, find $dz/dt$ there if $x'=3,y'=-1$.
&Before differentiating, does the stated point satisfy the equation?
>Check the point. $1+4+1=6$, so it does not lie on the stated surface. A rate there is meaningless for level seven.
&Which level passes through the point, and can you solve locally for $z$ there?
>There is no rate on level seven at that point. To see how the method would work on the level through it, change the right side to six. Let $F=xz+y^2+z^2-6$.
^$(F_x,F_y,F_z)=(z,2y,x+2z)=(1,4,3)$
^Since $F_z$ is nonzero, this corrected equation lets us solve locally for $z$.
&What must the rate of $z$ be to keep that level fixed?
>Along level six the total rate of $F$ is zero. Substitute the known rates into $F_x\,x'+F_y\,y'+F_z\,z'=0$.
^$3-4+3z'=0\quad z'=1/3$
^This value belongs only to the corrected problem.
!Check membership before differentiating a constraint. The derivative discards the constant and can hide a wrong starting point.
@The temperature a moving cyclist experiences combines the field’s local change in time and the cyclist’s movement through warmer or cooler regions.
~For $z=x^2y$, $x=s+t,y=s-t$, what is $z_s$?|Both inner rates equal one. The result is $2xy+x^2=2(s+t)(s-t)+(s+t)^2$.

#gradient
Which way is steepest?
Stand on a hill where one meter east gives a local rise of three meters and one meter north gives a rise of four. Would walking straight north give the steepest ascent?
^Try a one-meter direction with east and north components $3/5$ and $4/5$. The predicted rate along it is
^$3(3/5)+4(4/5)=5$
^This beats either coordinate direction. The arrow $(3,4)$ collects the two partial derivatives. We call it the gradient. The slope in a unit direction is the dot product with that gradient, so aligning the two arrows gives the largest possible rate.
\nabla f=(f_x,f_y)\qquad D_u f=\nabla f\cdot u=\|\nabla f\|\cos\theta,\quad\|u\|=1
If you are given a destination, subtract your starting point. Divide this displacement by its length before taking the dot product. Otherwise a longer arrow would make the same hill appear steeper.
For a differentiable function with nonzero gradient, walking directly along the gradient gives the largest directional derivative, $\|\nabla f\|$. Reversing direction gives its negative.
Along a level curve the output stays constant, so the tangent direction has zero dot product with the gradient. That makes the gradient a normal, a vector perpendicular to the tangent.
At a regular point $P$ on $F(X)=c$, set $n=\nabla F(P)$. Use that same normal in two ways.
$\text{Tangent plane}\quad n\cdot(X-P)=0$
$\text{Normal line}\quad X=P+tn$
For a graph $z=f(x,y)$ take $F=f(x,y)-z$. A zero gradient gives no direction for a normal, so this construction needs a different approach there.
?Find the tangent plane to $x^2+2y^2+3z^2=6$ at $(1,1,1)$ and the directional derivative of its left side toward $(3,0,3)$.
&What normal do the partial derivatives give at the point?
>The point lies on level six. Its gradient is $(2,4,6)$.
&How do you construct the plane through the point with that normal?
>The gradient must be perpendicular to every displacement within the tangent plane. Subtract the point $(1,1,1)$ and take the dot product with $(2,4,6)$.
^$2(x-1)+4(y-1)+6(z-1)=0$
^Divide by two and gather the constants to obtain $x+2y+3z=6$.
&What is the unit vector toward the target, and how much of the gradient lies along it?
>Subtract the starting point from the target. The displacement is $(2,-1,2)$ with length three. Divide by three before taking the dot product.
^$D_{\hat u}F=\dfrac{2(2)+4(-1)+6(2)}3=4$
!A target point must be converted into a displacement first. Normalize the displacement for change per unit distance.
@A hiker who wants a constant altitude follows a contour. Turning a quarter turn faces locally uphill or downhill.
~What is the fastest descent direction for $f$ at a point with gradient $(3,-4)$?|Oppose the gradient and normalize to $(-3/5,4/5)$. The descent rate is $-5$.
`
