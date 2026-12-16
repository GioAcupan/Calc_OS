import { M } from '../practice/base'

// Two minutes at the end of a skill, with no calculator or answer box.
export const recall: Record<string, [string, string]> = {
  powers: [
    M`Why does $\frac{x^2-x}{x^2}$ need two different antiderivative patterns? Show the rewrite and name the excluded point.`,
    M`It becomes $1-x^{-1}$ for $x\ne0$. One term integrates to $x$. The other gives $-\ln|x|$ because its exponent is $-1$. Different constants are possible on either side of zero.`,
  ],
  squares: [
    M`Write $12x-4x^2$ as a constant minus a square. Choose a substitution that removes both the shift and the scale. What happens to $dx$?`,
    M`Use $9-(2x-3)^2$. Taking $u=2x-3$ gives $dx=du/2$. For the unit-circle form take $v=(2x-3)/3$, so the expression becomes $9(1-v^2)$ and $dx=3\,dv/2$.`,
  ],
  split: [
    M`Without solving for coefficients, set up partial fractions for $1/((x-1)^2(x^2+1))$. Why are there four constants?`,
    M`Write $A/(x-1)+B/(x-1)^2+(Cx+D)/(x^2+1)$. Each power of the repeated linear factor needs a term. The irreducible quadratic permits a general numerator of degree less than two.`,
  ],
  domain: [
    M`A substitution uses $u=(x-1)^2$ on $[0,3]$. Why can solving for $x$ require a split? Give the two branches.`,
    M`The input crosses the vertex. On $[0,1]$ use $x=1-\sqrt u$ with $u$ decreasing from 1 to 0. On $[1,3]$ use $x=1+\sqrt u$ with $u$ increasing from 0 to 4. The split matters when an inverse is needed.`,
  ],
  logs: [
    M`Derive $\cosh^2t-\sinh^2t=1$ without quoting the identity. Then recover $\tanh t$ if $e^t=2$.`,
    M`The sum and difference of the two hyperbolic functions are $e^t$ and $e^{-t}$. Their product is one. The ratio $\sinh t/\cosh t$ becomes $(2-1/2)/(2+1/2)=3/5$.`,
  ],
  circle: [
    M`Give two angles with sine $-1/2$ in $[0,2\pi)$. Which angle does arcsine return?`,
    M`The two rays are $7\pi/6$ and $11\pi/6$. The principal answer is $-\pi/6$, coterminal with the second ray. It lies in the allowed range $[-\pi/2,\pi/2]$.`,
  ],
  identities: [
    M`Which factor would you save in $\tan^3x\sec^4x\,dx$ for $u=\tan x$? Write the entire transformed expression.`,
    M`Reserve $\sec^2x\,dx=du$. The remaining $\sec^2x$ becomes $1+u^2$, giving $u^3(1+u^2)\,du$.`,
  ],
  regions: [
    M`In the triangle $0\le y\le1-|x|$, describe a vertical strip on each side of zero. Can a single horizontal strip cover it?`,
    M`On $[-1,0]$ the height is $1+x$. On $[0,1]$ it is $1-x$. A horizontal strip runs from $x=y-1$ to $x=1-y$ throughout $0\le y\le1$, so one formula works.`,
  ],
  sides: [
    M`A student cancels the two sides of $1/x$ on $[-1,1]$ by symmetry. Which check did they skip?`,
    M`At zero each side must converge independently. The left integral tends to $-\infty$ and the right one to $+\infty$. Symmetric cutoffs give a principal value of zero, but the ordinary improper integral diverges.`,
  ],
  growth: [
    M`Explain why $\sqrt{x^2+1}-x$ behaves differently at the two ends of the real line.`,
    M`At positive infinity rationalization gives $1/(\sqrt{x^2+1}+x)$, which tends to zero. At negative infinity the root is asymptotic to $-x$, so the original expression grows like $-2x$.`,
  ],
  chain: [
    M`Reconstruct a primitive for $x\cos(3x^2+1)$ by differentiating a guess. Which constant did you need?`,
    M`Differentiating $\sin(3x^2+1)$ produces a factor of $6x$. Divide by six, giving $\sin(3x^2+1)/6+C$.`,
  ],
  reverse: [
    M`For $a>0$, differentiate $\arctan(x/a)$ and $\arcsin(x/a)$. Which formula needs an extra division by $a$ to give a unit numerator?`,
    M`The derivatives are $a/(a^2+x^2)$ and $1/\sqrt{a^2-x^2}$, respectively, the latter for $|x|<a$. Divide only the arctangent by $a$.`,
  ],
  motion: [
    M`For the path $(\cos t,\sin t)$ at $t=0$, state the velocity, speed and tangent line. Why is the slope formula unhelpful here?`,
    M`Velocity is $(0,1)$, speed is one and the tangent is $x=1$. Dividing by the horizontal rate would divide by zero. A vertical tangent still has a direction.`,
  ],
  extrema: [
    M`Compare $x^3$ and $x^4$ at zero. Both second derivatives vanish. Which has a minimum and how can you tell?`,
    M`The derivative $3x^2$ stays positive on either side of zero. The derivative $4x^3$ changes from negative to positive. Only the quartic has a minimum there.`,
  ],
  sums: [
    M`A tank gains water at $r(t)$ liters per minute. Differentiate $\int_{t-5}^t r(s)\,ds$ for a continuous rate. Explain both signs and the units.`,
    M`The newest strip enters and the oldest one leaves. The derivative is $r(t)-r(t-5)$ in liters per minute, while the integral measures liters.`,
  ],
  space: [
    M`A field has gradient $(3,-1)$. What rate per unit distance do you get toward $(6,8)$ from the origin? What error comes from using the raw direction?`,
    M`Normalize to $(3/5,4/5)$. The dot product is $(9-4)/5=1$. The raw vector would give 10, the change per unit of a parameter that moves ten distance units at a time.`,
  ],
}
