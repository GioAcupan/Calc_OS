export const extra = String.raw`
#area
Which variable lets you slice the region without switching boundaries?
Suppose one curve has height five and another has height two at the same horizontal position. The gap between them is three. Over a narrow width of $0.01$, that strip has area close to $0.03$.
^Add strips like these and you can measure an entire region. The problem is choosing a direction that makes the two ends easy to describe.
^Draw a vertical strip and follow its top and bottom across the region. If either end switches curves, try a horizontal strip instead. The crossings tell you where the strips begin, end or change their formula.
A=\int_a^b(\text{top}-\text{bottom})\,dx\qquad A=\int_c^d(\text{right}-\text{left})\,dy
Find the intersections first. For vertical strips, choose a test value of $x$ between crossings. Evaluate both heights there. The larger one goes first in the subtraction.
For horizontal strips, solve each boundary for $x$ in terms of $y$. Subtract the left coordinate from the right one. This often saves a split when a parabola opens sideways.
A slice can pass through two disjoint pieces. Add their lengths separately so you do not count the gap. Start a new integral wherever the boundary formulas change.
As a check, divide the area by the width of the base interval. This gives the average slice length, which must fall between the shortest and longest lengths.
?Find the area between $x=y^2$ and $x=2y+3$.
&Where do the curves meet, and which is farther right in between?
>The intersections satisfy $(y-3)(y+1)=0$. At $y=0$ the line lies to the right.
&What is the width at a general height $y$?
>Integrate horizontally to get $\int_{-1}^3(2y+3-y^2)dy$. Complete the square to see $4-(y-1)^2$.
&Where is the center of symmetry of that width?
>Put $u=y-1$. The endpoints $-1$ and $3$ move to $-2$ and $2$. Since $4-u^2$ is even, the two halves contribute equally.
^$2\left[4u-\dfrac{u^3}3\right]_0^2=2(8-8/3)=32/3$
^Divide by the vertical span of four to get an average width of $8/3$.
!Compare the curves inside each interval. Reversing their order gives negative signed area.
@The area between two traffic rate curves measures excess vehicles when one flow consistently exceeds the other.
~How would you integrate between $y=x$ and $y=x^3$ on $[-1,1]$?|Split at zero. Symmetry gives $2\int_0^1(x-x^3)dx=1/2$.

#volume
What does one slice become when it spins?
Cut a narrow strip out of a drawing and imagine spinning it around a vertical axis. What you see depends on which way you held the strip.
^A horizontal strip reaching the axis sweeps out a disk. Leave a gap between the strip and the axis and the disk has a hole, making a washer. Its area is the outer disk area minus the inner one.
^A vertical strip wraps around the axis like a paper label around a can. Unroll it and you get a rectangle whose width is the circumference and whose height is the strip height. Multiply by the thickness to estimate the volume of this shell.
V=\pi\int (R^2-r^2)\,ds\qquad V=2\pi\int \rho h\,d\rho
Draw the rotation axis before labeling a radius. Every radius measures a distance to this line. For example, when you spin around $x=3$, a point at $x=1$ has radius two.
For washers, let $s$ measure position along the axis. Find the farthest and nearest points of the slice. If the slice crosses the axis, there is no hole. Use inner radius zero and keep the larger distance for the outer radius.
For shells, measure the height of the strip at distance $\rho$ from the axis. If two strips on opposite sides sweep the same material, count the overlap only once.
Try a slice near an endpoint. If the region closes to a point, its contribution should shrink to zero.
?Revolve the region between $y=x^2$ and $y=2x$ about the vertical axis.
&Which radius and height describe a shell at $x$?
>The intersections are $x=0,2$. A vertical strip gives radius $x$ and height $2x-x^2$.
&What do you get when you add the shell volumes?
>Multiply the circumference $2\pi x$ by the height $2x-x^2$ and integrate over the possible radii.
^$2\pi\int_0^2 (2x^2-x^3)\,dx=2\pi\left[\dfrac{2x^3}3-\dfrac{x^4}4\right]_0^2$
^At the upper endpoint this gives $2\pi(16/3-4)=8\pi/3$. The lower endpoint contributes zero.
&Can you recover the same answer using horizontal strips?
>Check with horizontal washers. Outer radius is $\sqrt y$, inner radius $y/2$. Then $\pi\int_0^4(y-y^2/4)dy=8\pi/3$.
!The square belongs on each washer radius separately. A shell uses the first power of its radius.
@A potter can estimate clay volume by subtracting the empty interior disk from each outer section.
~How would the shell radius change for rotation about $x=-1$?|On this interval the radius becomes $x+1$. The shell height is unchanged.

#work
How much energy does a changing force transfer?
Push a box two meters with a steady force of five newtons in the direction of travel. You transfer ten joules of energy. But what if the push gets stronger as you go?
^Break the path into short steps. On each step the force is almost constant. Multiply the part of the force along the motion by the distance traveled, then add up those small contributions.
^An opposing force does negative work. For a slowly stretched spring, your hand does positive work as the spring pulls back. Measure extension from the resting length and keep distances in meters.
W=\int_a^b F(x)\,dx\qquad W_{\rm spring}=\int_a^b kx\,dx=\tfrac12k(b^2-a^2)
For a spring obeying Hooke’s law, doubling the extension doubles the force needed to hold it there. Divide a known force by the corresponding extension to find $k$.
Measure extension from the natural length. Convert centimeters to meters before multiplying by forces in newtons. A newton-meter of work is one joule.
For a tank of liquid, imagine lifting one horizontal slice. Its volume is cross-sectional area times thickness. Multiply by weight per unit volume to find its weight.
The slice must travel from its own height to the outlet. Multiply its weight by that distance, then integrate over the occupied heights. The bottom slices usually have farther to go.
?A spring takes $12$ N to hold at $0.04$ m extension. How much work stretches it from $0.02$ to $0.08$ m?
&How much force does the spring need per meter of extension?
>Find the spring constant $k=12/0.04=300$ N/m.
&Which force changes as you stretch it further?
>Use the extension $x$ in meters. At the start you supply $300(0.02)=6$ newtons. At the end you supply $300(0.08)=24$ newtons. The force changes throughout, so integrate $300x$ to get $150x^2$.
&Would average force times distance give the same work here?
>Subtract the endpoint values to get $150(0.08^2-0.02^2)=0.9$ joules. Since the force rises linearly, its average is $(6+24)/2=15$ newtons. Multiply by the extension change $0.06$ meters to check the answer.
!The work done by a restoring spring has the opposite sign to the work required to stretch it slowly.
@On a bicycle pump the handle can get harder to push as you move. The area under a force versus displacement plot measures energy transferred.
~How much work raises a uniform hanging rope of length $L$ and weight per unit length $w$ to the top?|A piece at depth $x$ rises $x$. The total is $\int_0^L wx\,dx=wL^2/2$.

#multiple
How do you turn a region into nested intervals?
Imagine a sheet whose density changes from place to place. You could cut it into tiny squares, multiply the density of each square by its area, and add their masses.
^It is easier to organize that sum one strip at a time. In a vertical strip, keep $x$ fixed and move through the allowed heights $y$. The inner integral adds the density along this strip. The outer integral moves from strip to strip.
^For a continuous function over a simple bounded region, this gives an iterated integral. Sometimes the same region is much easier to measure with horizontal strips. Sketch the edges before changing which variable you hold still.
\iint_D f\,dA=\int_a^b\int_{g(x)}^{h(x)} f(x,y)\,dy\,dx
A rectangle has the same lower and upper edges for every vertical strip, so all bounds are constant. A triangle can have a changing top. Follow the strip as you move it and write that height as a function of the outer variable.
To reverse the order, draw a perpendicular strip inside the same region. Read both endpoints again. Swapping differential symbols alone leaves the old bounds attached to the wrong variables.
For circles and sectors, write $x=r\cos\theta$ and $y=r\sin\theta$. At radius $r\ge0$, the arc width of a tiny wedge is $r\,d\theta$. Multiply by the radial thickness to get $dA=r\,dr\,d\theta$.
A triple integral adds one more coordinate. Describe the range of that coordinate over each point in the base, then sum over the base itself.
?Evaluate $\int_0^1\int_x^1 e^{y^2}\,dy\,dx$.
&Which points are inside the given bounds when you read them as inequalities?
>The inner primitive is awkward. Sketch $0\le x\le y\le1$. At fixed $y$, $x$ runs from zero to $y$.
&Which variable can you integrate while treating the exponential as a constant?
>At a fixed $y$, the exponential is constant as $x$ runs from zero to $y$. That strip has width $y$. Multiplying by the width gives exactly the extra factor we need.
^$\int_0^y e^{y^2}\,dx=ye^{y^2}$
&What factor does the width of the strip supply for substitution?
>Now substitute $u=y^2$ in the outer integral. The endpoints stay zero and one, while $y\,dy=du/2$.
^$\int_0^1 ye^{y^2}\,dy=\tfrac12\int_0^1 e^u\,du=\dfrac{e-1}2$
!Swapping the differential symbols alone changes the problem. Rebuild both sets of bounds from the region.
@A sheet with nonuniform density needs a double integral for mass. A solid with varying density needs three nested coordinates.
~How do you integrate $x^2+y^2$ over a disk of radius $R$ about the origin?|Polar coordinates give $2\pi\int_0^R r^3dr=\pi R^4/2$. The third factor of $r$ comes from the area element.
`
