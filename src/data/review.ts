export const foundations = String.raw`
#algebra
What can you cancel without losing a point?
Algebra is a way to change the appearance of a quantity while keeping track of where it makes sense. In calculus that last part matters. A removable hole may be harmless to a limit and fatal to a claim of continuity.
a^2-b^2=(a-b)(a+b)\qquad x^2+bx+c=(x+b/2)^2+c-b^2/4
Factor before dividing. For a quadratic, find two numbers with the right sum and product, or isolate a square. The roots of $ax^2+bx+c$ are $(-b\pm\sqrt{b^2-4ac})/(2a)$ when $a\ne0$. A double root touches the axis. A simple one crosses it.
On positive bases use $x^a x^b=x^{a+b}$ and $(x^a)^b=x^{ab}$. A square root means the nonnegative branch, so $\sqrt{x^2}=|x|$. To rationalize a difference of roots, multiply by its conjugate over itself.
?Simplify $\frac{\sqrt{x+5}-3}{x-4}$ and find its limiting value at $4$.
>Restrictions first. We need $x\ge-5$ and $x\ne4$.
>Multiply by $(\sqrt{x+5}+3)/(\sqrt{x+5}+3)$. The numerator becomes $(x+5)-9=x-4$.
>Cancel this factor away from $4$. The result $1/(\sqrt{x+5}+3)$ approaches $1/6$. The original function still has a hole.
!Only factors cancel. In $(x+3)/x$ the honest split is $1+3/x$.
@A cost per item $(50+3n)/n$ separates into a fixed cost spread over the order and a constant unit price.
~Why does completing the square help with integration?|It exposes a shifted variable. For instance $x^2-6x+13=(x-3)^2+4$, the denominator of a shifted arctangent derivative.

#function
Which changes happen inside the graph?
A function has a set of allowed inputs and gives exactly one output per input. Read a composition from the inside out. Each intermediate result must belong to the next function’s domain.
(f\circ g)(x)=f(g(x))\qquad \ln(x^p)=p\ln x\quad(x>0)
$af(b(x-h))+k$ moves the center to $(h,k)$ when the original center is the origin. Horizontal distances scale by $1/|b|$, vertical by $|a|$. A negative coefficient reflects the corresponding displacement. A one-to-one function has an inverse on its range, whose graph reflects across $y=x$.
For positive $a,b$, $\ln(ab)=\ln a+\ln b$ and $\ln(a/b)=\ln a-\ln b$. Since $e^{\ln x}=x$ for $x>0$, taking logs turns a power equation into a linear one. Even roots need nonnegative radicands, denominators need nonzero values and logs need strictly positive arguments.
?Find the domain and inverse of $f(x)=\ln(5-2x)$.
>The input to the log must satisfy $5-2x>0$, so $x<5/2$. The linear inner function decreases and the log increases, so their composition decreases and is invertible.
>Write $y=\ln(5-2x)$. Exponentiate to get $e^y=5-2x$, then isolate $x$.
>Relabel the independent variable. $f^{-1}(x)=(5-e^x)/2$ for all real $x$. Substitution gives $\ln(e^x)=x$.
!There is no distribution over sums. Test $\ln(1+1)$ against $\ln1+\ln1$.
@Decibels express ratios logarithmically. Two successive power gains multiply, so their decibel values add.
~Why is $\ln(x^2)=2\ln|x|$ for $x\ne0$?|The base $|x|$ is positive and its square equals $x^2$, even on the negative axis.

#trig
Which identity creates the missing differential?
Think of a point on the unit circle. Its coordinates are $(\cos t,\sin t)$ and its signed travel along the circumference from $(1,0)$ is $t$ radians. One turn is $2\pi$. For $0,\pi/6,\pi/4,\pi/3,\pi/2$ the sines are $0,1/2,\sqrt2/2,\sqrt3/2,1$, and cosines reverse that list.
\sin^2 t+\cos^2 t=1\quad 1+\tan^2 t=\sec^2 t\quad 1+\cot^2 t=\csc^2 t
Divide coordinates to get $\tan t=\sin t/\cos t$. The reciprocals of cosine, sine and tangent are secant, cosecant and cotangent. Sine is odd and cosine is even. Reflect a reference angle into its quadrant before assigning signs.
Use $\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$ and $\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$. Equal angles give $\sin2t=2\sin t\cos t$ and $\cos2t=1-2\sin^2t=2\cos^2t-1$. Inverse trig functions choose branches, with arcsine in $[-\pi/2,\pi/2]$ and arccosine in $[0,\pi]$.
?Rewrite $\sin^2 t\cos^2 t$ as a constant plus one cosine.
>Pair the factors. $(\sin t\cos t)^2=\sin^2(2t)/4$.
>Replace $\sin^2 u$ with $(1-\cos2u)/2$. At $u=2t$ this yields $(1-\cos4t)/8$.
>Check $t=\pi/4$. Both forms give $1/4$.
!$\arcsin(\sin(5\pi/6))=\pi/6$. The input angle was outside the principal interval.
@A wave’s squared amplitude oscillates at twice its frequency. Power reduction separates the mean from that oscillation.
~What is $\cos(\arcsin u)$?|$\sqrt{1-u^2}$ for $|u|\le1$. The arcsine branch makes the cosine nonnegative.

#diff
Can you predict the shape of the derivative first?
The derivative is the limiting slope of a secant. It measures the local output change per unit input. Spot the last operation performed on the input, differentiate that outside layer and keep the derivative of everything inside.
(fg)'=f'g+fg'\qquad (f/g)'=\frac{f'g-fg'}{g^2}\qquad (f(g(x)))'=f'(g(x))g'(x)
Powers give $(x^p)'=px^{p-1}$ wherever the rule applies. The derivatives of $e^x,\ln|x|,a^x$ are $e^x,1/x,a^x\ln a$ for $a>0$, on their domains. For $\sin,\cos,\tan,\sec,\cot,\csc$ the derivatives in order are $\cos x$, $-\sin x$, $\sec^2x$, $\sec x\tan x$, $-\csc^2x$, $-\csc x\cot x$.
When $y$ depends on $x$, every derivative through $y$ carries $y'$. Thus $x^2+y^2=25$ gives $2x+2yy'=0$ and $y'=-x/y$ where $y\ne0$. A small step $dx$ gives a tangent estimate $dy=f'(x)dx$.
?Differentiate $y=x^2e^{\sin(3x)}$.
>The outermost operation is multiplication. Hold each factor fixed in turn.
>The exponential retains its form. Its inner derivative is $3\cos(3x)$ by the chain rule.
>Factor to get $y'=xe^{\sin(3x)}(2+3x\cos(3x))$. At zero the slope vanishes as expected from the double factor $x^2$.
!A quotient has a subtraction in its numerator. A product has an addition.
@A camera that doubles its zoom as you walk forward compounds two changes. Its image size depends on both magnification and distance.
~What derivative creates $x\cos(x^2)$?|Differentiate $\sin(x^2)/2$. The inside supplies exactly the missing $2x$.

#limit
What survives as you approach a point?
A limit $L$ means all sufficiently close allowed inputs, excluding the point itself, give outputs as close as desired to $L$. Left and right must agree. Continuity also requires the value at the point to exist and match. Begin by substituting. An indeterminate form tells you to investigate.
\lim_{h\to0}\frac{\sin h}{h}=1\qquad \lim_{h\to0}\frac{e^h-1}{h}=1
Factor, rationalize or squeeze between two functions with the same limit. At infinity divide rational polynomials by the highest denominator power. For a quotient tending to $0/0$ or $\infty/\infty$, L’Hôpital’s rule allows the limit of $f'/g'$ when both functions are differentiable on a punctured interval, $g'$ stays nonzero there and the new limit exists, possibly infinite.
For a sketch, mark the domain, intercepts and asymptotes. Split at critical numbers where the derivative is zero or undefined on the domain. Positive $f'$ means increasing. Positive $f''$ means concave up. Verify actual sign changes for turning points and inflections.
?Evaluate $\lim_{x\to0^+}x\ln x$.
>The form $0\cdot(-\infty)$ gives no answer. Write $(\ln x)/(1/x)$.
>Both magnitudes tend to infinity. Divide the derivatives to get $(1/x)/(-1/x^2)=-x$.
>The limit is $0$. The product approaches it from below, consistent with $\ln x<0$ near zero.
!Differentiating numerator and denominator separately is a limit technique. It cannot replace the quotient rule when computing a derivative.
@A sensor with a removable gap can still have a well-defined predicted reading when neighboring samples converge to one value.
~Does $f''(0)=0$ imply an inflection?|No. For $x^4$, $f''=12x^2$ stays nonnegative on both sides.
`
