// Each question is followed by two choices, an answer letter and a calculation for each.
const source = String.raw`
algebra
Which expression is negative at $x=-2$?
\sqrt{x^2}
(\sqrt[3]{x})^3
B
The real square root chooses the nonnegative branch, so $\sqrt{x^2}=|x|=2$.
Odd roots keep the sign. Cubing the real cube root recovers $-2$.

function
Which formula has a disconnected domain?
\ln(x^2-4)
\ln(4-x^2)
A
The logarithm needs $x^2>4$. This leaves two intervals, $x<-2$ and $x>2$.
Here $x^2<4$ gives one interval, $(-2,2)$. Equality is excluded in both cases.

trig
Which expression is unchanged by replacing $x$ with $\pi-x$?
\sin x\cos x
\sin x\cos^2 x
B
The sine stays fixed, while the cosine flips. The product changes sign, so its integral from $0$ to $\pi$ vanishes.
Squaring removes that sign. In fact setting $u=\cos x$ gives $\int_{-1}^{1}u^2\,du=2/3$ over the same interval.

diff
Which derivative has value $1$ at $x=1$?
\frac{d}{dx}x^x
\frac{d}{dx}x^{x+1}
A
For $y=x^x$, logarithmic differentiation gives $y'=y(\ln x+1)$. At 1 the prefactor is 1.
For $y=x^{x+1}$ the varying base adds a term. Now $y'=y(\ln x+1+1/x)$, giving 2.

limit
Which limit is finite?
\lim_{x\to0}\frac{1-\cos x}{x^3}
\lim_{x\to0}\frac{1-\cos x}{x^2}
B
Write the numerator as $2\sin^2(x/2)$. A factor of $1/x$ remains after using the sine limit, giving opposite infinite limits.
The quotient becomes $\tfrac12(\sin(x/2)/(x/2))^2$. Its limit is $1/2$.

anti
Which primitive needs a logarithm?
\int\frac{(1+x)^2}{x^2}\,dx
\int\frac{(1+x^2)^2}{x^2}\,dx
A
Expand to $x^{-2}+2x^{-1}+1$. The middle term contributes $2\ln|x|$ beside $x-1/x$.
The powers are $-2,0,2$. The primitive is $-1/x+2x+x^3/3+C$ on each side of zero.

sub
Which becomes a polynomial integral with $u=\sqrt{x+1}$?
\int\frac{dx}{x\sqrt{x+1}}
\int\frac{x\,dx}{\sqrt{x+1}}
B
The differential cancels the root, but $1/x$ becomes $1/(u^2-1)$. Split $2/(u^2-1)$ into $1/(u-1)-1/(u+1)$.
Here $x=u^2-1$ ends up upstairs. Integrating $2(u^2-1)$ gives $2u^3/3-2u+C$. Substitute the root back.

forms
Which needs an inverse tangent after extracting a log?
\int\frac{x+1}{x^2+4x+3}\,dx
\int\frac{x+1}{x^2+4x+5}\,dx
B
Factor the denominator into $(x+1)(x+3)$. After cancellation the primitive is $\ln|x+3|+C$ where the original is defined.
With $u=x+2$, split $(u-1)/(u^2+1)$. The answer is $\tfrac12\ln(u^2+1)-\arctan u+C$.

definite
Which has derivative zero for every real $x$?
\int_{-x}^{x} t e^{t^2}\,dt
\int_{-x}^{x} t^2 e^{t^2}\,dt
A
Leibniz’s rule gives $f(x)+f(-x)$ because the lower limit has slope $-1$. The odd values cancel.
Here the values are equal. Adding them gives $2x^2e^{x^2}$. Symmetric bounds do not guarantee cancellation.

parts
Which integral returns to itself after two rounds of parts using $dv=e^x dx$?
\int x^2e^x\,dx
\int e^x\cos x\,dx
B
The derivatives of $x^2$ end after $2x$ and 2. The alternating sum is $e^x(x^2-2x+2)+C$.
The second derivative of cosine is negative cosine. Move the returning integral across to get $2I=e^x(\cos x+\sin x)+C$.

powers
Which becomes a polynomial in $u=\cos x$ using one saved sine?
\int\sin^5x\cos^2x\,dx
\int\sin^4x\cos^2x\,dx
A
Remove $\sin x\,dx=-du$. The remainder gives $-\int (1-u^2)^2u^2\,du$. Expand only now.
Three sine factors remain after reserving one. Both original powers were even. Start instead with $\sin^2x\cos^2x=(1-\cos4x)/8$.

roots
For which radical does $x-3=2\sec t$ produce $2|\tan t|$?
\sqrt{x^2-6x+5}
\sqrt{x^2-6x+13}
A
The radicand is $(x-3)^2-4$. Use $\sec^2t-1=\tan^2t$ and choose a branch before removing the absolute value.
The radicand is $(x-3)^2+4$. Here $x-3=2\tan t$ gives $2\sec t$ for $|t|<\pi/2$.

fractions
Which rational function needs a nonzero double-pole term at $x=1$?
\frac{x^2-1}{(x-1)^2(x+2)}
\frac{x^2+1}{(x-1)^2(x+2)}
B
Cancel one factor. The remaining simple pole has coefficient $(1+1)/(1+2)=2/3$.
Multiply by $(x-1)^2$ and plug in 1 to obtain $2/3$. Differentiate the cleared expression to get $4/9$ for the simple pole.

improper
Which integral converges?
\int_e^\infty\frac{dx}{x\ln^2x}
\int_e^\infty\frac{dx}{x\ln x}
A
Use $u=\ln x$ to move the lower limit to 1. The integral of $u^{-2}$ from 1 to infinity is 1.
The same change gives $1/u$. Stopping at $x=R$ yields $\ln(\ln R)$, which grows without bound.

strategy
Which integral is unchanged by the value of $a>0$?
\int_0^1\frac{dx}{1+a^x}
\int_{-1}^1\frac{dx}{1+a^x}
B
At $a=1$ the answer is $1/2$. For $a>1$ the integrand drops strictly below $1/2$ throughout $(0,1]$.
The interval survives reflection. The two integrands sum to 1, so twice the integral is 2.

param
At $t=0$, which parametrization has a horizontal tangent?
(t^2,t^3)
(t^3,t^2)
A
Both derivatives vanish. Use the secant slope from the origin, $t^3/t^2=t$. It tends to zero despite the cusp.
The secant slope is $1/t$. Its reciprocal tends to zero, identifying the vertical tangent $x=0$.

length
Which integral measures the length of $y=x^2$ for $0\le x\le1$?
\int_0^1\sqrt{1+x^4}\,dx
\int_0^1\sqrt{1+4x^2}\,dx
B
This uses the height as a slope. It would measure the length of a graph with derivative $x^2$, such as $y=x^3/3$.
The little triangle has legs $dx$ and $2x\,dx$. Its hypotenuse is $\sqrt{1+4x^2}\,dx$.

polar
Which graph is traced twice as $\theta$ runs from $0$ to $2\pi$?
r=\cos(3\theta)
r=\cos(4\theta)
A
An extra $\pi$ reverses both the radius and the direction. The Cartesian point repeats, so $[0,\pi]$ covers all three petals.
After $\pi$ the radius is unchanged and the direction reverses. A full turn is needed to cover the eight petals.

polarcalc
Which area is one petal of $r=2\cos(2\theta)$ centered on the positive horizontal axis?
\frac12\int_0^{\pi/4}r^2\,d\theta
\frac12\int_{-\pi/4}^{\pi/4}r^2\,d\theta
B
Starting at the centerline traces just the upper half of the petal. Its area is $\pi/4$.
The consecutive zeros around 0 are $\pm\pi/4$. Integrate $1+\cos(4\theta)$ between them to get $\pi/2$.

space
Which conic is centered at $(2,-1)$?
x^2+y^2+4x-2y=4
x^2+y^2-4x+2y=4
B
Completing squares gives $(x+2)^2+(y-1)^2=9$. The center is $(-2,1)$.
The terms become $(x-2)^2+(y+1)^2=9$. The radius stays 3 as the center reflects through the origin.

quadrics
Which surface misses the entire plane $z=0$?
z^2-x^2-y^2=1
x^2+y^2-z^2=1
A
A horizontal slice requires $x^2+y^2=z^2-1$. It exists only where $|z|\ge1$. This gives two sheets.
Now the squared radius is $1+z^2$. The unit circle at zero is the narrowest slice of one connected surface.

revolve
Which surface comes from rotating $y=x^2$ about the vertical $y$-axis in space?
y^2+z^2=x^4
y=x^2+z^2
B
The radius here is $\sqrt{y^2+z^2}=x^2$. That preserves $x$, giving rotation about the horizontal $x$-axis.
A horizontal orbit preserves $y$. The squared distance from the axis replaces the original squared horizontal coordinate.

vectors
Which direction vector makes an acute angle with the positive $z$-axis?
(2,1,-2)
(-2,1,2)
B
Divide the vertical component by length 3. The direction cosine is $-2/3$, so the angle exceeds a right angle.
The vertical component is positive. The angle is $\arccos(2/3)$, even though the vector points toward negative $x$.

dot
For $u=(3,1)$ and $v=(2,0)$, which gives the scalar component of $u$ along $v$?
\frac{u\cdot v}{\|v\|}
\frac{u\cdot v}{\|v\|^2}
A
Dot $u$ with the unit vector $(1,0)$. The signed length is $6/2=3$.
Dividing by 4 gives $3/2$. That is the coefficient multiplying $v$ in the vector projection $(3,0)$.

cross
For $u=(1,1,0)$ and $v=(0,1,1)$, which normal points upward?
v\times u
u\times v
B
Its third component is $0\cdot1-1\cdot1=-1$. The normal points downward.
Compute $(1,-1,1)$ and check that its dot product with each input vanishes. Swapping order reverses all three signs.

lines
Which line meets $(t,0,0)$?
(1,s,0)
(1,s,1)
A
Equating the first two coordinates gives $t=1$ and $s=0$. The third coordinates agree, so $(1,0,0)$ is shared.
The same parameters make the first two coordinates agree, but the heights differ. These nonparallel lines are skew.

planes
Which plane is farther from the origin?
x+2y+2z=6
2x+4y+4z=9
A
The normal has length 3. Distance equals the magnitude of the constant divided by that length, giving 2.
The normal now has length 6, so the distance is $9/6=3/2$. Always normalize before comparing constants.

motion
Which trajectory has constant speed on $[0,1]$?
(\cos t^2,\sin t^2)
(\cos t,\sin t)
B
The angle changes at rate $2t$. The speed is $2t$, even though the point stays on the unit circle.
The velocity $(-\sin t,\cos t)$ has length 1. Its direction changes throughout the motion.

curvature
At $t=0$, which curve bends more sharply?
(t,2t^2)
(2t,t^2)
A
The tangent is horizontal, so curvature at the origin is $|d^2y/dx^2|$. Here $y=2x^2$ gives 4.
Eliminating $t$ gives $y=x^2/4$. The curvature is $1/2$. The horizontal scale enters twice.

fields
Which function has a closed disk as its domain?
\ln(1-x^2-y^2)
\sqrt{1-x^2-y^2}
B
The logarithm requires strict positivity. The interior survives but the circle itself is excluded.
A zero radicand is allowed. The boundary $x^2+y^2=1$ is also the zero level set.

paths
Which expression tends to zero along every path to the origin?
\frac{x^2y}{x^4+y^2}
\frac{x^3y}{x^4+y^2}
B
Along $y=x^2$ the quotient stays at $1/2$. Along $y=0$ it vanishes, so there is no limit.
Use $2|x^2y|\le x^4+y^2$. The additional factor of $x$ bounds the magnitude by $|x|/2$ and forces zero.

partial
For $f(x,y)=xy^2$, which expression equals 4 at $x=y=2$?
f_x(x,y)
\frac{d}{dx}f(x,x)
A
Holding $y$ constant gives $y^2$. Only then set $y=2$ to obtain 4.
Move both coordinates together and the function becomes $x^3$. Its derivative is $3x^2$, which gives 12.

linear
For $f(x,y)=xy$ near $(1,1)$, which gives the exact change with increments $h,k$?
h+k+hk
h+k
A
Expanding $(1+h)(1+k)-1$ produces three terms. The product $hk$ measures the error of the tangent plane.
This is the differential because both first partial derivatives equal 1. It agrees exactly only when $hk=0$.

chain
Along which path is $z=xy$ stationary at $t=1$?
(x,y)=(t,t^2)
(x,y)=(t,2-t)
B
The product is $t^3$. The derivative at 1 is 3. Both partial contributions have the same sign.
Here $z=2t-t^2$. At 1, $yx'+xy'=1-1=0$. The velocity is tangent to a level curve.

gradient
For $f=x^2+2y^2$ at $(1,1)$, which vector is tangent to the level curve?
(1,2)
(2,-1)
B
The gradient is $(2,4)$, twice this vector. This is the direction of steepest ascent after normalization.
The dot product with the gradient is $4-4=0$. Motion along this direction has zero first-order change.

critical
Which has a saddle at the origin despite a zero Hessian determinant?
x^4-y^4
x^4+y^4
A
On one axis the values are positive away from the origin. On the other they are negative. No extremum is possible.
Every nonzero point gives a strictly positive sum, hence a strict minimum. The inconclusive test alone decides neither case.

absolute
For $f=x^2+y^2$, on which domain does a largest value exist?
x^2+y^2<4
x^2+y^2\le4
B
Any point in the open disk can be beaten by a point closer to radius 2. The supremum is 4 and is never attained.
On the closed disk the boundary is included. Every point on it gives the maximum, 4.

lagrange
Which equation defining the unit circle has nonzero gradient everywhere on the circle?
x^2+y^2-1=0
(x^2+y^2-1)^2=0
A
The gradient $(2x,2y)$ has length 2 on the circle. It supplies a usable normal for the multiplier equations.
The extra factor $2(x^2+y^2-1)$ in the gradient vanishes on the circle. The same points can have a poor constraint equation.

surfaces
At $u=0$, which parametrization still has a nonzero area factor?
(u\cos v,u\sin v,u)
(\cos v,\sin v,u)
B
At the tip the derivative in $v$ vanishes. The two tangents cannot span a patch. The factor is $\sqrt2|u|$.
The height and angular tangent vectors are perpendicular unit vectors. Their cross product has length 1 at all heights.

area
Which gives the full area between $y=x$ and $y=x^3$ on $[-1,1]$?
2\int_0^1(x-x^3)\,dx
\int_{-1}^1(x-x^3)\,dx
A
The curves swap at zero. The lobes are mirror images under a half-turn. Doubling $1/2-1/4$ gives $1/2$.
The integrand is odd. Its signed integral is zero because one lobe cancels the other.

volume
Rotate the region $0\le y\le x$, $0\le x\le1$ about $y=-1$. Which is its volume?
\pi\int_0^1x^2\,dx
\pi\int_0^1((1+x)^2-1)\,dx
B
Squaring the strip height treats every cross section as a disk of radius $x$. That would describe rotation about $y=0$.
The outer radius is $1+x$ and the hole has radius 1. The area difference integrates to $4\pi/3$.

work
A spring needs 6 N at 2 m extension. Which integral measures the work from 2 m to 3 m?
\int_2^3 3x\,dx
\int_0^1 3x\,dx
A
Hooke’s law gives $k=6/2=3$ N/m. Integrating from the initial stretch gives $3(9-4)/2=7.5$ J.
This computes 1.5 J for the first meter from rest. With a shifted coordinate $s=x-2$, the force would be $3(s+2)$.

multiple
Which integral covers $0\le y\le x^2$ and $0\le x\le1$?
\int_0^1\int_0^{\sqrt y} dx\,dy
\int_0^1\int_{\sqrt y}^1 dx\,dy
B
This covers $x^2\le y$ in the unit square. Its area is $\int_0^1\sqrt y\,dy=2/3$.
For a fixed height, $y\le x^2$ requires $x\ge\sqrt y$ in this quadrant. Integrating $1-\sqrt y$ gives $1/3$.
`

export function parseComparisons(source: string) {
  const comparison: Record<string, { prompt: string; formulas: string[]; correct: string; why: string[] }> =
    {}
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const [id, prompt, a, b, correct, ...why] = chunk.split('\n')
    comparison[id] = { prompt, formulas: [a, b], correct, why }
  }
  return comparison
}
export const comparison = parseComparisons(source)
