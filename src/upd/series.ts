export const series = String.raw`
#sequences
How can you be sure that every later term stays close?
Suppose a sensor’s error after reading $n$ is $1/n$. You want the error to stay below $0.01$. Reading one hundred lands exactly on the boundary, but every reading after it is safely inside.
^Now ask for an error smaller than $0.001$. You can still satisfy the request by waiting past reading one thousand. This ability to meet any positive tolerance and stay there is what convergence means.
^A sequence gives one output for each integer index in its domain. Draw a band of half-width $\varepsilon$ around the proposed limit $L$. You need a cutoff $N$ after which every dot lies inside it.
\forall\varepsilon>0\;\exists N\;\forall n>N\quad |a_n-L|<\varepsilon
For a ratio of polynomials, divide through by the largest power of $n$. For a difference of square roots, multiply and divide by their sum to expose the difference inside.
If a numerator oscillates, ask how far it can get from zero. Since $|\sin n|\le1$, the sequence $\sin(n)/n$ stays within $1/n$ of zero. That distance shrinks even though the sign keeps changing.
By contrast, $(-1)^n$ keeps jumping between two heights. Its even and odd terms have different limits, so the sequence diverges. Being bounded alone cannot guarantee convergence.
For a recursive sequence, try to show that it increases and stays below a ceiling, or decreases and stays above a floor. A bounded monotone sequence converges. In the increasing case it approaches the least upper bound.
Once you have proved convergence, you can pass the limit through a continuous update rule. Solving that equation identifies the limit.
?Starting at $a_1=1$, iterate $a_{n+1}=\sqrt{6+a_n}$. Find the limit and justify its existence.
&Which interval keeps every output of this recurrence under control?
>If $1\le a_n\le3$, the next term is between $\sqrt7$ and $3$. The initial term starts in this interval of inputs, so induction keeps every term in $[1,3]$.
&Why will an increase on the first step persist?
>The first update increases the value from one to $\sqrt7$. The update $x\mapsto\sqrt{6+x}$ preserves order. Apply it to both sides of $a_1<a_2$ and you get $a_2<a_3$. Repeat to see why each step increases. The bound of three now guarantees convergence.
&Once convergence is established, which candidate limit is still possible?
>Call the limit $L$. The square root is continuous here, so $L=\sqrt{6+L}$. Squaring gives $L^2-L-6=0$, or $(L-3)(L+2)=0$. Only three lies in the interval we proved contains every term.
!A fixed point is only a candidate. The rule $a_{n+1}=1-a_n$ has fixed point $1/2$ yet starting at zero gives an endless oscillation.
@A sensor can alternate above and below a calibration target while the size of the error shrinks. The band measures reliability after a specified reading.
~Does a convergent sequence have to be monotone?|No. The sign of $(-1)^n/n$ changes forever while its distance to zero is exactly $1/n$.

#sums
What does an infinite addition actually mean?
Imagine pouring half a cup of water into a container, then a quarter cup, then an eighth. The amounts you add get smaller. What happens to the amount already in the container?
^The running totals are $1/2$, $3/4$, $7/8$ and so on. After $n$ pours the gap to a full cup is $2^{-n}$. The total approaches one, so this infinite sum is one.
^These totals are the partial sums $S_n$ of a series. They form a new sequence. The series converges precisely when that sequence approaches a finite number. For a series starting at one, put $S_0=0$. Subtracting consecutive totals recovers a single term.
S_N=\sum_{n=1}^{N}a_n\qquad a_n=S_n-S_{n-1}
If the totals converge, consecutive totals approach the same number. Their difference must approach zero. That is why a series diverges whenever its individual terms fail to approach zero.
Passing this test leaves a question open. The harmonic series adds smaller and smaller terms, yet its sum keeps growing. Group the terms after one in blocks of two, four, eight and so on.
$(\tfrac12)\quad(\tfrac13+\tfrac14)\quad(\tfrac15+\tfrac16+\tfrac17+\tfrac18)$
Each block from $2^k+1$ to $2^{k+1}$ has $2^k$ terms, each at least $1/2^{k+1}$. So every block adds at least a half.
For a geometric sum with first term $A$ and common ratio $r$, multiply the sum of $N$ terms by $r$ and subtract it from the original. The matching terms cancel.
$(1-r)S_N=A(1-r^N)$
When $|r|<1$, the last power vanishes and $S=A/(1-r)$. Use the actual first term even if the index starts above zero. For nonzero $A$ and $|r|\ge1$, the terms fail the zero test.
?Evaluate $\sum_{n=1}^{\infty}1/[n(n+2)]$ without treating divergent sums as numbers.
&Which two simpler fractions would produce this denominator?
>The two denominators differ by two. Subtract their reciprocals and combine the fractions to see the factor that needs correcting.
^$\dfrac1n-\dfrac1{n+2}=\dfrac2{n(n+2)}$
^Divide by two to get the original term.
&If you stop at $N$, which terms have no partner to cancel them?
>Write out the positive and negative lists through $N$. The positives have denominators one through $N$. The negatives have denominators three through $N+2$. Cancel the common middle section before taking a limit.
^$S_N=\tfrac12\left(1+\tfrac12-\dfrac1{N+1}-\dfrac1{N+2}\right)$
&Which surviving terms disappear when $N$ grows?
>Only the tail terms vanish in the limit. The sum is $3/4$. The exact tail is positive, in agreement with increasing partial sums.
!Splitting the infinite expression into two separate harmonic tails creates two divergent series. Cancel at a finite cutoff first.
@Repeated reflections of a signal can add delayed copies at half the previous amplitude. The total gain comes from a geometric series beginning with the original signal.
~If $S_N$ tends to five, what happens to $\sum_{N=1}^{\infty}S_N$?|It diverges. Its individual terms approach five, even though the original series sums to five.

#comparison
Which side of the inequality can settle the question?
Imagine setting aside less money each week than a friend who will spend at most a hundred pesos in total. With nonnegative amounts, your own total cannot exceed that ceiling either.
^The direction of this comparison matters. Spending less than someone with an unlimited budget tells you almost nothing. Spending at least as much as someone whose total grows without bound forces your total to grow without bound too.
^For a nonnegative series, every partial sum is at least as large as the last. A finite upper bound therefore gives convergence. It is enough for a comparison to hold from some point onward, since finitely many initial terms add only a fixed amount.
0\le a_n\le b_n\quad \sum b_n<\infty\;\Longrightarrow\;\sum a_n<\infty
Look at the largest powers first. For example, $1/(n^2+3n)$ behaves like $1/n^2$ for large $n$. Dividing the first term by the second gives $1/(1+3/n)$, which tends to one.
More generally, if two positive terms have a ratio approaching a positive finite constant, each is eventually bounded by a fixed multiple of the other. Either both sums converge or both diverge.
Why is the series $\sum 1/n^p$ a useful comparison? Draw rectangles of width one under a positive, continuous, decreasing curve. For the sum after $N$, the integral starting at $N+1$ gives a lower bound. Starting at $N$ gives an upper bound.
Integrating $x^{-p}$ to infinity gives a finite area when $p>1$. For $p=1$ you get a growing logarithm. For $0<p<1$ a positive power keeps growing. For $p\le0$ the terms themselves fail to vanish.
The rectangle argument also works for decreasing functions with logarithms, where comparing only powers may leave the question open.
?Does $\sum_{n=2}^{\infty}1/(n\sqrt{\ln n})$ converge?
&Can the terms be treated as heights of decreasing rectangles?
>The denominator increases and stays positive for $x\ge2$. The integrand is continuous and decreasing there. Comparing from above with the divergent harmonic series for large $n$ would decide nothing.
&Which substitution fits the factor $1/x$ in the corresponding integral?
>Let $u=\ln x$. Then $dx/x=du$, and the remaining denominator is $\sqrt u$. Changing the endpoints as well gives
^$\int_{\ln2}^{\ln R}u^{-1/2}\,du=2(\sqrt{\ln R}-\sqrt{\ln2})$
&What does the area under the curve force the rectangle sum to do?
>This grows without bound. The lower area bound forces the positive sum to diverge, despite its terms tending to zero.
!A ratio tending to zero means the numerator sequence is smaller in scale. If the denominator series diverges, that comparison alone cannot decide the smaller series.
@To budget the energy left in an infinite sequence of fading pulses, an area bound gives an upper limit on everything after the last measured pulse.
~Does $1/(n^2+\sin^2 n)$ sum to a finite value?|Yes. Its denominator is at least $n^2$, so the convergent square-reciprocal series supplies a ceiling.

#alternating
How can cancellation come with an error bar?
Take a step of length one to the right, then half a unit back, then a third forward. Your positions are $1$, $1/2$ and $5/6$. Each new step puts you between your previous two positions.
^If the steps keep alternating and their magnitudes decrease to zero, those enclosing intervals shrink to a single point. That point is the sum of the series.
^This gives a way to measure the error before you know the answer. After any partial sum, the next step takes you across or up to the target. Your error can be no greater than the length of that step.
b_n\downarrow0\quad S=\sum_{n=1}^\infty(-1)^{n-1}b_n\quad |S-S_N|\le b_{N+1}
For a series starting positive, pair each positive term with the smaller negative term that follows. Each pair adds a nonnegative amount, so the even partial sums rise or stay level. The odd partial sums move downward and bound them from above.
Both sets of totals settle because each is monotone and bounded. The gap between neighboring totals is just one term. As that gap shrinks to zero, the limits agree.
Check when the magnitudes actually start decreasing. If that begins later, use the error estimate only in that part of the series.
If you see $\cos(n\pi)$, write it as $(-1)^n$ to expose the alternating signs. Then check the series of absolute values as well. A finite sum of magnitudes gives absolute convergence. If only the signed sum converges, the convergence is conditional.
?For $1-1/2+1/3-1/4+\cdots$, bracket the sum after four terms and guarantee error at most $0.01$.
&What happens to the magnitudes, and would their sum converge by itself?
>The magnitudes decrease to zero, but their sum is harmonic. The convergence is conditional.
&Which two partial sums bracket the answer after four terms?
>Group the first four terms in pairs. The first pair gives $1/2$ and the second gives $1/12$. The next term is positive.
^$S_4=7/12\qquad S_5=7/12+1/5=47/60$
^The sum lies between those two values. The fifth term tells us how wide that interval is.
&How small must the first omitted term be to meet the tolerance?
>After $N$ terms the first omitted magnitude is $1/(N+1)$. Requiring it to be at most $1/100$ gives $N+1\ge100$. Thus $99$ terms suffice. The actual error can be smaller than the bound.
!Changing signs alone proves nothing. If the magnitudes tend to a positive constant, even the necessary zero-term condition fails.
@Successive corrections in a numerical approximation may alternate above and below the target. The next correction can certify when it is safe to stop.
~If magnitudes sometimes increase, must an alternating series diverge?|No. This test may be inconclusive. For example $(2+(-1)^n)/n^2$ sometimes increases yet is bounded by $3/n^2$, so attaching alternating signs still gives absolute convergence.

#absolute-series
When can signs be ignored?
Think about a walk with signed steps along a line. If your total distance is finite, your final position must settle down. No matter which way the last few steps point, they can only move you by the distance you have left.
^This is why adding the magnitudes is useful. A finite total for $\sum |a_n|$ guarantees convergence of $\sum a_n$. The positive and negative contributions each have a finite total of their own.
^The reverse can fail. Alternating steps may cancel enough to keep the position stable while the total distance keeps growing. For terms with factorials, comparing the lengths of successive steps is often the simplest test.
L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\qquad L=\lim_{n\to\infty}\sqrt[n]{|a_n|}
Pick the operation that removes the most clutter. For factorials, divide one magnitude by the previous one so the common factors cancel. This needs eventually nonzero terms. For an expression raised to the $n$th power, try an $n$th root.
If the resulting limit $L$ is below one, choose a number $q$ between $L$ and one. In the ratio test, each late magnitude is at most $q$ times its predecessor. In the root test each late magnitude is at most $q^n$. Either way a convergent geometric sum bounds the tail.
A limit above one, including infinity, forces divergence because the terms cannot approach zero.
If $L=1$, the test cannot decide. Both $1/n$ and $1/n^2$ give a limit of one under both tests. Only the second series converges. Try comparing the terms or testing for alternating cancellation.
?Classify the series with terms $a_n=(-1)^n(2n)!/[6^n(n!)^2]$.
&Which factors survive when you divide consecutive magnitudes?
>Write out the next factorial as $(2n+2)(2n+1)(2n)!$. The shared $(2n)!$ cancels. Downstairs, each of the two factorials gains a factor of $n+1$ and the power of six gains a six.
^$\left|\dfrac{a_{n+1}}{a_n}\right|=\dfrac{(2n+2)(2n+1)}{6(n+1)^2}$
&What number does that ratio approach?
>Divide by $n^2$ to see the ratio tends to $4/6=2/3$. For large enough $n$, a ratio below $5/6$ gives a geometric ceiling.
&What does a convergent sum of magnitudes guarantee about the original signs?
>The magnitudes sum to a finite number. Thus the signed series is absolutely convergent, even if every negative sign is removed.
!The ratio of signed terms may be negative. Take absolute values before comparing to one.
@In a signal made of many frequency components, summable amplitude bounds control the total signal even if every phase happens to align.
~What does the root test say for $(n/(n+1))^{n^2}$?|The nth root is $(1+1/n)^{-n}$, which tends to $e^{-1}<1$. The series converges.

#intervals
Why are the endpoints separate problems?
Think of $x$ as a dial. Each setting in a power series produces a different numerical series. In $\sum_{n=1}^\infty x^n/n$, turning the dial from $1$ to $-1$ leaves every magnitude unchanged but makes the signs alternate.
^At $x=1$ you have the divergent harmonic series. At $x=-1$ the alternating series converges. A test based only on the size of $x$ cannot see the difference.
^First find how far you can move from the center while keeping absolute convergence. Then plug each endpoint into the original formula to find out which ends belong.
\sum_{n=0}^{\infty}c_n(x-h)^n\quad |x-h|<R
For a series centered at $h$, successive powers differ by a factor of $x-h$. If the absolute ratio of successive coefficients approaches a positive finite $L$, the full ratio approaches $L|x-h|$ away from the center.
Solve $L|x-h|<1$. The allowed distance from $h$ is less than $1/L$, so that is the radius. A coefficient ratio tending to zero gives convergence everywhere. An infinite ratio leaves only the center.
If some powers are missing, ratios of consecutive coefficients may be undefined. Compare successive nonzero terms with their actual powers included, or try the root test.
At each end, plug the value directly into the series. A power of $h-x$ reverses the expected pattern of signs, and even powers can give the same signs at both ends. Include an endpoint only if its numerical series converges.
?Find the interval for $\sum_{n=1}^\infty (3-2x)^n/n$.
&What inequality forces the powers to shrink?
>Away from the center the absolute ratio is $|3-2x|n/(n+1)$. The last factor tends to one, so require $-1<3-2x<1$. Subtract three and divide by negative two, reversing both inequalities.
^$-4<-2x<-2\quad 1<x<2$
^The midpoint is $3/2$ and the radius is $1/2$.
&Which numerical series do you get at each endpoint?
>At $x=1$ the base is one and the harmonic series diverges. At $x=2$ the base is negative one and the alternating harmonic series converges conditionally.
&Which brackets record those decisions, and what happens at the center?
>The interval is $(1,2]$. Check the center separately. Every term is zero there, as expected.
!The radius is half the width of the open interval. A multiplier inside the power rescales it.
@A local expansion used for calibration can fail outside a particular range. Testing endpoints tells you whether measurements exactly at the limits are admissible.
~What changes if the denominator becomes $n^2$?|The radius stays the same. Both endpoints now give absolute convergence by comparison with $\sum 1/n^2$, so the interval is $[1,2]$.

#expansions
Can an integral manufacture its own series?
Suppose you want a polynomial approximation to $\ln(1+x)$ near zero. Its derivative $1/(1+x)$ is easier to recognize. It is a geometric sum with common ratio $-x$ when $|x|<1$.
^$\dfrac{1}{1+x}=1-x+x^2-x^3+\cdots$
^Integrate each term from zero to $x$. The starting value $\ln 1=0$ fixes the constant. The first terms are $x-x^2/2+x^3/3$.
^Inside the radius of convergence, you can differentiate or integrate a power series term by term. The radius stays the same. At the endpoints the new coefficients may change the answer, so test them again.
\frac1{1-u}=\sum_{n=0}^\infty u^n\quad |u|<1
Choose the geometric ratio by asking which expression replaces $u$ in $1/(1-u)$. For $1/(1+4x^2)$, you need $u=-4x^2$. The powers of this whole block generate the alternating signs.
Apply the convergence condition to the same block. Here $4x^2<1$ means $|x|<1/2$.
If you need a squared denominator, differentiate the geometric series in $u$. Each power brings down its exponent. Multiplying by $u$ restores the original exponent.
$\sum_{n=1}^\infty nu^n=\dfrac{u}{(1-u)^2}\qquad(|u|<1)$
If the coefficients contain a divisor like $n$, try integration instead. Use a lower limit where you know the function value. This takes care of the constant automatically.
?Find the first three nonzero terms of $\int_0^x\arctan(t^2)\,dt$ and its radius.
&Whose derivative is $1/(1+z^2)$, and what geometric ratio fits?
>Expand $1/(1+z^2)$ in powers of $-z^2$. Integrating from zero gives $\arctan z=z-z^3/3+z^5/5-\cdots$ for $|z|<1$.
&How does replacing $z$ by $t^2$ change the powers before integration?
>Replacing $z$ by $t^2$ doubles every exponent. The first three terms become $t^2-t^6/3+t^{10}/5$. Integration raises each power by one and divides its coefficient by that new power.
^$\dfrac{x^3}3-\dfrac{x^7}{3\cdot7}+\dfrac{x^{11}}{5\cdot11}+\cdots$
&Which general term tells you the radius and the endpoint behavior?
>The general exponent is $4n+3$ and the denominator is $(2n+1)(4n+3)$. The radius is one. The integrated series even converges absolutely at both endpoints by comparison with $1/n^2$.
!Integration raises each exponent before dividing by the new exponent. The original coefficient stays attached.
@A simulation may need repeated evaluations of a function with no elementary primitive. A short integrated series can replace many small numerical integration steps near zero.
~What is $\sum_{n=1}^\infty n/3^n$?|Insert $u=1/3$ into $u/(1-u)^2$ to get $3/4$.

#taylor
What can one coefficient tell you about a high derivative?
If a polynomial contains the term $7x^3$, differentiating three times turns it into $7\cdot3\cdot2\cdot1=42$. What happens to the other powers when you then put $x=0$?
^Lower powers have already disappeared. Higher powers still contain a factor of $x$, so they vanish at zero. The cubic coefficient is the only one that contributes.
^That is why a Taylor polynomial uses powers of $x-h$ around the center $h$. After $k$ derivatives, the degree-$k$ term contributes $k!$ times its coefficient at the center. Match those derivatives and you can build a polynomial that behaves like the original function nearby.
P_N(x)=\sum_{k=0}^N\frac{f^{(k)}(h)}{k!}(x-h)^k
The infinite version is the Taylor series. When the center is zero, it is called a Maclaurin series. Start with $e^x$. Every derivative at zero is one, so the coefficient of degree $k$ is $1/k!$.
Sine and cosine have a repeating pattern of derivatives. Sine keeps the odd powers and cosine keeps the even ones. Each alternates signs.
$\sin x=x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\cdots$
$\cos x=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\cdots$
These two series and the exponential converge to their functions for every real input. For $(1+x)^p$, start with one and use the following coefficient at degree $k\ge1$.
$\dfrac{p(p-1)\cdots(p-k+1)}{k!}$
The binomial expansion holds for $|x|<1$. For nonnegative integer $p$ it stops after degree $p$ and holds for every real $x$.
To conclude that a Taylor series equals the original function, check that the remainder tends to zero. For example, set $f(0)=0$ and $f(x)=e^{-1/x^2}$ elsewhere. The exponential decays faster than every power of $x$ near zero, so every derivative at zero vanishes. Its Taylor series is zero even where the function is positive.
?Find $f^{(12)}(0)$ for $f(x)=x^3e^{2x}$ without twelve product rules.
&How does the factor $x^3$ shift each term of the exponential?
>In the exponential series the degree $k$ term is $2^kx^k/k!$. Multiplication by $x^3$ shifts its degree to $k+3$.
&Which original degree ends up at degree twelve?
>Set $k+3=12$. The coefficient of degree twelve is $2^9/9!$.
&What multiplier converts that coefficient into a derivative?
>The coefficient of $x^{12}$ is the twelfth derivative at zero divided by $12!$. Multiply back by $12!$ and cancel the common factorial.
^$\dfrac{12!}{9!}2^9=12\cdot11\cdot10\cdot512=675840$
!Read off the coefficient in powers centered at the requested evaluation point. Powers of $x$ directly give derivatives at zero only.
@A model of a lens can match a desired position and slope at the optical axis. Higher Taylor coefficients describe the first departures farther away.
~What is the tenth derivative of $x\cos(2x)$ at zero?|It is zero. Multiplying an even expansion by $x$ leaves only odd powers.

#error
How many terms earn a decimal place?
Imagine reporting an estimate of $2.37$. If the error might be $0.2$, the second decimal tells your reader very little. If the error is at most $0.001$, the true value is trapped between $2.369$ and $2.371$.
^A polynomial gives you an estimate. A bound on the part you left out tells you which digits you can defend. For a Taylor approximation, the next derivative helps control that missing part.
^Pick a center where the derivatives are easy to evaluate. Find a bound $M$ for the magnitude of the next derivative all the way from the center to the target. Then compare the resulting error bound with the accuracy you need.
|f(x)-P_N(x)|\le\frac{M|x-h|^{N+1}}{(N+1)!}
Suppose you keep terms through degree $N$. If the derivatives through order $N+1$ are continuous on the segment, Taylor’s theorem uses the next derivative at some intermediate point. We rarely know exactly which point.
That is why $M$ must bound the derivative magnitude over the entire segment. For sine or cosine itself, one works. For $e^x$, use the value at the larger endpoint. When the input is scaled, include the factors from the chain rule.
If the terms alternate with magnitudes decreasing to zero, a shorter route is available. The first omitted magnitude bounds the error.
Keep extra digits until the end. If the answer must round correctly to a given decimal place, check that both ends of the error interval round to the same number.
?Estimate $\int_0^1\cos(x^2)\,dx$ with absolute error below $0.0002$.
&Which powers appear after you put $x^2$ into the cosine series and integrate?
>Substitute $x^2$ for the angle in the cosine series. The first three terms become $1-x^4/2!+x^8/4!$. Integrating from zero to one divides the last two coefficients by five and nine.
^$1-\dfrac1{2!\cdot5}+\dfrac1{4!\cdot9}$
&Why can the next term bound the remaining error?
>Successive denominators $(2k)!(4k+1)$ grow, so the alternating bound applies. The next magnitude is $1/(6!\cdot13)=1/9360$, below $0.0002$.
&On which side of your estimate does the exact value lie?
>The next correction is negative. The integral lies between the three-term value and that value minus $1/9360$. The rounded estimate $0.90463$ still meets the requested tolerance.
!The derivative bound must cover every intermediate input. Using just the derivative at the center can even produce a false zero bound.
@When approximating a sensor response on a small interval, an engineer can choose the lowest polynomial degree that meets an error budget.
~Why can a cubic approximation to sine use the fifth-order error bound near zero?|The fourth coefficient vanishes, so the cubic Maclaurin polynomial is also the fourth-degree truncation. Taylor’s theorem then gives $|x|^5/120$.
`
