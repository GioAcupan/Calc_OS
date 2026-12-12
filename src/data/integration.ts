export const integration = String.raw`
#anti
If you know the velocity, how much of the journey can you recover?
An antiderivative of $f$ on an interval is a function $F$ with $F'=f$. Velocity alone cannot tell you where a trip began. The same is true for any rate. Adding a constant changes the initial value without touching the derivative. Conversely two primitives differ by a constant on an interval, since their difference has zero derivative.
\int x^p\,dx=\frac{x^{p+1}}{p+1}+C\quad(p\ne-1)\qquad \int\frac{dx}{x}=\ln|x|+C
Read $\int f(x)\,dx$ as a request for the whole family $F(x)+C$. Constants pull outside and sums split. Rewrite every root and reciprocal as a power before you raise the exponent by one and divide. The exceptional exponent $-1$ would divide by zero, so it needs a log.
The first rules to memorize come from reversing derivatives. $\int e^x dx=e^x+C$, $\int\cos x\,dx=\sin x+C$ and $\int\sin x\,dx=-\cos x+C$. For a linear input $ax+b$, divide the primitive by $a\ne0$. Verify by differentiation.
?Find $F$ if $F'(x)=(3x^2-2\sqrt{x}+4)/x$ for $x>0$ and $F(1)=5$.
>Distribute the denominator. This exposes $3x-2x^{-1/2}+4x^{-1}$.
>Integrate term by term. $F(x)=\tfrac32x^2-4\sqrt{x}+4\ln x+C$.
>Substitute $1$ to get $5=3/2-4+C$, so $C=15/2$. Differentiate the root term to recover $-2/\sqrt{x}$.
!The division rule works for a linear input because its derivative is constant. Differentiating $\sin(x^2)$ introduces an extra $2x$.
@Two tanks can receive water at the same rate and end at different levels. The starting volumes are the constants.
~How many constants are needed for a primitive of $1/x$ on its entire domain?|You may choose two independent constants, one on each side of zero. Differentiation cannot link disjoint intervals.

#sub
Which expression would you like to replace with one letter?
Substitution reverses the chain rule. If you can identify an inner expression and its derivative nearby, replace both as a single package. The differential records the scale of the new variable.
\int f(g(x))g'(x)\,dx=F(g(x))+C\quad\text{when }F'=f
Circle the expression inside the outermost power, root, denominator or trig function. Differentiate it on the side. Compare with what remains, including constant factors. Set $u=g(x)$ and $du=g'(x)dx$. A successful substitution leaves no stray $x$ in the transformed integral.
For definite integrals change both bounds to $g(a),g(b)$ or return to $x$ before using the original bounds. Decreasing substitutions reverse the limits naturally. For algebraic roots try solving for $x$ in terms of $u$. In particular $u=\sqrt{x}$ gives $x=u^2$ and $dx=2u\,du$.
?Evaluate $\int_0^1 x^3\sqrt{1+x^2}\,dx$.
>The root suggests $u=1+x^2$. Only $x\,dx=du/2$ is absorbed. Convert the remaining $x^2$ into $u-1$.
>The endpoints become $1,2$. The new integral is $\tfrac12\int_1^2 (u^{3/2}-u^{1/2})\,du$.
>Evaluate $[u^{5/2}/5-u^{3/2}/3]_1^2$. The result is $2(\sqrt2+1)/15$. It lies between $1/4$ and $\sqrt2/4$, as the original integrand predicts.
!You can correct a missing numerical factor by multiplying outside. A missing variable factor must be accounted for algebraically.
@A cyclist records energy per kilometer. Multiplying by speed converts it to energy per hour. The factor changing units plays the role of $g'$.
~How would you remove both a cube root and a square root of $x$?|Use $u=x^{1/6}$ for positive $x$. Then $x=u^6$, $dx=6u^5du$, and both roots become integer powers.

#forms
Can a single numerator point to two different primitives?
A denominator with its derivative upstairs suggests a logarithm. A constant over a sum of squares suggests an arctangent. Splitting the numerator can expose both. Complete the square before deciding.
\int\frac{du}{u}=\ln|u|+C\qquad\int\frac{du}{a^2+u^2}=\frac1a\arctan\frac ua+C
For $a>0$, $\int du/\sqrt{a^2-u^2}=\arcsin(u/a)+C$ inside $|u|<a$. A plus sign under the root gives $\int du/\sqrt{a^2+u^2}=\operatorname{arsinh}(u/a)+C=\ln(u+\sqrt{u^2+a^2})+C'$ with the constant adjusted. Also $\int b^u\,du=b^u/\ln b+C$ for $b>0,b\ne1$.
Define $\sinh u=(e^u-e^{-u})/2$ and $\cosh u=(e^u+e^{-u})/2$. Each differentiates to the other and $\cosh^2u-\sinh^2u=1$. Thus $\tanh u=\sinh u/\cosh u$ differentiates to $1/\cosh^2u$, and integrates to $\ln(\cosh u)+C$.
?Compute $\int(3x+1)/(x^2+2x+5)\,dx$.
>Call the denominator $D=(x+1)^2+4$. Its derivative is $2x+2$, so $3x+1=\tfrac32D'-2$.
>The first part gives $\tfrac32\ln D$. For the rest put $u=x+1$ and $a=2$.
>The answer is $\tfrac32\ln D-\arctan((x+1)/2)+C$. The squared term plus four is always positive.
!An arctangent needs a factor $1/a$ outside. An arcsine over a square root does not.
@When signal strength follows a bell-like profile $1/(1+t^2)$, its accumulated strength follows an arctangent.
~Why does $\int du/(a^2-u^2)$ give a logarithm?|Split it into $[1/(a+u)+1/(a-u)]/(2a)$ for $a>0$. The result is $(1/(2a))\ln|(a+u)/(a-u)|+C$ on each interval.

#definite
How can infinitely many thin slices collapse to two endpoint values?
Partition $[a,b]$ into $n$ intervals of width $h=(b-a)/n$. Sum $f(a+ih)h$ from $i=1$ to $n$. For continuous $f$ the limiting signed area is independent of the sample points. This is the definite integral. The Fundamental Theorem of Calculus links accumulation to differentiation.
\frac{d}{dx}\int_a^x f(t)\,dt=f(x)\qquad\int_a^b f(x)\,dx=F(b)-F(a)
Moving the right edge a little adds a strip whose area is approximately height times width. Dividing by the width gives the height in the limit. Thus the accumulation function is a primitive, and subtracting its value at the left endpoint fixes the constant. Here $F'=f$.
Reversing the bounds negates an integral. Splitting at an interior point adds the pieces. For two moving endpoints use $f(v)v'-f(u)u'$ on $\int_{u(x)}^{v(x)}f(t)\,dt$. The average height is the integral divided by $b-a$. For a continuous function this height occurs somewhere on the interval.
?Recover $\int_0^2 x^2\,dx$ from a right-endpoint sum.
>Each width is $2/n$. The $i$th height is $(2i/n)^2$. Thus the sum is $(8/n^3)\sum_{i=1}^n i^2$.
>Use $\sum i^2=n(n+1)(2n+1)/6$. The leading term of the product is $2n^3$, so the limit is $8/3$.
>Check by the theorem. $[x^3/3]_0^2=8/3$. The mean height $4/3$ lies between $0$ and $4$.
!Negative heights subtract. For distance traveled integrate the absolute value of velocity, splitting at sign changes.
@A utility meter integrates varying power in kilowatts over hours. The difference of two readings gives energy in kilowatt-hours.
~Differentiate $\int_x^{x^2}e^{-t^2}dt$ without integrating.|The upper strip contributes $2xe^{-x^4}$ and the lower strip subtracts $e^{-x^2}$. No elementary primitive is needed.

#parts
Which factor gets simpler each time you differentiate it?
The product rule says $(uv)'=u'v+uv'$. Integrating and rearranging lets you move a derivative from one factor to another. Pay the boundary term and aim to reduce the work left over.
\int u\,dv=uv-\int v\,du\qquad \int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du
Choose $dv$ you can integrate immediately. Choose $u$ that becomes simpler when differentiated. Logarithms and inverse trig functions usually make good choices, followed by polynomials. For a lone log, take $dv=dx$. For $\int x^2 e^x dx$ list descending derivatives $x^2,2x,2,0$ against repeated primitives of $e^x$. Alternating diagonal products give $e^x(x^2-2x+2)+C$.
If the integral returns after two passes, name it and solve the resulting equation. That apparent loop is valuable when the returning coefficient differs from one.
?Find $I=\int e^{2x}\cos x\,dx$.
>Keep $dv=e^{2x}dx$ in both passes. With $u=\cos x$ the first gives $I=\tfrac12e^{2x}\cos x+\tfrac12J$ where $J=\int e^{2x}\sin x\,dx$.
>A second pass yields $J=\tfrac12e^{2x}\sin x-\tfrac12 I$. Keep the negative sign.
>Substitute and gather terms. $\tfrac54 I=\tfrac12e^{2x}\cos x+\tfrac14e^{2x}\sin x$. Thus $I=e^{2x}(2\cos x+\sin x)/5+C$.
!A mnemonic like LIATE is a suggestion. Check whether the new integral actually loses complexity. For $xe^{x^2}$ use substitution.
@In economics, splitting the change in price times quantity into a price effect and a quantity effect uses this same product identity.
~What is $\int_0^1 x^m\ln x\,dx$ for $m>-1$?|Take $u=\ln x$ and $v=x^{m+1}/(m+1)$. The boundary product tends to zero at both ends. Integrate the remainder to get $-1/(m+1)^2$.

#powers
Is there an odd factor you can save for later?
Trig integrals are often substitution problems with the differential disguised as part of a power. Count odd and even powers before expanding anything.
\sin^2 x=\frac{1-\cos2x}{2}\qquad \cos^2 x=\frac{1+\cos2x}{2}
For $\sin^m x\cos^n x$ with nonnegative integer powers, reserve one sine when $m$ is odd and convert the rest to cosines. Put $u=\cos x$. Reverse the roles for odd $n$. If both are even, reduce powers with the double-angle formulas. For unequal frequencies try $2\sin A\cos B=\sin(A+B)+\sin(A-B)$.
For $\tan^m x\sec^n x$, reserve $\sec^2x\,dx$ when $n$ is positive and even. Otherwise an odd positive tangent power with at least one secant lets you save $\sec x\tan x\,dx$. Convert with $\sec^2x=1+\tan^2x$. The backup primitive is $\int\sec x\,dx=\ln|\sec x+\tan x|+C$, obtained by multiplying by $(\sec x+\tan x)/(\sec x+\tan x)$.
?Evaluate $\int_0^{\pi/2}\sin^3 x\cos^4 x\,dx$.
>Reserve $\sin x\,dx$. Write the remaining sine square as $1-\cos^2x$.
>With $u=\cos x$, $du=-\sin x\,dx$ and the bounds go from $1$ to $0$. Reverse them to absorb the sign.
>Integrate $\int_0^1(u^4-u^6)du=1/5-1/7=2/35$. The positive answer fits the first quadrant.
!Saving $\cos x$ when its power is even leaves a stray odd power. Inspect what survives before committing.
@Averaging squared alternating voltage uses the constant term in $\sin^2x$. The cosine term contributes zero over a period.
~How do you start $\int\sec^3x\,dx$?|Use parts with $u=\sec x$, $dv=\sec^2x\,dx$. Replacing $\tan^2x$ by $\sec^2x-1$ returns the original integral, giving $(\sec x\tan x+\ln|\sec x+\tan x|)/2+C$.

#roots
Which triangle turns the radical into a single side?
The radicand, after completing the square, tells you which Pythagorean identity will remove the root. Choose an angle interval that controls the sign of every absolute value. Assume $a>0$.
\sqrt{a^2-x^2}:\ x=a\sin t\quad \sqrt{a^2+x^2}:\ x=a\tan t\quad \sqrt{x^2-a^2}:\ x=a\sec t
For the first use $-\pi/2\le t\le\pi/2$, giving $a\cos t$. For the second use the open interval with the same endpoints, giving $a\sec t$. For the third on $x\ge a$ choose $0\le t<\pi/2$ to get $a\tan t$. On $x\le-a$ substitute $-x$ first. Transform $dx$ and all remaining factors.
Draw a triangle or solve the defining identity to return to $x$. Compare with a quick substitution before doing this work. A visible $x\,dx$ next to a function of $x^2$ often removes the root directly.
?Compute $\int x^2/\sqrt{9-x^2}\,dx$ for $|x|<3$.
>Let $x=3\sin t$. Both $dx$ and the denominator contain $3\cos t$ so only $9\int\sin^2t\,dt$ remains.
>Reduce the power. The result is $(9/2)(t-\sin t\cos t)+C$.
>Replace $t$ by $\arcsin(x/3)$ and $\cos t$ by $\sqrt{9-x^2}/3$. This gives $\tfrac92\arcsin(x/3)-\tfrac{x}{2}\sqrt{9-x^2}+C$.
!$\sqrt{\tan^2t}=|\tan t|$. A triangle without an angle interval can hide a sign error.
@The cross section of a cylindrical tank contains $\sqrt{a^2-x^2}$. Measuring the depth by an angle converts the curved boundary into an arc.
~How could you remove $\sqrt{x^2+a^2}$ without trigonometry?|Set $x=a\sinh t$. Then the radical and the factor in $dx$ both become $a\cosh t$.

#fractions
What simpler fractions could have produced this denominator?
Reverse the process of finding a common denominator. A rational function splits into a polynomial and contributions from each irreducible factor. Divide first whenever the numerator degree is at least the denominator degree.
\frac{P(x)}{(x-a)^2(x^2+1)}\qquad =\frac A{x-a}+\frac B{(x-a)^2}+\frac{Cx+D}{x^2+1}
For a proper fraction include every power up to the multiplicity of each factor. A linear factor takes a constant upstairs. An irreducible quadratic takes a linear expression even when the original numerator is constant. Multiply through, substitute roots to isolate terms, then compare coefficients or plug simple values.
Integrate single linear denominators with logs and higher powers with the power rule. For a quadratic split its numerator into a multiple of the derivative and a constant. Complete the square to expose arctangent. Check your decomposition by reassembling at an unused point.
?Find $\int(2x^2+3x+3)/(x(x+1)^2)\,dx$.
>Multiply the decomposition by the denominator to get $2x^2+3x+3=A(x+1)^2+Bx(x+1)+Cx$.
>At $x=0$, $A=3$. At $x=-1$, $2=-C$. The leading term gives $A+B=2$, so $B=-1$.
>Integrate $3/x-1/(x+1)-2/(x+1)^2$ to obtain $3\ln|x|-\ln|x+1|+2/(x+1)+C_0$.
!A repeated factor needs a whole ladder of terms. Plugging its root isolates only the highest power.
@A population model with rate proportional to $P(K-P)$ separates into a reciprocal product. Two logarithms appear after decomposition.
~How can you spot a missed term at infinity?|Compare leading powers. In the worked example the integrand behaves like $2/x$ and the simple fractions contribute $(3-1)/x$.

#improper
Where does the ordinary definite integral stop making sense?
An infinite endpoint or an unbounded integrand requires a limit. Cut the integral into ordinary pieces first. Every required one-sided limit must exist as a finite number for convergence.
\int_1^\infty x^{-p}dx=\frac1{p-1}\ (p>1)\qquad \int_0^1 x^{-p}dx=\frac1{1-p}\ (p<1)
At infinity use $\lim_{R\to\infty}\int_a^R f$. At an open lower endpoint use $\lim_{\epsilon\downarrow0}\int_{a+\epsilon}^b f$. Split at each interior singularity and at any finite point for a two-sided infinite interval. At $p=1$ a log diverges in both model tests. The inequalities above point in opposite directions.
Compare nonnegative tails. A convergent upper bound or a divergent lower bound settles the question. A ratio limit in $(0,\infty)$ transfers the comparison test. For sign changes, convergence of the absolute value suffices. Odd symmetry alone cannot prove convergence.
?Does $\int_0^\infty dx/(\sqrt{x}(1+x))$ converge, and to what?
>Near zero compare with $x^{-1/2}$. At infinity compare with $x^{-3/2}$. Both pass on their respective ends.
>On finite positive endpoints substitute $x=t^2$, $dx=2t\,dt$. The integral becomes $2\int dt/(1+t^2)$.
>Take both limits in $2\arctan t$. The answer is $\pi$. You justified each endpoint independently.
!$\int_{-1}^1 dx/x$ diverges. Matched cutoffs give a principal value of zero while each one-sided integral diverges.
@A model can predict an infinite lifetime yet finite total output if the production rate decays fast enough.
~When does $\int_e^\infty dx/(x(\ln x)^p)$ converge?|Let $t=\ln x$. You get the tail test from $1$ to infinity, so precisely $p>1$.

#strategy
When is it faster to change the view than to find a primitive?
For a definite integral, inspect the interval before touching the integrand. Reversing an interval swaps endpoints but preserves its total. Add the original and the reflected version. A complicated part may disappear.
2\int_a^b f(x)\,dx=\int_a^b [f(x)+f(a+b-x)]\,dx
First check existence. Try parity about the midpoint, then look for complementary pieces like $\sin(\pi/2-x)=\cos x$. On $(0,\infty)$ inversion $x=1/t$ swaps the ends and contributes $1/t^2$ after reversing the bounds. On $[a,b]$ with $0<a<b$, use $x=ab/t$ to exchange endpoints.
For indefinite problems try rewriting powers, matching an inner derivative, rationalizing roots with $x=t^k$, then parts or partial fractions. A rational expression in sine and cosine admits $t=\tan(x/2)$, $\sin x=2t/(1+t^2)$, $\cos x=(1-t^2)/(1+t^2)$, $dx=2dt/(1+t^2)$. Split across poles of the substitution.
?Compute $I=\int_0^{\pi/2}\frac{\sin^7 x}{\sin^7 x+\cos^7 x}\,dx$.
>The denominator is positive throughout. The exponent seven suggests an expensive expansion. Keep the denominator intact.
>Put $u=\pi/2-x$. The denominator is unchanged and the numerator becomes $\cos^7u$.
>Add the two representations. $2I=\int_0^{\pi/2}1\,dx=\pi/2$. Thus $I=\pi/4$. The same proof works for any positive exponent.
!Reflection can only remove the part odd about the midpoint. Never cancel divergent halves.
@Two players divide each prize according to complementary weights. In a schedule symmetric under swapping the players, each gets half the season total.
~What if the numerator is $x$ times a symmetric weight $w(x)$ on $[0,L]$?|Reflection makes the sum $Lw(x)$, so the integral is $(L/2)\int_0^L w(x)\,dx$. This is a center of mass identity.
`
