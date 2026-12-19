export const foundations = String.raw`
#algebra
What can you cancel without losing a point?
Suppose you split a delivery fee of $50$ among $x$ people and each person also pays $3$ for lunch. One way to find the cost per person is to divide the whole bill by $x$.
^$\dfrac{50+3x}{x}=\dfrac{50}{x}+3$
^Only the lunch cost had an $x$ to divide out. The fee still has to be shared. This is the difference between dividing each term of a sum and canceling a factor of a product.
^Keep the original restrictions beside your work. Even if the final formula gives an answer at a missing point, the original may still have a hole there. That distinction will matter when we take limits.
a^2-b^2=(a-b)(a+b)\qquad x^2+bx+c=(x+b/2)^2+c-b^2/4
Start by marking every input that makes a denominator zero or puts a negative number under a real even root. Keep those restrictions after you simplify.
For $x^2+bx+c$, look for numbers whose sum is $b$ and whose product is $c$. For example, $2+3=5$ and $2\cdot3=6$, so $x^2+5x+6=(x+2)(x+3)$.
If the factors are hard to see, complete the square or use the quadratic formula for $ax^2+bx+c=0$ with $a\ne0$.
$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$
A double real root touches the axis. A simple real root crosses it. If the obstacle is a difference of square roots, multiply by the corresponding sum over itself. This keeps the value and exposes a difference of squares.
For positive bases, $x^a x^b=x^{a+b}$ and $(x^a)^b=x^{ab}$. A square root returns the nonnegative value, so $\sqrt{x^2}=|x|$.
?Simplify $\frac{\sqrt{x+5}-3}{x-4}$ and find its limiting value at $4$.
&Which inputs would break the root or the division?
>The root requires $x+5\ge0$, so $x\ge-5$. The denominator also excludes $4$. Keep that exclusion even if a common factor disappears later.
&What can you multiply by to get a difference of squares?
>The numerator is a difference. Multiply top and bottom by the matching sum $\sqrt{x+5}+3$. This sum is positive, so the fraction used as a multiplier really does equal one.
^Read the numerator as $(A-B)(A+B)$, with $A=\sqrt{x+5}$ and $B=3$. The two middle terms cancel, leaving just the squares.
^$A^2-B^2=(x+5)-9=x-4$
&Once the common factor is gone, what happens near four?
>Cancel the common factor $x-4$ for $x\ne4$. What remains is $1/(\sqrt{x+5}+3)$. The denominator approaches $3+3$, so the limit is $1/6$. The original fraction still has a hole.
!Only a common factor can cancel. In $(x+3)/x$ both terms must be divided by $x$. This gives $1+3/x$ for $x\ne0$.
@A cost per item $(50+3n)/n$ separates into a fixed cost spread over the order and a constant unit price.
~Why does completing the square help with integration?|It exposes a shifted variable. For instance $x^2-6x+13=(x-3)^2+4$, the denominator of a shifted arctangent derivative.

#function
Which changes happen inside the graph?
Imagine feeding a number to two machines. The first subtracts three. The second takes a square root. Can you feed the pair a two? The first machine accepts it, but it passes along $-1$.
^This is why the order matters. With $g(x)=x-3$ and $f(t)=\sqrt t$, you get $\sqrt{x-3}$ by applying $g$ first. You need $x\ge3$. Swap the order and you get $\sqrt x-3$, which accepts every $x\ge0$.
^A function gives one output for each allowed input. In a composition, you have to check that each output can serve as the next input.
(f\circ g)(x)=f(g(x))\qquad \ln(x^p)=p\ln x\quad(x>0)
Trace one familiar point through the transformation $af(b(x-h))+k$, where $b\ne0$. When $x=h$, the input to $f$ is zero. If the original curve passed through the origin, the new one passes through $(h,k)$.
To move one unit inside $f$, move $1/b$ outside. That explains the horizontal scale $1/|b|$. The vertical scale is $|a|$. A negative multiplier reverses the corresponding direction.
To undo a one-to-one function, work backward through the operations. Its inverse swaps each input with its output, which reflects its graph across $y=x$.
When undoing logarithms, remember that $e^{\ln x}=x$ for $x>0$. For positive $a,b$, taking logs turns multiplication into addition and division into subtraction.
$\ln(ab)=\ln a+\ln b\quad\ln(a/b)=\ln a-\ln b$
Check the original inputs afterward. Even roots accept zero, logarithms need a positive argument, and denominators must stay nonzero.
?Find the domain and inverse of $f(x)=\ln(5-2x)$.
&What must be true of the quantity inside the logarithm?
>The input to the log must satisfy $5-2x>0$, so $x<5/2$. The linear inner function decreases and the log increases, so their composition decreases and is invertible.
&Which operation undoes a natural log?
>Start from $y=\ln(5-2x)$. Applying the exponential to both sides gives $e^y=5-2x$. Move the $2x$ to the left and $e^y$ to the right, then divide by two.
^$2x=5-e^y\quad x=\dfrac{5-e^y}2$
&What do you get if you feed your inverse back into the original function?
>Relabel the independent variable. $f^{-1}(x)=(5-e^x)/2$ for all real $x$. Substitution gives $\ln(e^x)=x$.
!There is no distribution over sums. Test $\ln(1+1)$ against $\ln1+\ln1$.
@Decibels express ratios logarithmically. Two successive power gains multiply, so their decibel values add.
~Why is $\ln(x^2)=2\ln|x|$ for $x\ne0$?|The base $|x|$ is positive and its square equals $x^2$, even on the negative axis.

#trig
Which identity creates the missing differential?
In an integral, an identity is useful when it creates a factor you know how to handle. For example, if you want $u=\sin t$, you will need a spare $\cos t$ because $du=\cos t\,dt$.
^How can we leave one cosine untouched in $\cos^3t$? Take out a pair first. On the unit circle, the coordinates $(\cos t,\sin t)$ have squared lengths that add to one.
^$\cos^3t=(1-\sin^2t)\cos t$
^Now the part in parentheses uses only $u$, and the last factor supplies the differential.
^One turn around the unit circle measures $2\pi$ radians. For $0,\pi/6,\pi/4,\pi/3,\pi/2$, the sines are $0,1/2,\sqrt2/2,\sqrt3/2,1$. Read that list backward for the cosines.
\sin^2 t+\cos^2 t=1\quad 1+\tan^2 t=\sec^2 t\quad 1+\cot^2 t=\csc^2 t
Start with the signs. Reflect a point across the horizontal axis. Its height changes sign but its horizontal coordinate stays the same. That makes sine odd and cosine even.
Where defined, divide height by horizontal coordinate for tangent. Taking reciprocals of cosine, sine and tangent gives secant, cosecant and cotangent respectively.
To change angles, use the addition formulas. Watch the sign in the cosine line.
$\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b$
$\cos(a\pm b)=\cos a\cos b\mp\sin a\sin b$
Try $a=b=t$ in the sum formulas. You get $\sin(2t)=2\sin t\cos t$ and $\cos(2t)=\cos^2t-\sin^2t$. Replacing either square using the circle identity gives the two power-reduction rules.
When you undo a trig function, choose an angle in the right range. Arcsine uses $[-\pi/2,\pi/2]$, while arccosine uses $[0,\pi]$.
?Rewrite $\sin^2 t\cos^2 t$ as a constant plus one cosine.
&Which double-angle formula combines one sine and one cosine?
>Write the four factors as two copies of $\sin t\cos t$. The double-angle formula gives each copy the value $\sin(2t)/2$. Squaring also squares the denominator.
^$(\sin t\cos t)^2=\dfrac14\sin^2(2t)$
&If the angle is already doubled, what happens when you reduce the square?
>Replace $\sin^2 u$ with $(1-\cos2u)/2$. At $u=2t$ this yields $(1-\cos4t)/8$.
&At which familiar angle are sine and cosine equal?
>At $t=\pi/4$, each original square is $1/2$. The product is $1/4$. The new expression gives $(1-\cos\pi)/8=2/8$, which agrees.
!$\arcsin(\sin(5\pi/6))=\pi/6$. The input angle was outside the principal interval.
@A wave’s squared amplitude oscillates at twice its frequency. Power reduction separates the mean from that oscillation.
~What is $\cos(\arcsin u)$?|$\sqrt{1-u^2}$ for $|u|\le1$. The arcsine branch makes the cosine nonnegative.

#diff
Can you predict the shape of the derivative first?
A square with side length $x$ has area $x^2$. If you increase the side by a small amount $h$, how much extra area do you get per unit of increase?
^$\dfrac{(x+h)^2-x^2}{h}=2x+h\qquad(h\ne0)$
^As the change shrinks, the ratio approaches $2x$. This limiting slope is the derivative. It tells you how sensitive the output is to a change in the input right here.
^For a more complicated function, first ask what operation builds the final output. A product can change through either factor. A composition passes a change through each layer in turn.
(fg)'=f'g+fg'\qquad (f/g)'=\frac{f'g-fg'}{g^2}\qquad (f(g(x)))'=f'(g(x))g'(x)
For each factor, ask what you would get if its input were simply $x$. Then multiply by the derivative of its actual input. For instance, $\sin(3x)$ contributes $\cos(3x)$ times three.
For a power, $(x^p)'=px^{p-1}$ wherever the rule applies. The exponential $e^x$ is its own derivative. A positive base $a$ gives $(a^x)'=a^x\ln a$. For $x\ne0$, differentiating $\ln|x|$ gives $1/x$.
The following pairs keep the trig signs visible.
$(\sin x)'=\cos x\quad(\cos x)'=-\sin x$
$(\tan x)'=\sec^2x\quad(\cot x)'=-\csc^2x$
$(\sec x)'=\sec x\tan x\quad(\csc x)'=-\csc x\cot x$
If $y$ depends on $x$, differentiate $y^2$ as $2y\cdot y'$. On $x^2+y^2=25$ this gives $2x+2yy'=0$, so $y'=-x/y$ for $y\ne0$. The tangent then predicts a change of $dy=y'\,dx$ for a small step $dx$.
?Differentiate $y=x^2e^{\sin(3x)}$.
&What are the two changing factors?
>Multiplication comes last. The product rule counts the change through each factor separately. Only one derivative is still unknown.
^$y'=2xe^{\sin(3x)}+x^2\dfrac{d}{dx}e^{\sin(3x)}$
&How does a change in $x$ reach the exponent?
>The outside exponential stays in place. Differentiating sine contributes a cosine, and differentiating its angle contributes a three.
^$\dfrac d{dx}e^{\sin(3x)}=e^{\sin(3x)}\cos(3x)\cdot3$
&What do both product-rule terms have in common?
>Factor to get $y'=xe^{\sin(3x)}(2+3x\cos(3x))$. At zero the slope vanishes as expected from the double factor $x^2$.
!A quotient has a subtraction in its numerator. A product has an addition.
@A camera that doubles its zoom as you walk forward compounds two changes. Its image size depends on both magnification and distance.
~What derivative creates $x\cos(x^2)$?|Differentiate $\sin(x^2)/2$. The inside supplies exactly the missing $2x$.

#limit
What survives as you approach a point?
Imagine the graph of $y=x+2$ with the point at $x=1$ erased. Follow it from $0.9$ to $0.99$ and you see heights $2.9$ and $2.99$. From the right, the heights fall toward the same number.
^You can predict where the missing point would go because both sides approach three. That prediction is a limit. To call the function continuous there, you also need it to have the value three at the point itself.
^A few samples suggest an answer. For a limit of $L$, every sufficiently close allowed input other than the point itself must give an output as close to $L$ as you ask.
\lim_{h\to0}\frac{\sin h}{h}=1\qquad \lim_{h\to0}\frac{e^h-1}{h}=1
Try substitution first. A result of $0/0$ often means that a common factor is hiding. Try factoring a polynomial or multiplying a difference of roots by its conjugate.
For oscillation, look for bounds with the same limit. For a ratio of polynomials at infinity, divide through by the highest power in the denominator.
If the quotient still has form $0/0$ or $\infty/\infty$, consider L’Hôpital’s rule. Check that both functions are differentiable nearby, except possibly at the point. The derivative of the denominator must stay nonzero there.
Now try the limit of $f'/g'$. If this limit exists, possibly as an infinite limit, the original quotient has that limit too.
For a sketch, mark the domain, intercepts and asymptotes. Use $f'$ to track when the graph rises and $f''$ to track when the slope increases. Check the signs on both sides of a candidate before claiming a turn or an inflection.
?Evaluate $\lim_{x\to0^+}x\ln x$.
&How can you write this product as a quotient?
>The factor $x$ shrinks while the magnitude of $\ln x$ grows. To compare the two rates in a quotient, use $x=1/(1/x)$. Now both the numerator $\ln x$ and denominator $1/x$ grow in magnitude.
&What does differentiating the numerator and denominator separately give?
>On $x>0$, both functions are differentiable and the derivative of $1/x$ is never zero. L’Hôpital’s rule lets us study the ratio of their derivatives.
^$\dfrac{1/x}{-1/x^2}=\dfrac1x(-x^2)=-x$
&On which side of zero should the product lie?
>The limit is $0$. The product approaches it from below, consistent with $\ln x<0$ near zero.
!Differentiating numerator and denominator separately is a limit technique. It cannot replace the quotient rule when computing a derivative.
@A sensor with a removable gap can still have a well-defined predicted reading when neighboring samples converge to one value.
~Does $f''(0)=0$ imply an inflection?|No. For $x^4$, $f''=12x^2$ stays nonnegative on both sides.
`
