export const vectors = String.raw`
#vectors
What changes when the starting point moves?
Start at $(1,2)$ and walk three blocks east, then one north. You end at $(4,3)$. Repeat the walk from $(10,5)$ and you end at $(13,6)$. The endpoints differ, but the instructions are identical.
^A vector records those instructions. Subtracting the start from the finish removes the choice of starting point.
^$\langle4-1,3-2\rangle=\langle13-10,6-5\rangle=\langle3,1\rangle$
^In space, add one more component for the vertical change. If you want to walk only partway, keep the direction and scale the length. To control the distance exactly, make the arrow one unit long first.
\mathbf v=\langle a,b,c\rangle=a\mathbf i+b\mathbf j+c\mathbf k\quad \|\mathbf v\|=\sqrt{a^2+b^2+c^2}\quad \hat v=\frac{\mathbf v}{\|\mathbf v\|}
Read $\mathbf i,\mathbf j,\mathbf k$ as one-unit moves along the positive coordinate axes. To combine two walks, place the second arrow at the end of the first. Add their corresponding components. In the plane, leave out the third component.
Multiplication by $s$ scales the length by $|s|$. A negative sign also turns the arrow around. This is why dividing by a positive length changes only the size.
For a nonzero vector, divide each component by its length. Each ratio is the cosine of the angle with the corresponding positive axis. A negative component means that angle is obtuse.
The resulting arrow has length one. Squaring its three components and adding gives a useful check.
$\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$
?Travel from $P=(2,-1,1)$ toward $Q=(-1,3,13)$ for only five units. Where do you land?
&Which subtraction gives the direction from $P$ toward $Q$?
>The displacement is $\langle-3,4,12\rangle$. Its magnitude is $\sqrt{9+16+144}=13$.
&How much of the full trip is five units?
>Normalize before scaling. The five-unit step is $\tfrac5{13}\langle-3,4,12\rangle$.
&What must you add to the displacement to get the final point?
>Add the step to $P=(2,-1,1)$ one coordinate at a time.
^$\left(2-\dfrac{15}{13},-1+\dfrac{20}{13},1+\dfrac{60}{13}\right)$
^This gives $(11/13,7/13,73/13)$. The full trip was thirteen units, so eight units remain.
!The zero vector has no unit direction. Dividing by its magnitude is undefined.
@In navigation a waypoint is a point while the correction needed to reach it is a vector. Wind adds another displacement.
~How do you divide a segment in a 2 to 1 ratio from $P$?|Move two thirds of the displacement from $P$, giving $P+\tfrac23(Q-P)$.

#dot
How much of a vector points along a chosen axis?
Imagine shining a light straight down on a tilted arrow. Its shadow along the floor is shorter than the arrow itself. If the arrow points straight up, its shadow shrinks to zero.
^For an arrow of length five at an angle of $60^\circ$ to a chosen direction, the signed length along that direction is $5\cos(60^\circ)=5/2$. Turn past a right angle and the result becomes negative.
^The dot product with a unit vector gives exactly this signed length. A longer second vector multiplies that length by its own magnitude. In coordinates you can compute the same scalar by multiplying corresponding entries and adding.
u\cdot v=\|u\|\|v\|\cos\theta\qquad \operatorname{proj}_v u=\frac{u\cdot v}{v\cdot v}v
For nonzero vectors $u,v$, the sign of the dot product tells you about the angle. A zero result means a right angle. A negative result means an obtuse angle.
To measure the signed length of $u$ along $v$, remove the extra scale from $v$ by dividing by its length. You get $(u\cdot v)/\|v\|$.
To turn this number back into an arrow, multiply by the unit direction $v/\|v\|$. Subtract the resulting projection from $u$. What remains points across $v$, so its dot product with $v$ should be zero.
Since $|\cos\theta|\le1$, the absolute dot product cannot exceed the product of the lengths. This is the Cauchy–Schwarz inequality. For nonzero vectors equality occurs when the directions are parallel or opposite, a shortcut for finding extremes on spheres.
?Resolve $u=\langle3,4,1\rangle$ into parts parallel and perpendicular to $v=\langle1,2,2\rangle$.
&How much of the first vector points along the second?
>Multiply corresponding coordinates and add. Here $u\cdot v=3+8+2=13$. Also $v\cdot v=1+4+4=9$, so $v$ has length three. Dividing by that length gives a signed component of $13/3$.
&Which multiple of $v$ do you subtract from $u$?
>Multiply the signed length by the unit vector $v/3$. The two factors of three give a denominator of nine. Subtract this parallel part from $u$ to find the perpendicular part.
^$u_{\parallel}=\dfrac{13}{9}\langle1,2,2\rangle$
^$u_{\perp}=\dfrac19\langle27-13,36-26,9-26\rangle$
&How can a dot product confirm the leftover part is perpendicular?
>Check by dotting with $v$. The residual gives $(14+20-34)/9=0$.
!The scalar component has a single length in the denominator. The vector coefficient uses the length squared.
@A force applied to a cart at an angle contributes only its component along the displacement to the work.
~Which vector of length five maximizes $u\cdot v$ for fixed nonzero $v$?|Choose $u=5v/\|v\|$. The maximum is $5\|v\|$.

#cross
Can an area have a direction?
Take two sticks that share one end. Hold the first still and swing the second toward it. The parallelogram they span gets flatter. When they point in the same direction its area vanishes.
^If the sticks have lengths three and four, the base is three and the perpendicular height is $4\sin\theta$. That gives area $12\sin\theta$. At a right angle you get the full twelve.
^In space we also need a way to record which way the parallelogram faces. The cross product combines both pieces of information. Its length is the area and its direction is perpendicular to both sticks when the area is positive.
^Curl your right fingers from the first stick toward the second through the smaller angle. Your thumb gives the direction of the cross product.
u\times v=\begin{pmatrix}u_2v_3-u_3v_2\\u_3v_1-u_1v_3\\u_1v_2-u_2v_1\end{pmatrix}
Begin with two arrows that share a starting point. If the problem gives three points, subtract the same starting point from the other two. This produces the two sides you need.
For the first component of the cross product, use coordinates two and three. Cycle to three and one for the second component, then one and two for the third. Keeping the order fixes the sign of the middle component.
Swapping the arrows reverses the normal. Parallel arrows give zero area because $\sin\theta=0$. In that case the three points cannot determine a unique plane.
A triangle uses half the area of the parallelogram. For a box with a third edge $w$, only the component of $w$ perpendicular to the base adds height. This explains the volume formula $|(u\times v)\cdot w|$.
?Find the triangle area for $A=(1,0,0), B=(2,1,0), C=(1,1,2)$.
&Which two sides begin at the same vertex?
>Use $B-A=\langle1,1,0\rangle$ and $C-A=\langle0,1,2\rangle$.
&What normal do these sides produce in that order?
>Use the second and third coordinates for the first component. Then cycle through the other pairs, keeping the order of the arrows.
^$\langle1\cdot2-0\cdot1,\ 0\cdot0-1\cdot2,\ 1\cdot1-1\cdot0\rangle$
^This gives $\langle2,-2,1\rangle$. Its dot product with either original side is zero.
&How much of the parallelogram belongs to the triangle?
>The length is $\sqrt{4+4+1}=3$. That measures the entire parallelogram. A diagonal cuts it into two equal triangles, so the requested area is $3/2$.
!Do not normalize a cross product before measuring its area. You would erase the quantity you need.
@A 3D renderer computes a normal from each pair of triangle edges to determine how light strikes that face.
~How can you test whether four points lie in a plane?|Use three displacements from one point. Their scalar triple product must be zero, since the spanned volume vanishes.

#lines
Where can a point go if only its distance along one direction changes?
Imagine stepping onto a straight railway track at a marker $P$. Each step carries you two units east and one north. After three steps your displacement is $(6,3)$. After a step backward it is $(-2,-1)$.
^You can describe the entire track by letting the number of steps be any real number, including fractions.
^$(x,y)=P+t(2,1)$
^In three dimensions the same reasoning works with one more component. The starting marker anchors the line and a nonzero direction tells you how to move. Doubling the step size changes the parameter value for a destination while leaving the track unchanged.
\mathbf r(t)=P+tv\qquad \frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}
To trace just the segment from $P$ to $Q$, start at $P$ and use direction $Q-P$. At $t=0$ you are at the start. At $t=1$ you reach the finish. Keep $t$ between these values.
For the whole line, solving each coordinate equation for $t$ gives the symmetric form. If a direction component is zero, that coordinate never moves. Write its fixed value instead of dividing by zero.
To compare two lines, first check whether the directions are parallel. If so, test whether one anchor lies on the other line. This distinguishes one shared line from two parallel lines.
Otherwise give the lines independent parameters. Solve two coordinate equations that determine both parameters. The third must also agree. A mismatch means the lines are skew.
To measure distance from $Q$ to a line through $P$, use $\|(Q-P)\times v\|/\|v\|$. The numerator is parallelogram area. Dividing by its base length leaves the perpendicular height.
?Do $(1+t,2t,3)$ and $(2s,2,1+s)$ meet?
&Which parameter values make the first two coordinates match?
>The second coordinate of the second line is always two. To match it, solve $2t=2$, giving $t=1$. The first coordinate on the first line is now two. Set $2s=2$ to get $s=1$.
&Do the third coordinates agree at those values?
>The first line reaches $(2,2,3)$. The second reaches $(2,2,2)$. These were the only parameter values that could match both horizontal coordinates, so the lines never meet.
&If the lines miss, could they still be parallel?
>The directions $(1,2,0)$ and $(2,0,1)$ are not multiples. The lines are skew.
!Using the same parameter for both lines tests a simultaneous collision. A geometric intersection may occur at different times.
@A street and an elevated railway cross on a map. Their heights decide whether the paths actually meet in space.
~What direction is common to two intersecting nonparallel planes?|The cross product of their normals is perpendicular to both normals, so it points along the intersection.

#planes
What one condition keeps every point on the same flat surface?
Imagine a flat tabletop and a pencil sticking straight up from it. Slide a coin anywhere on the table. Although the coin may move in two directions, its displacement along the pencil is always zero.
^A vector pointing like the pencil is called a normal. For a table through $P$, test a point $X$ by taking the dot product of the displacement $X-P$ with the nonzero normal $n$. A zero result puts $X$ in the plane.
^If you know two nonparallel directions $u,v$ along the tabletop, their cross product supplies that normal. You can also reach every point directly by taking some amount of each direction, $P+su+tv$.
n\cdot(X-P)=0\quad Ax+By+Cz=D\quad d=\frac{|Ax_0+By_0+Cz_0-D|}{\sqrt{A^2+B^2+C^2}}
Read the normal $n=(A,B,C)$ from $Ax+By+Cz=D$. With three noncollinear points, first take the cross product of two edges.
To find where a line hits the plane, substitute its three coordinates into the plane equation. The coefficient of the line parameter is the dot product of the direction with $n$.
If that coefficient vanishes, moving along the line never changes the left side. Test the starting point. Either the whole line lies in the plane or the line misses it entirely.
The smaller angle between planes comes from the absolute dot product of their unit normals. For the closest point on a plane to $Q$, move back along the normal by the signed distance. The resulting point is
$Q-\dfrac{n\cdot Q-D}{\|n\|^2}\,n$
?Find the plane through $(1,0,0),(0,2,0),(0,0,3)$ and its distance from the origin.
&Which two independent directions lie in the plane?
>Subtract the first point to obtain $(-1,2,0)$ and $(-1,0,3)$.
&How can you turn them into a perpendicular vector?
>Crossing the directions gives $n=(6,3,2)$. The plane has equation $6x+3y+2z=D$. Since $(1,0,0)$ belongs to it, $D=6$. The other two given points each give six as well.
&Why does the plane equation need a length correction to give distance?
>The normal has length $\sqrt{36+9+4}=7$. A unit step along the normal changes the left side by seven. From the origin it needs to change by six, so the perpendicular distance is $6/7$.
!An equation scaled by a nonzero constant represents the same plane. Divide by the normal length when measuring distance.
@A camera’s clipping plane classifies objects by the sign of their dot-product residual before drawing a frame.
~How can a line be perpendicular to a plane?|Its direction must be parallel to the plane normal.

#motion
Can speed stay constant while velocity changes?
Suppose a car travels around a roundabout while the speedometer stays at thirty. The driver still has to steer. Something about the motion keeps changing even though the speed stays fixed.
^Velocity includes direction. At the east side of a counterclockwise circle it points north. A quarter-turn later it points west. A change in that arrow counts as acceleration.
^To calculate it, write the position $\mathbf r(t)$ as one function per coordinate. Use times where all the components exist. Differentiate them separately to get velocity, then again to get acceleration. Where velocity is nonzero, it points along the tangent.
v=\mathbf r',\qquad a=v',\qquad \text{speed}=\|v\|,\qquad \mathbf r(t)=\mathbf r(t_0)+\int_{t_0}^t v(u)\,du
The squared speed is $v\cdot v$. Apply the product rule to it. Both terms are the same because the dot product is symmetric.
$\dfrac{d}{dt}(v\cdot v)=a\cdot v+v\cdot a=2v\cdot a$
At constant speed the left side is zero. This explains why acceleration can turn the velocity without increasing its length. For a cross product, keep the original order in both terms because reversing the order reverses the sign.
To work backward, integrate acceleration and use the starting velocity to fix the constant. Integrate velocity and use the starting position in the same way.
For displacement, subtract the starting position from the ending position. For distance traveled, integrate speed. A full lap can bring you back to the start with plenty of distance traveled.
?A drone follows $\mathbf r(t)=(3\cos2t,3\sin2t,4t)$. Find its distance and displacement over $0\le t\le\pi$.
&What happens to the sine and cosine terms in the squared speed?
>Differentiating the angle $2t$ supplies a factor of two. This gives $v=(-6\sin(2t),6\cos(2t),4)$. The two horizontal squares add to $36$ at every time.
^$\|v\|=\sqrt{36+16}=2\sqrt{13}$
&How much distance did the drone cover and how far did it end up from the start?
>The speed stays fixed, so multiply by the elapsed time $\pi$ to get a distance of $2\pi\sqrt{13}$. During this time the angle goes from zero to $2\pi$. The horizontal position returns to the start while the height rises by $4\pi$. The displacement is $(0,0,4\pi)$.
&Which direction does the acceleration point?
>Acceleration $(-12\cos2t,-12\sin2t,0)$ points inward. Its dot with velocity is zero as predicted.
!Taking the length after integrating velocity gives the magnitude of net displacement. Integrate the length for distance.
@On a circular running track, a pacer can turn continuously without changing the reading on a speedometer.
~If a trajectory stays on a sphere centered at zero, how are $\mathbf r$ and $v$ related?|Differentiate $\mathbf r\cdot\mathbf r=R^2$ to obtain $\mathbf r\cdot v=0$. The motion is tangent to the sphere.

#curvature
How sharp is a bend independently of speed?
Two cyclists follow the same bend at different speeds. The faster rider turns through more degrees per second, yet both riders follow a road with the same shape. How could we describe the bend itself?
^Measure turning per meter traveled. A full circle turns through $2\pi$ radians in a distance $2\pi R$. Its turning rate per unit distance is therefore $1/R$. A smaller circle bends more sharply.
^For a general smooth curve, track the unit tangent, an arrow of length one pointing forward. Curvature measures how quickly this arrow changes with distance $s$. Assume the speed stays nonzero so we can use distance as a parameter.
T=\frac v{\|v\|},\quad s(t)=\int_{t_0}^t\|v(u)\|du,\quad \kappa=\left\|\frac{dT}{ds}\right\|=\frac{\|v\times a\|}{\|v\|^3}
Find the distance $s(t)$ traveled from the start by integrating speed. Solve for $t$ in terms of $s$ and substitute into the path. With distance as the new parameter, the speed is one.
When the unit tangent turns, its derivative points toward the bend. Normalize that derivative to get the principal normal $N=T'/\|T'\|$ wherever $T'\ne0$.
The acceleration along $T$ changes speed. The part along $N$ turns the velocity. Write $a=a_T T+a_N N$ and compute the two components separately.
$a_T=\dfrac{v\cdot a}{\|v\|}\quad a_N=\dfrac{\|v\times a\|}{\|v\|}=\kappa\|v\|^2$
For a graph $y=f(x)$ the curvature becomes $\kappa=|f''|/(1+(f')^2)^{3/2}$. Where it is positive, the best fitting circle has radius $1/\kappa$. A straight line has zero curvature even if your speed changes.
?Reparametrize $(3\cos t,3\sin t,4t)$ from zero and find its curvature.
&How do you express the original time in terms of distance traveled?
>Velocity $(-3\sin t,3\cos t,4)$ has length five. Integrate that speed from zero to $t$ to get $s=5t$. Substitute $t=s/5$ into each coordinate.
^$\mathbf r(s)=(3\cos(s/5),3\sin(s/5),4s/5)$
&How much of the acceleration changes the speed?
>The acceleration $(-3\cos t,-3\sin t,0)$ is perpendicular to velocity and has length $3$. Therefore $a_T=0,a_N=3$.
&How does the turning acceleration tell you the curvature?
>The normal acceleration equals curvature times speed squared. Divide $3$ by $5^2$ to get $\kappa=3/25$. The helix turns more gently than its horizontal circle because each turn covers extra vertical distance.
!The cross product formula has speed cubed for curvature but speed to the first power for normal acceleration.
@On the same bend a vehicle moving twice as fast needs four times the normal acceleration. The road’s curvature stays fixed.
~What is the curvature of a circle of radius $R$?|One turn changes tangent angle by $2\pi$ over length $2\pi R$. By symmetry the rate is constant, $1/R$.
`
