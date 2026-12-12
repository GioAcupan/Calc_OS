export const curves = String.raw`
#param
What information disappears when you eliminate time?
The pair $x=x(t),y=y(t)$ describes a moving point. A Cartesian equation captures the trace. The parameter also gives direction, speed and how many times the curve is traced. Make a small table with endpoints, intercepts, turning points and arrows before removing $t$.
\frac{dy}{dx}=\frac{y'}{x'}\qquad \frac{d^2y}{dx^2}=\frac{1}{x'}\frac{d}{dt}\left(\frac{y'}{x'}\right)
For $x'\ne0$, divide change in height per second by change in horizontal position per second. Do that again to get concavity. A positive ratio means increasing as a graph of $x$, even if both coordinates decrease over time. A horizontal tangent requires $y'=0,x'\ne0$. A vertical one requires $x'=0,y'\ne0$.
At a regular point with slope $m$ use $y-y_0=m(x-x_0)$. For a vertical tangent use $x=x_0$. If both derivatives vanish, examine nearby slopes or the leading powers of the displacements. Different times at the same point can yield different tangents.
?Trace $x=t^2,y=t^3-3t$ and find the tangents where the curve crosses itself.
>Eliminate $t$ by squaring. $y^2=x(x-3)^2$, with $x\ge0$. Opposite nonzero parameters give the same point when $t=\pm\sqrt3$, at $(3,0)$.
>Here $dy/dx=(3t^2-3)/(2t)$, giving slopes $\pm\sqrt3$. The two lines are $y=\pm\sqrt3(x-3)$.
>Differentiate the slope and divide by $2t$ to get $3(t^2+1)/(4t^3)$. Concavity changes between the negative and positive parameter branches. At $t=0$ the tangent is vertical.
!Dividing $y''$ by $x''$ ignores the changing horizontal speed. Apply the operator $(1/x')d/dt$ twice.
@A GPS trace can loop through one crossing in two directions. A list of occupied streets loses that distinction.
~What curve does $(\cos t,\sin t)$ trace on $0\le t\le4\pi$?|The unit circle twice counterclockwise. Eliminating $t$ hides the second lap.

#length
Which tiny piece are you adding up?
A thin vertical strip has signed width $dx=x'(t)dt$. A tiny segment of the path has length $ds$ from the Pythagorean theorem. Revolving this segment makes a narrow band with area equal to its length times the circumference at that radius.
A=\int_a^b y(t)x'(t)\,dt\qquad L=\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt
For a curve above the axis traversed left to right the first formula gives ordinary area. Split at reversals and crossings. For a simple closed counterclockwise boundary use $-\oint y\,dx$. Use $L$ for distance along a path. For $y=f(x)$ set $t=x$ to obtain $\int\sqrt{1+(f')^2}\,dx$.
For rotation about the horizontal axis compute $S=2\pi\int |y|\,ds$. About the vertical axis use $|x|$. About $y=k$ use $|y-k|$. Trace each generated patch once and add end caps separately only if asked.
?Rotate the first-quadrant arc $x=3\cos t,y=3\sin t$ for $0\le t\le\pi/2$ about the horizontal axis. Find the curved area.
>The arc travels right to left, so $dx$ is negative. Length stays positive. Its speed is $\sqrt{9\sin^2t+9\cos^2t}=3$.
>The radius is $3\sin t$. Multiply circumference by $ds=3dt$ to get $18\pi\sin t\,dt$.
>Integrating gives $18\pi$, the area of a hemisphere of radius three. The arc length itself is $3\pi/2$.
!Area under a graph, length of a wire and area of a spun surface use different differentials. Write the units beside each setup.
@A machinist can estimate paint from the rotating profile of a bowl. The same curve gives the length of wire needed to trace its rim-to-base profile.
~What changes when you run the path backward?|Signed $\int y\,dx$ changes sign. Length and swept surface area are unchanged.

#polar
Can a negative distance locate a point?
Polar coordinates use a direction $\theta$ and a signed displacement $r$. A negative radius sends you along the opposite ray. The pole is the origin, with every angle describing it when $r=0$.
x=r\cos\theta,\quad y=r\sin\theta,\quad r^2=x^2+y^2,\quad (r,\theta)\sim(-r,\theta+\pi)
For Cartesian to polar choose $r\ge0$ and determine the quadrant from both coordinates. A fixed angle describes a line if signed radii are allowed. $r=c>0$ is a circle about the pole, and $r=2a\cos\theta$ is a circle centered at $(a,0)$ with radius $|a|$. Use sine for a vertical shift.
For $r=a+b\cos\theta$ with $a,b>0$, equality gives a cardioid and $a<b$ gives an inner loop. For a rose $r=a\cos(n\theta)$ with positive integer $n$, odd $n$ gives $n$ petals and even $n$ gives $2n$. Locate zeros first, mark radii between them and check symmetry. Sine roses rotate the pattern.
?Sketch $r=4\sin\theta$ and decide how far to sweep.
>Multiply by $r$ to obtain $x^2+y^2=4y$. Completing the square gives $x^2+(y-2)^2=4$.
>At $0,\pi/2,\pi$ the trace goes from the pole to $(0,4)$ and back via opposite sides of the circle.
>For $\pi<\theta<2\pi$ the negative radius replicates the first lap. Use $[0,\pi]$ for one trace.
!Two polar graphs can meet at the pole at different angles. Equal-radius equations alone can miss intersections.
@A rotating range sensor produces angle and distance pairs. Mapping its scan to a floor plan is exactly polar conversion.
~Why does $r=3\sec\theta$ describe a line?|Multiply by $\cos\theta$ to get $x=3$. The directions where secant is undefined are parallel to the line.

#polarcalc
Why is the radius squared for area but differentiated for length?
A thin angular wedge resembles a sector of area $r^2d\theta/2$. A short arc has both radial motion $dr$ and perpendicular travel $r\,d\theta$. These components are orthogonal. Treating the change of radius as zero would measure a circle instead.
A=\tfrac12\int_\alpha^\beta r^2d\theta\qquad ds=\sqrt{r^2+(r')^2}\,d\theta
Differentiate $x=r\cos\theta,y=r\sin\theta$ to get slope $(r'\sin\theta+r\cos\theta)/(r'\cos\theta-r\sin\theta)$. If $r=0$ and $r'\ne0$, the tangent follows that ray. For rotation use $2\pi\int |r\sin\theta|ds$ about the horizontal axis or $2\pi\int |r\cos\theta|ds$ about the vertical.
For area between two curves use $\tfrac12\int(R^2-r^2)d\theta$ with actual outer and inner nonnegative distances on the same rays. Split at intersections, zeros or switches. Restrict to one trace. For common area take the smaller outer radius on each ray.
?Find the area inside $r=2\cos\theta$ but outside $r=1$.
>The circle projects to the right. Set $2\cos\theta=1$, giving $\theta=\pm\pi/3$ around the positive horizontal axis.
>Symmetry cancels the factor $1/2$, leaving $\int_0^{\pi/3}(4\cos^2\theta-1)d\theta$.
>Use $4\cos^2\theta-1=1+2\cos2\theta$. The result $[\theta+\sin2\theta]_0^{\pi/3}=\pi/3+\sqrt3/2$ is less than the disk area $\pi$.
!The area between two radii depends on the difference of squares. Squaring their difference loses the inner circumference.
@An irrigation arm that changes reach during its sweep covers area at a rate proportional to the square of its reach.
~What is the speed factor for $r=a(1+\cos\theta)$ with $a>0$?|$\sqrt{r^2+(r')^2}=a\sqrt{2+2\cos\theta}=2a|\cos(\theta/2)|$. Keep the absolute value across $\pi$.

#space
How do you recognize a curve that has been moved?
In three dimensions a point has three signed coordinates along perpendicular axes. Holding one coordinate fixed gives a plane parallel to the other two axes. Completing squares locates centers before you take slices in those planes.
d(P,Q)=\sqrt{(\Delta x)^2+(\Delta y)^2+(\Delta z)^2}\qquad (x-h)^2+(y-k)^2+(z-l)^2=R^2
Write $X=x-h,Y=y-k$. An ellipse $X^2/a^2+Y^2/b^2=1$ has semiaxes $a,b>0$. For $a>b$ its foci are $X=\pm\sqrt{a^2-b^2},Y=0$. A hyperbola $X^2/a^2-Y^2/b^2=1$ opens along the positive square’s axis and approaches $Y=\pm bX/a$.
A parabola $Y^2=4pX$ has vertex $(h,k)$, focus $(h+p,k)$ and directrix $x=h-p$. Swap variables for a vertical axis. In 3D a sphere is all points a fixed distance from the center. Its plane sections are circles, single points or empty.
?Slice $x^2+y^2+z^2-4x+6y-12=0$ at $z=3$.
>Complete squares in $x,y$. Adding four and nine to the right gives $(x-2)^2+(y+3)^2+z^2=25$.
>Read the center $(2,-3,0)$ and radius $5$. The slice is three units from the center.
>Substitute $z=3$. The trace $(x-2)^2+(y+3)^2=16$ is a circle of radius $4$ in the plane $z=3$.
!The denominator of a standard ellipse is a squared semiaxis. The right side of a sphere equation is a squared radius.
@A scan through a spherical fruit looks smaller near either end. Its apparent radius follows the same slice equation.
~What lies at equal distance from $(0,0,2)$ and $(0,0,-2)$?|Equate the squared distances. All but the linear terms cancel, leaving $z=0$, the entire horizontal plane.

#quadrics
What would parallel slices look like?
A quadric is a second-degree surface. Before guessing its name, translate to its center or vertex, divide to normalize the right side and look for missing variables. A missing coordinate is free, so a plane curve extends indefinitely parallel to that axis.
\frac{x^2}{a^2}+\frac{y^2}{b^2}\pm\frac{z^2}{c^2}=1
With positive scales, three positive squares give an ellipsoid. Two positives and one negative give a connected hyperboloid of one sheet, with its waist perpendicular to the negative axis. One positive and two negatives give two sheets along the positive axis. Two positives minus one square equal to zero gives a double cone.
A lone linear coordinate changes the family. $z=x^2/a^2+y^2/b^2$ is an elliptic paraboloid. Replacing the plus by a minus gives a hyperbolic paraboloid with parabolas opening in opposite directions. $y=x^2$ with $z$ free is a parabolic cylinder. Mixed products may require rotating axes.
?Identify $4x^2+4y^2-z^2=16$ and describe the traces.
>Normalize to $x^2/4+y^2/4-z^2/16=1$. The negative axis is $z$.
>At $z=k$, the section is $x^2+y^2=4+k^2/4$. Every height exists. The smallest circle at zero has radius $2$.
>At $y=0$ there is a hyperbola. A continuous family of circles with a nonzero waist identifies a one-sheet hyperboloid.
!Count signs after putting a positive constant on the right. Changing the sign of that constant can change the number of sheets.
@Cooling towers often have a narrow middle and flaring ends. Horizontal traces distinguish that shape from a cone with a sharp tip.
~What changes if the right side becomes $-16$?|Then $z^2/16-x^2/4-y^2/4=1$. Heights with $|z|<4$ disappear. The surface has two sheets.

#revolve
Which coordinate stays fixed during a rotation?
Spinning a profile replaces the perpendicular distance from the axis by a circular radius. Keep the axial coordinate untouched. Every cross section perpendicular to the axis is a circle, possibly with radius zero.
\text{About }z:\ x^2+y^2=R(z)^2\qquad \text{About }x:\ y^2+z^2=R(x)^2
If a profile is given by $z=f(x)$ for $x\ge0$, rotating about the vertical axis yields $z=f(\sqrt{x^2+y^2})$. For an offset axis parallel to $z$ through $(h,k)$ replace $x^2+y^2$ by $(x-h)^2+(y-k)^2$.
A parametrization makes the construction visible. Rotate $(R(t),0,H(t))$ to $(R(t)\cos u,R(t)\sin u,H(t))$ for $0\le u<2\pi$. The area element is $|R|\sqrt{(R')^2+(H')^2}\,dt\,du$ when the surface is covered once.
?Spin the circle $(x-3)^2+z^2=1$ in the $xz$ plane about $z$.
>All profile points have $x\ge2$. The radial distance after rotation is $\rho=\sqrt{x^2+y^2}$.
>Replace the profile coordinate to obtain $(\rho-3)^2+z^2=1$. At $z=0$ the radii are $2$ and $4$, leaving a hole.
>Putting $R=3+\cos t,H=\sin t$ produces a torus. The profile speed is one, so the area is $2\pi\int_0^{2\pi}(3+\cos t)dt=12\pi^2$.
!Preserve the parameter range. Squaring a profile can add another branch and rotating both halves of a symmetric profile can count the same surface twice.
@A lathe tool traces a two-dimensional path while the material turns. The finished spindle encodes the tool’s distance from its axis.
~Which surface comes from revolving $z=x^2$ about $z$?|$z=x^2+y^2$, a circular paraboloid. Revolving only the half with $x\ge0$ suffices.
`
