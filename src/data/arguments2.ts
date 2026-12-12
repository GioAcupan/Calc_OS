export const arguments2 = String.raw`
#param|An equation loses the clock
Eliminating a parameter can recover a curve while discarding the direction and the number of traversals. The two paths $(\cos t,\sin t)$ and $(\cos 2t,\sin 2t)$ both lie on the unit circle. Over $0\le t\le2\pi$, one completes a lap and the other completes two.
\frac{d}{dx}=\frac{1}{x'(t)}\frac{d}{dt}\quad\frac{d^2y}{dx^2}=\frac{x'y''-y'x''}{(x')^3}
The second derivative formula follows by applying the operator on the left to $y'/x'$. This requires $x'\ne0$. For a vertical tangent with $y'\ne0$, try differentiating $x$ with respect to $y$ instead.
When both derivatives vanish, check the displacement from the point and the limiting velocity ratio. The path $(t^2,t^3)$ has a horizontal tangent at its cusp even though it momentarily stops. Distinct parameter values giving the same position may have two different tangents.
-A zero velocity vector rules out a tangent line at that point.
The parametrization $(t^3,2t^3)$ stops at zero yet stays on the line $y=2x$. The limiting secant slope is 2.

#length|Why a speed integral measures length
Join consecutive points on a smooth path by chords. The length of one chord is the norm of its displacement. Divide both component changes by the positive time step and then multiply by that step outside the square root.
\sqrt{(\Delta x)^2+(\Delta y)^2}=\sqrt{\left(\frac{\Delta x}{\Delta t}\right)^2+\left(\frac{\Delta y}{\Delta t}\right)^2}\,\Delta t
In the limit the polygonal sum becomes the integral of speed. The norm erases direction. Retracing a segment adds its length a second time, even if its signed horizontal change cancels. To measure a geometric curve once, choose a single traversal.
Surface area uses the same length element. A little arc at distance $r$ from the axis sweeps a narrow band with area close to $2\pi r\,ds$. The radius must be a nonnegative distance. About $y=3$, that distance is $|y-3|$.
+Reversing the orientation of a regular curve over the same parameter interval preserves its length.
The transformed velocity changes sign and the speed stays nonnegative. Reversing the bounds in the change of variables exactly compensates the reversed parameter.

#polar|A point has many addresses
A signed radius measures displacement along a ray. Travel a negative distance and you land on the opposite ray. Thus one description can be converted to another by a half-turn and a sign change. At the pole every angle gives the same point.
(r,\theta)\sim(r,\theta+2\pi k)\sim(-r,\theta+(2k+1)\pi)
For $r=2a\cos\theta$, multiply by $r$ and substitute $r^2=x^2+y^2$. Completing the square gives $(x-a)^2+y^2=a^2$. The pole belongs to the original curve at $\theta=\pi/2$, so the multiplication has introduced no extra point here.
To sketch a rose, tabulate consecutive zeros first, then a midpoint of each interval. Mark the direction of a negative radius before connecting. A complete table of angles can trace one petal more than once. Count distinct tips rather than simply counting zero crossings.
-If two polar equations have no equal radii at the same angle, their graphs cannot meet.
The graphs $r=1$ and $r=-1$ are the very same circle. Their parameters for a given point differ by a half-turn.

#polarcalc|Derive the sector rule and its boundary
A circular sector with angle $\Delta\theta$ in radians occupies the fraction $\Delta\theta/(2\pi)$ of a disk. Multiplying by $\pi r^2$ gives its area. Approximate a continuous polar curve by thin sectors, then take the limit as the angular widths shrink.
A=\frac12\int_\alpha^\beta R(\theta)^2\,d\theta\quad ds=\sqrt{r^2+(r')^2}\,d\theta
For the length formula, differentiate $x=r\cos\theta$ and $y=r\sin\theta$. The two cross terms cancel when the squares are added. Radial motion contributes $(r')^2$ and turning contributes $r^2$.
A negative radius still makes a positive sector area but the sector lies on the opposite side. When subtracting two curves, first ensure both radii describe the same physical ray. Sketch intersections, test a midpoint and split wherever the outer boundary changes.
+For a circle of radius $a>0$, the polar arc length formula gives the circumference over a full turn.
The radial derivative vanishes. The speed per radian is $a$, giving $2\pi a$. The result assumes one traversal.

#space|Complete a square without shifting the wrong way
For $Ax^2+Bx$, factor $A$ before completing the square. The shift is half the coefficient inside the bracket, and the correction must be multiplied by $A$. Do this independently in each coordinate before normalizing the right side.
Ax^2+Bx=A\left(x+\frac{B}{2A}\right)^2-\frac{B^2}{4A}
For example $4x^2-16x+y^2+6y=11$ becomes $4(x-2)^2+(y+3)^2=36$. The center is $(2,-3)$, the horizontal semiaxis is 3 and the vertical semiaxis is 6. The larger coefficient corresponds to the shorter radius.
In space an omitted coordinate is free. The same two-variable equation in three-dimensional coordinates therefore describes a cylinder. Intersecting that cylinder with a plane of constant height recovers the ellipse.
-The equation $x^2+y^2=9$ alone specifies a circle in three-dimensional space.
Every value of $z$ is allowed. The result is an infinite circular cylinder. Adding $z=0$ selects one circle.

#quadrics|Use three traces before naming the surface
Set each coordinate equal to a constant in turn. A single horizontal ellipse could belong to an ellipsoid, a cone, a paraboloid or a hyperboloid. Track how its radius changes with height. Does the trace shrink to a point, maintain a waist, or disappear for a whole interval?
x^2+y^2-z^2=1\quad\Longrightarrow\quad x^2+y^2=1+z^2
Horizontal circles exist at every height, with the smallest radius at zero. A vertical plane through the axis gives a hyperbola. This is a one-sheet hyperboloid. Replacing 1 by $-1$ forces $|z|\ge1$ and separates the surface into two sheets.
A lone coordinate of first degree often signals a paraboloid. In $z=x^2-y^2$, the two vertical coordinate planes have parabolas opening in opposite directions. At height zero the trace is a pair of lines, a useful clue to a saddle.
+The traces of $z=x^2+y^2$ at negative heights are empty.
Each square is nonnegative. At zero the trace is a single point and at positive height $h$ its radius is $\sqrt h$.

#revolve|Turn a profile into a surface equation
For a vertical axis through $(h,k)$ in the horizontal plane, every circle of rotation has radius equal to the distance from that axis. Write $\rho^2=(x-h)^2+(y-k)^2$. If the profile prescribes radius $R(z)$, substitute its square for $\rho^2$ and retain the original height interval.
(x-h)^2+(y-k)^2=R(z)^2
For a profile $x=z^2$ in the xz-plane rotating around the z-axis, each radius is $z^2$, so the surface equation is $x^2+y^2=z^4$. Rotating $z=x^2$ instead produces $z=x^2+y^2$ when the positive radial branch is used.
An equation describes a boundary. The solid inside a disk-shaped section uses an inequality, and its volume integrates $\pi R^2$ against height. For the lateral surface use circumference times profile arc length. The units distinguish the two.
-Squaring a radius formula always preserves the original set of permitted heights.
If $R(z)=1-z$ is prescribed as a nonnegative radius, then $z\le1$. Squaring the expression without retaining this condition creates extra circles for $z>1$.

#vectors|Why the components are direction cosines
Project the vector onto each positive coordinate axis. For a vector of length $L>0$ making angle $\alpha$ with the x-axis, its signed horizontal component is $L\cos\alpha$. Divide all three components by $L$ to recover the unique unit direction.
\widehat v=(\cos\alpha,\cos\beta,\cos\gamma)\quad \cos^2\alpha+\cos^2\beta+\cos^2\gamma=1
The angles are individually between zero and $\pi$. Their cosines can be negative even though their squares sum to one. Knowing only two angles leaves a sign choice for the missing direction unless the problem indicates an octant.
A vector equation can be read as a physical instruction. Normalize the requested direction, multiply it by the required distance, and only then add the initial position. Adding the unscaled direction vector directly is valid only when its length equals the requested travel.
+Two perpendicular direction angles of $90^\circ$ force the direction to be along the remaining coordinate axis.
The first two components are zero. Unit length forces the third component to be either 1 or $-1$.

#dot|See projection as the best approximation
Approximate a vector $u$ by a multiple $tv$ of a nonzero vector $v$. The squared error is a quadratic in $t$ with positive leading coefficient. Completing the square identifies exactly one minimizing multiple.
\|u-tv\|^2=\|v\|^2\left(t-\frac{u\cdot v}{\|v\|^2}\right)^2+\|u\|^2-\frac{(u\cdot v)^2}{\|v\|^2}
The final difference is the squared perpendicular distance. Since it cannot be negative, rearranging yields $|u\cdot v|\le\|u\|\|v\|$. Equality occurs when there is no residual, so the two vectors are linearly dependent.
Distinguish three quantities in a computation. The coefficient is $(u\cdot v)/\|v\|^2$. The signed length along $v$ is $(u\cdot v)/\|v\|$. The projected vector is the coefficient times $v$. Only the final quantity is a vector.
-Replacing a nonzero direction vector by twice itself doubles the vector projection onto it.
The coefficient is halved while the direction is doubled. Their product is unchanged, as the supporting line did not move.

#cross|Area from a determinant
A parallelogram with base vector $u$ has base length $\|u\|$. Only the component of $v$ perpendicular to $u$ contributes to its height. Squaring base times height and inserting the projection formula gives a useful identity.
\|u\times v\|^2=\|u\|^2\|v\|^2-(u\cdot v)^2
Use this as an independent check after computing components. The cross product must also have zero dot product with each input. A sign error in the middle component frequently fails that test. Reversing the order flips the entire normal while preserving area.
For a third vector $w$, the signed volume is $(u\times v)\cdot w$. Its magnitude is area times absolute height. If the determinant is zero, all three vectors lie in some plane through the origin, even if no pair is parallel.
-A zero scalar triple product implies that two of the three nonzero vectors must be parallel.
Take $(1,0,0)$, $(0,1,0)$ and $(1,1,0)$. They are coplanar, so the volume vanishes, yet no pair is parallel.

#lines|Solve an intersection without assuming one exists
Write both lines using independent parameters. Equality of the three coordinates gives three equations in two unknowns. Use two independent equations to find a candidate pair, then test the third. If it fails for nonparallel directions, the lines are skew.
P+tu=Q+sv\quad\Longrightarrow\quad (Q-P)\cdot(u\times v)=0
The determinant condition tests coplanarity. When $u\times v\ne0$, coplanarity guarantees intersection. When the cross product vanishes, test whether $Q-P$ is parallel to $u$ to distinguish coincident and distinct parallel lines.
A parameter is a label along a line. Setting $t=s$ imposes an extra constraint. That is meaningful when two moving particles share a clock and you are checking a collision, but a geometric intersection does not require simultaneous arrival.
+Two trajectories may cross at the same position yet never collide.
The paths $(t,0,0)$ and $(1,t,0)$ both contain $(1,0,0)$. The first arrives at time 1 and the second at time 0.

#planes|A signed residual is not yet a distance
For the plane $n\cdot X=d$, the residual at $P$ is $n\cdot P-d$. Multiplying the whole equation by a nonzero constant changes this residual without moving the plane. Divide by the normal length to measure signed distance in the original length units.
P_{\rm foot}=P-\frac{n\cdot P-d}{n\cdot n}\,n
Check the formula by taking its dot product with $n$. The residual cancels and the answer is $d$. The vector from the foot to $P$ is parallel to $n$, so the segment is perpendicular to the plane and has minimum possible length.
For two nonparallel planes their intersection line runs along the cross product of the two normals. To find a point, fix one coordinate and solve the resulting pair. If the chosen pair is singular, choose another coordinate whose direction component is nonzero.
-Multiplying a plane equation by $-2$ changes the ordinary point-to-plane distance.
The magnitude of the numerator doubles, and so does the length of the normal. The absolute distance is unchanged. The signed distance reverses orientation.

#motion|Separate speed from displacement
The derivative of position gives velocity. Its norm is speed. Integrating the vector first allows opposite directions to cancel, giving net displacement. Integrating its length accumulates every bit of motion, even a return trip.
\left\|\int_a^b v(t)\,dt\right\|\le\int_a^b\|v(t)\|\,dt
For a straight out-and-back journey the left side can be zero while the right side is large. Equality holds for travel along a fixed direction with no reversal. A pause contributes zero to both sides.
If initial data are specified at $t_0$, write $v(t)=v(t_0)+\int_{t_0}^t a(s)\,ds$ and then integrate that expression for position. Using the actual lower endpoint avoids treating the initial velocity as a constant at time zero.
+Under constant speed, a differentiable velocity is perpendicular to acceleration wherever acceleration is defined.
Differentiate $v\cdot v$ to get $2v\cdot a=0$. Uniform circular motion shows why a changing direction can give nonzero acceleration at constant speed.

#curvature|Factor acceleration into two causes
Write the velocity as $v=s'T$, where $T$ is a unit tangent and $s'$ is speed. Differentiate the product. Since $T\cdot T=1$, its derivative is perpendicular to $T$. This separates acceleration along the motion from acceleration that bends the path.
a=s''T+(s')^2\kappa N\quad \kappa=\left\|\frac{dT}{ds}\right\|
At regular points with nonzero curvature the unit normal $N$ points toward the turning direction. The cross product of velocity and acceleration removes the tangential term. Dividing its magnitude by speed cubed leaves the curvature.
A circle of radius $R$ turns through angle $d\theta$ during distance $R\,d\theta$, so $\kappa=1/R$. Doubling speed on the same circle quadruples normal acceleration without changing curvature. At a stall, the formula with speed in the denominator requires separate analysis.
-A straight path must have zero acceleration.
The motion $(t^2,0)$ for positive $t$ has constant acceleration $(2,0)$ along the path and zero curvature. Its speed changes even though the tangent direction does not.
`
