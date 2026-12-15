export const series = String.raw`
#sequences
How can you be sure that every later term stays close?
A sequence is a function on integers. Plot dots at the integer inputs and imagine covering the target height $L$ with a horizontal band of half-width $\varepsilon$. Convergence means that however narrow the band, you can name a cutoff after which every dot lies inside it. One dot in the band proves very little.
\forall\varepsilon>0\;\exists N\;\forall n>N\quad |a_n-L|<\varepsilon
For a quotient, divide by its largest power of $n$. For a difference of roots, multiply by the conjugate. For an oscillatory numerator, bound its magnitude. For example $|\sin(n)/n|\le1/n$, which eventually fits inside any band around zero. Persistent oscillations can disprove convergence. If the even and odd subsequences have different limits, the whole sequence cannot have a single limit.
A recursive formula calls for a different strategy. Find a ceiling and show each step increases, or a floor and show each step decreases. A bounded monotone sequence converges because its values approach the least upper bound or greatest lower bound. Only then pass to the limit through a continuous recurrence and solve for the value. Boundedness by itself allows oscillation, as $(-1)^n$ shows.
?Starting at $a_1=1$, iterate $a_{n+1}=\sqrt{6+a_n}$. Find the limit and justify its existence.
>If $1\le a_n\le3$, the next term is between $\sqrt7$ and $3$. The initial term starts in this interval of inputs, so induction keeps every term in $[1,3]$.
>The second term exceeds the first. The square-root update is increasing, so each step preserves the previous inequality. The sequence increases and is bounded above.
>Continuity gives $L=\sqrt{6+L}$. Squaring gives $(L-3)(L+2)=0$. The interval rules out $-2$, leaving $3$.
!A fixed point is only a candidate. The rule $a_{n+1}=1-a_n$ has fixed point $1/2$ yet starting at zero gives an endless oscillation.
@A sensor can alternate above and below a calibration target while the size of the error shrinks. The band measures reliability after a specified reading.
~Does a convergent sequence have to be monotone?|No. The sign of $(-1)^n/n$ changes forever while its distance to zero is exactly $1/n$.

#sums
What does an infinite addition actually mean?
Treat the running total as a new sequence. A series has a finite sum exactly when these partial sums approach a finite limit. If you know yesterday’s and today’s totals, subtract to recover today’s contribution. For a sum starting at one, define $S_0=0$.
S_N=\sum_{n=1}^{N}a_n\qquad a_n=S_n-S_{n-1}
If the totals converge, consecutive totals approach the same limit. Their difference must approach zero. This proves the divergence test. It gives no converse. In the harmonic series, group terms from $2^k+1$ through $2^{k+1}$. Each block has $2^k$ terms at least $1/2^{k+1}$, so each block adds at least half a unit forever.
A geometric series starts with $A$ and repeatedly multiplies by $r$. Subtract $rS_N$ from a sum of $N$ terms. All interior terms disappear, leaving $(1-r)S_N=A(1-r^N)$. When $|r|<1$ this tends to the equation $(1-r)S=A$. For nonzero $A$ and $|r|\ge1$ the terms fail the zero test. Write the actual first term if the index starts above zero.
?Evaluate $\sum_{n=1}^{\infty}1/[n(n+2)]$ without treating divergent sums as numbers.
>Resolve the fraction into $\tfrac12(1/n-1/(n+2))$. The offset of two predicts two surviving terms at each end.
>Stop at $N$. After cancellation the partial sum is $\tfrac12(1+1/2-1/(N+1)-1/(N+2))$.
>Only the tail terms vanish in the limit. The sum is $3/4$. The exact tail is positive, in agreement with increasing partial sums.
!Splitting the infinite expression into two separate harmonic tails creates two divergent series. Cancel at a finite cutoff first.
@Repeated reflections of a signal can add delayed copies at half the previous amplitude. The total gain comes from a geometric series beginning with the original signal.
~If $S_N$ tends to five, what happens to $\sum_{N=1}^{\infty}S_N$?|It diverges. Its individual terms approach five, even though the original series sums to five.

#comparison
Which side of the inequality can settle the question?
For a nonnegative series, the partial sums move upward. A finite ceiling is enough for convergence. To find one, dominate each late term by the corresponding term of a known convergent series. To prove divergence, place a divergent series underneath instead. A finite number of early terms cannot change either verdict.
0\le a_n\le b_n\quad \sum b_n<\infty\;\Longrightarrow\;\sum a_n<\infty
For positive terms, if $a_n/b_n$ tends to a finite positive constant, the ratio eventually lies between two positive bounds. Comparison then works both ways. Estimate the dominant powers first. A benchmark is the $p$-series $\sum 1/n^p$, which converges exactly when $p>1$.
To justify that threshold, compare a positive continuous decreasing $f$ to rectangles of width one. For the tail after $N$, the integral from $N+1$ to infinity lies below the sum, and the integral from $N$ lies above it. Integrating $x^{-p}$ gives convergence for $p>1$, logarithmic divergence at one and divergence for $0<p<1$. For $p\le0$ even the terms fail to vanish. The same area test handles logarithms.
?Does $\sum_{n=2}^{\infty}1/(n\sqrt{\ln n})$ converge?
>The denominator increases and stays positive for $x\ge2$. The integrand is continuous and decreasing there. Comparing from above with the divergent harmonic series for large $n$ would decide nothing.
>In the improper integral use $u=\ln x$. Integrating up to $R$ gives $2(\sqrt{\ln R}-\sqrt{\ln 2})$.
>This grows without bound. The lower area bound forces the positive sum to diverge, despite its terms tending to zero.
!A ratio tending to zero means the numerator sequence is smaller in scale. If the denominator series diverges, that comparison alone cannot decide the smaller series.
@To budget the energy left in an infinite sequence of fading pulses, an area bound gives an upper limit on everything after the last measured pulse.
~Does $1/(n^2+\sin^2 n)$ sum to a finite value?|Yes. Its denominator is at least $n^2$, so the convergent square-reciprocal series supplies a ceiling.

#alternating
How can cancellation come with an error bar?
Imagine taking a long step forward, a shorter step back, then an even shorter step forward. If the lengths decrease to zero, each new point stays inside the last bracket. This is why the alternating series test needs both control of the magnitudes and their limit.
b_n\downarrow0\quad S=\sum_{n=1}^\infty(-1)^{n-1}b_n\quad |S-S_N|\le b_{N+1}
Pair the terms to see that even partial sums increase by a nonnegative amount. Odd partial sums decrease and bound them above. Both subsequences converge by monotonicity. Their gap is a single term, so they share a limit. The same reasoning works if the decrease starts later. Start the error estimate only in that tail.
A stronger conclusion comes from testing the absolute values separately. If those sum to a finite number the series converges absolutely. When the signed sum exists but the magnitudes diverge, convergence is conditional. For expressions involving $\cos(n\pi)$ replace it by $(-1)^n$ before choosing a test.
?For $1-1/2+1/3-1/4+\cdots$, bracket the sum after four terms and guarantee error at most $0.01$.
>The magnitudes decrease to zero, but their sum is harmonic. The convergence is conditional.
>Compute $S_4=7/12$. The next step goes up by $1/5$, giving $S_5=47/60$. The sum lies between these two values.
>Require $1/(N+1)\le1/100$, so $N=99$ terms suffice. This is a guarantee from the estimate, which can be larger than the actual error.
!Changing signs alone proves nothing. If the magnitudes tend to a positive constant, even the necessary zero-term condition fails.
@Successive corrections in a numerical approximation may alternate above and below the target. The next correction can certify when it is safe to stop.
~If magnitudes sometimes increase, must an alternating series diverge?|No. This test may be inconclusive. For example $(2+(-1)^n)/n^2$ sometimes increases yet is bounded by $3/n^2$, so attaching alternating signs still gives absolute convergence.

#absolute-series
When can signs be ignored?
If the magnitudes have a finite total, so do the positive and negative pieces separately. Their difference is the signed sum. That gives a safe first attack on any series where signs or oscillations look complicated. Products and powers often reveal a geometric rate.
L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\qquad L=\lim_{n\to\infty}\sqrt[n]{|a_n|}
Either limit, when it exists, gives its own test. For the ratio, assume the terms are eventually nonzero. If $L<1$, choose $q$ between $L$ and one. Eventually each magnitude is at most $q$ times its predecessor, or in the root test at most $q^n$. Both bounds produce a convergent geometric tail. A limit greater than one, including infinity, forces divergence.
Choose ratios for factorials and long products. For a whole expression raised to $n$, take its root first. At $L=1$ switch methods. Both $1/n$ and $1/n^2$ give one under both tests, yet only the latter has a finite sum. Test alternating signs separately if the absolute series fails.
?Classify the series with terms $a_n=(-1)^n(2n)!/[6^n(n!)^2]$.
>In the ratio of magnitudes, the numerator gains $(2n+2)(2n+1)$. The denominator gains $6(n+1)^2$.
>Divide by $n^2$ to see the ratio tends to $4/6=2/3$. For large enough $n$, a ratio below $5/6$ gives a geometric ceiling.
>The magnitudes sum to a finite number. Thus the signed series is absolutely convergent, even if every negative sign is removed.
!The ratio of signed terms may be negative. Take absolute values before comparing to one.
@In a signal made of many frequency components, summable amplitude bounds control the total signal even if every phase happens to align.
~What does the root test say for $(n/(n+1))^{n^2}$?|The nth root is $(1+1/n)^{-n}$, which tends to $e^{-1}<1$. The series converges.

#intervals
Why are the endpoints separate problems?
A power series is a family of numerical series indexed by $x$. Near the center the powers shrink quickly enough to overpower many coefficients. Locate the region of absolute convergence, then replace $x$ by each boundary value and examine what remains.
\sum_{n=0}^{\infty}c_n(x-h)^n\quad |x-h|<R
If the absolute coefficient ratio has a positive finite limit $L$, the full ratio tends to $L|x-h|$. Thus $R=1/L$. A zero ratio limit gives convergence everywhere and an infinite limit gives only the center. Missing powers can make successive ratios undefined. Use the ratio between successive nonzero summands with their full powers, or use a root test.
At an endpoint the magnitude test often gives exactly one. A sign flip can then decide which bracket closes. A factor $(h-x)^n$ reverses the usual left-right sign pattern. With even powers both endpoints may have identical signs. Substitute directly every time.
?Find the interval for $\sum_{n=1}^\infty (3-2x)^n/n$.
>The absolute ratio tends to $|3-2x|$. Solving $|3-2x|<1$ gives $1<x<2$, with center $3/2$ and radius $1/2$.
>At $x=1$ the base is one and the harmonic series diverges. At $x=2$ the base is negative one and the alternating harmonic series converges conditionally.
>The interval is $(1,2]$. Check the center separately. Every term is zero there, as expected.
!The radius is half the width of the open interval. A multiplier inside the power rescales it.
@A local expansion used for calibration can fail outside a particular range. Testing endpoints tells you whether measurements exactly at the limits are admissible.
~What changes if the denominator becomes $n^2$?|The radius stays the same. Both endpoints now give absolute convergence by comparison with $\sum 1/n^2$, so the interval is $[1,2]$.

#expansions
Can an integral manufacture its own series?
Start with the geometric sum and identify the repeated block. Rewrite the target so the entire block takes the role of $u$. On any closed subinterval strictly inside the radius, power series can be integrated and differentiated term by term. The resulting power series have the same radius. Test the new endpoints again.
\frac1{1-u}=\sum_{n=0}^\infty u^n\quad |u|<1
For a squared denominator, differentiate with respect to $u$ and multiply by $u$. This gives $\sum_{n=1}^\infty n u^n=u/(1-u)^2$. For a factor $1/n$, integration is usually the faster operation. Integrate from a known point to fix the constant. Integrating $1/(1+t)$ from zero to $x$ gives $\ln(1+x)=x-x^2/2+x^3/3-\cdots$ inside $|x|<1$.
When composing, apply the radius condition to the entire substitution. For $1/(1+4x^2)$ take $u=-4x^2$, which restricts $|x|<1/2$. The sign comes from the alternating powers of the whole block.
?Find the first three nonzero terms of $\int_0^x\arctan(t^2)\,dt$ and its radius.
>Expand $1/(1+z^2)$ in powers of $-z^2$. Integrating from zero gives $\arctan z=z-z^3/3+z^5/5-\cdots$ for $|z|<1$.
>Replace $z$ by $t^2$. The powers become $2,6,10$. Integrate again to obtain $x^3/3-x^7/21+x^{11}/55-\cdots$.
>The general exponent is $4n+3$ and the denominator is $(2n+1)(4n+3)$. The radius is one. The integrated series even converges absolutely at both endpoints by comparison with $1/n^2$.
!Integration raises each exponent before dividing by the new exponent. The original coefficient stays attached.
@A simulation may need repeated evaluations of a function with no elementary primitive. A short integrated series can replace many small numerical integration steps near zero.
~What is $\sum_{n=1}^\infty n/3^n$?|Insert $u=1/3$ into $u/(1-u)^2$ to get $3/4$.

#taylor
What can one coefficient tell you about a high derivative?
Build a polynomial that agrees with a function at a point, then force its slope, concavity and higher derivatives to agree there too. The powers of $x-h$ separate those conditions perfectly. After $k$ differentiations only degree $k$ contributes at $h$, and it contributes $k!$ times its coefficient.
P_N(x)=\sum_{k=0}^N\frac{f^{(k)}(h)}{k!}(x-h)^k
The infinite version is a Taylor series. Centering it at zero gives a Maclaurin series. For $e^x$ the coefficients are $1/k!$. Sine keeps the odd powers with alternating signs starting positive. Cosine keeps the even powers with alternating signs starting at one. These three expansions converge to their functions for every real input. For $(1+x)^p$, the coefficient of degree $k$ is $p(p-1)\cdots(p-k+1)/k!$ with constant term one. This binomial expansion holds for $|x|<1$ and terminates for nonnegative integer powers.
Having every derivative does not force the series to represent the function. For example, extend $e^{-1/x^2}$ to zero by assigning zero there. Every derivative at zero vanishes because the exponential beats every inverse power. Its Taylor series is identically zero, yet the function is positive elsewhere. Equality requires the remainder to vanish as the degree grows.
?Find $f^{(12)}(0)$ for $f(x)=x^3e^{2x}$ without twelve product rules.
>In the exponential series the degree $k$ term is $2^kx^k/k!$. Multiplication by $x^3$ shifts its degree to $k+3$.
>Set $k+3=12$. The coefficient of degree twelve is $2^9/9!$.
>Multiply by $12!$ to recover the derivative. Cancel to get $12\cdot11\cdot10\cdot512=675840$.
!Read off the coefficient in powers centered at the requested evaluation point. Powers of $x$ directly give derivatives at zero only.
@A model of a lens can match a desired position and slope at the optical axis. Higher Taylor coefficients describe the first departures farther away.
~What is the tenth derivative of $x\cos(2x)$ at zero?|It is zero. Multiplying an even expansion by $x$ leaves only odd powers.

#error
How many terms earn a decimal place?
A polynomial gives an estimate. An error bound turns the estimate into an interval you can defend. Pick a nearby center where differentiation is easy, estimate the next derivative on the entire segment and compare the resulting bound with the requested tolerance.
|f(x)-P_N(x)|\le\frac{M|x-h|^{N+1}}{(N+1)!}
Taylor’s theorem places the next derivative at some point between $h$ and $x$ if the derivatives through order $N+1$ are continuous there. Any upper bound $M$ for its magnitude on the segment is safe. For sine and cosine use one. For an exponential use the larger endpoint value of the exponential, with the appropriate chain factors.
An alternating expansion with decreasing magnitudes tending to zero gives a second route. The next omitted magnitude bounds the error. If a result must round to a particular decimal, check that the entire error interval falls in one rounding bin. Rounding the polynomial too early spends some of the available tolerance.
?Estimate $\int_0^1\cos(x^2)\,dx$ with absolute error below $0.0002$.
>Substitute $x^2$ into the cosine series, then integrate the first three terms. This gives $1-1/(2!\cdot5)+1/(4!\cdot9)$.
>Successive denominators $(2k)!(4k+1)$ grow, so the alternating bound applies. The next magnitude is $1/(6!\cdot13)=1/9360$, below $0.0002$.
>The next correction is negative. The integral lies between the three-term value and that value minus $1/9360$. The rounded estimate $0.90463$ still meets the requested tolerance.
!The derivative bound must cover every intermediate input. Using just the derivative at the center can even produce a false zero bound.
@When approximating a sensor response on a small interval, an engineer can choose the lowest polynomial degree that meets an error budget.
~Why can a cubic approximation to sine use the fifth-order error bound near zero?|The fourth coefficient vanishes, so the cubic Maclaurin polynomial is also the fourth-degree truncation. Taylor’s theorem then gives $|x|^5/120$.
`
