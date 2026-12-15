export const applications = String.raw`
#frame
What would a camera riding a space curve see?
A point moving through space carries a natural set of axes. The unit tangent $T$ points forward. The principal normal $N$ points toward the turn. Their cross product $B$, the binormal, completes a right-handed frame. Together they are the moving trihedral. At a regular point where curvature is positive, use velocity $v$ and acceleration $a$ directly.
T=\frac{v}{\|v\|}\qquad B=\frac{v\times a}{\|v\times a\|}\qquad N=B\times T
Why does this shortcut work? Write $v=s'T$ with speed $s'>0$. Differentiating gives $a=s''T+s'T'$. Crossing with velocity kills the parallel term, leaving $(s')^2T\times T'$. Normalizing gives $T\times N$ because the derivative of a unit vector is perpendicular to it. At a stall or a point with zero curvature these formulas cannot assign a full frame.
The frame determines three planes through the current position $P$. The normal plane is perpendicular to $T$. The osculating plane contains $T,N$ and uses $B$ as its normal. The rectifying plane contains $T,B$ and uses $N$ as its normal. In each case insert the missing axis into $n\cdot(X-P)=0$.
?Find the osculating plane of $r(t)=(2\cos t,2\sin t,t)$ at $t=0$.
>The point is $(2,0,0)$. Differentiate once and twice to get $v=(0,2,1)$ and $a=(-2,0,0)$ at that time.
>The cross product is $(0,-2,4)$, so $B=(0,-1,2)/\sqrt5$. The corresponding tangent is $(0,2,1)/\sqrt5$. Crossing $B$ with $T$ gives $N=(-1,0,0)$.
>Use the unscaled normal $(0,-1,2)$ through the point. The plane is $-y+2z=0$. Both $v$ and $a$ are perpendicular to its normal, a useful check.
!Reversing the cross product reverses the binormal. A plane equation can hide that error because either normal sign describes the same plane.
@On a curved rail, the tangent points along the track and the principal normal points toward the center of the local bend. A camera mount can use the binormal as its third axis.
~Can the rectifying and osculating planes coincide at positive curvature?|No. Their normals $N$ and $B$ are perpendicular, so those planes are perpendicular too.

#slices
How do you measure a solid that never turns?
Picture a stack of thin tiles whose shape is specified in advance. A slice at coordinate $x$ has area $A(x)$. Over a narrow width $\Delta x$ its volume is approximately $A(x)\Delta x$. Summing and refining the partition yields the volume whenever the cross-sectional area is integrable.
V=\int_a^b A(x)\,dx\qquad w(x)=y_{\rm top}-y_{\rm bottom}
Read the direction before sketching. A plane perpendicular to the x-axis freezes $x$, so the base gives a vertical segment of length $w$. Translate that segment into the dimension the geometry actually uses. A square of side $w$ has area $w^2$. A semicircle of diameter $w$ has area $\pi w^2/8$. An equilateral triangle of side $w$ has altitude $\sqrt3w/2$, so its area is $\sqrt3w^2/4$.
An isosceles right triangle is ambiguous until you locate the given side. If $w$ is a leg, the area is $w^2/2$. If it is the hypotenuse, each leg is $w/\sqrt2$, cutting the area in half. In all these cases area scales quadratically with the base chord. A uniform doubling of every dimension multiplies the volume by eight.
?A solid has base $x^2+y^2\le9$. Slices perpendicular to the x-axis are right isosceles triangles whose hypotenuses lie in the base. Find its volume.
>At fixed $x$, the endpoints have heights $\pm\sqrt{9-x^2}$. The full chord is $2\sqrt{9-x^2}$.
>Square the chord and divide by four to obtain $A(x)=9-x^2$. At the center the area is nine. At both tips it vanishes.
>Use symmetry and integrate $2\int_0^3(9-x^2)\,dx=36$. Choosing the chord as a leg would have doubled the answer.
!A radius, diameter, side and diagonal have different roles. Label the given segment on the section itself before choosing an area formula.
@A scanner produces parallel images of a solid. Adding measured areas times the spacing estimates volume even if no axis of symmetry exists.
~If square sections use the same chord as a diagonal, how do their areas compare to the example?|A square of diagonal $w$ has area $w^2/2$. Each section has twice the example’s area, so the volume doubles.

#average
Where does a changing rate equal its average?
A constant height over the same interval must be the signed area divided by the width. That height is the integral average. For a continuous function on a closed interval of positive length, the mean value theorem for integrals guarantees at least one point where the function actually takes that value.
f_{\rm avg}=\frac{1}{b-a}\int_a^b f(x)\,dx\qquad f(c)=f_{\rm avg}
To see why, call the minimum $m$ and the maximum $M$. Integrate $m\le f(x)\le M$ over the interval and divide by its width. Now the average lies between two values attained by the function, and continuity fills every intermediate height. A constant function has infinitely many witnesses. A strictly monotone continuous function has exactly one.
The integral average can exist even when no input realizes it. A step function taking only zero on the first half and one on the second half has average one half. It never takes that value. This explains the role of continuity in the guarantee. For velocity the average is displacement divided by elapsed time. For average speed, integrate the absolute value of velocity instead.
?Find all points where $f(x)=x^2-1$ equals its average on $[-2,2]$.
>Even symmetry gives signed area $2\int_0^2(x^2-1)\,dx=4/3$.
>Divide by the width four. The average height is $1/3$. This lies between the minimum $-1$ and maximum $3$.
>Solve $x^2-1=1/3$. Both $\pm2/\sqrt3$ lie inside the interval. The midpoint itself gives the minimum.
!Averaging just the two endpoint heights works for a linear function. A bowed graph may spend almost all its time below that estimate.
@An electricity meter records total energy. Divide it by elapsed time to get average power. A continuous demand curve must meet that level at some instant.
~What does the integral average of $F'$ measure if $F'$ is continuous?|The fundamental theorem turns it into $(F(b)-F(a))/(b-a)$, the secant slope. This connects the integral and differential mean value theorems.
`
