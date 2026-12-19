export const integration = String.raw`
#anti
If you know the velocity, how much of the journey can you recover?
Two cyclists ride at three meters per second. One starts at the gate. The other starts ten meters ahead. After $t$ seconds their positions are $3t$ and $3t+10$. Take a derivative and the ten disappears.
^That is the information we lose when we know only a rate. We can recover a family of possible positions, then use one observation to pick the right one.
^An antiderivative, also called a primitive, is a function $F$ whose derivative is the given $f$. On an interval, any two such functions differ by a constant, because the derivative of their difference is zero.
^For $f(x)=x^2$, try $x^3$. Differentiating gives $3x^2$, three times too much. Dividing by three corrects it. The same reasoning gives the power rule below.
\int x^p\,dx=\frac{x^{p+1}}{p+1}+C\quad(p\ne-1)\qquad \int\frac{dx}{x}=\ln|x|+C
Read $\int f(x)\,dx$ as a request for all the functions with derivative $f$. Start by splitting sums and moving constant multipliers outside.
Rewrite roots and reciprocals as powers. Raise each exponent by one, then divide by the new exponent. If you start at $-1$, that would mean dividing by zero. Instead, recall that the derivative of $\ln|x|$ is $1/x$.
For other shapes, work backward from a derivative you recognize. The minus sign in the last line compensates for the derivative of cosine.
$\int e^x\,dx=e^x+C$
$\int\cos x\,dx=\sin x+C\quad\int\sin x\,dx=-\cos x+C$
For a linear input $ax+b$, the chain rule will multiply your answer by $a$. Divide the antiderivative by $a\ne0$ in advance. For example, differentiating $\sin(3x)/3$ gives exactly $\cos(3x)$.
?Find $F$ if $F'(x)=(3x^2-2\sqrt{x}+4)/x$ for $x>0$ and $F(1)=5$.
&What does each term look like after division by $x$?
>Divide every term by $x$. For the root, subtract one from its exponent to get $1/2-1=-1/2$.
^$F'(x)=3x-2x^{-1/2}+4x^{-1}$
&Which term would make the power rule divide by zero?
>The middle term gains exponent $1/2$. Dividing its coefficient $-2$ by $1/2$ gives $-4$. The last term has exponent $-1$, so it gives $4\ln x$ on the stated domain.
^$F(x)=\tfrac32x^2-4\sqrt{x}+4\ln x+C$
&How can a single value of $F$ determine the constant?
>At $x=1$, the log vanishes, so $5=3/2-4+C$. Adding $4$ and subtracting $3/2$ gives $C=15/2$. Check the least familiar term by differentiating $-4\sqrt{x}$. The result is $-2/\sqrt{x}$.
!The division rule works for a linear input because its derivative is constant. Differentiating $\sin(x^2)$ introduces an extra $2x$.
@Two tanks can receive water at the same rate and end at different levels. The starting volumes are the constants.
~How many constants are needed for a primitive of $1/x$ on its entire domain?|You may choose two independent constants, one on each side of zero. Differentiation cannot link disjoint intervals.

#sub
Which expression would you like to replace with one letter?
Suppose the integral contains $2x(x^2+1)^5$. You could expand the fifth power, but look at what happens if you differentiate the expression inside it. The result, $2x$, is already sitting outside.
^Call the inside $u=x^2+1$. Then $du=2x\,dx$, so the entire integral becomes a power you know how to handle.
^$\int 2x(x^2+1)^5\,dx=\int u^5\,du=\dfrac{u^6}6+C$
^Replace $u$ by $x^2+1$ and differentiate to check. The chain rule puts back exactly the factor $2x$. This is why changing both the expression and its differential works.
\int f(g(x))g'(x)\,dx=F(g(x))+C\quad\text{when }F'=f
Choose a candidate for $u$ by looking inside the power, root or trig function. Write down its derivative before changing anything else.
Compare $du$ to the factors outside. If you need $2x\,dx$ but have only $x\,dx$, write $x\,dx=du/2$. If another $x$ remains, see whether the equation for $u$ lets you replace it.
For example, choosing $u=\sqrt{x}$ gives $x=u^2$. Differentiating that equation gives $dx=2u\,du$. Now both the original variable and its differential have replacements.
Before integrating, check that the entire integrand is written in one variable. For a definite integral, change each bound by putting the old value into $u=g(x)$. If $g$ decreases, the new bounds arrive in reverse order. That is allowed.
?Evaluate $\int_0^1 x^3\sqrt{1+x^2}\,dx$.
&How much of $x^3\,dx$ does the derivative of the inside account for?
>Let $u=1+x^2$. Since $du=2x\,dx$, split the cube into $x^2$ and $x$ first. Replace the pair $x\,dx$ with $du/2$. The equation for $u$ gives a name for the leftover square too.
^$x^3\,dx=x^2(x\,dx)=(u-1)\dfrac{du}{2}$
&Where do the original endpoints land on the new scale?
>When $x=0$, $u=1$. When $x=1$, $u=2$. The root is now $\sqrt u$. Multiply it into both terms in the parentheses.
^$\dfrac12\int_1^2 (u^{3/2}-u^{1/2})\,du$
&How large could the answer be if the square root never exceeds $\sqrt2$?
>Integrate each power, including the factor $1/2$. The upper endpoint gives $4\sqrt2/5-2\sqrt2/3=2\sqrt2/15$. The lower endpoint gives $1/5-1/3=-2/15$.
^$\left[\dfrac{u^{5/2}}5-\dfrac{u^{3/2}}3\right]_1^2=\dfrac{2(\sqrt2+1)}{15}$
^On the original interval the root lies between one and $\sqrt2$. Our result lies between $1/4$ and $\sqrt2/4$, as expected.
!You can correct a missing numerical factor by multiplying outside. A missing variable factor must be accounted for algebraically.
@A cyclist records energy per kilometer. Multiplying by speed converts it to energy per hour. The factor changing units plays the role of $g'$.
~How would you remove both a cube root and a square root of $x$?|Use $u=x^{1/6}$ for positive $x$. Then $x=u^6$, $dx=6u^5du$, and both roots become integer powers.

#forms
Can a single numerator point to two different primitives?
Compare two fractions with the same denominator. In $2x/(1+x^2)$ the numerator is the derivative of the bottom, so a logarithm works. In $1/(1+x^2)$ you recognize the derivative of arctangent.
^Now suppose the numerator is $2x+1$. You can use both observations in a single calculation.
^$\dfrac{2x+1}{1+x^2}=\dfrac{2x}{1+x^2}+\dfrac1{1+x^2}$
^Integrating gives $\ln(1+x^2)+\arctan x+C$. When the square is shifted, complete it first so you can read the center and scale. Use $a>0$ in the formulas below.
\int\frac{du}{u}=\ln|u|+C\qquad\int\frac{du}{a^2+u^2}=\frac1a\arctan\frac ua+C
Look for the denominator derivative first. Subtract enough copies of it to remove the linear term in the numerator. What remains will tell you whether a second rule is needed.
A square root of a difference of squares in the denominator points to arcsine. With $a>0$ and $|u|<a$, scaling the argument by $a$ gives
$\int\dfrac{du}{\sqrt{a^2-u^2}}=\arcsin(u/a)+C$
A plus sign under the root leads to inverse hyperbolic sine. The same answer can be written as a logarithm, with a change in the constant.
$\int\dfrac{du}{\sqrt{a^2+u^2}}=\operatorname{arsinh}(u/a)+C$
$\operatorname{arsinh}(u/a)=\ln(u+\sqrt{u^2+a^2})-\ln a$
##Why hyperbolic functions appear
The half-sum $\cosh u=(e^u+e^{-u})/2$ and half-difference $\sinh u=(e^u-e^{-u})/2$ differentiate into each other. Their squares differ by one.
That makes $\tanh u=\sinh u/\cosh u$ a derivative divided by its original function. Its integral is $\ln(\cosh u)+C$. The quotient rule also gives $(\tanh u)'=1/\cosh^2u$.
For an exponential with $b>0$ and $b\ne1$, differentiating gives a factor $\ln b$. Undo it by dividing, so $\int b^u\,du=b^u/\ln b+C$.
?Compute $\int(3x+1)/(x^2+2x+5)\,dx$.
&How many copies of the denominator derivative match the linear term?
>Complete the square to get $D=(x+1)^2+4$. Its derivative is $2x+2$. Taking $3/2$ copies gives $3x+3$, which is two more than the numerator we need.
^$\dfrac{3x+1}{D}=\dfrac32\dfrac{D'}D-\dfrac2D$
&What square and positive constant remain in the denominator?
>The first piece gives $\tfrac32\ln D$ because $D$ is positive. In the second piece put $u=x+1$. The bottom becomes $u^2+2^2$, so the arctangent rule contributes a factor $1/2$.
&Which factor cancels the scale from arctangent?
>Multiply that half by the $-2$ from the split. The product is $-1$, giving
^$\tfrac32\ln(x^2+2x+5)-\arctan((x+1)/2)+C$
!An arctangent needs a factor $1/a$ outside. An arcsine over a square root does not.
@When signal strength follows a bell-like profile $1/(1+t^2)$, its accumulated strength follows an arctangent.
~Why does $\int du/(a^2-u^2)$ give a logarithm?|Split it into $[1/(a+u)+1/(a-u)]/(2a)$ for $a>0$. The result is $(1/(2a))\ln|(a+u)/(a-u)|+C$ on each interval.

#definite
How can infinitely many thin slices collapse to two endpoint values?
A meter records the flow into a tank. You could estimate the change in volume by multiplying each reading by the time it lasted. Or you could measure the volume at the end and subtract the starting volume. Why do these give the same change in the limit?
^A short interval of width $h$ contributes about $f(t)h$. Divide by $h$ and shrink the interval. The accumulated amount changes at exactly the rate $f(t)$ when $f$ is continuous. So the accumulation itself is an antiderivative.
^For $n$ equal pieces of $[a,b]$, let $h=(b-a)/n$. Using the right endpoint of each piece gives the sum below.
^$\sum_{i=1}^n f(a+ih)h$
^Its limit is the definite integral. For continuous $f$, choosing different points inside each piece gives the same limit. The Fundamental Theorem of Calculus lets us use any $F$ with $F'=f$ to evaluate it.
\frac{d}{dx}\int_a^x f(t)\,dt=f(x)\qquad\int_a^b f(x)\,dx=F(b)-F(a)
Start by deciding whether you need signed change or total area. Contributions below the axis subtract from signed change. For geometric area, split at crossings and take each piece positively.
To evaluate a definite integral, find $F$ with $F'=f$. Take the value at the finish and subtract the value at the start. Swapping the bounds reverses the sign. Splitting the trip at an intermediate point leaves the total unchanged.
When both ends move, write the accumulated amount as $F(v(x))-F(u(x))$. Apply the chain rule to each end separately.
$\dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt=f(v(x))v'(x)-f(u(x))u'(x)$
To find average height over $a<b$, divide the signed area by $b-a$. A continuous function takes this height somewhere on the interval.
?Recover $\int_0^2 x^2\,dx$ from a right-endpoint sum.
&How wide is one rectangle, and where is its right edge?
>Divide a width of two into $n$ equal parts. The $i$th right endpoint is $2i/n$. Squaring gives its height $4i^2/n^2$. Multiply by the width $2/n$ to get $8i^2/n^3$ per rectangle.
&Which terms survive division by $n^3$ as $n$ grows?
>Add the areas using $\sum_{i=1}^n i^2=n(n+1)(2n+1)/6$. Distribute the three factors of $n$ in the denominator across the three factors in the numerator.
^$\dfrac86\cdot1\cdot(1+1/n)(2+1/n)$
^Both copies of $1/n$ vanish in the limit, leaving $(8/6)\cdot2=8/3$.
&What does an antiderivative predict for the same area?
>Check by the theorem. $[x^3/3]_0^2=8/3$. The mean height $4/3$ lies between $0$ and $4$.
!Negative heights subtract. For distance traveled integrate the absolute value of velocity, splitting at sign changes.
@A utility meter integrates varying power in kilowatts over hours. The difference of two readings gives energy in kilowatt-hours.
~Differentiate $\int_x^{x^2}e^{-t^2}dt$ without integrating.|The upper strip contributes $2xe^{-x^4}$ and the lower strip subtracts $e^{-x^2}$. No elementary primitive is needed.

#parts
Which factor gets simpler each time you differentiate it?
Try integrating $xe^x$. You know how to integrate the exponential, but the factor $x$ is in the way. What if you differentiate the whole product once?
^$(xe^x)'=e^x+xe^x$
^The expression you want is on the right. Subtract $e^x$ from both sides and integrate. The derivative on the left gives its original product back.
^$\int xe^x\,dx=xe^x-\int e^x\,dx$
^Now only an exponential remains. Integration by parts repeats this argument with $u$ in place of $x$ and $v$ in place of $e^x$. It helps when differentiating $u$ makes the remaining integral easier.
\int u\,dv=uv-\int v\,du\qquad \int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du
Choose a piece $dv$ that you can integrate directly. Call the remaining factor $u$. Differentiate it once on the side. Does $v\,du$ look easier to integrate?
A log or an inverse trig function often gets simpler after one derivative. For a lone $\ln x$, you can even use $dv=dx$. Then $v=x$ cancels the $1/x$ from the derivative of the log.
Polynomials eventually disappear if you differentiate them enough times. For $x^2e^x$, the first pass leaves a linear factor and the next leaves a constant.
$\int x^2e^x dx=x^2e^x-2\int xe^x dx$
$=e^x(x^2-2x+2)+C$
You can record these passes in a table. Pair $x^2,2x,2$ with successive antiderivatives of $e^x$. The signs alternate because each pass subtracts the next integral.
With a trig function the original integral may come back. Call it $I$ and collect its copies on one side. If the net coefficient is nonzero, you can solve for $I$.
?Find $I=\int e^{2x}\cos x\,dx$.
&Which factor can you integrate repeatedly without changing its shape?
>Write $I$ for the requested integral. With $u=\cos x$ and $dv=e^{2x}dx$, we have $du=-\sin x\,dx$ and $v=e^{2x}/2$. Subtracting the negative makes a plus.
^$I=\tfrac12e^{2x}\cos x+\tfrac12 J$
^Here $J=\int e^{2x}\sin x\,dx$. We will restore the integration constant at the end.
&What integral returns when you differentiate the sine?
>Keep the same $dv$ but now use $u=\sin x$. Its derivative is positive cosine, so the subtraction stays. The remaining integral is exactly the original one.
^$J=\tfrac12e^{2x}\sin x-\tfrac12 I$
&What coefficient of $I$ is left when you move all its copies to one side?
>Substitute for $J$. Half of $-I/2$ is $-I/4$. Add $I/4$ to both sides.
^$\tfrac54 I=\tfrac12 e^{2x}\cos x+\tfrac14 e^{2x}\sin x$
^Multiply through by $4/5$ and include the constant.
^$I=\dfrac{e^{2x}}5(2\cos x+\sin x)+C$
!A mnemonic like LIATE is a suggestion. Check whether the new integral actually loses complexity. For $xe^{x^2}$ use substitution.
@In economics, splitting the change in price times quantity into a price effect and a quantity effect uses this same product identity.
~What is $\int_0^1 x^m\ln x\,dx$ for $m>-1$?|Take $u=\ln x$ and $v=x^{m+1}/(m+1)$. The boundary product tends to zero at both ends. Integrate the remainder to get $-1/(m+1)^2$.

#powers
Is there an odd factor you can save for later?
Look at $\sin^3 x$. You want a substitution, but there is only one kind of trig function on the page. Can you create the other one?
^Keep a single sine and use the circle identity on the pair that remains.
^$\sin^3x=\sin x(1-\cos^2x)$
^If $u=\cos x$, the lone sine with $dx$ gives $-du$. The rest becomes $1-u^2$. An awkward power has turned into a polynomial.
^This is why it helps to count the factors before expanding. An odd power can leave one spare. With two even powers you can use a double angle instead.
\sin^2 x=\frac{1-\cos2x}{2}\qquad \cos^2 x=\frac{1+\cos2x}{2}
For $\sin^m x\cos^n x$ with nonnegative integer powers, ask which factor has an odd exponent. If it is sine, save one sine for $du$ and put $u=\cos x$. If it is cosine, save one cosine and put $u=\sin x$.
With two even powers, use the double-angle formulas to reduce each square. For different frequencies, turn the product into two waves you can integrate separately.
$2\sin A\cos B=\sin(A+B)+\sin(A-B)$
##What about tangent and secant?
An even positive power of secant lets you save $\sec^2x\,dx$, the differential of tangent. Convert the remaining pairs with $\sec^2x=1+\tan^2x$.
If the tangent power is odd and there is at least one secant, save $\sec x\tan x\,dx$ instead. This gives the differential of secant. Convert the remaining tangent pairs with $\tan^2x=\sec^2x-1$.
One leftover secant has its own trick. Multiply by $(\sec x+\tan x)/(\sec x+\tan x)$. The new numerator is the derivative of the denominator, so the integral is $\ln|\sec x+\tan x|+C$.
?Evaluate $\int_0^{\pi/2}\sin^3 x\cos^4 x\,dx$.
&Which power leaves a single factor after making pairs?
>Reserve $\sin x\,dx$. Write the remaining sine square as $1-\cos^2x$.
&What happens to the bounds when cosine decreases from one to zero?
>With $u=\cos x$, the saved $\sin x\,dx$ becomes $-du$. At $x=0$ the new variable is one. At $x=\pi/2$ it is zero. Reversing those limits removes the minus sign.
^$-\int_1^0(1-u^2)u^4\,du=\int_0^1(u^4-u^6)\,du$
&What do the two powers contribute at the upper endpoint?
>Integrate $\int_0^1(u^4-u^6)du=1/5-1/7=2/35$. The positive answer fits the first quadrant.
!Saving $\cos x$ when its power is even leaves a stray odd power. Inspect what survives before committing.
@Averaging squared alternating voltage uses the constant term in $\sin^2x$. The cosine term contributes zero over a period.
~How do you start $\int\sec^3x\,dx$?|Use parts with $u=\sec x$, $dv=\sec^2x\,dx$. Replacing $\tan^2x$ by $\sec^2x-1$ returns the original integral, giving $(\sec x\tan x+\ln|\sec x+\tan x|)/2+C$.

#roots
Which triangle turns the radical into a single side?
Imagine a right triangle with hypotenuse five and one leg $x$. The other leg has length $\sqrt{25-x^2}$. If the first leg is $5\sin t$, the other one is simply $5\cos t$ for an acute angle.
^That is the point of trig substitution. It gives you a way to express both the variable and its awkward square root using one angle.
^$\sqrt{25-25\sin^2t}=5|\cos t|$
^Choose $-\pi/2\le t\le\pi/2$ and cosine stays nonnegative, even when $x$ is negative. Then the absolute value can come off. For a shifted quadratic, complete the square first. The sign pattern tells you which of the following substitutions to try, with $a>0$.
\sqrt{a^2-x^2}:\ x=a\sin t\quad \sqrt{a^2+x^2}:\ x=a\tan t\quad \sqrt{x^2-a^2}:\ x=a\sec t
Look for an easier substitution before drawing a triangle. If $x\,dx$ is already next to a function of $x^2$, a substitution using the square often removes the difficulty.
For $\sqrt{a^2-x^2}$, use $x=a\sin t$. Keeping the angle between $-\pi/2$ and $\pi/2$ lets you write the root as $a\cos t$.
For $\sqrt{a^2+x^2}$, use $x=a\tan t$ on the open interval between those angles. The identity $1+\tan^2t=\sec^2t$ gives $a\sec t$.
For $\sqrt{x^2-a^2}$ with $x\ge a$, use $x=a\sec t$ on $[0,\pi/2)$. The root becomes $a\tan t$. If $x\le-a$, first change to the positive variable $-x$.
Replace $dx$ as well as every $x$. After integrating, draw the triangle or solve the defining identity for the angle to return to the original variable.
?Compute $\int x^2/\sqrt{9-x^2}\,dx$ for $|x|<3$.
&What choice of $x$ makes the root and $dx$ share a factor?
>Let $x=3\sin t$ with $-\pi/2<t<\pi/2$. Cosine is positive here. Both the denominator and the differential contain the same factor.
^$\sqrt{9-x^2}=3\cos t\quad dx=3\cos t\,dt$
^Canceling leaves the square from the numerator, $9\sin^2t$.
&Which identity lets you integrate a squared sine?
>Use $\sin^2t=(1-\cos(2t))/2$. Integrating the double angle contributes a factor $1/2$. Then use $\sin(2t)=2\sin t\cos t$.
^$\dfrac92\left(t-\dfrac{\sin(2t)}2\right)+C$
&How can you read both $t$ and $\cos t$ from the triangle?
>Replace $t$ by $\arcsin(x/3)$ and $\cos t$ by $\sqrt{9-x^2}/3$. This gives $\tfrac92\arcsin(x/3)-\tfrac{x}{2}\sqrt{9-x^2}+C$.
!$\sqrt{\tan^2t}=|\tan t|$. A triangle without an angle interval can hide a sign error.
@The cross section of a cylindrical tank contains $\sqrt{a^2-x^2}$. Measuring the depth by an angle converts the curved boundary into an arc.
~How could you remove $\sqrt{x^2+a^2}$ without trigonometry?|Set $x=a\sinh t$. Then the radical and the factor in $dx$ both become $a\cosh t$.

#fractions
What simpler fractions could have produced this denominator?
You already know how to add $1/x$ and $1/(x+1)$. Multiplying by the missing factors gives a single fraction.
^$\dfrac1x+\dfrac1{x+1}=\dfrac{2x+1}{x(x+1)}$
^For integration, the left side is easier. Each term gives a logarithm. If you start with the right side, how can you get back to those pieces?
^Factor the bottom and leave a blank numerator above each factor. Clearing denominators turns the search into a polynomial identity. First divide out the whole polynomial part if the degree upstairs is at least the degree downstairs.
\frac{P(x)}{(x-a)^2(x^2+1)}\qquad =\frac A{x-a}+\frac B{(x-a)^2}+\frac{Cx+D}{x^2+1}
For each linear factor, allow a constant above it. If a factor occurs twice, give it two slots. Here is what a repeated factor looks like.
$\dfrac{A}{x-1}+\dfrac{B}{(x-1)^2}$
In general, include every power up to the number of repeats. For each power of a quadratic that cannot factor over the reals, allow a numerator $Ax+B$. You may discover that $A$ is zero, but leave room for it at the start.
Multiply through by the full denominator. Substituting a root now makes most terms vanish. Find any remaining coefficients by matching powers of $x$ or plugging in convenient values.
Single linear denominators lead to logarithms. Higher powers use the power rule. For a quadratic, match part of the numerator to its derivative and complete the square for what remains. Check your split at a point you did not use to find the constants.
?Find $\int(2x^2+3x+3)/(x(x+1)^2)\,dx$.
&How many slots does the repeated factor need?
>The repeated factor $x+1$ needs one term for each power. Before clearing denominators the split is
^$\dfrac A x+\dfrac B{x+1}+\dfrac C{(x+1)^2}$
^Multiply by $x(x+1)^2$ to obtain a polynomial identity.
^$2x^2+3x+3=A(x+1)^2+Bx(x+1)+Cx$
&Which inputs make most of the terms vanish after clearing denominators?
>At $x=0$ the last two terms vanish, so $A=3$. At $x=-1$ the first two vanish and $2=-C$, giving $C=-2$. Only the first two terms supply an $x^2$ coefficient, so $A+B=2$ and $B=-1$.
&Which denominator calls for a power rule instead of a logarithm?
>The first two fractions integrate to logs. In the last one, raise the exponent from $-2$ to $-1$ and divide by $-1$. That turns the coefficient $-2$ into $2$.
^$3\ln|x|-\ln|x+1|+\dfrac2{x+1}+C_0$
!A repeated factor needs a whole ladder of terms. Plugging its root isolates only the highest power.
@A population model with rate proportional to $P(K-P)$ separates into a reciprocal product. Two logarithms appear after decomposition.
~How can you spot a missed term at infinity?|Compare leading powers. In the worked example the integrand behaves like $2/x$ and the simple fractions contribute $(3-1)/x$.

#improper
Where does the ordinary definite integral stop making sense?
A strip of height $1/x^2$ gets thinner as you move to the right. Can the total area stay finite even if the strip extends forever?
^Stop at an ordinary number $R>1$ first. You can measure that much area without giving infinity the role of a number.
^$\int_1^R\dfrac{dx}{x^2}=1-\dfrac1R$
^As $R$ grows, this approaches one. The area settles to a finite number, so the improper integral converges. By contrast, the area under $1/x$ is $\ln R$ and keeps growing even though the height also tends to zero.
^The same idea handles a function that blows up at a finite point. Approach each troublesome end separately. Every required limit must be finite.
\int_1^\infty x^{-p}dx=\frac1{p-1}\ (p>1)\qquad \int_0^1 x^{-p}dx=\frac1{1-p}\ (p<1)
At infinity, stop at a finite $R$ and take $R\to\infty$ after integrating. At a troublesome lower endpoint $a$, start at $a+\epsilon$ and take $\epsilon\downarrow0$.
If the integrand blows up inside the interval, split there and approach from each side separately. For two infinite ends, split at a convenient finite point. Symmetry cannot turn two divergent pieces into a convergent integral.
Why do the two power tests use opposite inequalities? For $p\ne1$, the antiderivative of $x^{-p}$ contains $x^{1-p}$. A positive exponent shrinks toward zero at the origin. A negative exponent shrinks toward zero at infinity. At $p=1$ the logarithm diverges at both ends.
For a nonnegative function, look for a larger function with finite area or a smaller one with infinite area. A ratio tending to a positive finite constant means both have the same convergence behavior. If the sign changes, convergence of the absolute value is sufficient.
?Does $\int_0^\infty dx/(\sqrt{x}(1+x))$ converge, and to what?
&Which power of $x$ describes the integrand near each end?
>For $0<x\le1$, replacing $1+x$ by one makes the fraction larger, giving the bound $x^{-1/2}$. Its exponent passes the test at zero.
^For $x\ge1$, replace $1+x$ by $x$ instead. This gives the larger function $x^{-3/2}$, which passes the test at infinity.
&What substitution will cancel the square root against the differential?
>Work first between finite positive endpoints $\epsilon$ and $R$. Set $x=t^2$, so $\sqrt x=t$ and $dx=2t\,dt$. The two factors of $t$ cancel.
^$2\int_{\sqrt\epsilon}^{\sqrt R}\dfrac{dt}{1+t^2}$
&Which angles does arctangent approach at the two ends?
>As $\epsilon$ shrinks to zero, the lower arctangent tends to zero. As $R$ grows without bound, the upper arctangent tends to $\pi/2$. Subtract and double to get $\pi$.
!$\int_{-1}^1 dx/x$ diverges. Matched cutoffs give a principal value of zero while each one-sided integral diverges.
@A model can predict an infinite lifetime yet finite total output if the production rate decays fast enough.
~When does $\int_e^\infty dx/(x(\ln x)^p)$ converge?|Let $t=\ln x$. You get the tail test from $1$ to infinity, so precisely $p>1$.

#strategy
When is it faster to change the view than to find a primitive?
Imagine adding the values of $f(x)=x$ on opposite sides of the midpoint of $[0,1]$. A height of $0.2$ pairs with $0.8$. A height of $0.45$ pairs with $0.55$. Every pair adds to one.
^Reflecting the graph left to right leaves its area unchanged. Add the reflected graph to the original and you have a rectangle of height one and width one. Each copy therefore has area $1/2$.
^The same trick works when neither graph has an obvious antiderivative. On $[a,b]$, the input the same distance from the other end is $a+b-x$. Look at what happens when you add the two heights.
2\int_a^b f(x)\,dx=\int_a^b [f(x)+f(a+b-x)]\,dx
First check that the integral exists. Then try reflecting the interval. On $[0,\pi/2]$, reflecting the angle turns sine into cosine. That can leave a denominator unchanged while supplying the missing piece of its numerator.
On $(0,\infty)$, try $x=1/t$. This exchanges the endpoints and leaves a factor $1/t^2$ after reversing the bounds. On $[a,b]$ with $0<a<b$, the substitution $x=ab/t$ exchanges the endpoints.
For an indefinite integral, look for a simpler power, an inside derivative or a root that disappears with $x=t^k$. If those fail, consider parts or partial fractions.
When a fraction involves only rational combinations of sine and cosine, $t=\tan(x/2)$ turns it into a rational function. Work on separate intervals wherever the substitution has a pole.
$\sin x=\dfrac{2t}{1+t^2}\quad\cos x=\dfrac{1-t^2}{1+t^2}\quad dx=\dfrac{2dt}{1+t^2}$
?Compute $I=\int_0^{\pi/2}\frac{\sin^7 x}{\sin^7 x+\cos^7 x}\,dx$.
&Can the denominator ever vanish on this interval?
>The denominator is positive throughout. The exponent seven suggests an expensive expansion. Keep the denominator intact.
&Which reflection exchanges sine and cosine?
>Set $u=\pi/2-x$. Both the differential sign and the order of the bounds reverse. Sine and cosine trade places, so the denominator stays unchanged.
^$I=\int_0^{\pi/2}\dfrac{\cos^7u}{\sin^7u+\cos^7u}\,du$
&What do the numerators add up to over the common denominator?
>Give both integrals the same variable name and add them. The two numerators add to the entire denominator, making every combined height one.
^$2I=\int_0^{\pi/2}1\,dx=\pi/2\quad I=\pi/4$
^The same argument works for any positive exponent.
!Reflection can only remove the part odd about the midpoint. Never cancel divergent halves.
@Two players divide each prize according to complementary weights. In a schedule symmetric under swapping the players, each gets half the season total.
~What if the numerator is $x$ times a symmetric weight $w(x)$ on $[0,L]$?|Reflection makes the sum $Lw(x)$, so the integral is $(L/2)\int_0^L w(x)\,dx$. This is a center of mass identity.
`
