export const curves = String.raw`
#param
What information disappears when you eliminate time?
Imagine watching a dot go once around a circle. Now play the recording backward, then play it twice as fast. A photograph of the trace would look the same each time. Which equations could tell the recordings apart?
^Write down the position at each instant. With $x=\cos t$ and $y=\sin t$, the dot starts at $(1,0)$ and moves upward. Changing just $y$ to $-\sin t$ sends it downward. In both cases, squaring and adding gives $x^2+y^2=1$.
^The parameter $t$ keeps the information that the circle equation loses. Before eliminating it, mark the starting point, endpoints, intercepts and turning points. Draw arrows in order of increasing $t$.
\frac{dy}{dx}=\frac{y'}{x'}\qquad \frac{d^2y}{dx^2}=\frac{1}{x'}\frac{d}{dt}\left(\frac{y'}{x'}\right)
Start with velocity. If $x'\ne0$, divide the vertical change per second by the horizontal change per second. This gives the slope. Even if both coordinates decrease in time, their ratio is positive and the graph rises as $x$ increases.
To find the second derivative, differentiate the slope with respect to time. Divide by $x'$ again to express that change per horizontal unit.
At a regular point, zero vertical velocity gives a horizontal tangent. Zero horizontal velocity gives a vertical one. Use $y-y_0=m(x-x_0)$ for finite slope and $x=x_0$ for a vertical line.
If both components vanish, the ratio is inconclusive. Examine nearby slopes or the leading powers in the two displacements. If the point is visited twice, do that work separately at each time.
?Trace $x=t^2,y=t^3-3t$ and find the tangents where the curve crosses itself.
&When do two different times give the same point?
>If $t$ and $-t$ give the same $x$, their heights have opposite signs because $y=t(t^2-3)$. For the heights to match they must both be zero. The distinct times are $t=\pm\sqrt3$, giving the crossing $(3,0)$.
^To recover the trace, square $y$ and substitute $x=t^2$. The trace satisfies $y^2=x(x-3)^2$ for $x\ge0$.
&Which slope belongs to each visit to the crossing?
>Divide the two velocity components. At both crossing times the numerator is six. The denominator has opposite signs at the two visits.
^$\dfrac{dy}{dx}=\dfrac{3t^2-3}{2t}=\pm\sqrt3\quad(t=\pm\sqrt3)$
^Both tangents pass through $(3,0)$, so their equations are $y=\pm\sqrt3(x-3)$.
&How does the curve bend on either side of time zero?
>Differentiate the slope and divide by $2t$ to get $3(t^2+1)/(4t^3)$. Concavity changes between the negative and positive parameter branches. At $t=0$ the tangent is vertical.
!Dividing $y''$ by $x''$ ignores the changing horizontal speed. Apply the operator $(1/x')d/dt$ twice.
@A GPS trace can loop through one crossing in two directions. A list of occupied streets loses that distinction.
~What curve does $(\cos t,\sin t)$ trace on $0\le t\le4\pi$?|The unit circle twice counterclockwise. Eliminating $t$ hides the second lap.

#length
Which tiny piece are you adding up?
Imagine a tiny step along a ramp. It carries you three units horizontally and four vertically. Counting only the horizontal distance misses part of the trip. The step itself measures five.
^On a smooth curve, zoom in until a short piece looks straight. Its horizontal and vertical changes supply the two legs of the same right triangle.
^$ds=\sqrt{(dx)^2+(dy)^2}$
^If the point doubles back, its horizontal change becomes negative. The length stays positive. This is why an area calculation may use a signed $dx$, while a length calculation adds $ds$.
^Rotate the short piece around an axis and it sweeps a narrow band. Imagine cutting that band open. Its long side is the circumference at that radius and its short side follows the curve.
A=\int_a^b y(t)x'(t)\,dt\qquad L=\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt
For an area under a curve, think about the horizontal width. If the curve lies above the axis and goes left to right, $\int y\,dx$ gives ordinary area. Split at reversals or crossings. For a simple closed boundary traveled counterclockwise, use $-\oint y\,dx$.
For the distance along the path, use the length element instead. A graph $y=f(x)$ already uses $x$ as its parameter, giving
$L=\int\sqrt{1+(f'(x))^2}\,dx$
For a surface of revolution, measure the distance to the rotation axis. The radius is $|y|$ about the horizontal axis, $|x|$ about the vertical axis, and $|y-k|$ about $y=k$.
Multiply each length element by the circumference $2\pi r$. Count each patch once. End caps are separate flat regions, so include them only when the question calls for them.
?Rotate the first-quadrant arc $x=3\cos t,y=3\sin t$ for $0\le t\le\pi/2$ about the horizontal axis. Find the curved area.
&What speed do the derivatives of the two coordinates give?
>Differentiate each coordinate. The velocity $(-3\sin t,3\cos t)$ has a negative horizontal component inside the interval. The arc moves left, yet speed stays positive.
^$\sqrt{9\sin^2t+9\cos^2t}=3$
&Which coordinate measures distance from the rotation axis?
>The point is at height $3\sin t$ above the horizontal axis. Its circle has circumference $6\pi\sin t$. Multiply by the thin arc length $ds=3\,dt$ to get $18\pi\sin t\,dt$.
&What fraction of a sphere should the integral recover?
>The sine integral is $[-\cos t]_0^{\pi/2}=1$, giving area $18\pi$. Spinning this quarter-circle about the horizontal axis produces a hemisphere. Half the sphere area $4\pi(3)^2$ agrees. The original arc has length $3\pi/2$.
!Area under a graph, length of a wire and area of a spun surface use different differentials. Write the units beside each setup.
@A machinist can estimate paint from the rotating profile of a bowl. The same curve gives the length of wire needed to trace its rim-to-base profile.
~What changes when you run the path backward?|Signed $\int y\,dx$ changes sign. Length and swept surface area are unchanged.

#polar
Can a negative distance locate a point?
Stand at the origin facing east. Walk two units forward, then return and face west. To reach the same point this time, walk two units backward.
^Polar coordinates keep both parts of those instructions. The angle $\theta$ tells you where to face. The signed radius $r$ tells you how far to step and whether you move forward or backward.
^Both $(2,0)$ and $(-2,\pi)$ in polar coordinates put you two units east of the origin.
^The distance from the origin is $|r|$. At $r=0$, every angle leads to the origin, also called the pole. To find the two Cartesian coordinates, take the horizontal and vertical components of the step.
x=r\cos\theta,\quad y=r\sin\theta,\quad r^2=x^2+y^2,\quad (r,\theta)\sim(-r,\theta+\pi)
When converting a point to polar form, start with $r\ge0$ and use both coordinate signs to pick the quadrant. A fixed angle gives a whole line if you also allow negative radii.
To sketch a curve, mark the angles where $r=0$. Check a radius between successive zeros and follow the direction of increasing angle. Use symmetry to predict the next piece, then test it.
A constant $r=c>0$ gives a circle centered at the pole. For $a\ne0$, the equation $r=2a\cos\theta$ gives a circle centered at $(a,0)$ of radius $|a|$. Sine shifts the center vertically instead.
For $r=a+b\cos\theta$ with $a,b>0$, compare $a$ with $b$. Equality gives a cardioid. If $a<b$, the radius becomes negative near $\pi$ and draws an inner loop.
For a rose $r=a\cos(n\theta)$ with $a\ne0$ and positive integer $n$, odd $n$ gives $n$ petals and even $n$ gives $2n$. Replacing cosine with sine rotates the pattern.
?Sketch $r=4\sin\theta$ and decide how far to sweep.
&Which square reveals the center after multiplying by the radius?
>Multiply $r=4\sin\theta$ by $r$. Since $r^2=x^2+y^2$ and $r\sin\theta=y$, we get $x^2+y^2=4y$. Move the linear term left and add four to both sides.
^$x^2+(y-2)^2=4$
^This circle has center $(0,2)$ and radius two.
&Where does the point go in the first half-turn?
>At zero the radius vanishes. At $\pi/2$ the radius is four, so the point is $(0,4)$. At $\pi$ the radius vanishes again. The horizontal coordinate changes sign halfway through, so you return on the other side.
&Will the second half-turn cover any new ground?
>For $\pi<\theta<2\pi$ the negative radius replicates the first lap. Use $[0,\pi]$ for one trace.
!Two polar graphs can meet at the pole at different angles. Equal-radius equations alone can miss intersections.
@A rotating range sensor produces angle and distance pairs. Mapping its scan to a floor plan is exactly polar conversion.
~Why does $r=3\sec\theta$ describe a line?|Multiply by $\cos\theta$ to get $x=3$. The directions where secant is undefined are parallel to the line.

#polarcalc
Why is the radius squared for area but differentiated for length?
Imagine two pizza slices with the same angle, one cut from a pizza twice as wide. Its outer edge is twice as long. Its area is four times as large. That difference explains the powers of the radius in polar measurements.
^An angle of $\Delta\theta$ radians represents the fraction $\Delta\theta/(2\pi)$ of a disk. Multiply that fraction by the area $\pi r^2$ to get the area of the sector.
^$\Delta A=\tfrac12r^2\Delta\theta$
^For a changing radius, this gives a local estimate on each thin wedge. To measure the curve itself, the endpoint also moves inward or outward. Combine this radial motion $dr$ with the perpendicular motion $r\,d\theta$ by the Pythagorean theorem.
A=\tfrac12\int_\alpha^\beta r^2d\theta\qquad ds=\sqrt{r^2+(r')^2}\,d\theta
To find a slope, treat the angle as your parameter. Differentiate $x=r\cos\theta$ and $y=r\sin\theta$ separately, then divide the vertical rate by the horizontal one when it is nonzero.
$\dfrac{dy}{dx}=\dfrac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}$
If $r=0$ and $r'\ne0$, the tangent follows the ray through the pole. For rotation about the horizontal axis, use the radius $|r\sin\theta|$. For the vertical axis, use $|r\cos\theta|$. In either case integrate circumference times $ds$.
For area between curves, draw a single ray. Label the outer and inner distances on that same ray $R$ and $r$, both nonnegative. Subtract the two sector areas before integrating.
$A=\tfrac12\int(R^2-r^2)\,d\theta$
Split at a crossing, a zero or a change of roles. For a region common to two disks, stop at the first boundary you reach. Check that your interval sweeps each piece only once.
?Find the area inside $r=2\cos\theta$ but outside $r=1$.
&Which angles put the outer curve at least one unit from the pole?
>The circle projects to the right. Set $2\cos\theta=1$, giving $\theta=\pm\pi/3$ around the positive horizontal axis.
&How does symmetry shorten the integral for the area between the two radii?
>At angle $\theta$ the outer radius is $2\cos\theta$ and the inner radius is one. Subtract their squared radii. The upper and lower halves match, so doubling the upper half cancels the sector factor $1/2$.
^$A=\int_0^{\pi/3}(4\cos^2\theta-1)\,d\theta$
&Which double-angle identity lets you integrate the remaining square?
>Replace $\cos^2\theta$ by $(1+\cos(2\theta))/2$. The integrand simplifies to $1+2\cos(2\theta)$.
^$[\theta+\sin(2\theta)]_0^{\pi/3}=\dfrac\pi3+\dfrac{\sqrt3}2$
^This is smaller than the area $\pi$ of the whole outer disk.
!The area between two radii depends on the difference of squares. Squaring their difference loses the inner circumference.
@An irrigation arm that changes reach during its sweep covers area at a rate proportional to the square of its reach.
~What is the speed factor for $r=a(1+\cos\theta)$ with $a>0$?|$\sqrt{r^2+(r')^2}=a\sqrt{2+2\cos\theta}=2a|\cos(\theta/2)|$. Keep the absolute value across $\pi$.

#space
How do you recognize a curve that has been moved?
Slice a ball a little above its center. You see a smaller disk. Move the cut higher and its radius shrinks again. Knowing how far the cut lies from the center tells you exactly how much radius is left.
^For a ball of radius five, make the cut three units above its center. The radius of the disk is the other leg of a right triangle.
^$\rho^2+3^2=5^2\qquad \rho=4$
^Holding one coordinate fixed gives a plane parallel to the other two axes. Before taking a slice, find the true center. Completing the square reveals how far the given plane is from it.
d(P,Q)=\sqrt{(\Delta x)^2+(\Delta y)^2+(\Delta z)^2}\qquad (x-h)^2+(y-k)^2+(z-l)^2=R^2
Move the origin to $(h,k)$ by writing $X=x-h$ and $Y=y-k$. This takes the shift out of the algebra. Now you can read the shape from the signs and powers.
An ellipse $X^2/a^2+Y^2/b^2=1$ reaches distances $a,b>0$ along the two axes. When $a>b$, the foci lie at $X=\pm\sqrt{a^2-b^2}$ and $Y=0$.
Change the plus to a minus and the curve becomes a hyperbola. It opens along the axis of the positive square. Far from the center the two squared terms almost balance, giving the asymptotes $Y=\pm bX/a$.
If just one coordinate is squared, try $Y^2=4pX$ with $p\ne0$. This parabola has vertex $(h,k)$, focus $(h+p,k)$ and directrix $x=h-p$. Swap roles for a vertical axis.
For a sphere, compare the distance of the slicing plane from its center with the sphere radius. A smaller distance gives a circle, equality gives one point, and a larger distance misses entirely.
?Slice $x^2+y^2+z^2-4x+6y-12=0$ at $z=3$.
&Which constants turn the $x$ and $y$ terms into perfect squares?
>Half the coefficient of $x$ is $-2$ and half the coefficient of $y$ is $3$. Their squares are four and nine. Add those amounts to both sides after moving the constant to the right.
^$(x-2)^2+(y+3)^2+z^2=12+4+9$
&What center and radius does the new equation describe?
>Read the center $(2,-3,0)$ and radius $5$. The slice is three units from the center.
&How much squared radius remains after fixing $z=3$?
>Substitute $z=3$. The trace $(x-2)^2+(y+3)^2=16$ is a circle of radius $4$ in the plane $z=3$.
!The denominator of a standard ellipse is a squared semiaxis. The right side of a sphere equation is a squared radius.
@A scan through a spherical fruit looks smaller near either end. Its apparent radius follows the same slice equation.
~What lies at equal distance from $(0,0,2)$ and $(0,0,-2)$?|Equate the squared distances. All but the linear terms cancel, leaving $z=0$, the entire horizontal plane.

#quadrics
What would parallel slices look like?
Imagine trying to distinguish an upright cylinder from a sphere using one horizontal cut through the middle. Both can give exactly the same circle. A second cut higher up would tell you more.
^For the sphere $x^2+y^2+z^2=9$, a slice at $z=2$ gives $x^2+y^2=5$. For the cylinder $x^2+y^2=9$, the slice is still the original circle. The equation put no restriction on $z$.
^This is how to read a quadric, a surface given by a second-degree equation. Locate the center or vertex if there is one. Then simplify the coefficients and see what changes when you freeze one coordinate at a time.
\frac{x^2}{a^2}+\frac{y^2}{b^2}\pm\frac{z^2}{c^2}=1
For three squared terms with a nonzero constant, complete the squares and divide so the right side equals one. Then count the positive and negative signs.
Three positive terms give an ellipsoid. Two positive terms and one negative give a connected hyperboloid of one sheet. Its narrowest section is perpendicular to the axis of the negative term.
One positive and two negative terms give two sheets. To see why, the positive term alone must be at least one. That keeps the surface away from the middle plane.
If two positive squares minus one square equal zero, shrinking the slices to the origin gives a double cone.
A linear coordinate changes the picture. The graph $z=x^2/a^2+y^2/b^2$ is an elliptic paraboloid. Replacing the plus by a minus makes the two vertical parabolas open in opposite directions, giving a hyperbolic paraboloid.
A missing coordinate is free. For example, $y=x^2$ extends along $z$ to form a parabolic cylinder. Mixed products may require a rotation of the axes.
?Identify $4x^2+4y^2-z^2=16$ and describe the traces.
&Which coefficient has the opposite sign after dividing by sixteen?
>Normalize to $x^2/4+y^2/4-z^2/16=1$. The negative axis is $z$.
&How does the radius of a horizontal trace change as you leave zero?
>At $z=k$, move the negative term to the right and multiply by four.
^$x^2+y^2=4+k^2/4$
^The radius is smallest at $k=0$, where it equals two. Moving up or down makes the circle larger. No height is missing.
&Does a vertical cut agree with the surface you pictured?
>At $y=0$ there is a hyperbola. A continuous family of circles with a nonzero waist identifies a one-sheet hyperboloid.
!Count signs after putting a positive constant on the right. Changing the sign of that constant can change the number of sheets.
@Cooling towers often have a narrow middle and flaring ends. Horizontal traces distinguish that shape from a cone with a sharp tip.
~What changes if the right side becomes $-16$?|Then $z^2/16-x^2/4-y^2/4=1$. Heights with $|z|<4$ disappear. The surface has two sheets.

#revolve
Which coordinate stays fixed during a rotation?
Hold a pencil upright and spin a bead around it on a horizontal loop. The bead keeps its height. Its horizontal coordinates change, but the distance to the pencil stays the same.
^For a spin around the $z$-axis, that distance comes from a right triangle in the horizontal plane. A point originally three units from the axis can reach every point on the circle below at its original height.
^$x^2+y^2=3^2$
^To spin an entire profile, repeat this reasoning at each height. Each point of the profile produces a circle, possibly just a point on the axis. Two different distances at the same height can produce two circles.
\text{About }z:\ x^2+y^2=R(z)^2\qquad \text{About }x:\ y^2+z^2=R(x)^2
Take a profile $z=f(x)$ with $x\ge0$ in the $xz$ plane. After it spins around the $z$-axis, use the current distance to that axis in place of the old $x$.
$z=f\!\left(\sqrt{x^2+y^2}\right)$
If the axis passes through $(h,k)$ and remains parallel to the $z$-axis, measure from that point instead. The squared distance is $(x-h)^2+(y-k)^2$.
To follow a point through a turn, write the profile as $(R(t),0,H(t))$. Keep the height and let $u$ run from zero up to one full turn.
$\mathbf r(t,u)=(R(t)\cos u,R(t)\sin u,H(t))$
A small change in $u$ moves the point by about $|R|\,du$ around its circle. A step along the profile has length $\sqrt{(R')^2+(H')^2}\,dt$. Multiply these perpendicular lengths for the area element. Count each patch once.
?Spin the circle $(x-3)^2+z^2=1$ in the $xz$ plane about $z$.
&How far can a point of the original profile be from the axis?
>The center of the profile is three units from the axis and its radius is one. Its $x$ coordinates therefore range from two to four. After rotation, the distance to the axis is $\rho=\sqrt{x^2+y^2}$.
&Which two radii appear at height zero after rotation?
>Replace the profile coordinate to obtain $(\rho-3)^2+z^2=1$. At $z=0$ the radii are $2$ and $4$, leaving a hole.
&How would you measure the area of the resulting surface?
>Trace the profile with $R=3+\cos t$ and $H=\sin t$. Its speed is $\sqrt{\sin^2t+\cos^2t}=1$. Every small piece sweeps out a band around the axis.
^$S=2\pi\int_0^{2\pi}(3+\cos t)\,dt$
^The cosine adds zero over the full turn. The surface is a torus of area $2\pi\cdot6\pi=12\pi^2$.
!Preserve the parameter range. Squaring a profile can add another branch and rotating both halves of a symmetric profile can count the same surface twice.
@A lathe tool traces a two-dimensional path while the material turns. The finished spindle encodes the tool’s distance from its axis.
~Which surface comes from revolving $z=x^2$ about $z$?|$z=x^2+y^2$, a circular paraboloid. Revolving only the half with $x\ge0$ suffices.
`
