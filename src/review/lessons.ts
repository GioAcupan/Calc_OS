import { M } from '../practice/base'

export type Prediction = {
  prompt: string
  choices: { label: string; correct: boolean; reason: string }[]
}

export interface ReviewLesson {
  heading: string
  idea: string
  rule: string
  method: string
  check: Prediction
  tryIt: string
  steps: [string, string, string]
  trap: string
  bridge: string
}

// A new line begins a paragraph. A formula on its own line is displayed.
// Lines starting with ## introduce a subheading inside a passage.
export const lessons: Record<string, ReviewLesson> = {
  powers: {
    heading: M`What actually disappears when you cancel?`,
    idea: M`You have $12$ red beads and $6$ blue beads to share equally among six people. Each person gets two red beads and one blue bead. Now look at the same calculation written as a fraction.
$\dfrac{12+6}{6}$
Why can’t you just cross out the two sixes? The denominator, the $6$ below the line, divides the entire numerator. It tells us to share both colors. Write each amount as a multiple of six.
$\dfrac{12+6}{6}=\dfrac{6(2+1)}{6}=2+1$
Now the sixes make $6/6=1$. The $6$ outside the parentheses is a factor. It multiplies the whole expression. The $6$ after the plus sign was a term, just one part of a sum. Only a common factor can cancel.
The same idea works with letters, with one catch. Before dividing out a factor like $x-3$, write down where it equals zero. At $x=3$ we would be dividing zero by zero.`,
    rule: M`\frac{x^p}{x^q}=x^{p-q}\quad(x>0)`,
    method: M`##Why subtract the exponents?
Write $x^3/x^2$ as three copies of $x$ over two. Pairing off two copies leaves one upstairs. Reversing the fraction leaves one downstairs, so $x^{-1}=1/x$.
A fraction in the exponent tells you which root to take. For $x>0$ and a positive integer $n$, read $x^{m/n}$ in two steps. Take the $n$th root, then raise it to the power $m$. A negative exponent takes the reciprocal.
$16^{-3/2}=\dfrac1{(\sqrt{16})^3}=\dfrac1{64}$
##How do I spot a common factor?
Look at the signs. A difference of two squares splits into $(a-b)(a+b)$. For cubes there is one extra term.
$a^3-b^3=(a-b)(a^2+ab+b^2)$
Multiply those brackets once. The middle terms cancel in pairs, leaving the two cubes.`,
    check: {
      prompt: M`For $x>0$, what is $x/\sqrt{x}$?`,
      choices: [
        {
          label: M`$\sqrt{x}$`,
          correct: true,
          reason: M`The denominator is $x^{1/2}$. Subtracting gives $1-1/2=1/2$. At $x=9$ you get $9/3=3$.`,
        },
        {
          label: M`$1/\sqrt{x}$`,
          correct: false,
          reason: M`Check $x=9$. The fraction is $9/3=3$, but the reciprocal would give $1/3$. Start with the exponent upstairs.`,
        },
      ],
    },
    tryIt: M`Rewrite $\dfrac{x^2-9}{\sqrt{x}(x-3)}$ as a sum of powers. Which inputs are allowed?`,
    steps: [
      M`##Keep the restrictions
A real square root needs $x\ge0$. Here it also sits downstairs, so zero is out. The other factor rules out $3$. Keep $x>0$ and $x\ne3$ beside your work.`,
      M`##Expose the factor
Since $9=3^2$, the numerator is a difference of squares. The matching factors now divide to one.
$\dfrac{(x-3)(x+3)}{\sqrt{x}(x-3)}=\dfrac{x+3}{\sqrt{x}}$`,
      M`##Divide both terms
The $x$ gives $x^{1-1/2}$. The constant $3$ gives $3x^{0-1/2}$.
$x^{1/2}+3x^{-1/2}$
Check $x=4$. The original gives $7/2$ and the new form gives $2+3/2$. Only the new form accepts $3$, so keep the exclusion.`,
    ],
    trap: M`A square root returns the nonnegative answer. At $x=-3$, $\sqrt{x^2}=3$. That is why we write $|x|$. An odd root, such as $\sqrt[3]{-8}=-2$, can be negative.`,
    bridge: M`When you integrate a fraction, putting it in powers tells you which rule will work. Circle any $x^{-1}$ term. Raising its exponent by one would give zero, and the next step would divide by zero. That term needs a logarithm.`,
  },
  squares: {
    heading: M`Where is the top of a curve hiding?`,
    idea: M`Which is easier to maximize, $6x-x^2$ or $9-(x-3)^2$? They give exactly the same number for every $x$.
The second version tells you the answer. A square can only take something away from $9$. To keep all nine, make the square zero. That happens at $x=3$.
We can create that useful shape on purpose. Expand $(x-h)^2$ and look at the middle term, $-2hx$. To make $-6x$, choose $h=3$. This also produces a $9$, so pay it back.
$x^2-6x=(x-3)^2-9$
If the coefficient of $x^2$ is different from one, factor it out of the two variable terms first. The same reasoning gives the general formula below for $a\ne0$.`,
    rule: M`ax^2+bx+c=a\left(x+\frac b{2a}\right)^2+c-\frac{b^2}{4a}`,
    method: M`##Read the signs under a root
A real square root needs a nonnegative input. For $\sqrt{9-u^2}$ that means $|u|\le3$. Switching the order to $\sqrt{u^2-9}$ gives the two outer pieces $|u|\ge3$. A plus sign in $\sqrt{9+u^2}$ lets every real $u$ through.
##What if the root hides a factor instead?
In $(\sqrt{4+x}-2)/x$, substituting zero gives $0/0$. Multiply top and bottom by the conjugate, $\sqrt{4+x}+2$. The product on top is $(4+x)-4=x$.
Once the common $x$ cancels, what remains is $1/(\sqrt{4+x}+2)$. This approaches $1/4$ as $x$ approaches zero.`,
    check: {
      prompt: M`What is the largest value of $7-2(x+1)^2$?`,
      choices: [
        {
          label: M`$5$`,
          correct: false,
          reason: M`That is the value at zero. Move to $x=-1$ so the entire amount being subtracted vanishes.`,
        },
        {
          label: M`$7$`,
          correct: true,
          reason: M`At $x=-1$ the square vanishes. Every other input subtracts a positive amount.`,
        },
      ],
    },
    tryIt: M`For $y=\sqrt{9+12x-4x^2}$, find the horizontal center, the maximum height and the real interval.`,
    steps: [
      M`##Make the leading coefficient one inside the brackets
Write the radicand as $9-4(x^2-3x)$. Half of $-3$ is $-3/2$. Squaring that gives $9/4$.
$x^2-3x=(x-3/2)^2-9/4$`,
      M`##Put the outside factor back
Multiplying $-9/4$ by $-4$ adds another nine.
$y^2=18-4(x-3/2)^2=18-(2x-3)^2$
The curve is centered horizontally at $x=3/2$. There $y^2$ reaches $18$, so the height is $\sqrt{18}=3\sqrt2$.`,
      M`##Walk out to the ends
The curve stops when the radicand reaches zero. Keep $2x-3$ between $-3\sqrt2$ and $3\sqrt2$. Add three to all parts and divide by two.
$\dfrac{3-3\sqrt2}{2}\le x\le\dfrac{3+3\sqrt2}{2}$
Both endpoints belong because a square root of zero exists.`,
    ],
    trap: M`When you compensate for a new square, the constant inside the brackets still gets multiplied by the outside coefficient. Expand your result to check the constant.`,
    bridge: M`A substitution such as $u=2x-3$ makes the root look like a semicircle. An increase of two in $u$ corresponds to one in $x$. That explains the extra factor in $dx=du/2$.`,
  },
  split: {
    heading: M`Why turn one fraction into three?`,
    idea: M`Think of $17/5$ as $3+2/5$. The three whole groups are easy to use. Only the leftover two still need a denominator.
We can do the same with polynomials. In $(x^2+3)/(x+1)$ the leading terms suggest taking out $x$ copies of $x+1$. Subtracting $x^2+x$ leaves $3-x$.
There is still room for $-1$ copy. Subtract $-(x+1)$ from $3-x$ and you get $4$. Now the remainder has lower degree than the denominator, so we stop.
$\dfrac{x^2+3}{x+1}=x-1+\dfrac4{x+1}$
In the rule below, $N$ is the numerator, $D$ the denominator, $Q$ the whole polynomial part and $R$ the remainder.`,
    rule: M`N=QD+R,\quad\deg R<\deg D\ \text{or}\ R=0`,
    method: M`##What would make the remainder easy to integrate?
Differentiate the denominator. If its derivative appears upstairs, you have the derivative of $\ln|D|$. Even a partial match helps. Remove the multiple of $D'$ that accounts for the highest power in the remainder.
##When the bottom factors
To undo addition of fractions, give each distinct linear factor a fraction of its own. For example, try
$\dfrac{5}{x(x+1)}=\dfrac A x+\dfrac B{x+1}$
Multiplying through gives $5=A(x+1)+Bx$. Now $x=0$ isolates $A=5$, and $x=-1$ isolates $B=-5$.
For a repeated factor such as $(x-2)^2$, allow both $A/(x-2)$ and $B/(x-2)^2$. For a quadratic that cannot factor over the reals, allow a numerator $Ax+B$. Compare coefficients after clearing denominators to find any missing constants.`,
    check: {
      prompt: M`With $D=x^2+6x+10$, how much of $D'$ matches the $4x$ in $4x+7$?`,
      choices: [
        {
          label: M`$2D'$`,
          correct: true,
          reason: M`Since $D'=2x+6$, doubling gives $4x+12$. Subtracting leaves $-5$.`,
        },
        {
          label: M`$4D'$`,
          correct: false,
          reason: M`The derivative already contains $2x$. Four copies would give $8x$. Divide the target coefficient by two first.`,
        },
      ],
    },
    tryIt: M`Split $\dfrac{2x^2+11x+14}{x^2+4x+8}$ into a polynomial, a multiple of $D'/D$ and a constant over $D$.`,
    steps: [
      M`##Remove the whole part
Write $D=x^2+4x+8$. Both polynomials have degree two, so compare the leading coefficients. Two copies of $D$ account for $2x^2$.
$(2x^2+11x+14)-2D=3x-2$`,
      M`##Match the linear term
Since $D'=2x+4$, multiply by $3/2$ to produce $3x$. That gives $3x+6$. To get back to $3x-2$, subtract eight.
$3x-2=\tfrac32 D'-8$`,
      M`##Divide each part by the denominator
$\dfrac{2D+\frac32D'-8}{D}=2+\dfrac32\dfrac{D'}D-\dfrac8D$
Check the constants after multiplying back. They sum to $16+6-8=14$ as required.`,
    ],
    trap: M`A root of the denominator makes the original fraction undefined. Only plug it in after clearing denominators. The resulting polynomial identity holds even at the missing inputs.`,
    bridge: M`Here $D=(x+2)^2+4$. The middle piece integrates to a logarithm. The last has the shape of an arctangent derivative. Splitting lets you use both rules in one problem.`,
  },
  domain: {
    heading: M`Why can the same equation give two answers?`,
    idea: M`Suppose I tell you I squared a number and got $9$. Can you recover my number? Both $3$ and $-3$ work. If I also tell you the number was negative, the answer is unique.
That extra information is a restriction on the domain, the set of inputs we allow. Choosing one side of the parabola gives a branch where each output comes from just one input. Now we have an inverse.`,
    rule: M`(f\circ g)(x)=f(g(x))\quad f^{-1}(f(x))=x`,
    method: M`##Follow the input in order
A composition sends $x$ through $g$ first. Its output must be a legal input for $f$. Try $g(x)=x-2$ followed by $f(t)=\sqrt t$. You can subtract two from any number. To take the square root afterward, you need $x-2\ge0$.
So the combined domain is $[2,\infty)$. To go backward from an output $y\ge0$, undo the root by squaring, then undo the subtraction by adding two. The inverse gives $y^2+2$.
##Which endpoints stay?
A square root accepts zero. A logarithm needs a strictly positive argument. A denominator must stay away from zero. If you need the sign of a fraction, mark where the top or bottom vanishes. Test one point in each interval before deciding which endpoints to include.`,
    check: {
      prompt: M`For $g(x)=x^2$ restricted to $x\le0$, what is $g^{-1}(16)$?`,
      choices: [
        {
          label: M`$4$`,
          correct: false,
          reason: M`Squaring gives the right output, but $4$ lies outside the chosen branch. Which other number has the same square?`,
        },
        {
          label: M`$-4$`,
          correct: true,
          reason: M`It belongs to the domain and its square is $16$. An inverse has to pass both checks.`,
        },
      ],
    },
    tryIt: M`Let $g(x)=(x-2)^2$ on $x\le2$ and $f(t)=\ln(9-t)$. Where does $f(g(x))$ exist? Which input gives $\ln5$?`,
    steps: [
      M`##Ask what the logarithm accepts
Its input $9-(x-2)^2$ must be positive. This means $(x-2)^2<9$, so the distance from $x$ to $2$ is less than three.
$-3<x-2<3\quad -1<x<5$`,
      M`##Keep the chosen branch
The problem also requires $x\le2$. Both conditions hold on $(-1,2]$. At $2$ the logarithm gets $9$, so the right endpoint is safe.`,
      M`##Undo the two operations
Two natural logs are equal only when their inputs match. Thus $9-(x-2)^2=5$, giving $(x-2)^2=4$. The candidates are $0$ and $4$.
Only $0$ belongs to our interval. Check it directly. The square gives $4$ and the log receives $9-4=5$.`,
    ],
    trap: M`The notation $f^{-1}$ asks which input produced an output. The reciprocal $1/f$ divides one by the output. For $f(x)=2x$, these give $x/2$ and $1/(2x)$ respectively.`,
    bridge: M`When you slice a parabola horizontally, the line may meet it twice. The two inverse branches give the left and right endpoints of your slice.`,
  },
  logs: {
    heading: M`How can a logarithm recover a missing number?`,
    idea: M`If a balance doubles three times, it grows by a factor of eight. Now suppose you know only the factor of eight. Asking how many doublings took place is exactly what $\log_2 8$ means.
Two more doublings would multiply that factor by four. The growth factors multiply, while the doubling counts add. That explains the product rule for logarithms.
For a positive number $x$, write $x=b^y$. Taking natural logs gives $\ln x=y\ln b$. Dividing recovers $\log_b x=\ln x/\ln b$ when $b>0$ and $b\ne1$.`,
    rule: M`\ln(uv)=\ln u+\ln v\quad \ln(u/v)=\ln u-\ln v\quad (u,v>0)`,
    method: M`##How can we undo a pair of exponentials?
Suppose you see both $e^t$ and its reciprocal $e^{-t}$. It helps to name their half-sum and half-difference.
$\cosh t=\dfrac{e^t+e^{-t}}2\qquad \sinh t=\dfrac{e^t-e^{-t}}2$
Add the two expressions. The reciprocal cancels and you recover $e^t$. Subtract them and you get $e^{-t}$. Their product must equal one.
$(\cosh t+\sinh t)(\cosh t-\sinh t)=1$
Expand as a difference of squares. This gives $\cosh^2 t-\sinh^2 t=1$. Divide by $\cosh^2 t$ to obtain $1-\tanh^2 t=\operatorname{sech}^2 t$, where $\tanh t=\sinh t/\cosh t$ and $\operatorname{sech}t=1/\cosh t$.`,
    check: {
      prompt: M`If $\ln x+\ln 2=\ln 10$, what is $x$?`,
      choices: [
        {
          label: M`$5$`,
          correct: true,
          reason: M`The two logs on the left combine to $\ln(2x)$. Matching inputs gives $2x=10$.`,
        },
        {
          label: M`$8$`,
          correct: false,
          reason: M`That assumes the sum is $\ln(x+2)$. Adding exponents multiplies the original numbers. Try $2x=10$.`,
        },
      ],
    },
    tryIt: M`Given $\cosh t=5/3$ and $t<0$, recover $e^t$ and then $t$.`,
    steps: [
      M`##Find the missing magnitude
Move the one across in the difference of squares.
$\sinh^2 t=\dfrac{25}9-1=\dfrac{16}9$
This leaves two possible signs for $\sinh t$.`,
      M`##Use the sign of the input
For $t<0$, $e^t$ is smaller than one and $e^{-t}$ is larger. Their difference is negative. Choose $\sinh t=-4/3$.`,
      M`##Recover the exponential first
$e^t=\cosh t+\sinh t=\dfrac53-\dfrac43=\dfrac13$
Taking the natural log gives $t=\ln(1/3)=-\ln3$. As a check, subtract the pair. You get $3$, exactly the reciprocal we need.`,
    ],
    trap: M`Combining logs can hide restrictions. In $\ln x-\ln y$ both numbers must be positive. Their quotient alone could also be positive when both are negative.`,
    bridge: M`On an interval where $u$ stays negative, $\ln|u|=\ln(-u)$. Differentiating gives $(-u')/(-u)=u'/u$. This explains why $\ln|u|$ works on either side of zero.`,
  },
  circle: {
    heading: M`Why can a calculator point the wrong way?`,
    idea: M`Draw a line through the origin. Moving along it to the upper left gives the same slope as moving to the lower right. A slope tells you the tilt, but it loses which way you walked.
Keep the signs of both coordinates. On a circle of radius $r>0$, divide each coordinate by $r$ to get the point $(\cos t,\sin t)$ on the unit circle.
The angle in radians is the arc length divided by $r$. One full circumference gives $2\pi$, so a half-turn of $180^\circ$ is $\pi$ radians. To convert $60^\circ$, multiply by $\pi/180$ to get $\pi/3$.`,
    rule: M`\begin{array}{c|ccccc}t&0&\pi/6&\pi/4&\pi/3&\pi/2\\ \hline \sin t&0&1/2&\sqrt2/2&\sqrt3/2&1\\\cos t&1&\sqrt3/2&\sqrt2/2&1/2&0\end{array}`,
    method: M`##Use the table in any quadrant
First find the acute angle between your ray and the horizontal axis. This reference angle tells you the sizes of the two coordinates. The quadrant supplies their signs.
Sine and cosine repeat every $2\pi$. Tangent, the ratio $y/x$ when $x\ne0$, repeats every $\pi$ because both signs flip together.
##What does an inverse return?
An inverse needs one answer. Arcsine picks an angle from $[-\pi/2,\pi/2]$. Arccosine uses $[0,\pi]$. Arctangent uses $(-\pi/2,\pi/2)$, so it always picks a ray pointing to the right.`,
    check: {
      prompt: M`Which angle does $\arcsin(\sin(5\pi/6))$ return?`,
      choices: [
        {
          label: M`$5\pi/6$`,
          correct: false,
          reason: M`That ray points left. Arcsine has to choose an angle in its own range. Look for the same height on the right.`,
        },
        {
          label: M`$\pi/6$`,
          correct: true,
          reason: M`Both rays reach height $1/2$. The angle $\pi/6$ lies in the range of arcsine.`,
        },
      ],
    },
    tryIt: M`For $(-\sqrt3,1)$, find the positive polar angle below $2\pi$ with a positive radius. Compare it with $\arctan(y/x)$.`,
    steps: [
      M`##Find the reference angle
The radius is $\sqrt{3+1}=2$. Divide the height by the radius to get $1/2$. In the table, a sine of $1/2$ corresponds to $\pi/6$.`,
      M`##Locate the point
The negative horizontal coordinate puts you left of the origin. The positive height puts you above it. You are $\pi/6$ short of a half-turn.
$\theta=\pi-\pi/6=5\pi/6$`,
      M`##Explain the different calculator value
The slope is $-1/\sqrt3$. Arctangent gives $-\pi/6$, which points down and right. Adding $\pi$ turns this ray around, giving the correct $5\pi/6$.`,
    ],
    trap: M`For an equation such as $\sin(2t)=1/2$ on $[0,2\pi)$, the angle $2t$ runs through $[0,4\pi)$. Find solutions across both turns before dividing each by two.`,
    bridge: M`A negative polar radius also turns a ray around. In trig substitution the chosen angle range determines the sign of $\cos t$, so it tells you how to remove $|\cos t|$ from a square root.`,
  },
  identities: {
    heading: M`Which identity makes the next step easier?`,
    idea: M`Suppose you need to integrate $\sin^3 t\cos^4 t$. If you could turn the whole expression into powers of one letter, you would know how to proceed. What would you have to save to make that happen?
Try $u=\cos t$. Its derivative is $-\sin t$, so set one sine aside. Two sines remain, and the unit circle gives $\sin^2 t=1-\cos^2 t$.
$\sin^3 t\cos^4 t=(1-\cos^2 t)\cos^4 t\sin t$
Now every factor has a job. The first two become $(1-u^2)u^4$ and the last one, with $dt$, supplies $-du$.`,
    rule: M`\sin(2t)=2\sin t\cos t\quad\cos(2t)=1-2\sin^2t=2\cos^2t-1`,
    method: M`##What changes when both powers are even?
Saving one sine would leave an odd power that you cannot fully replace by pairs. Instead, solve the double-angle formulas above for each square.
$\sin^2t=\dfrac{1-\cos(2t)}2\quad\cos^2t=\dfrac{1+\cos(2t)}2$
To remember the signs, set $t=0$. Sine must give zero, so its formula needs the minus sign.
##Two more ways to change the shape
For a tangent power, divide $\sin^2t+\cos^2t=1$ by $\cos^2t$. You get $\tan^2t+1=\sec^2t$. Dividing by $\sin^2t$ instead gives $1+\cot^2t=\csc^2t$. Each division needs a nonzero denominator.
For different frequencies, add the sine formulas for $A+B$ and $A-B$. The terms involving $\cos A\sin B$ cancel.
$2\sin A\cos B=\sin(A+B)+\sin(A-B)$`,
    check: {
      prompt: M`Which factor should you save in $\sin^4t\cos^3t$ to leave only even powers?`,
      choices: [
        {
          label: M`$\cos t$`,
          correct: true,
          reason: M`The leftover $\cos^2t$ becomes $1-\sin^2t$. The saved cosine gives $du$ for $u=\sin t$.`,
        },
        {
          label: M`$\sin t$`,
          correct: false,
          reason: M`Removing one sine leaves three sines and three cosines. Look for the odd exponent before setting a factor aside.`,
        },
      ],
    },
    tryIt: M`Write $\sin^2 t\cos^2 t$ as a constant plus a cosine. What is the constant?`,
    steps: [
      M`##Pair before expanding
Each sine can pair with a cosine. The double-angle formula gives $\sin t\cos t=\sin(2t)/2$. Square the whole pair.
$(\sin t\cos t)^2=\dfrac14\sin^2(2t)$`,
      M`##Reduce the remaining square
Use the sine formula with $2t$ in place of $t$. Doubling this angle gives $4t$.
$\dfrac14\cdot\dfrac{1-\cos(4t)}2=\dfrac18-\dfrac18\cos(4t)$`,
      M`##Test a familiar angle
The constant is $1/8$. At $t=\pi/4$ the original is $(1/2)(1/2)=1/4$. The new cosine is $-1$, giving $1/8+1/8=1/4$ too.`,
    ],
    trap: M`Read $\sin^2 t$ as “take the sine, then square the result.” In $\sin(2t)$, you double the angle first. At $\pi/2$ the first gives one and the second gives zero.`,
    bridge: M`When an integral runs over a full period, the cosine contributes zero. The constant tells you the average height of the original product.`,
  },
  regions: {
    heading: M`What does a horizontal slice measure?`,
    idea: M`Imagine cutting a thin strip from the region between two curves. The two cut ends tell you exactly how long the strip is. The challenge is deciding which coordinates to subtract.
A vertical cut keeps $x$ fixed, so its ends have different heights. A horizontal cut keeps $y$ fixed, so its ends have different horizontal positions. This is why the same region can lead to two different calculations.`,
    rule: M`\Delta y=y_{\rm top}-y_{\rm bottom}\quad\Delta x=x_{\rm right}-x_{\rm left}`,
    method: M`##Start with a sketch you can trust
Mark the crossings by setting the two boundary formulas equal. Between consecutive crossings, test a point to see which curve lies above the other. Start a new piece whenever a boundary changes.
For a shifted graph, ask where the old input zero went. In $y=f(x-h)+k$, setting $x=h$ gives $f(0)+k$. The old graph moves right by $h$ and up by $k$ for positive shifts.
##Can you use symmetry?
If $f(-x)=f(x)$, both halves contribute equally on $[-a,a]$. If $f(-x)=-f(x)$, the signed contributions cancel whenever the integral exists. To measure geometric area, count both pieces positively.`,
    check: {
      prompt: M`A strip runs from $x=-2$ to $x=3$. How long is it?`,
      choices: [
        {
          label: M`$1$`,
          correct: false,
          reason: M`Adding the coordinates forgets the two units to the left of zero. Measure the distance from the left endpoint.`,
        },
        {
          label: M`$5$`,
          correct: true,
          reason: M`Subtract the left endpoint. The result is $3-(-2)=5$.`,
        },
      ],
    },
    tryIt: M`Between $y=x^2$ and $y=2x$, how long is the horizontal slice at $y=1$?`,
    steps: [
      M`##Locate the enclosed piece
Set $x^2=2x$. Factoring gives $x(x-2)=0$. The crossings are $(0,0)$ and $(2,4)$. The entire enclosed piece lies to the right of the vertical axis.`,
      M`##Follow the slice from left to right
At height $y$, the line gives $x=y/2$. The parabola gives two possible roots. Only $x=\sqrt y$ is in the enclosed piece. At height one these are $1/2$ and $1$.`,
      M`##Measure the gap
$\Delta x=\sqrt y-y/2\quad\Delta x\big|_{y=1}=1-\tfrac12=\tfrac12$
At $y=0$ and $y=4$ this length drops to zero, just as the two crossings predict.`,
    ],
    trap: M`The negative root is a point on the full parabola. It lies outside this region. Always check a proposed endpoint against the sketch before using it as a bound.`,
    bridge: M`Spin this strip around $x=3$. The left end is farther from the axis. Its distance $3-y/2$ gives the outer radius of a washer. The other end gives the inner radius $3-\sqrt y$.`,
  },
  sides: {
    heading: M`Can one missing value repair a graph?`,
    idea: M`Imagine erasing the point at $x=2$ from a straight line. You can put it back by following either side to the gap. Now imagine two pieces heading toward different heights. Which height could possibly connect both pieces?
A limit asks what the nearby values approach. At an interior point, continuity requires both sides to approach the same finite height and the actual point to sit there.`,
    rule: M`\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)`,
    method: M`##What does zero over zero tell us?
Try $(x^2-4)/(x-2)$. Substituting two gives zero over zero, which leaves the question open. For every nearby $x\ne2$, the expression simplifies to $x+2$. From either side that approaches four. Filling the hole with $4$ restores continuity.
##Check the sign on each side
If a zero remains downstairs after simplifying, look at nearby values. For $1/(x-2)$ the denominator is tiny and negative on the left. On the right it is tiny and positive. The values head toward opposite infinities.
Squaring the bottom makes both sides positive. That one exponent changes the picture, even though the denominator still vanishes at two.`,
    check: {
      prompt: M`As $x$ approaches $2$ from below, what is $|x-2|/(x-2)$?`,
      choices: [
        {
          label: M`$-1$`,
          correct: true,
          reason: M`At $1.9$ the quotient is $0.1/(-0.1)$. Every point on the left has the same sign pattern.`,
        },
        {
          label: M`$1$`,
          correct: false,
          reason: M`Only the numerator has absolute value bars. Try $1.9$ and keep the denominator negative.`,
        },
      ],
    },
    tryIt: M`Can you define $f(2)$ to make $f(x)=\dfrac{|x-2|}{x^2-4}$ continuous at two?`,
    steps: [
      M`##Isolate the factor that changes sign
Factor $x^2-4=(x-2)(x+2)$. For nearby inputs we can write
$f(x)=\dfrac{|x-2|}{x-2}\cdot\dfrac1{x+2}$
The second factor approaches $1/4$ from both sides.`,
      M`##Approach from the left
Here $x-2<0$, so $|x-2|=-(x-2)$. The first factor is $-1$. Multiply by $1/4$ to get the left limit $-1/4$.`,
      M`##Approach from the right
Now $x-2>0$. The first factor is $1$, giving a right limit of $1/4$. These heights differ, so no choice of $f(2)$ can remove the jump.`,
    ],
    trap: M`Changing the value at a single point leaves both one-sided limits unchanged. First establish whether the two sides agree. Only then choose the missing value.`,
    bridge: M`When a denominator vanishes inside an integration interval, approach from each side separately. The two contributions must each settle to finite values before you add them.`,
  },
  growth: {
    heading: M`What matters when two quantities shrink together?`,
    idea: M`Imagine two runners approaching a finish line. Both remaining distances tend to zero. That tells you very little about the ratio of their distances. One runner could still be twice as far away as the other.
For a ratio like $\sin(3x)/x$ near zero, compare the sine with its own angle. A tiny angle in radians and its sine are nearly equal. The angle here is three times $x$, so we expect a ratio near three.
The three limits below express the same idea for functions with slope one at the point in question.`,
    rule: M`\lim_{u\to0}\frac{\sin u}{u}=1\quad\lim_{u\to0}\frac{e^u-1}{u}=1\quad\lim_{u\to0}\frac{\ln(1+u)}u=1`,
    method: M`##Make the inside match
To use the first limit, put $3x$ under the sine. This divides by three times as much, so multiply by three outside.
$\dfrac{\sin(3x)}x=3\cdot\dfrac{\sin(3x)}{3x}$
##What changes at infinity?
Divide a polynomial ratio by the highest power downstairs. For $(2x^2-1)/(5x^2+x)$ this gives $(2-1/x^2)/(5+1/x)$, which tends to $2/5$.
For a radical, remember that $\sqrt{x^2}=|x|$. On the negative side this equals $-x$. For different growth rates as $x\to+\infty$, every fixed positive power of $x$ eventually outgrows $\ln x$, and $e^x$ outgrows every such power.`,
    check: {
      prompt: M`What does $(e^{5x}-1)/x$ approach as $x$ approaches zero?`,
      choices: [
        {
          label: M`$1$`,
          correct: false,
          reason: M`The standard limit uses $5x$ underneath. Your denominator is five times smaller. How does this change the quotient?`,
        },
        {
          label: M`$5$`,
          correct: true,
          reason: M`Factor out five to create $(e^{5x}-1)/(5x)$. The remaining ratio tends to one.`,
        },
      ],
    },
    tryIt: M`Evaluate $\displaystyle\lim_{x\to0}(1-\cos 3x)/x^2$ without differentiating.`,
    steps: [
      M`##Turn the difference into a square
The denominator is squared. A squared sine upstairs would let us use our familiar limit twice. From $\cos(2u)=1-2\sin^2u$, take $u=3x/2$.
$1-\cos(3x)=2\sin^2(3x/2)$`,
      M`##Keep track of the scale
Put $3x/2$ under the sine in place of $x$. The factor $3/2$ must go outside the ratio, still inside the square.
$2\left(\dfrac32\right)^2\left(\dfrac{\sin(3x/2)}{3x/2}\right)^2$`,
      M`##Take the limit
Only the last factor depends on $x$. It tends to $1^2$, leaving $2(9/4)=9/2$. The positive sign fits because $1-\cos(3x)$ is never negative.`,
    ],
    trap: M`L’Hôpital’s rule applies to forms $0/0$ or $\infty/\infty$ under its hypotheses. Check differentiability nearby, a nonzero denominator derivative and an existing limit of the derivative ratio, possibly infinite. For $x\ln x$ near $0^+$, first rewrite the product as $\ln x/(1/x)$.`,
    bridge: M`When integrating to infinity, watch the total area. The height $1/x$ approaches zero, yet the area from $1$ to $b$ is $\ln b$, which keeps growing.`,
  },
  chain: {
    heading: M`How do you decide which derivative rule comes first?`,
    idea: M`Imagine describing how to build $(x^2+1)^3$. Square the input, add one, then cube the result. A small change to $x$ reaches the output through each of these operations.
Call the inside $u=x^2+1$. A change in $x$ changes $u$ at rate $2x$. A change in $u$ changes the output at rate $3u^2$. To get the rate all the way from $x$ to the output, multiply.
$\dfrac d{dx}(x^2+1)^3=3(x^2+1)^2\cdot2x$
This is the chain rule. Start with the last operation you performed, leave its input intact, then work inward.`,
    rule: M`[f(g(x))]'=f'(g(x))g'(x)\quad (uv)'=u'v+uv'\quad (u/v)'=\frac{vu'-uv'}{v^2}`,
    method: M`##Why does a product need two terms?
Picture a rectangle with changing width $u$ and height $v$. Its area grows along both edges. The width contributes $u'v$ and the height contributes $uv'$. Add those rates.
A quotient can be treated as a product with $v^{-1}$. Differentiating the reciprocal produces $-v'/v^2$, explaining the minus sign and the squared denominator.
##Keep these outer derivatives close
For a power $u^p$ use $pu^{p-1}$ where the rule applies. For $e^u$ keep $e^u$. For sine, cosine and tangent use $\cos u$, $-\sin u$ and $\sec^2 u$ respectively.
For secant, cosecant and cotangent use $\sec u\tan u$, $-\csc u\cot u$ and $-\csc^2u$. In each case multiply by $u'$ to account for the inside.`,
    check: {
      prompt: M`Which operation comes last in $x^2\sin(3x)$?`,
      choices: [
        {
          label: M`Multiplication`,
          correct: true,
          reason: M`Two changing factors meet at the end. Start with the product rule, then use the chain rule on the sine.`,
        },
        {
          label: M`Taking the sine`,
          correct: false,
          reason: M`The sine only acts on $3x$. You still need to multiply by $x^2$ after that.`,
        },
      ],
    },
    tryIt: M`Differentiate $F(x)=x^2 e^{\sin(3x)}$ and evaluate the derivative at $x=\pi/3$.`,
    steps: [
      M`##Leave one factor alone at a time
The product rule gives two contributions. In the first one, differentiate $x^2$. In the second, keep it.
$F'=2xe^{\sin(3x)}+x^2\dfrac d{dx}e^{\sin(3x)}$`,
      M`##Work inward through the exponential
The exponential stays in place. The derivative of its exponent is $\cos(3x)$ times the derivative of $3x$, which is $3$. Both terms now share the same exponential.
$F'=e^{\sin(3x)}(2x+3x^2\cos(3x))$`,
      M`##Substitute after differentiating
At $x=\pi/3$, the angle is $\pi$. Its sine is zero, so the exponential is one. Its cosine is $-1$.
$F'(\pi/3)=\dfrac{2\pi}3-3\left(\dfrac\pi3\right)^2=\dfrac{2\pi-\pi^2}3$`,
    ],
    trap: M`If you replace $x$ by a number too early, all that remains is a constant. You lose the information about how the function changes near that number.`,
    bridge: M`Read the chain rule backward to integrate. In $x(x^2+4)^5$, the inner expression has derivative $2x$. The factor $x$ outside supplies half of that derivative, so a substitution can account for everything.`,
  },
  reverse: {
    heading: M`How do you find a missing multiplier?`,
    idea: M`Suppose a proposed answer looks almost right. Its derivative has exactly the fraction you wanted, except the numerator is three times too large. What would happen if you divided your proposed answer by three?
Differentiation carries a constant multiplier straight through. That lets you find an antiderivative in two passes. Match the shape first, then correct the scale.
For example, $\ln|2x+1|$ differentiates to $2/(2x+1)$. To get $1/(2x+1)$, take half of the logarithm. The same reasoning works for inverse trig functions.`,
    rule: M`\dfrac d{dx}\arctan u=\dfrac{u'}{1+u^2}\quad \dfrac d{dx}\arcsin u=\dfrac{u'}{\sqrt{1-u^2}}`,
    method: M`##Which shape should you try?
A sum of squares points to arctangent. A square root of a difference of squares suggests arcsine when $|u|<1$ after scaling. Arccosine has the opposite derivative. For the usual arcsecant branch use $u'/(|u|\sqrt{u^2-1})$ when $|u|>1$.
For an exponential with constant base $a>0$, rewrite $a^u=e^{u\ln a}$. The chain rule gives $a^u\ln(a)u'$. Hyperbolic sine and cosine differentiate into each other, each with the factor $u'$. The derivative of $\tanh u$ is $u'\operatorname{sech}^2u$.
##What if the exponent also changes?
For $y=x^x$ with $x>0$, a log brings the exponent down. Differentiate $\ln y=x\ln x$ using the product rule. You get $y'/y=\ln x+1$, so $y'=x^x(\ln x+1)$.`,
    check: {
      prompt: M`Which candidate has derivative $1/(1+9x^2)$?`,
      choices: [
        {
          label: M`$\arctan(3x)$`,
          correct: false,
          reason: M`The inside contributes a factor of three. Differentiate your candidate and compare its numerator with one.`,
        },
        {
          label: M`$\tfrac13\arctan(3x)$`,
          correct: true,
          reason: M`The outside third cancels the factor of three from the chain rule.`,
        },
      ],
    },
    tryIt: M`Choose $C$ so $F(x)=C\arctan((3x-1)/4)$ has derivative $1/(16+(3x-1)^2)$.`,
    steps: [
      M`##Differentiate without simplifying
Set $u=(3x-1)/4$. Its derivative is $3/4$. Substitute into the arctangent rule.
$F'(x)=\dfrac{3C/4}{1+(3x-1)^2/16}$`,
      M`##Clear the small fraction
Multiply top and bottom by $16$. The top becomes $16(3C/4)=12C$. The bottom now matches the target exactly.
$F'(x)=\dfrac{12C}{16+(3x-1)^2}$`,
      M`##Match the numerators
We need $12C=1$, so $C=1/12$. Check at $x=1/3$, where the argument vanishes. The unsimplified expression gives $(3/4)(1/12)=1/16$, which agrees.`,
    ],
    trap: M`For arcsine the scale is inside a square root. Pulling $16$ out of that root gives $4$. Using $16$ outside is a common source of a wrong multiplier.`,
    bridge: M`If the numerator varies, first see how much of it matches the derivative of the denominator. That piece gives a log. You can then match the remaining constant to an inverse trig derivative.`,
  },
  motion: {
    heading: M`Can you be moving with a slope of zero?`,
    idea: M`Imagine riding a bicycle east on a flat road. Your horizontal position changes, but your height stays the same. You have speed and a horizontal tangent at the same time.
This is why we ask two different questions about a path. Speed measures how much ground you cover in a second. Slope measures how much height you gain per unit of horizontal travel.
If time is $t$, the velocity components are $x'(t)$ and $y'(t)$. Use the Pythagorean theorem to combine them into speed $\sqrt{(x')^2+(y')^2}$. For slope, divide rise per second by run per second. The seconds cancel.`,
    rule: M`\frac{dy}{dx}=\frac{y'(t)}{x'(t)}\quad\frac{d^2y}{dx^2}=\frac1{x'(t)}\frac d{dt}\left(\frac{dy}{dx}\right)`,
    method: M`##Why divide a second time?
Differentiating the slope with respect to time tells you how fast it changes per second. To measure change per horizontal unit, divide again by $x'(t)$. Both formulas require $x'(t)\ne0$.
##What if the coordinates are tied together?
On a circle $x^2+y^2=25$, changing $x$ forces $y$ to change. Treat $y$ as a function of $x$. Differentiating both sides gives $2x+2y\,y'=0$. At $(3,4)$ the slope is $-3/4$.
A tangent line uses this slope for nearby estimates. If $x$ increases by $0.04$, the differential $dy=(-3/4)(0.04)=-0.03$ predicts a small drop in height.`,
    check: {
      prompt: M`If velocity is $(3,4)$, what is the slope?`,
      choices: [
        {
          label: M`$4/3$`,
          correct: true,
          reason: M`You gain four vertical units while moving three horizontally. Dividing cancels the common time interval.`,
        },
        {
          label: M`$5$`,
          correct: false,
          reason: M`Five is the length of the velocity vector. For slope, compare the vertical component to the horizontal one.`,
        },
      ],
    },
    tryIt: M`For $x=t^2$ and $y=t^3-3t$, find the slope, speed and second derivative with respect to $x$ at $t=1$.`,
    steps: [
      M`##Read off the velocity
Differentiate each coordinate. You get $(2t,3t^2-3)$, which becomes $(2,0)$ at time one. The slope is $0/2=0$, and the speed is $\sqrt{2^2+0^2}=2$.`,
      M`##Let the slope vary again
To differentiate the slope, go back to its formula before substituting the time. Divide each term by $2t$.
$m(t)=\dfrac{3t^2-3}{2t}=\dfrac32(t-t^{-1})$
Hence $m'(t)=\tfrac32(1+t^{-2})$. At time one this gives three per second.`,
      M`##Convert the units
At that instant you travel two horizontal units per second. Divide three by two to get $d^2y/dx^2=3/2$. The curve bends upward even though the tangent is horizontal.`,
    ],
    trap: M`If both velocity components vanish, the slope ratio is $0/0$. Examine the path near that time before deciding whether it has a tangent.`,
    bridge: M`Arc length adds the small distances you travel. Over a short time interval each distance is approximately speed times elapsed time. A trip out and back still adds to that total.`,
  },
  extrema: {
    heading: M`Why can the largest value have a nonzero slope?`,
    idea: M`Picture a trail that climbs uphill all the way to a gate. The highest place you can reach is the gate, even if the trail is still rising there.
Inside an interval, a smooth peak has room on both sides. A nonzero slope would give a direction in which you could climb higher. At an endpoint, that direction may be unavailable.
A continuous function on a closed, bounded interval reaches both a maximum and a minimum. To find them, collect the endpoints, places where $f'=0$ and interior points where $f$ exists but $f'$ does not.`,
    rule: M`f'>0\ \Rightarrow\ \text{increasing}\quad f''>0\ \Rightarrow\ \text{concave up}`,
    method: M`##Separate height, slope and bending
Use $f$ to compare heights. Use $f'$ to decide whether you are climbing or descending on an interval. A change from positive to negative marks a local peak. The reverse marks a local valley.
The second derivative tells you how the slope changes. An inflection is a change in concavity. For $x^3$, the second derivative $6x$ changes sign at zero. For $x^4$, the second derivative $12x^2$ touches zero but stays nonnegative. Only the first graph changes its bend there.`,
    check: {
      prompt: M`Where does $|x|$ attain its minimum on $[-1,2]$?`,
      choices: [
        {
          label: M`At an endpoint`,
          correct: false,
          reason: M`The endpoint heights are one and two. Look inside the interval for a lower point where the graph has a corner.`,
        },
        {
          label: M`At $x=0$`,
          correct: true,
          reason: M`Both arms rise from zero. The derivative fails to exist there, which is why corners belong on the candidate list.`,
        },
      ],
    },
    tryIt: M`Find the absolute extrema of $f(x)=x^3-3x$ on $[-2,3]$ and locate the inflection.`,
    steps: [
      M`##List the candidates
The derivative is $3x^2-3=3(x-1)(x+1)$. It vanishes at $-1$ and $1$. Both lie in the interval. Add the endpoints $-2$ and $3$.
The derivative is positive outside the two roots and negative between them. Thus $-1$ is a local peak and $1$ is a local valley.`,
      M`##Compare the original heights
$\begin{array}{c|rrrr}x&-2&-1&1&3\\\hline f(x)&-2&2&-2&18\end{array}$
The smallest height is $-2$, reached twice. The largest is $18$ at $x=3$. The highest point is at the right endpoint.`,
      M`##Look for a change in bending
Here $f''(x)=6x$ switches from negative to positive at zero. Since $f(0)=0$, the inflection point is $(0,0)$. Its slope is $-3$, so the graph is still descending there.`,
    ],
    trap: M`An open end can leave a value just out of reach. For $f(x)=x$ on $(0,1)$ the outputs approach one, but none equals one. There is no maximum.`,
    bridge: M`In two variables the endpoints become a whole boundary. Restrict the function to each edge, find the candidates there and include the corners before comparing heights.`,
  },
  sums: {
    heading: M`Why does the width matter as much as the height?`,
    idea: M`A tap delivers three liters per minute. For two minutes it delivers six liters. If you split the time into four half-minute intervals, you still get six liters. Adding four copies of three would double the answer.
Each rate needs to be multiplied by the time it lasts. The same reasoning gives the area of a thin rectangle. Multiply the function height by the width of its small interval.
Divide $[a,b]$ into $n$ equal pieces. The width is $\Delta x=(b-a)/n$. Starting at $a$, move $i$ widths to reach the right endpoint $x_i=a+i\Delta x$.`,
    rule: M`\sum_{i=1}^n i=\frac{n(n+1)}2\quad\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}6`,
    method: M`##Build one sum by hand
Take $f(x)=x$ on $[0,2]$ with four equal pieces. The width is $1/2$ and the right endpoints are $1/2,1,3/2,2$. The sum of their heights is five. Multiplying by the width gives $5/2$.
For $n$ pieces the heights are $2i/n$. Pull the common factors outside and use the first sum above.
$\sum_{i=1}^n \dfrac{2i}n\cdot\dfrac2n=\dfrac{4}{n^2}\dfrac{n(n+1)}2=2+\dfrac2n$
As the widths shrink, the extra $2/n$ vanishes. The integral is two, matching the area of the triangle.
##What if an endpoint moves?
A little more width at the right adds a strip. Moving the left edge to the right removes a strip. Each contribution depends on both the height there and how quickly the edge moves.`,
    check: {
      prompt: M`If the velocity is $-3$ meters per second for two seconds, what distance did you travel?`,
      choices: [
        {
          label: M`$6$ meters`,
          correct: true,
          reason: M`Speed is the magnitude of velocity. The negative sign tells you the direction of travel.`,
        },
        {
          label: M`$-6$ meters`,
          correct: false,
          reason: M`That is the signed change of position. Distance counts every meter of travel positively.`,
        },
      ],
    },
    tryIt: M`For $A(x)=\int_x^{x^2}(1+t^2)\,dt$, how fast is the accumulated area changing at $x=2$?`,
    steps: [
      M`##Give the accumulation a name
Choose $F$ with $F'(t)=1+t^2$. By the Fundamental Theorem of Calculus, $A(x)=F(x^2)-F(x)$. The minus sign accounts for the part below the lower endpoint.`,
      M`##Differentiate each edge
The upper edge moves at $2x$, while the lower edge moves at one. Replace $t$ by the entire endpoint before multiplying by its rate.
$A'(x)=(1+x^4)2x-(1+x^2)$`,
      M`##Measure the two contributions
At $x=2$ the upper edge is at $4$, where the height is $17$. The lower edge is at $2$, where the height is $5$.
$A'(2)=17\cdot4-5\cdot1=63$`,
    ],
    trap: M`A fixed endpoint contributes zero to the rate, even if its height is large. Its width never changes.`,
    bridge: M`The same multiplication works for other quantities. A cross-sectional area times a thickness gives a small volume. A force along the path times a small displacement gives a small amount of work.`,
  },
  space: {
    heading: M`How far did you travel in a particular direction?`,
    idea: M`If you walk three meters east and four north, you finish five meters from your starting point. Yet only three meters of that displacement point east. How would you measure the part pointing along a diagonal road?
First make a one-unit arrow along the road. Its components tell you how much each coordinate contributes to a single unit of forward travel. Multiply your displacement components by these weights and add. This is the dot product with a unit direction.`,
    rule: M`\|v\|=\sqrt{v_x^2+v_y^2+v_z^2}\quad\hat v=\frac{v}{\|v\|}\quad(v\ne0)`,
    method: M`##Why divide by the length?
The Pythagorean theorem gives the length in the floor plane. Apply it again with the vertical change to get the three-dimensional length above. Dividing all components by that length keeps the arrow pointing the same way and makes it one unit long.
For a road pointing along $(3,4)$, the unit direction is $(3/5,4/5)$. A displacement of $(10,0)$ contributes $10(3/5)+0(4/5)=6$ units along the road.
##How does this describe a plane?
A line through $P$ in direction $v$ has points $P+tv$. A plane through $P$ has a perpendicular direction called its normal $n$. Every displacement within the plane has zero component along $n$, so its points satisfy $n\cdot(X-P)=0$.
To find where a line meets a plane, substitute the line coordinates into the plane equation. The only unknown left is the line parameter.`,
    check: {
      prompt: M`Which vector is perpendicular to $(2,1)$?`,
      choices: [
        {
          label: M`$(1,2)$`,
          correct: false,
          reason: M`Their dot product is $2+2=4$. The two products need opposite signs to cancel.`,
        },
        {
          label: M`$(1,-2)$`,
          correct: true,
          reason: M`Their dot product is $2-2=0$. Neither vector has any component along the other.`,
        },
      ],
    },
    tryIt: M`From $P=(1,0,2)$ to $Q=(3,-1,4)$, find the unit direction. How much of $w=(2,3,1)$ points that way?`,
    steps: [
      M`##Build the displacement
Subtract the starting point from the destination, coordinate by coordinate.
$v=(3-1,-1-0,4-2)=(2,-1,2)$
Its length is $\sqrt{4+1+4}=3$.`,
      M`##Make the direction one unit long
Divide each component by three. You get $\hat v=(2/3,-1/3,2/3)$. Check the squared length. The three terms add to $4/9+1/9+4/9=1$.`,
      M`##Add the signed contributions
$w\cdot\hat v=\dfrac43-\dfrac33+\dfrac23=1$
The second coordinate takes away from forward travel because it points against the chosen direction. Reversing the trip would give $-1$.`,
    ],
    trap: M`Using the original vector here would give $3$. That extra factor is the length of the direction arrow. The zero vector has no direction to normalize.`,
    bridge: M`For a height $z=f(x,y)$, hold $y$ fixed to measure the slope along $x$. Then hold $x$ fixed for the other slope. These two rates form the gradient. Its dot product with a unit direction gives the slope along that direction.`,
  },
}
