export const multi = String.raw`
#fields
How can a flat map carry a third coordinate?
A scalar field assigns a number to each allowed point. The graph of $z=f(x,y)$ is a surface in space. A level curve collects inputs with a chosen output $c$. Think of lowering a horizontal plane through the graph and projecting the intersection back to the ground.
L_c=\{(x,y):f(x,y)=c\}\qquad S_c=\{(x,y,z):F(x,y,z)=c\}
Build a domain by intersecting restrictions. A square root requires its radicand to be nonnegative, a denominator cannot vanish, a logarithm needs a positive argument, and inverse sine requires an input in $[-1,1]$. Test a point in each candidate region and mark whether the boundary belongs.
A trace freezes an input coordinate or a graph height. For $f=x^2+4y^2$ the vertical traces at fixed $y$ are parabolas. Positive level curves are ellipses and the zero level is a point. For three inputs a single regular level is typically a surface.
?Find the domain and level curves of $f(x,y)=\ln(9-x^2-4y^2)$.
>The log requires $x^2+4y^2<9$. The boundary ellipse, with semiaxes $3,3/2$, is excluded.
>Set $f=c$ and exponentiate. The level equation is $x^2+4y^2=9-e^c$.
>Ellipses occur for $c<\ln9$, a single point at $c=\ln9$ and nothing higher. The range is $(-\infty,\ln9]$.
!The boundary of the input domain is not automatically a level curve. The function may be undefined there.
@A weather map joins locations with matching air pressure. Tighter spacing between successive contours means a faster spatial change.
~Can level curves of different values cross?|No. A function can return only one output at a given input. Different branches of the same level can meet.

#paths
How many paths prove a limit?
The limit $L$ at a point means every allowed approach gives values arbitrarily close to $L$ once the distance is sufficiently small. More precisely, each tolerance $\epsilon>0$ requires one $\delta>0$ that works simultaneously for all points satisfying the distance condition below.
0<\|(x,y)-(a,b)\|<\delta\qquad\implies |f(x,y)-L|<\epsilon
Continuity requires that limit to equal the defined value. Try substitution first. To disprove a limit, find two routes with distinct answers. Begin with axes and $y=mx$. When powers differ in a denominator, balance them to find a better path.
To prove a limit, bound the error by a function of distance alone that tends to zero. Put $x=r\cos t,y=r\sin t$ about the origin. A bound independent of angle is crucial. For example $|x^2y/(x^2+y^2)|\le |y|\le r$, so the limit is zero with $\delta=\epsilon$.
?Does $f(x,y)=x^2y/(x^4+y^2)$ have a limit at the origin?
>Along $y=0$ the value is zero. Along $y=mx$ for fixed $m\ne0$ the expression becomes $mx/(x^2+m^2)$, also tending to zero.
>Balance $x^4$ with $y^2$ by setting $y=x^2$. Now numerator and denominator are $x^4$ and $2x^4$.
>This path gives $1/2$. Two different limits disprove existence. No choice of $f(0,0)$ can restore continuity.
!Even infinitely many straight lines can miss a narrowing ridge. Agreement on paths only suggests a candidate.
@A rendering algorithm can miss a steep feature if it samples only radial spokes. A curved approach can stay on top of the ridge.
~How can you prove $xy/\sqrt{x^2+y^2}\to0$?|Use $2|xy|\le x^2+y^2$. The magnitude is bounded by $r/2$, so $\delta=2\epsilon$ works.

#partial
What slope would you measure along just one coordinate?
Slice a surface by fixing all but one variable. The slope of that slice is a partial derivative. The coordinate held fixed remains a symbol and can act as a coefficient, exponent or offset.
f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}h
Compute $f_x$ with $y$ fixed and $f_y$ with $x$ fixed. Differentiate again to measure a change in slope. The convention $f_{xy}=(f_x)_y=\partial^2 f/(\partial y\,\partial x)$ means first $x$, then $y$. For functions with continuous second partials nearby, mixed partials agree. Pick the easier order when that hypothesis holds.
At a point defined by a separate case, use the limit definition with that case included. Partial derivatives at a point alone do not imply continuity or a good tangent plane. Both coordinate slices may miss a bad direction.
?Find $f_{xy}(1,0)$ for $f=x^2 e^{xy}+y^3$.
>Differentiate with respect to $x$ using the product rule. $f_x=(2x+x^2y)e^{xy}$.
>Now $y$ varies. The exponential contributes a factor $x$, so $f_{xy}=(3x^2+x^3y)e^{xy}$.
>At $(1,0)$ the result is $3$. Reversing the order starts with the shorter expression $f_y=x^3e^{xy}+3y^2$ and gives the same answer.
!Substituting the point before differentiating can erase terms whose values vanish while their derivatives survive.
@For monthly income depending on price and volume, the mixed derivative measures how the value of selling one more unit changes when you raise the price.
~For positive $x$, why are the two first partials of $x^y$ so different?|$f_x=yx^{y-1}$ uses a fixed power. $f_y=x^y\ln x$ differentiates an exponential with fixed base.

#linear
When is the tangent plane reliable?
Zoom in on a differentiable surface. Its best linear approximation combines the contributions of two independent horizontal steps. Differentiability means the leftover error divided by the length of the step tends to zero.
L=f(a,b)+f_x(a,b)\Delta x+f_y(a,b)\Delta y
Write $\Delta x=x-a$ and $\Delta y=y-b$. Continuous first partials in a neighborhood guarantee differentiability. For $z=f(x,y)$ the tangent plane is $z=L(x,y)$, with normal $(f_x,f_y,-1)$ evaluated at the base. Write $dz=f_xdx+f_ydy$ for the predicted change. The exact change $\Delta z$ also contains higher order effects.
If the magnitudes of independent measurement errors are bounded by $h,k$, the first-order worst-case estimate is $|f_x|h+|f_y|k$. Divide by $|f|$ for relative error when $f\ne0$. Use a nearby base where the function and derivatives are easy.
?Estimate $\sqrt{(3.02)^2+(3.97)^2}$ without squaring either decimal.
>Use $f(x,y)=\sqrt{x^2+y^2}$ at $(3,4)$, where $f=5$ and $(f_x,f_y)=(3/5,4/5)$.
>The changes are $0.02,-0.03$. The differential is $(3/5)(0.02)+(4/5)(-0.03)=-0.012$.
>Add the base value. The estimate is $4.988$. The exact distance is at least the projection onto the old unit direction, consistent with this lower estimate.
!A differential estimates a change. Add the original height when asked for the new value.
@A workshop uses measurement tolerances on length and width to estimate the worst plausible change in area before cutting.
~What term is missing when $f=xy$ is linearized?|Expand $(x+dx)(y+dy)$. The omitted product $dx\,dy$ is second order.

#chain
How many routes carry a change to the output?
Draw one arrow from each input to every quantity it affects directly. For a chosen starting variable multiply derivatives along each path and add across paths. Include direct dependence even if a variable also arrives indirectly.
\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}\qquad \frac{\partial z}{\partial s}=f_x x_s+f_y y_s
If $z=f(x,y,t)$ with $x,y$ depending on $t$, add $f_t$ to the first expression. Substitute the actual $x,y$ values into the partials. For several input parameters keep the other parameters fixed while following one.
An equation $F(x,y,z)=0$ can locally define a smooth $z(x,y)$ if $F$ has continuous first partials nearby and $F_z\ne0$ at the point. Differentiate the zero to obtain $F_x+F_z z_x=0$. Thus $z_x=-F_x/F_z$ and $z_y=-F_y/F_z$.
?Given $xz+y^2+z^2=7$ near $(1,2,1)$, find $dz/dt$ there if $x'=3,y'=-1$.
>Check the point. $1+4+1=6$, so it does not lie on the stated surface. A rate there is meaningless for level seven.
>Repair the question by using level six. For $F=xz+y^2+z^2-6$ we get $(F_x,F_y,F_z)=(1,4,3)$, so $F_z\ne0$.
>Along the corrected level $0=1(3)+4(-1)+3z'$. Thus $z'=1/3$. A missing minus sign reverses the prediction.
!Check membership before differentiating a constraint. The derivative discards the constant and can hide a wrong starting point.
@The temperature a moving cyclist experiences combines the field’s local change in time and the cyclist’s movement through warmer or cooler regions.
~For $z=x^2y$, $x=s+t,y=s-t$, what is $z_s$?|Both inner rates equal one. The result is $2xy+x^2=2(s+t)(s-t)+(s+t)^2$.

#gradient
Which way is steepest?
Collect the partial derivatives into the gradient. The chain rule along a unit-speed straight path says that the slope in a chosen direction is the projection of this gradient onto that direction.
\nabla f=(f_x,f_y)\qquad D_u f=\nabla f\cdot u=\|\nabla f\|\cos\theta,\quad\|u\|=1
For a differentiable field the largest directional derivative is $\|\nabla f\|$, attained along the gradient when it is nonzero. The smallest is its negative. A tangent to a regular level curve is perpendicular to the gradient because the output stays constant along that curve.
For a regular level surface $F(X)=c$ at $P$ take $n=\nabla F(P)\ne0$. The tangent plane is $n\cdot(X-P)=0$ and the normal line is $X=P+tn$. For a graph use $F=f(x,y)-z$. At a zero gradient these formulas do not select a unique normal.
?Find the tangent plane to $x^2+2y^2+3z^2=6$ at $(1,1,1)$ and the directional derivative of its left side toward $(3,0,3)$.
>The point lies on level six. Its gradient is $(2,4,6)$.
>Use $2(x-1)+4(y-1)+6(z-1)=0$, which reduces to $x+2y+3z=6$.
>The direction toward the target is $(2,-1,2)/3$. Its dot with the gradient is $(4-4+12)/3=4$.
!A target point must be converted into a displacement first. Normalize the displacement for change per unit distance.
@A hiker who wants a constant altitude follows a contour. Turning a quarter turn faces locally uphill or downhill.
~What is the fastest descent direction for $f$ at a point with gradient $(3,-4)$?|Oppose the gradient and normalize to $(-3/5,4/5)$. The descent rate is $-5$.
`
