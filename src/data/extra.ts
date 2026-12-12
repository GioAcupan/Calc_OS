export const extra = String.raw`
#area
Which variable lets you slice the region without switching boundaries?
A region between graphs is a stack of thin rectangles. Draw one rectangle. Its length is the difference between the enclosing curves at that coordinate. Its width is the differential. Solve for intersections before choosing limits.
A=\int_a^b(\text{top}-\text{bottom})\,dx\qquad A=\int_c^d(\text{right}-\text{left})\,dy
Each expression assumes the region has a single interval along the chosen slices. Split when the boundary changes or a slice separates into pieces. A sideways parabola often favors horizontal strips. The average slice height is area divided by the width of the base interval.
?Find the area between $x=y^2$ and $x=2y+3$.
>The intersections satisfy $(y-3)(y+1)=0$. At $y=0$ the line lies to the right.
>Integrate horizontally to get $\int_{-1}^3(2y+3-y^2)dy$. Complete the square to see $4-(y-1)^2$.
>By symmetry this equals $2\int_0^2(4-u^2)du=32/3$. The average width is $8/3$.
!Compare the curves inside each interval. Reversing their order gives negative signed area.
@The area between two traffic rate curves measures excess vehicles when one flow consistently exceeds the other.
~How would you integrate between $y=x$ and $y=x^3$ on $[-1,1]$?|Split at zero. Symmetry gives $2\int_0^1(x-x^3)dx=1/2$.

#volume
What does one slice become when it spins?
A strip perpendicular to the rotation axis sweeps a disk or washer. A parallel strip sweeps a thin cylindrical shell. Decide which gives simpler boundaries by sketching one of each.
V=\pi\int (R^2-r^2)\,ds\qquad V=2\pi\int \rho h\,d\rho
Measure all radii as distances from the rotation axis. For washers use the coordinate along the axis as $s$. If a slice crosses the axis the inner radius is zero and the larger distance sets the outer radius. For shells use the radial coordinate and avoid counting overlapping shells twice.
?Revolve the region between $y=x^2$ and $y=2x$ about the vertical axis.
>The intersections are $x=0,2$. A vertical strip gives radius $x$ and height $2x-x^2$.
>Compute $2\pi\int_0^2(2x^2-x^3)dx=2\pi(16/3-4)=8\pi/3$.
>Check with horizontal washers. Outer radius is $\sqrt y$, inner radius $y/2$. Then $\pi\int_0^4(y-y^2/4)dy=8\pi/3$.
!The square belongs on each washer radius separately. A shell uses the first power of its radius.
@A potter can estimate clay volume by subtracting the empty interior disk from each outer section.
~How would the shell radius change for rotation about $x=-1$?|On this interval the radius becomes $x+1$. The shell height is unchanged.

#work
How much energy does a changing force transfer?
For a small displacement the force is nearly constant. Multiply its component along the path by the displacement and add. A force opposing the motion contributes negative work.
W=\int_a^b F(x)\,dx\qquad W_{\rm spring}=\int_a^b kx\,dx=\tfrac12k(b^2-a^2)
For a Hooke spring use extension from natural length. Convert centimeters to meters before computing newton-meters, also called joules. For lifting liquid use a horizontal slice with weight density times slice area times thickness. Multiply by the distance each slice travels to the outlet.
?A spring takes $12$ N to hold at $0.04$ m extension. How much work stretches it from $0.02$ to $0.08$ m?
>Find the spring constant $k=12/0.04=300$ N/m.
>The externally applied force during slow stretching is $300x$. Its integral is $150x^2$.
>Evaluate $150(0.08^2-0.02^2)=0.9$ J. Average force $15$ N times distance $0.06$ m agrees.
!The work done by a restoring spring has the opposite sign to the work required to stretch it slowly.
@On a bicycle pump the handle can get harder to push as you move. The area under a force versus displacement plot measures energy transferred.
~How much work raises a uniform hanging rope of length $L$ and weight per unit length $w$ to the top?|A piece at depth $x$ rises $x$. The total is $\int_0^L wx\,dx=wL^2/2$.

#multiple
How do you turn a region into nested intervals?
A double integral accumulates quantity per unit area. Fix the outer variable and let the inner one run along a single slice. Then add those slice totals. For a continuous integrand on a simple bounded region this gives an iterated integral.
\iint_D f\,dA=\int_a^b\int_{g(x)}^{h(x)} f(x,y)\,dy\,dx
For a rectangle the bounds are constants. For curved regions draw the endpoints of a moving slice. To switch order redraw with perpendicular slices. In polar coordinates use $x=r\cos\theta,y=r\sin\theta$ and $dA=r\,dr\,d\theta$ for $r\ge0$, because arc width grows with radius. A triple integral repeats the procedure with one more coordinate.
?Evaluate $\int_0^1\int_x^1 e^{y^2}\,dy\,dx$.
>The inner primitive is awkward. Sketch $0\le x\le y\le1$. At fixed $y$, $x$ runs from zero to $y$.
>Change order to $\int_0^1\int_0^y e^{y^2}\,dx\,dy$. The integrand is now constant for the inner step.
>The remaining integral $\int_0^1 ye^{y^2}\,dy$ yields $(e-1)/2$ by substitution.
!Swapping the differential symbols alone changes the problem. Rebuild both sets of bounds from the region.
@A sheet with nonuniform density needs a double integral for mass. A solid with varying density needs three nested coordinates.
~How do you integrate $x^2+y^2$ over a disk of radius $R$ about the origin?|Polar coordinates give $2\pi\int_0^R r^3dr=\pi R^4/2$. The third factor of $r$ comes from the area element.
`
