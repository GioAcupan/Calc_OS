export const vectors = String.raw`
#vectors
What changes when the starting point moves?
A point locates a place. A vector describes a displacement. Slide the same arrow anywhere without changing it. To go from $P$ to $Q$ subtract the starting coordinates from the ending coordinates, in that order.
\mathbf v=\langle a,b,c\rangle=a\mathbf i+b\mathbf j+c\mathbf k\quad \|\mathbf v\|=\sqrt{a^2+b^2+c^2}\quad \hat v=\frac{\mathbf v}{\|\mathbf v\|}
The symbols $\mathbf i,\mathbf j,\mathbf k$ denote unit steps along the positive axes. Add displacements componentwise, the same as placing arrows head to tail. Multiplication by $s$ scales length by $|s|$ and reverses direction if $s<0$. Drop the third coordinate to work in the plane.
For a nonzero vector, its unit components are the cosines of its angles with the positive axes. Hence $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$. An obtuse angle corresponds to a negative component.
?Travel from $P=(2,-1,1)$ toward $Q=(-1,3,13)$ for only five units. Where do you land?
>The displacement is $\langle-3,4,12\rangle$. Its magnitude is $\sqrt{9+16+144}=13$.
>Normalize before scaling. The five-unit step is $\tfrac5{13}\langle-3,4,12\rangle$.
>Add the step to $P$. The endpoint is $(11/13,7/13,73/13)$. Its distance to $Q$ is eight.
!The zero vector has no unit direction. Dividing by its magnitude is undefined.
@In navigation a waypoint is a point while the correction needed to reach it is a vector. Wind adds another displacement.
~How do you divide a segment in a 2 to 1 ratio from $P$?|Move two thirds of the displacement from $P$, giving $P+\tfrac23(Q-P)$.

#dot
How much of a vector points along a chosen axis?
The dot product measures alignment. Multiply corresponding components and add. The result is a scalar. Geometrically it is the product of lengths times the cosine of the included angle.
u\cdot v=\|u\|\|v\|\cos\theta\qquad \operatorname{proj}_v u=\frac{u\cdot v}{v\cdot v}v
For nonzero $u,v$, zero dot product means perpendicular and a negative value means an obtuse angle. The signed scalar component of $u$ along $v$ is $u\cdot v/\|v\|$. Multiply by $v/\|v\|$ to make the projection vector. Subtracting it from $u$ leaves a perpendicular residual.
The estimate $|u\cdot v|\le\|u\|\|v\|$ is Cauchy–Schwarz. It follows from $|\cos\theta|\le1$. Equality requires parallel directions for nonzero vectors, which makes it a shortcut for maximizing linear functions on spheres.
?Resolve $u=\langle3,4,1\rangle$ into parts parallel and perpendicular to $v=\langle1,2,2\rangle$.
>Compute $u\cdot v=13$ and $v\cdot v=9$. The signed component is $13/3$.
>The parallel vector is $(13/9)\langle1,2,2\rangle$. Subtract it to obtain $\langle14,10,-17\rangle/9$.
>Check by dotting with $v$. The residual gives $(14+20-34)/9=0$.
!The scalar component has a single length in the denominator. The vector coefficient uses the length squared.
@A force applied to a cart at an angle contributes only its component along the displacement to the work.
~Which vector of length five maximizes $u\cdot v$ for fixed nonzero $v$?|Choose $u=5v/\|v\|$. The maximum is $5\|v\|$.

#cross
Can an area have a direction?
In three dimensions two arrows span a parallelogram. Their cross product is perpendicular to its plane, with length equal to the area. Curl your right hand from the first vector toward the second through the smaller angle. Your thumb gives the positive normal.
u\times v=\begin{pmatrix}u_2v_3-u_3v_2\\u_3v_1-u_1v_3\\u_1v_2-u_2v_1\end{pmatrix}
The cyclic order $1,2,3$ helps avoid a middle sign slip. Swapping inputs negates the vector. Parallel inputs give zero because $\|u\times v\|=\|u\|\|v\|\sin\theta$. A triangle uses half the parallelogram area. The volume of a box spanned by three vectors is $|(u\times v)\cdot w|$.
For a normal through three points, first subtract a common base point from the other two. If their cross product vanishes the points do not determine a unique plane.
?Find the triangle area for $A=(1,0,0), B=(2,1,0), C=(1,1,2)$.
>Use $B-A=\langle1,1,0\rangle$ and $C-A=\langle0,1,2\rangle$.
>Cross them to get $\langle2,-2,1\rangle$. Both dot products with the original sides vanish.
>Magnitude $3$ is the parallelogram area. The triangle has area $3/2$.
!Do not normalize a cross product before measuring its area. You would erase the quantity you need.
@A 3D renderer computes a normal from each pair of triangle edges to determine how light strikes that face.
~How can you test whether four points lie in a plane?|Use three displacements from one point. Their scalar triple product must be zero, since the spanned volume vanishes.

#lines
Where can a point go if only its distance along one direction changes?
Pick an anchor $P$ and a nonzero direction $v$. Every point of the line is the anchor plus a multiple of $v$. Changing the scale of $v$ changes how quickly the parameter traverses the line.
\mathbf r(t)=P+tv\qquad \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}
The symmetric form eliminates $t$ when $v=(a,b,c)$ has no zero component. Replace a zero component by a fixed coordinate equation. The segment from $P$ to $Q$ uses $v=Q-P$ and $0\le t\le1$.
Two parallel directions indicate parallel or coincident lines. Otherwise solve for independent parameters $t,s$ by equating coordinates. Verify the third equation. Failure means skew lines. The perpendicular distance of $Q$ to a line is $\|(Q-P)\times v\|/\|v\|$ by the base-times-height rule.
?Do $(1+t,2t,3)$ and $(2s,2,1+s)$ meet?
>Matching the second coordinates gives $t=1$. Matching the first then gives $s=1$.
>The third coordinates are $3$ and $2$. The candidate fails.
>The directions $(1,2,0)$ and $(2,0,1)$ are not multiples. The lines are skew.
!Using the same parameter for both lines tests a simultaneous collision. A geometric intersection may occur at different times.
@A street and an elevated railway cross on a map. Their heights decide whether the paths actually meet in space.
~What direction is common to two intersecting nonparallel planes?|The cross product of their normals is perpendicular to both normals, so it points along the intersection.

#planes
What one condition keeps every point on the same flat surface?
A plane through $P$ with nonzero normal $n$ contains precisely those points whose displacement from $P$ has zero component along $n$. Two nonparallel in-plane directions $u,v$ also give $P+su+tv$, with normal $u\times v$.
n\cdot(X-P)=0\quad Ax+By+Cz=D\quad d=\frac{|Ax_0+By_0+Cz_0-D|}{\sqrt{A^2+B^2+C^2}}
Read $n=(A,B,C)$ from the scalar equation. For three points use the cross product of two edge vectors. To intersect with a line substitute its parameter equations. A zero dot between the line direction and the normal means the line lies in or is parallel to the plane. Test the anchor.
The acute angle between planes comes from the absolute dot of their unit normals. For the closest point to $Q$ on a plane, subtract $((n\cdot Q-D)/\|n\|^2)n$ from $Q$. This removes the signed perpendicular displacement.
?Find the plane through $(1,0,0),(0,2,0),(0,0,3)$ and its distance from the origin.
>Subtract the first point to obtain $(-1,2,0)$ and $(-1,0,3)$.
>Cross to get $n=(6,3,2)$. Substitute the first point to find $D=6$, so $6x+3y+2z=6$.
>The normal has length $7$. At the origin the residual has magnitude $6$, giving distance $6/7$.
!An equation scaled by a nonzero constant represents the same plane. Divide by the normal length when measuring distance.
@A camera’s clipping plane classifies objects by the sign of their dot-product residual before drawing a frame.
~How can a line be perpendicular to a plane?|Its direction must be parallel to the plane normal.

#motion
Can speed stay constant while velocity changes?
A vector function $\mathbf r(t)$ packages one scalar function per coordinate. Its domain is their common domain. Take limits, derivatives and integrals component by component. The derivative is tangent to the path at regular points and describes both direction and rate of motion.
v=\mathbf r',\qquad a=v',\qquad \text{speed}=\|v\|,\qquad \mathbf r(t)=\mathbf r(t_0)+\int_{t_0}^t v(u)\,du
Differentiate a dot product by the product rule. In particular $(v\cdot v)'=2v\cdot a$, so constant speed implies velocity and acceleration are orthogonal. For a cross product keep the order in both terms. Integrating acceleration requires an initial velocity and integrating velocity requires an initial position.
Displacement is the final position minus the initial position. Distance integrates the speed. A path can have zero net displacement after considerable travel.
?A drone follows $\mathbf r(t)=(3\cos2t,3\sin2t,4t)$. Find its distance and displacement over $0\le t\le\pi$.
>Differentiate to get $v=(-6\sin2t,6\cos2t,4)$. Speed is $\sqrt{36+16}=2\sqrt{13}$.
>The drone completes one turn in time $\pi$, traveling $2\pi\sqrt{13}$. Horizontal displacements cancel, leaving $(0,0,4\pi)$.
>Acceleration $(-12\cos2t,-12\sin2t,0)$ points inward. Its dot with velocity is zero as predicted.
!Taking the length after integrating velocity gives the magnitude of net displacement. Integrate the length for distance.
@On a circular running track, a pacer can turn continuously without changing the reading on a speedometer.
~If a trajectory stays on a sphere centered at zero, how are $\mathbf r$ and $v$ related?|Differentiate $\mathbf r\cdot\mathbf r=R^2$ to obtain $\mathbf r\cdot v=0$. The motion is tangent to the sphere.

#curvature
How sharp is a bend independently of speed?
Curvature measures the amount the unit tangent turns per unit length. Using distance $s$ as your parameter removes the influence of how fast the curve is traversed. Assume nonzero speed throughout the interval.
T=\frac v{\|v\|},\quad s(t)=\int_{t_0}^t\|v(u)\|du,\quad \kappa=\left\|\frac{dT}{ds}\right\|=\frac{\|v\times a\|}{\|v\|^3}
Invert the increasing function $s(t)$ and compose $\mathbf r(t(s))$ for an arc-length parametrization. Then speed is one. When $T'\ne0$, the principal normal is $N=T'/\|T'\|$ and $a=a_T T+a_N N$. Compute $a_T=(v\cdot a)/\|v\|$ and $a_N=\|v\times a\|/\|v\|=\kappa\|v\|^2$.
For a graph $y=f(x)$ use $\kappa=|f''|/(1+(f')^2)^{3/2}$. At positive curvature the best fitting circle has radius $1/\kappa$. A straight line has zero curvature, even with variable speed.
?Reparametrize $(3\cos t,3\sin t,4t)$ from zero and find its curvature.
>Velocity $(-3\sin t,3\cos t,4)$ has length $5$. Thus $s=5t$ and the new path is $(3\cos(s/5),3\sin(s/5),4s/5)$.
>The acceleration $(-3\cos t,-3\sin t,0)$ is perpendicular to velocity and has length $3$. Therefore $a_T=0,a_N=3$.
>Divide the normal acceleration by speed squared to get $\kappa=3/25$. The vertical component makes this bend gentler than the horizontal circle.
!The cross product formula has speed cubed for curvature but speed to the first power for normal acceleration.
@On the same bend a vehicle moving twice as fast needs four times the normal acceleration. The road’s curvature stays fixed.
~What is the curvature of a circle of radius $R$?|One turn changes tangent angle by $2\pi$ over length $2\pi R$. By symmetry the rate is constant, $1/R$.
`
