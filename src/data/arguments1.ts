export const arguments1 = String.raw`
#algebra|Where equivalence ends
Suppose you cancel a shared factor. The two formulas now agree at every point where the original was defined. The shorter expression may have acquired an extra point. Preserve that restriction on your scratch paper because it determines whether a later substitution or limit is legitimate.
\frac{x^2-9}{x-3}=x+3\quad (x\ne3)
Here the original has a hole at 3. Its nearby values approach 6. If this expression appears inside an integral, filling in the hole at a single point has no effect on a bounded area. If the leftover denominator still vanishes, inspect the new limit before making that conclusion.
A useful exam habit is to list forbidden points in the margin before factoring. At the end, put every candidate back into the original expression. Squaring and multiplying through by a variable are the two most common ways to admit an extra solution.
-Squaring both sides of $\sqrt{x+2}=x$ preserves exactly the solution set.
Squaring gives $x=2$ or $x=-1$. The left side of the original equation cannot be negative, so only 2 survives.

#function|How to read a composition backwards
Begin with the output and peel off the last operation first. For $y=\ln(3-\sqrt x)$, exponentiating gives $e^y=3-\sqrt x$. The square root is nonnegative, so $e^y\le3$. Squaring gives a formula, but the preceding inequality determines which part of it is the inverse.
f^{-1}(y)=(3-e^y)^2,\qquad y\le\ln3
Confirm this by substituting into the original. The square root of the square becomes $|3-e^y|$. On the allowed interval this is $3-e^y$, which recovers the input. The original domain is $[0,9)$ because the log argument must be strictly positive.
This reversal appears in substitutions. If a new variable has several branches, specify the interval on which the inverse is being used. A lost branch changes the result even when the algebra looks perfect.
+If a strictly decreasing function has an inverse, its inverse is also strictly decreasing.
Take $y_1<y_2$. A decreasing function can produce the smaller output only at the larger input. Thus $f^{-1}(y_1)>f^{-1}(y_2)$.

#trig|Derive the power-reduction identities
A point at angle $x$ on the unit circle has coordinates $(\cos x,\sin x)$. Rotate it through $x$ again. The first coordinate becomes $\cos^2x-\sin^2x$ by the angle addition formula. Combining this difference with the known sum gives both squares separately.
\cos^2x=\frac{1+\cos2x}{2}\quad\sin^2x=\frac{1-\cos2x}{2}
The fastest sign check uses $x=0$. The sine expression must vanish and the cosine expression must equal one. The average value of either square over a full period is one half because the double-frequency term cancels.
When integrating powers, delay this step if an odd factor can supply a differential. For example, $\sin^3x\cos x$ becomes a single power after $u=\sin x$. Expanding the square first would introduce another angle without removing the original one.
-The identity $\sqrt{1-\sin^2x}=\cos x$ holds for every real $x$.
At $\pi$ the left side is 1 while the right side is $-1$. The square root is $|\cos x|$. A restriction to a suitable quadrant is essential.

#diff|Rebuild a product rule from small changes
Suppose $u$ and $v$ each change during a small step. The new product differs from the old one by two strips and a corner. The corner is second order and disappears after dividing by the step and taking a limit.
\Delta(uv)=v\Delta u+u\Delta v+\Delta u\Delta v
Divide by $\Delta x$. The last term can be written $(\Delta u/\Delta x)\Delta v$. Differentiability makes the first factor approach a finite value and continuity sends the second to zero. What remains is $(uv)'=u'v+uv'$.
To integrate a product later, ask which part of this identity you already possess. Solving the product rule for $uv'$ and integrating is the entire mechanism of integration by parts. Inverting a derivative rule is often faster than recalling a separate table.
+If $u(2)=v(2)=0$ and both functions are differentiable there, then $(uv)'(2)=0$.
Both first-order terms contain a zero factor. The slopes themselves need not vanish. For instance, each factor could be $x-2$.

#limit|Distinguish a hole from a vertical asymptote
Look at the first surviving power of $x-a$ in both numerator and denominator. Local factors that approach nonzero values act like constants. The exponent of the remaining power describes whether the quotient approaches zero, a finite nonzero value, or grows in magnitude.
\frac{(x-a)^m g(x)}{(x-a)^n h(x)}=(x-a)^{m-n}\frac{g(x)}{h(x)}
If $m<n$, the sign on the two sides depends on whether $n-m$ is odd or even. Near zero, $1/x$ diverges in opposite directions and $1/x^2$ diverges upward from both sides. Neither has a finite two-sided limit.
This classification helps with improper integrals, but unbounded height alone does not settle finite area. Compare $1/\sqrt x$ with $1/x$ on $(0,1]$. Their primitives are $2\sqrt x$ and $\ln x$. Only the first has a finite limit at zero.
-A function whose magnitude tends to infinity at an endpoint must enclose infinite area there.
For $x^{-1/2}$ the area from $\epsilon$ to 1 is $2-2\sqrt\epsilon$. Its limit is 2 despite the unbounded height.

#anti|Why every answer carries a constant
Assume $F$ and $G$ have the same derivative on an interval. Choose any distinct points $a<b$ there. The difference $H=F-G$ is differentiable, and $H'=0$. The mean value theorem says that its total change comes from its derivative at some intermediate point.
H(b)-H(a)=H'(c)(b-a)=0
Because the endpoints were arbitrary, $H$ is constant throughout this interval. The converse is immediate because the derivative of a constant vanishes. This is why one primitive plus one free constant describes the whole family there.
The word interval matters. On the negative side of zero, $\ln(-x)$ differentiates to $1/x$ just as $\ln x$ does on the positive side. Writing $\ln|x|$ handles both formulas, but an initial value at $x=1$ does not determine the offset on the negative side.
-Two primitives of $1/x$ that agree at 1 must agree at $-1$.
Add 7 only to the negative branch of one primitive. Their derivatives remain identical at every point of the domain, yet the two values at $-1$ differ by 7.

#sub|Why the differential can change variables
Start with a candidate primitive $F$ for the outer function $f$. If $g$ is the inner expression, the chain rule differentiates $F(g(x))$ into two factors. Reading that statement backwards gives substitution and explains the otherwise easy-to-miss scale factor.
\int_a^b f(g(x))g'(x)\,dx=F(g(b))-F(g(a))
For $g(x)=x^2+1$ the derivative is $2x$. With only $x$ outside, the correction is a factor of one half. With $x^3$ outside, reserve $x\,dx$ and transform the leftover $x^2$ into $u-1$. A substitution succeeds when everything, including the limits, belongs to one coordinate system.
A monotone substitution is particularly easy to picture. For this exact chain-rule pattern the identity can hold even when $g$ reverses direction. Signed contributions cancel wherever the image is retraced. An inverse substitution that solves for $x$ may still require splitting into monotone branches.
+For continuous $f$, $\int_{-2}^{2}2x f(x^2)\,dx=0$.
The transformed limits are both 4. The first half runs from 4 down to 0, then the second half retraces it. Equivalently the original integrand is odd.

#forms|The numerator decides how many answers you need
For a linear numerator over a quadratic, first account for the logarithmic part. Suppose $Q=ax^2+bx+c$ with $a\ne0$. Match the coefficient of $x$ in $mx+n=AQ'+B$. The two constants are forced, so there is no trial and error.
A=\frac{m}{2a}\qquad B=n-\frac{bm}{2a}
Integrate the first piece as $A\ln|Q|$. If $B\ne0$, translate $x$ by $b/(2a)$ and factor out $a$ to expose $t^2+d$. A positive $d$ gives an arctangent. A negative $d$ creates two real poles and a logarithmic ratio. At $d=0$, integrate a reciprocal square.
A radical changes this decision. In the denominator $\sqrt{r^2-t^2}$ gives an inverse sine, whereas $\sqrt{r^2+t^2}$ gives an inverse hyperbolic sine or an equivalent logarithm. Normalize the argument and differentiate your result to spot a missing scale.
-The integral of $(2x+3)/(x^2+2x+5)$ is a single constant multiple of $\ln(x^2+2x+5)$.
The derivative upstairs would have to be $2x+2$. The leftover 1 contributes $\tfrac12\arctan((x+1)/2)$ because the square completes to $(x+1)^2+4$.

#definite|How tiny changes recover the integrand
Define $A(x)=\int_a^x f(t)\,dt$. Moving the right endpoint a distance $h$ changes the integral only over the little interval between the old endpoint and the new one. The difference quotient measures the average height of the function there.
\frac{A(x+h)-A(x)}h=\frac1h\int_x^{x+h} f(t)\,dt
If $f$ is continuous at $x$, values throughout that shrinking interval get arbitrarily close to $f(x)$. Their average follows them, so $A'(x)=f(x)$. The orientation of a negative step cancels the negative denominator. Both one-sided limits agree.
Now compare $A$ to any primitive $F$. Their difference is constant, and $A(a)=0$ fixes that constant as $-F(a)$. This proves the endpoint evaluation rule. When an endpoint itself is a function, compose it with $A$ and apply the chain rule.
-For $f(t)=t^2$, the derivative of $\int_x^{2x} f(t)\,dt$ is $3x^2$.
The upper endpoint moves twice as fast. The result is $2(2x)^2-x^2=7x^2$. Integrating first gives $7x^3/3$, an independent check.

#parts|Choosing the direction of the product rule
Integrating $(uv)'=u'v+uv'$ gives a boundary term and a choice. Move the less convenient term to the other side. The equation is reversible, which is why a poor choice of $u$ can simply bring you back to the original problem.
\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du
For $x^2 e^{3x}$, differentiation of the polynomial reduces its degree while integration of the exponential preserves its shape. For $\ln x$, supply an invisible factor of one and integrate that. For $e^x\sin x$, neither factor disappears, so aim to recover the original with a coefficient you can move to the left.
Watch the boundary term. In a definite problem one endpoint may erase it, but a product such as $x\ln x$ at zero needs a one-sided limit. Keep a positive cutoff until every term is defined. A table of diagonals is shorthand for this same argument with repeated substitutions.
+Choosing $u=\ln x$ and $dv=x^2dx$ lowers $\int x^2\ln x\,dx$ to a polynomial integral.
The derivative contributes $1/x$ while $v=x^3/3$. Their product is $x^2/3$. The answer is $x^3\ln x/3-x^3/9+C$ on $x>0$.

#powers|Let parity select the differential
For $\sin^m x\cos^n x$ with nonnegative integer exponents, inspect odd powers first. A lone cosine can become the derivative of sine. The remaining even cosines convert to powers of $1-\sin^2x$. If both powers are odd, reserve a factor from the smaller odd power to reduce the amount of expansion.
\int\sin^5x\cos^3x\,dx=\int u^5(1-u^2)\,du,\quad u=\sin x
When both powers are even, removing a single factor leaves an awkward root. Reduce the angles instead. In $\sin^2x\cos^2x$, pair the factors as $(\sin 2x)^2/4$ before halving the angle. The result is $(1-\cos4x)/8$.
For tangents and secants the available differentials change. Look for a pair of secants to save for $d(\tan x)$, or one secant and one tangent for $d(\sec x)$. If neither pattern closes, rewrite in sines and cosines or use a reduction formula.
-The integral $\int \sin^8x\cos x\,dx$ requires a power-reduction identity.
A single substitution gives $\int u^8du$ with $u=\sin x$. It needs one power rule. Repeated angle reductions are valid but introduce extra work.

#roots|Make the radical a perfect square
Complete the square and remove any positive leading factor. For the three standard forms, match the sign to an identity. A difference $a^2-x^2$ uses $x=a\sin\theta$, a sum $a^2+x^2$ uses $x=a\tan\theta$, and $x^2-a^2$ on $x\ge a$ uses $x=a\sec\theta$, with $a>0$.
\sqrt{a^2-a^2\sin^2\theta}=a|\cos\theta|
The usual sine branch $-\pi/2\le\theta\le\pi/2$ makes cosine nonnegative. On the negative branch of a secant problem it can be safer to substitute $x=-a\sec\theta$ with a first-quadrant angle. Write down the sign of $dx$ explicitly.
Before doing any trigonometry, try the derivative of the radicand. An extra factor $x$ may eliminate the square root by ordinary substitution. For odd powers, reserve $x\,dx$ and rewrite the remaining even powers using the radicand. This test saves a whole triangle.
+On $x>0$, $\int x\sqrt{x^2+9}\,dx$ can be evaluated without a triangle.
Putting $u=x^2+9$ leaves $\tfrac12\int u^{1/2}du$. The answer is $(x^2+9)^{3/2}/3+C$, which also differentiates correctly for negative $x$.

#fractions|The denominator is a checklist
Divide first whenever the numerator degree is at least the denominator degree. Factor the remainder’s denominator over the reals. For every repeated factor include a term for each positive power through its multiplicity. A numerator over a factor of degree two may have degree one.
\frac{P(x)}{x^2(x^2+4)^2}=\frac Ax+\frac B{x^2}+\frac{Cx+D}{x^2+4}+\frac{Ex+F}{(x^2+4)^2}
Here the proper remainder has degree at most five. The six unknowns match its six possible coefficients. Clearing denominators creates a polynomial identity. Evaluate at available roots first, then use convenient numbers, derivatives or coefficient comparisons to recover the rest.
For a factor $Q=x^2+4$, split $Cx+D$ into a multiple of $Q'$ and a constant. The derivative piece gives a logarithm at power one and a negative power for higher multiplicity. A constant over $Q^2$ needs a reduction identity or trigonometric substitution. Never distribute a reciprocal across a sum.
-A quadratic with no real roots needs only a constant numerator in a partial fraction expansion.
The function $x/(x^2+1)$ already disproves this. Its numerator is linear, and a constant numerator could never reproduce this odd function.

#improper|Why a symmetric answer can be fictitious
The ordinary integral through an interior singularity exists only when each side converges separately. Give each side its own cutoff. If the two rates of approach are tied together prematurely, an infinity on one side can conceal a different infinity on the other.
\int_{-1}^{-\epsilon}\frac{dx}{x}+\int_\delta^1\frac{dx}{x}=\ln(\epsilon/\delta)
Choosing $\delta=\epsilon$ gives zero. Choosing $\delta=2\epsilon$ instead gives $-\ln 2$. Dependence on the approach shows why the ordinary integral diverges. The symmetric limiting procedure defines a different notion called a Cauchy principal value.
For an infinite tail, strip away lower powers and compare with $1/x^p$. At infinity the threshold is $p>1$. Near zero the inequality reverses. The substitution $x=1/u$ turns one case into the other and explains the reversal through its factor $1/u^2$.
+The integral of $1/\sqrt{x}$ from zero to one converges even though the integrand has no finite endpoint value.
Integrate from $\epsilon$ to 1 first. The value $2(1-\sqrt{\epsilon})$ approaches 2. Existence of a finite antiderivative limit is sufficient here.

#strategy|Search for an involution
An involution returns to the starting point after two applications. Reflection $x\mapsto a+b-x$ and inversion $x\mapsto1/x$ are typical examples. When a change of variables maps the interval onto itself, the transformed integral gives a second expression for the same number.
2I=\int_a^b\big[f(x)+f(a+b-x)\big]\,dx
For reflection, the minus sign from the derivative is canceled by the reversed limits. For inversion, the derivative contributes a factor $1/x^2$ that must survive the reversal. A factor $dx/x$ is especially promising because it becomes $-du/u$.
Before doing algebra, inspect matched pairs. Sine and cosine exchange on a quarter period. Logarithms of reciprocals negate each other. A numerator that becomes its missing complement can erase a complicated denominator. Verify convergence separately when the transformed interval has an improper endpoint.
-If a denominator is symmetric about the midpoint, doubling the integral over the left half always gives the whole integral.
The full integrand must have the symmetry. On $[0,1]$, $x/1$ has a symmetric denominator, but twice its first-half integral is $1/4$ while the whole integral is $1/2$.
`
