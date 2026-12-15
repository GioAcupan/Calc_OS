import { parseComparisons } from '../data/pairs'
export const comparisons = parseComparisons(String.raw`
sequences
Which bounded sequence fails to converge?
\frac{(-1)^n\,n}{n+1}
\frac{(-1)^n}{n+1}
A
The even terms approach one, the odd terms negative one. A single band of radius $1/2$ cannot eventually contain both.
The magnitude is $1/(n+1)$. That squeezes the whole sequence toward zero despite the oscillation.

sums
Which expression is a convergent series?
\sum_{n=1}^{\infty}\frac{n}{n+1}
\sum_{n=1}^{\infty}\frac1{n(n+1)}
B
The summands tend to one. They could be partial sums of another series but cannot themselves add to a finite total.
Write $1/n-1/(n+1)$. The running total is precisely $n/(n+1)$ after $n$ terms and the sum is one.

comparison
For $a_n=1/(\sqrt n+\sin^2 n)$, which bound proves that the series diverges?
a_n\le \frac1{\sqrt n}
a_n\ge\frac1{2\sqrt n}
B
The inequality is true but places a divergent series above the target. Even the summable $1/n^2$ fits below that ceiling.
Since $\sin^2 n\le1\le\sqrt n$ for $n\ge1$, the denominator is at most $2\sqrt n$. The smaller series has divergent exponent $1/2$.

alternating
Which signed series converges?
\sum_{n=1}^\infty(-1)^n\sin(1/n)
\sum_{n=1}^\infty(-1)^n\cos(1/n)
A
On the relevant interval sine increases with its argument, so these magnitudes decrease to zero. The magnitudes compare to $1/n$ in the limit, giving conditional convergence.
Cosine tends to one. The terms oscillate between values near one and negative one, so the necessary term condition fails.

absolute-series
Which ratio limit proves absolute convergence?
\sum_{n=1}^\infty\frac{n^2}{3^n}
\sum_{n=1}^\infty\frac1{n^3}
A
The ratio is $(1+1/n)^2/3$, tending to $1/3$. Eventually a fixed geometric decay rate bounds the terms.
This series does converge, yet its ratio tends to one. The exponent test for reciprocal powers settles it instead.

intervals
At $x=-1$, which series converges?
\sum_{n=1}^\infty\frac{x^{2n}}{n}
\sum_{n=1}^\infty\frac{x^{2n+1}}{n^2}
B
Even powers erase the negative sign. The harmonic series remains.
Every term is negative here. Convergence comes from the square in the denominator, even without sign cancellation.

expansions
Which series represents $1/(1+x)^2$ for $|x|<1$?
\sum_{n=0}^\infty(-1)^n(n+1)x^n
\sum_{n=1}^\infty(-1)^n n x^n
A
Differentiate the geometric series for $1/(1+x)$, negate and shift the index. The constant term is one.
At zero this series gives zero. In fact multiplying the derivative of $1/(1+x)$ by $x$ gives $-x/(1+x)^2$.

taylor
Which is the coefficient of $x^6$ in $x^2\cos(3x)$?
-\frac{3^6}{6!}
\frac{3^4}{4!}
B
This is the sixth-degree coefficient of the cosine alone. The outer square would move this term to degree eight.
Take the positive fourth-degree cosine term and shift by two. To get the sixth derivative multiply the resulting coefficient by $6!$.

error
For the cubic Maclaurin approximation to $\sin(1/2)$, which bound is tighter?
\frac{(1/2)^4}{4!}
\frac{(1/2)^5}{5!}
B
This valid bound uses the universal derivative bound one and stops at degree three.
The fourth coefficient vanishes at the origin. Using the same polynomial as the fourth-degree truncation gives a bound ten times smaller.

frame
For a regular curve with positive curvature, which plane through $P$ contains both $T$ and $N$?
B\cdot(X-P)=0
T\cdot(X-P)=0
A
The binormal is perpendicular to both, so they span the osculating plane.
This is the normal plane. Its tangent directions include $N$ and $B$, while $T$ points out of the plane.

slices
A chord of length $w$ forms the diameter of a semicircle. Which expression is the slice area?
\frac{\pi w^2}{2}
\frac{\pi w^2}{8}
B
This uses the entire chord as a radius. Doubling a radius multiplies the area by four.
Use radius $w/2$ and halve the full circle area. The two factors of a half from squaring and the final halving give $1/8$.

average
Which expression gives the average of $x^2$ on $[1,3]$?
\frac12\int_1^3x^2\,dx
\frac{1^2+3^2}{2}
A
The integral is $26/3$. Divide by the interval width two, giving $13/3$.
Averaging the endpoint heights gives five. The chord is higher than the parabola on the interior, so this overestimates the true average.
`)
