export const applications = String.raw`
#frame
What would a camera riding a space curve see?
Imagine a camera fixed to a cart on a twisting track. To describe where it points, start with the direction the cart is traveling. Then ask which way the track is turning.
^The unit tangent $T$ points forward. The principal normal $N$ follows the change in that forward direction. Their cross product $B$ is the binormal, perpendicular to the plane of the turn.
^These three perpendicular unit vectors form a moving frame, also called the moving trihedral. At a regular point with positive curvature, velocity $v$ points along $T$ and acceleration $a$ contains a component along $N$. Crossing $v$ with $a$ removes any acceleration along the track.
T=\frac{v}{\|v\|}\qquad B=\frac{v\times a}{\|v\times a\|}\qquad N=B\times T
Write velocity as speed times direction, $v=s'T$, with $s'>0$. The product rule separates acceleration into two pieces.
$a=s''T+s'T'$
The first piece is parallel to velocity. Crossing it with velocity gives zero. This leaves $v\times a=(s')^2T\times T'$.
Since $T$ has constant length, its derivative is perpendicular to it. Where that derivative is nonzero, its direction is $N$. Normalizing the cross product therefore gives $B=T\times N$.
At a stall there may be no velocity direction. At zero curvature there is no direction of turning from this formula. Check both before constructing the frame.
?Find the osculating plane of $r(t)=(2\cos t,2\sin t,t)$ at $t=0$.
&Which point, velocity and acceleration do you get at time zero?
>The point is $(2,0,0)$. Differentiate once and twice to get $v=(0,2,1)$ and $a=(-2,0,0)$ at that time.
&Which direction is perpendicular to the plane of the turn?
>The cross product is $(0,-2,4)$, so $B=(0,-1,2)/\sqrt5$. The corresponding tangent is $(0,2,1)/\sqrt5$. Crossing $B$ with $T$ gives $N=(-1,0,0)$.
&How do you use that normal and the original point to write the plane?
>A normal vector can be scaled without changing the plane. Use $(0,-1,2)$ as the normal and subtract the given point from a general point.
^$(0,-1,2)\cdot(x-2,y,z)=0$
^The plane is $-y+2z=0$. Both velocity and acceleration have zero dot product with this normal, which checks the plane of the turn.
!Reversing the cross product reverses the binormal. A plane equation can hide that error because either normal sign describes the same plane.
@On a curved rail, the tangent points along the track and the principal normal points toward the center of the local bend. A camera mount can use the binormal as its third axis.
~Can the rectifying and osculating planes coincide at positive curvature?|No. Their normals $N$ and $B$ are perpendicular, so those planes are perpendicular too.

#slices
How do you measure a solid that never turns?
Imagine two loaves with exactly the same footprint on a table. Cut both at the same place. One slice is square and the other is triangular. Their bottom edges can match even though their areas differ.
^That is why the base of a solid gives only part of the information you need. At each $x$, find the length across the base, then ask which dimension of the slice that length represents. A side and a diagonal lead to different areas.
^Once you have the area $A(x)$, a thin slice of thickness $\Delta x$ contributes about $A(x)\Delta x$ to the volume. Adding those contributions and shrinking the widths gives the integral for an integrable cross-sectional area.
V=\int_a^b A(x)\,dx\qquad w(x)=y_{\rm top}-y_{\rm bottom}
A plane perpendicular to the horizontal axis freezes $x$. In the base, measure the vertical segment between the boundary curves. Call its length $w$.
For a square of side $w$, use $w^2$. For a semicircle of diameter $w$, first halve the width to get the radius. Half a disk of that radius has area $\pi w^2/8$.
For an equilateral triangle of side $w$, the altitude is $\sqrt3w/2$, so half the base times the altitude gives $\sqrt3w^2/4$.
A right isosceles triangle needs one more decision. If $w$ is a leg, the area is $w^2/2$. If $w$ is the hypotenuse, the two equal legs each have length $w/\sqrt2$. Now the area is $w^2/4$.
All of these areas scale with the square of the width. Doubling every dimension gives four times the area and twice the thickness, so the volume grows by a factor of eight.
?A solid has base $x^2+y^2\le9$. Slices perpendicular to the x-axis are right isosceles triangles whose hypotenuses lie in the base. Find its volume.
&How long is the full chord of the circular base at position $x$?
>At fixed $x$, the endpoints have heights $\pm\sqrt{9-x^2}$. The full chord is $2\sqrt{9-x^2}$.
&How does the hypotenuse of a right isosceles triangle determine its area?
>Let $w$ be the full chord. Each leg of the right triangle has length $w/\sqrt2$, so its area is half the product of the two legs.
^$A(x)=\dfrac{w^2}4=\dfrac{4(9-x^2)}4=9-x^2$
^At the center the area is nine. At both tips it vanishes.
&Which symmetry saves half the integration?
>Use symmetry and integrate $2\int_0^3(9-x^2)\,dx=36$. Choosing the chord as a leg would have doubled the answer.
!A radius, diameter, side and diagonal have different roles. Label the given segment on the section itself before choosing an area formula.
@A scanner produces parallel images of a solid. Adding measured areas times the spacing estimates volume even if no axis of symmetry exists.
~If square sections use the same chord as a diagonal, how do their areas compare to the example?|A square of diagonal $w$ has area $w^2/2$. Each section has twice the example’s area, so the volume doubles.

#average
Where does a changing rate equal its average?
Imagine leveling a pile of sand in a long, narrow tray. The peaks fill the valleys. The new surface is flat, and the amount of sand stays the same.
^On a graph, imagine replacing the changing height by a rectangle of the same signed area over the same interval. The height of the rectangle must be the area divided by the width. This is the average value of the function.
^Where does the original graph reach that height? A continuous function on a closed interval of positive length must reach it somewhere, since the average lies between its smallest and largest values. There may be several such points.
f_{\rm avg}=\frac{1}{b-a}\int_a^b f(x)\,dx\qquad f(c)=f_{\rm avg}
Call the smallest and largest values $m$ and $M$. Integrate the inequality $m\le f(x)\le M$ over the interval. The bounds become rectangles of heights $m$ and $M$.
Divide by the interval width. The average lies between the two heights. Continuity fills in every value in between. For a constant function every input works. For a strictly monotone continuous function only one input works.
What if continuity fails? A step function that takes only zero on one half and one on the other averages to one half. It never takes that value.
For motion, average velocity is displacement divided by elapsed time. To average the speed, integrate the absolute value of velocity first so that opposite journeys both count.
?Find all points where $f(x)=x^2-1$ equals its average on $[-2,2]$.
&How does even symmetry simplify the signed area?
>Both sides of zero contribute equally. Use the antiderivative $x^3/3-x$ on the right half and double the result.
^$2\int_0^2(x^2-1)\,dx=2(8/3-2)=4/3$
&What constant height would preserve that area over the entire interval?
>Divide by the width four. The average height is $1/3$. This lies between the minimum $-1$ and maximum $3$.
&At which inputs does the graph actually reach that height?
>Solve $x^2-1=1/3$. Both $\pm2/\sqrt3$ lie inside the interval. The midpoint itself gives the minimum.
!Averaging just the two endpoint heights works for a linear function. A bowed graph may spend almost all its time below that estimate.
@An electricity meter records total energy. Divide it by elapsed time to get average power. A continuous demand curve must meet that level at some instant.
~What does the integral average of $F'$ measure if $F'$ is continuous?|The fundamental theorem turns it into $(F(b)-F(a))/(b-a)$, the secant slope. This connects the integral and differential mean value theorems.
`
