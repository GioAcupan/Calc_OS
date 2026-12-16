import { useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'
import { M } from '../practice/base'
import { MathText, Prose } from '../Math'
const { sin, cos, PI, sqrt, log, hypot } = Math,
  tau = PI * 2
const print = (n: number) => String(+n.toFixed(3))
const sky = '#69dfff',
  amber = '#ffc779',
  violet = '#b7a1ff',
  mint = '#65e8c7',
  faint = '#43516c'
type Point = [number, number]
type Fn = (t: number) => Point
const points = (fn: Fn, lo: number, hi: number, n = 150) =>
  Array.from({ length: n + 1 }, (_, i) => fn(lo + ((hi - lo) * i) / n))
const path = (pts: Point[]) => 'M' + pts.map(([x, y]) => [+x.toFixed(2), +y.toFixed(2)].join(',')).join('L')
const curve = (pts: Point[], color = sky, w = 2.5, dash = '') => (
  <path
    d={path(pts)}
    fill="none"
    stroke={color}
    strokeWidth={w}
    strokeDasharray={dash}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)
const fill = (pts: Point[], color = sky, opacity = 0.16) => (
  <path d={path(pts) + 'Z'} fill={color} fillOpacity={opacity} />
)
const dot = ([x, y]: Point, color = amber) => (
  <g>
    <circle cx={x} cy={y} r={10} fill={color} opacity=".16" />
    <circle cx={x} cy={y} r="4.8" fill={color} stroke="#081527" strokeWidth="1.5" />
  </g>
)
const text = (x: number, y: number, t: string, color = sky) => (
  <text x={x} y={y} fill={color} fontSize="16" fontFamily="DM" textAnchor="middle">
    {t}
  </text>
)
const rim = (x: number, y: number, r: number, color = faint) => (
  <circle cx={x} cy={y} r={r} stroke={color} strokeWidth="1.45" fill="none" />
)
const axes = (x: number, y: number, x1 = 20, x2 = 580) => (
  <g stroke={faint} strokeWidth={1}>
    <path d={`M${x1} ${y}H${x2}M${x} 15V243`} />
  </g>
)
const at =
  (origin: Point, sx: number, sy = sx) =>
  (x: number, y: number): Point => [origin[0] + sx * x, origin[1] - sy * y]
const plot = (xy: ReturnType<typeof at>, f: (x: number) => number, lo: number, hi: number) =>
  points((x) => xy(x, f(x)), lo, hi)
function diagram(
  title: string,
  label: string,
  value: string,
  expression: string,
  caption: string,
  view: ReactNode,
) {
  return { title, label, value, expression, caption, view }
}
export function buildFigure(id: string, t: number) {
  if (id === 'prep-circle') {
    const z = t * tau,
      P = at([207, 128], 103),
      x = cos(z),
      y = sin(z),
      principal = Math.asin(y)
    const end = P(x, y),
      folded = P(cos(principal), y)
    return diagram(
      'One height, two possible rays',
      'Angle',
      print(2 * t) + 'π',
      M`\theta\approx ${print(z)},\quad\arcsin(\sin\theta)\approx ${print(principal)}`,
      M`The blue ray follows the angle. The gold ray has the same height, but stays on the right half of the circle. Compare them at $5\pi/6$ and at $7\pi/6$. Arcsine returns an angle in $[-\pi/2,\pi/2]$.`,
      <>
        {axes(207, 128, 58, 354)}
        {rim(207, 128, 103)}
        {curve(
          points((a) => P(cos(a), sin(a)), -PI / 2, PI / 2),
          amber,
          1.8,
        )}
        {curve(
          points((a) => P(0.35 * cos(a), 0.35 * sin(a)), 0, z),
          sky,
          2,
        )}
        {curve([end, folded], mint, 1.5, '4 5')}
        {curve([P(0, 0), end], sky, 4)}
        {curve([P(0, 0), folded], amber, 2, '4 4')}
        {dot(end, sky)}
        {dot(folded)}
        {text(458, 80, 'cos θ = ' + print(x))}
        {text(458, 115, 'sin θ = ' + print(y), mint)}
        {text(458, 175, 'principal angle', amber)}
        {text(458, 199, print(principal / PI) + 'π', amber)}
      </>,
    )
  }
  if (id === 'prep-regions') {
    const y = 4 * t,
      P = at([94, 222], 158, 47),
      left = y / 2,
      right = sqrt(y)
    return diagram(
      'Slice the region horizontally',
      'Height',
      print(y),
      M`x_L=y/2,\quad x_R=\sqrt y,\quad \Delta x\approx ${print(right - left)}`,
      M`Move the strip from the bottom intersection to the top. At $y=1$ the gap is widest. If a vertical axis sits to the right of this region, the line gives the outer radius.`,
      <>
        {axes(94, 222)}
        {fill(plot(P, (x) => x * x, 0, 2).concat([P(0, 0)]))}
        {curve(plot(P, (x) => x * x, 0, 2.06))}
        {curve([P(0, 0), P(2.1, 4.2)], mint)}
        {curve([P(0, y), P(left, y)], amber, 1.5, '3 5')}
        {curve([P(left, y), P(right, y)], amber, 5)}
        {dot(P(left, y))}
        {dot(P(right, y))}
        {text(209, 89, 'y = 2x', mint)}
        {text(427, 141, 'y = x²')}
        {text(49, Math.min(203, 227 - y * 47), print(y), amber)}
        {text(470, 42, '(2, 4)', mint)}
      </>,
    )
  }
  if (id === 'prep-logs') {
    const u = 4 * t - 2,
      P = at([224, 139], 91, 29),
      C = Math.cosh(u),
      S = Math.sinh(u)
    return diagram(
      'Even and odd parts of the exponential',
      'Input',
      print(u),
      M`\cosh t \approx ${print(C)},\quad\sinh t \approx ${print(S)},\quad e^t\approx ${print(C + S)}`,
      M`Move through zero. The blue curve is even, while the green curve changes sign. Adding their heights gives the exponential at the same input. Verify the difference of their squares stays at one.`,
      <>
        {axes(224, 149, 22, 429)}
        {curve(plot(P, Math.cosh, -2, 2))}
        {curve(plot(P, Math.sinh, -2, 2), mint)}
        {curve([P(u, -3.5), P(u, 4.5)], amber, 1.5, '4 4')}
        {dot(P(u, C), sky)}
        {dot(P(u, S), mint)}
        {text(500, 84, 'cosh t')}
        {text(500, 115, 'sinh t', mint)}
        {text(500, 177, 'C² − S² = 1', amber)}
      </>,
    )
  }
  if (id === 'prep-extrema') {
    const x = 4 * t - 2,
      P = at([260, 141], 90, 23),
      f = (x: number) => x ** 3 - 3 * x,
      m = 3 * (x * x - 1)
    const h = Math.min(0.64, 2 / (1 + Math.abs(m)))
    return diagram(
      'Follow the sign of the slope',
      'Input',
      print(x),
      M`f(x)=x^3-3x,\quad f'(${print(x)})\approx ${print(m)}`,
      M`The two stationary points have opposite sign changes. The inflection at the origin has a nonzero slope. The rising right branch continues off the plot toward the endpoint at $x=3$.`,
      <>
        {axes(260, 141)}
        {curve(plot(P, f, -2, 2.285))}
        {curve([P(x - h, f(x) - m * h), P(x + h, f(x) + m * h)], amber)}
        {dot(P(-1, 2), mint)}
        {dot(P(1, -2), mint)}
        {dot(P(x, f(x)))}
        {text(170, 68, 'peak', mint)}
        {text(350, 221, 'trough', mint)}
        {text(480, 89, 'slope ' + print(m), amber)}
      </>,
    )
  }
  if (id === 'anti') {
    const C = 4 * t - 2,
      xy = at([300, 145], 73, 25),
      f = (x: number) => (x * x) / 2
    const a = 1.2
    return diagram(
      'One rate, many starting values',
      'Vertical shift',
      print(C),
      M`F(x)=\tfrac12 x^2${C < 0 ? '' : '+'}${print(C)}\qquad F'(1.2)=1.2`,
      M`Move $C$ from its minimum to its maximum. The gold tangent slides without rotating. An initial condition selects one of these parallel shifts.`,
      <>
        {axes(300, 145)}
        {[-2, -1, 0, 1, 2].map((c) => (
          <g key={c} opacity=".4">
            {curve(
              plot(xy, (x) => f(x) + c, -3.4, 3.4),
              violet,
              1.3,
              '4 5',
            )}
          </g>
        ))}
        {curve(plot(xy, (x) => f(x) + C, -3.4, 3.4))}
        {curve(
          plot(xy, (x) => f(a) + C + a * (x - a), -0.4, 2.8),
          amber,
        )}
        {dot(xy(a, f(a) + C))}
        {dot(xy(0, C), sky)}
        {text(133, 45, 'F(x)')}
        {text(473, 212, 'same slope', amber)}
      </>,
    )
  }
  if (id === 'sub') {
    const b = 0.1 + 1.9 * t,
      u = 1 + b * b,
      A = at([47, 221], 104, 150),
      B = at([337, 221], 47, 150),
      f = (x: number) => (2 * x) / (1 + x * x),
      g = (x: number) => 1 / x
    return diagram(
      'Equal area in different coordinates',
      'Upper x bound',
      print(b),
      M`\int_0^{${print(b)}}\frac{2x}{1+x^2}\,dx=\int_1^{${print(u)}}\frac{du}{u}\approx ${print(log(u))}`,
      M`The left endpoint transforms to $u=1$. As the right edge moves, $du=2x\,dx$ changes the widths of the strips. The two shapes enclose the same numerical area on their respective scales.`,
      <>
        {axes(47, 221, 22, 286)}
        {axes(337, 221, 314, 584)}
        {fill([A(0, 0), ...plot(A, f, 0, b), A(b, 0)])}
        {curve(plot(A, f, 0, 2.2))}
        {curve([A(b, 0), A(b, f(b))], amber)}
        {dot(A(b, f(b)))}
        {fill([B(1, 0), ...plot(B, g, 1, u), B(u, 0)], mint)}
        {curve(plot(B, g, 1, 5.1), mint)}
        {curve([B(u, 0), B(u, g(u))], amber)}
        {dot(B(u, g(u)))}
        {text(150, 36, 'x coordinates')}
        {text(459, 36, 'u = 1 + x²', mint)}
        {text(384, 242, '1', mint)}
      </>,
    )
  }
  if (id === 'forms') {
    const r = 6 * t - 3,
      xy = at([300, 130], 57, 27),
      a = (x: number) => (2 * x) / (x * x + 1),
      b = (x: number) => r / (x * x + 1)
    return diagram(
      'A log and an arctangent',
      'Remainder',
      print(r),
      M`\frac{2x${r < 0 ? '' : '+'}${print(r)}}{x^2+1}=\frac{2x}{x^2+1}+\frac{${print(r)}}{x^2+1}`,
      M`The dashed curve is the derivative of $\ln(1+x^2)$. The green term contributes a multiple of $\arctan x$. Set the remainder to zero and watch the two blue curves coincide.`,
      <>
        {axes(300, 130)}
        {curve(plot(xy, a, -4.8, 4.8), violet, 2, '5 5')}
        {curve(plot(xy, b, -4.8, 4.8), mint, 2)}
        {curve(plot(xy, (x) => a(x) + b(x), -4.8, 4.8))}
        {dot(xy(0, r))}
        {text(108, 39, 'combined')}
        {text(480, 226, 'remainder', mint)}
      </>,
    )
  }
  if (id === 'parts' || id === 'function') {
    const a = 0.2 + 1.8 * t,
      P = at([112, 222], 169, 48)
    return diagram(
      'One rectangle, two integrals',
      'Width',
      print(a),
      M`\int_0^a x^2\,dx+\int_0^{a^2}\sqrt y\,dy=a^3\approx ${print(a ** 3)}`,
      M`Vertical strips give the blue area. Horizontal strips give the green area to the left of $x=\sqrt y$. Their sum fills the rectangle. With $u=x^2$ and $dv=dx$, this is the definite product rule rearranged.`,
      <>
        {axes(112, 222)}
        {fill([P(0, 0), ...plot(P, (x) => x * x, 0, a), P(a, 0)])}
        {fill([P(0, 0), ...plot(P, (x) => x * x, 0, a), P(0, a * a)], mint, 0.28)}
        {curve([P(0, a * a), P(a, a * a), P(a, 0)], amber, 1.5)}
        {curve(plot(P, (x) => x * x, 0, 2.02))}
        {dot(P(a, a * a))}
        {text(112 + a * 169, 244, 'a', amber)}
        {text(85, 228 - a * a * 48, 'a²', amber)}
        {text(512, 106, print(a ** 3 / 3))}
        {text(512, 146, print((2 * a ** 3) / 3), mint)}
      </>,
    )
  }
  if (['trig', 'powers', 'roots'].includes(id)) {
    const z = (t * PI) / 2,
      P = at([190, 220], 185),
      end = P(cos(z), sin(z))
    return diagram(
      'Read the triangle both ways',
      'Angle',
      print(90 * t) + '°',
      M`\sin\theta\approx ${print(sin(z))}\quad \cos\theta\approx ${print(cos(z))}\quad \sin^2\theta+\cos^2\theta=1`,
      M`Set $x=a\sin\theta$. The vertical leg represents $x/a$, and the horizontal leg gives $\sqrt{1-(x/a)^2}$. In this quadrant cosine is nonnegative, so the square root keeps its sign.`,
      <>
        {axes(190, 220)}
        {curve(
          points((u) => P(cos(u), sin(u)), 0, PI / 2),
          violet,
          2,
        )}
        {fill([P(0, 0), P(cos(z), 0), end])}
        {curve([P(0, 0), end], sky)}
        {curve([P(0, 0), P(cos(z), 0)], mint, 4)}
        {curve([P(cos(z), 0), end], amber, 4)}
        {dot(end)}
        {text(463, 100, 'sin θ', amber)}
        {text(463, 137, 'cos θ', mint)}
        {text(463, 174, 'radius 1')}
      </>,
    )
  }
  if (id === 'fractions' || id === 'improper') {
    const e = 0.16 + 1.6 * (1 - t),
      P = at([300, 228], 102, 5),
      f = (x: number) => 1 / (x * x)
    return diagram(
      'A pole needs two limits',
      'Excluded radius',
      print(e),
      M`\int_{-2}^{-${print(e)}}\frac{dx}{x^2}+\int_{${print(e)}}^2\frac{dx}{x^2}\approx ${print(2 / e - 1)}`,
      M`Shrink the gap around zero. Both pieces grow without bound. The primitive $-1/x$ cannot be used in one step across its pole. For a simple pole, even apparent cancellation would still require separate one-sided limits.`,
      <>
        {axes(300, 228)}
        {[-1, 1].map((d) => (
          <g key={d}>
            {curve(plot(P, f, d * 0.153, d * 2.6))}
            {fill([P(d * e, 0), ...plot(P, f, d * e, d * 2), P(d * 2, 0)], sky, 0.4)}
            {curve([P(d * e, 0), P(d * e, f(e))], amber, 3)}
            {dot(P(d * e, f(e)))}
          </g>
        ))}
        {text(173, 55, 'left limit')}
        {text(431, 55, 'right limit')}
      </>,
    )
  }
  if (id === 'strategy') {
    const P = at([64, 215], 470, 169),
      f = (x: number) => (x * x) / (x * x + (1 - x) ** 2)
    return diagram(
      'Reflected weights',
      'Position',
      print(t),
      M`f(x)=\frac{x^2}{x^2+(1-x)^2}\quad ${print(f(t))}+${print(f(1 - t))}=1`,
      M`The two points move in opposite directions, but their heights add to one. Integrating the pair over $[0,1]$ gives twice the original integral.`,
      <>
        {axes(64, 215)}
        {curve([P(0, 1), P(1, 1)], faint, 1, '5 5')}
        {curve(plot(P, f, 0, 1))}
        {[t, 1 - t].map((x, i) => (
          <g key={i}>
            {curve([P(x, 0), P(x, f(x))], i ? mint : amber, 3)}
            {dot(P(x, f(x)), i ? mint : amber)}
            {text(P(x, 0)[0], 238, i ? '1 − x' : 'x', i ? mint : amber)}
          </g>
        ))}
      </>,
    )
  }
  if (['polar', 'polarcalc'].includes(id)) {
    const a = (PI / 6) * t,
      P = at([294, 128], 126)
    const rose = (z: number): Point => P(cos(3 * z) * cos(z), cos(3 * z) * sin(z))
    return diagram(
      'Trace just one petal',
      'Half-angle',
      print(t * 30) + '°',
      M`r=\cos(3\theta)\qquad A=\frac12\int_{-a}^a r^2\,d\theta\approx ${print(a / 2 + sin(6 * a) / 12)}`,
      M`Move from the central ray out to $a=\pi/6$. At both endpoints the radius becomes zero. One petal is complete. Continuing to count the same petal on a longer interval would overstate the area.`,
      <>
        {axes(294, 128)}
        {[42, 84, 126].map((r) => (
          <g key={r}>{rim(294, 128, r, '#2d4154')}</g>
        ))}
        {curve(points(rose, 0, PI, 450), violet, 1.8)}
        {fill([P(0, 0), ...points(rose, -a, a)], sky, 0.36)}
        {curve(points(rose, -a, a), sky, 3)}
        {curve([rose(-a), P(0, 0), rose(a)], amber, 2)}
        {dot(rose(a))}
        {text(510, 55, 'r = cos 3θ')}
      </>,
    )
  }
  if (id === 'work') {
    const y = 4 * t,
      radius = y / 2,
      lift = 5 - y
    const level = 227 - 39 * y
    return diagram(
      'How far does each layer travel?',
      'Height from tip',
      print(y) + ' m',
      M`r=y/2\quad d=5-y\quad \frac{dW}{dy}=10^4\pi r^2d`,
      M`A cone has height 4 m and rim radius 2 m. The outlet is 1 m above the rim. Move the blue layer. Its weight per metre grows like $y^2$ while the gold lifting distance shrinks. For a weight density of $10^4$ N/m³, integrating their product from 0 to 4 gives the total work. Try finding the height where the product peaks.`,
      <>
        {curve(
          [
            [50, 32],
            [546, 32],
          ],
          faint,
          1.4,
          '5 6',
        )}
        <ellipse
          cx="212"
          cy="71"
          rx="132"
          ry="31"
          stroke={violet}
          fill={violet}
          fillOpacity=".09"
          strokeWidth="2"
        />
        {curve(
          [
            [80, 71],
            [212, 227],
            [344, 71],
          ],
          violet,
          2,
        )}
        {curve(
          [
            [212, 32],
            [212, 227],
          ],
          faint,
          1.1,
          '3 5',
        )}
        <ellipse
          cx="212"
          cy={level}
          rx={132 * t}
          ry={31 * t}
          fill={sky}
          fillOpacity=".38"
          stroke={sky}
          strokeWidth="2"
        />
        {curve(
          [
            [212, level],
            [212 + 132 * t, level],
          ],
          mint,
          3,
        )}
        {dot([212 + 132 * t, level], mint)}
        {curve(
          [
            [212 + 132 * t, level],
            [385, level],
          ],
          faint,
          1.3,
          '3 6',
        )}
        {curve(
          [
            [385, level],
            [385, 32],
          ],
          amber,
          2.6,
        )}
        {curve(
          [
            [379, 41],
            [385, 32],
            [391, 41],
          ],
          amber,
          2,
        )}
        {text(473, 23, 'outlet · 5 m', amber)}
        {text(484, 94, 'lift = ' + print(lift) + ' m', amber)}
        {text(484, 133, 'r = ' + print(radius) + ' m', mint)}
        {text(484, 174, print(10 * PI * radius * radius * lift) + ' kJ/m', sky)}
      </>,
    )
  }
  if (['volume', 'revolve', 'surfaces'].includes(id)) {
    const x = 4 * t,
      f = (u: number) => u * (4 - u)
    const P = (r: number, y: number, a: number): Point => [
      295 + 63 * r * cos(a),
      190 - 38 * y + 11 * r * sin(a),
    ]
    const orbit = (r: number, h: number) => points((a) => P(r, h, a), 0, tau, 90)
    const profile = (a: number) => points((u) => P(u, f(u), a), 0, 4, 64)
    return diagram(
      'A shell inside a solid',
      'Distance to the axis',
      print(x),
      id === 'volume'
        ? M`\frac{dV}{dx}=2\pi x\cdot x(4-x)\approx ${print(2 * PI * x * f(x))}`
        : M`\frac{dS}{dx}=2\pi x\sqrt{1+(4-2x)^2}\approx ${print(2 * PI * x * hypot(1, 4 - 2 * x))}`,
      M`Rotate the region under $y=x(4-x)$ for $0\le x\le 4$ about the vertical axis. The gold segment sweeps a cylinder. Unroll it to obtain a rectangle of width $2\pi x$ and height $y$. Multiply by $dx$ for volume. To measure the curved outer surface, the ring instead has slant width $ds=\sqrt{1+(4-2x)^2}\,dx$.`,
      <>
        {curve(
          [
            [295, 8],
            [295, 240],
          ],
          faint,
          1.5,
          '4 4',
        )}
        {Array.from({ length: 17 }, (_, i) => (
          <g key={i}>{curve(orbit(i / 4, f(i / 4)), faint, 1)}</g>
        ))}
        {Array.from({ length: 26 }, (_, i) => (
          <g key={i}>{curve(profile((i * tau) / 26), faint, 0.85)}</g>
        ))}
        {fill([...points((a) => P(x, f(x), a), 0, PI), ...points((a) => P(x, 0, a), PI, 0)], sky, 0.24)}
        {curve(orbit(x, 0), sky, 1.5)}
        {curve(orbit(x, f(x)), sky, 2.5)}
        {curve(profile(0), violet, 2)}
        {curve([P(x, 0, PI), P(x, f(x), PI)], sky, 1.4)}
        {curve([P(0, 0, 0), P(x, 0, 0)], mint, 3)}
        {curve([P(x, 0, 0), P(x, f(x), 0)], amber, 3.6)}
        {dot(P(x, f(x), 0))}
        {text(85, 39, 'x = ' + print(x), mint)}
        {text(503, 39, 'y = ' + print(f(x)), amber)}
        {text(320, 22, 'axis')}
      </>,
    )
  }
  if (['area', 'multiple', 'definite'].includes(id)) {
    const P = at([109, 218], 95, 48),
      f = (x: number) => x * (4 - x),
      x = t * 4
    if (id === 'multiple') {
      const K = at([150, 218], 130, 90)
      return diagram(
        'Change the slicing direction',
        'Fixed y',
        print(2 * t),
        M`0\le x\le y\le2\qquad \int_0^2\int_0^y f(x,y)\,dx\,dy`,
        M`The green slice runs from zero to $y$. Follow the same triangle vertically instead and the inner bounds become $x\le y\le2$. Reversing the order changes the bounds even though the region stays fixed.`,
        <>
          {axes(150, 218)}
          {fill([K(0, 0), K(0, 2), K(2, 2)])}
          {curve([K(0, 0), K(2, 2), K(0, 2)])}
          {curve([K(0, 2 * t), K(2 * t, 2 * t)], mint, 5)}
          {dot(K(2 * t, 2 * t))}
          {text(441, 42, '(2, 2)')}
          {text(286, 241, 'x')}
        </>,
      )
    }
    const F = x * x * (2 - x / 3)
    return diagram(
      'Accumulate a curved region',
      'Right edge',
      print(x),
      M`\int_0^{${print(x)}}u(4-u)\,du\approx ${print(F)}`,
      M`The height of the gold strip is the derivative of the accumulated area. Move past the peak. Even as this height decreases, positive strips keep adding to the total.`,
      <>
        {axes(109, 218)}
        {fill(plot(P, f, 0, x).concat([P(x, 0), P(0, 0)]))}
        {curve(plot(P, f, 0, 4))}
        {curve([P(x, 0), P(x, f(x))], amber, 5)}
        {dot(P(x, f(x)))}
        {text(100, 240, '0')}
        {text(490, 240, '4')}
      </>,
    )
  }
  return spatial(id, t)
}

function spatial(id: string, t: number) {
  if (['space', 'quadrics', 'fields'].includes(id)) {
    const y = t * 2 - 1,
      s = sqrt(Math.max(0, 1 - y * y)),
      v = (z: number, a: number): Point => [
        190 + 141 * sqrt(1 - z * z) * cos(a),
        130 - 98 * z + 24 * sqrt(1 - z * z) * sin(a),
      ]
    return diagram(
      'A surface revealed by sections',
      'Height z',
      print(y),
      M`x^2/4+y^2+z^2=1\quad A(z)=2\pi(1-z^2)\approx ${print(2 * PI * s * s)}`,
      M`Fix $z$ and the remaining equation is an ellipse. Its semiaxes are $2\sqrt{1-z^2}$ and $\sqrt{1-z^2}$. The right view looks straight down at the slice. At either pole both radii vanish.`,
      <>
        {Array.from({ length: 17 }, (_, i) => (
          <g key={i}>
            {curve(
              points((a) => v(i / 8 - 1, a), 0, tau),
              faint,
              1,
            )}
          </g>
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i}>
            {curve(
              points((z) => v(sin(z), (i * PI) / 6), -PI / 2, PI / 2),
              faint,
              1,
            )}
          </g>
        ))}
        {fill(
          points((a) => v(y, a), 0, tau),
          sky,
          0.28,
        )}
        {curve(
          points((a) => v(y, a), 0, tau),
          sky,
        )}
        {dot(v(y, 0))}
        {axes(467, 130, 354, 580)}
        <ellipse
          cx="467"
          cy="130"
          rx={103 * s}
          ry={51.5 * s}
          fill={sky}
          fillOpacity=".13"
          stroke={sky}
          strokeWidth="2.4"
        />
        {text(469, 224, 'top view')}
      </>,
    )
  }
  if (['vectors', 'dot', 'cross', 'lines', 'planes'].includes(id)) {
    const z = PI * t,
      P = at([229, 208], 145),
      end = P(cos(z), sin(z))
    const cross = id === 'cross'
    return diagram(
      cross ? 'Height determines area' : 'Resolve one displacement',
      'Angle',
      print(180 * t) + '°',
      M`u=(1,0)\quad u\cdot v\approx ${print(cos(z))}\quad \|u\times v\|\approx ${print(sin(z))}`,
      M`Both vectors have length one. The green projection carries a sign. The gold perpendicular length gives parallelogram height. Try $90^\circ$, then $180^\circ$. Which operation vanishes in each case?`,
      <>
        {axes(229, 208)}
        {fill([P(0, 0), P(1, 0), P(1 + cos(z), sin(z)), end])}
        {curve([P(1, 0), P(1 + cos(z), sin(z)), end], violet, 1.8, '5 5')}
        {curve([P(0, 0), P(1, 0)], violet, 3)}
        {curve([P(0, 0), end])}
        {curve([end, P(cos(z), 0)], amber, 2, '5 4')}
        {curve([P(0, 0), P(cos(z), 0)], mint, 4)}
        {dot(end)}
        {dot(P(1, 0), violet)}
        {text(375, 233, 'u', violet)}
        {text(end[0], end[1] - 15, 'v')}
        {text(112, 34, 'projection', mint)}
        {text(476, 34, 'height', amber)}
      </>,
    )
  }
  if (['motion', 'curvature', 'param', 'length'].includes(id)) {
    const z = t * tau,
      P = at([300, 129], 81, 81),
      r = (a: number) => P(2 * cos(a), sin(a)),
      v = hypot(2 * sin(z), cos(z))
    const line: Fn = (h) => P(2 * cos(z) - 2 * h * sin(z), sin(z) + h * cos(z))
    return diagram(
      'Motion around an ellipse',
      'Parameter t',
      print(z),
      M`r(t)=(2\cos t,\sin t)\quad v\approx ${print(v)}\quad \kappa=2/v^3\approx ${print(2 / v ** 3)}`,
      M`The tangent line follows the velocity, and the bright arc records the distance already traveled. Equal steps of the parameter do not give equal arc lengths. The turns are tightest where the horizontal coordinate has largest magnitude.`,
      <>
        {axes(300, 129)}
        {curve(points(r, 0, tau), faint, 2)}
        {curve(points(r, 0, z), sky, 3)}
        {curve([line(-0.64), line(0.64)], amber, 2)}
        {dot(line(0.64), amber)}
        {dot(r(z), sky)}
      </>,
    )
  }
  if (['gradient', 'lagrange', 'absolute', 'partial', 'chain'].includes(id)) {
    const z = tau * t,
      P = at([300, 127], 102),
      a = cos(z),
      b = sin(z),
      c = 2 * a + b
    const line = (val: number) => [P(val / 2 - 1, 2), P(val / 2 + 1, -2)]
    return diagram(
      'The last reachable contour',
      'Direction',
      print(t * 360) + '°',
      M`x^2+y^2=1\quad f=2x+y\approx ${print(c)}\quad \max f=\sqrt5`,
      M`Slide the point until the gold contour touches the circle just once. The gradient $(2,1)$ is perpendicular to each sloping line. At the maximum it is also parallel to the radius. Passing this point reverses the sign of change along the circle.`,
      <>
        {axes(300, 127)}
        {Array.from({ length: 17 }, (_, i) => (
          <g key={i}>{curve(line((i - 8) * 0.6), faint, 1)}</g>
        ))}
        {rim(300, 127, 102, sky)}
        {curve(line(c), amber)}
        {curve([P(0, 0), P(a, b)], mint)}
        {dot(P(a, b))}
        {curve([P(0, 0), P(2 / sqrt(5), 1 / sqrt(5))], sky, 1.6, '4 5')}
        {text(490, 42, '2x + y', amber)}
      </>,
    )
  }
  if (id === 'critical') {
    const z = PI * t,
      c = cos(z),
      d = sin(z),
      k = c * c - d * d
    const P = (x: number, y: number): Point => [
      300 + 106 * x - 73 * y,
      129 + 22 * x + 23 * y - 61 * (x * x - y * y),
    ]
    return diagram(
      'Test a stationary point from every direction',
      'Direction',
      print(t * 180) + '°',
      M`f=x^2-y^2\quad f(s\cos\theta,s\sin\theta)\approx ${print(k)}s^2`,
      M`The origin has a horizontal tangent plane. Turn the highlighted section through it. Along the $x$-axis the trace opens upward, along the $y$-axis downward. The diagonals have a constant zero trace. Every neighborhood contains both signs, making the origin a saddle.`,
      <>
        {Array.from({ length: 23 }, (_, i) => {
          const a = i / 11 - 1
          return (
            <g key={i}>
              {curve(
                points((b) => P(a, b), -1, 1, 36),
                faint,
                1,
              )}
              {curve(
                points((b) => P(b, a), -1, 1, 36),
                faint,
                1,
              )}
            </g>
          )
        })}

        {curve(
          points((a) => P(a, 0), -1, 1),
          mint,
          1.7,
        )}
        {curve(
          points((a) => P(0, a), -1, 1),
          violet,
          1.7,
        )}
        {curve(
          points((a) => P(c * a, d * a), -1, 1),
          amber,
          3.5,
        )}
        {dot(P(0, 0), amber)}
        {dot(P(c, d), amber)}
        {text(472, 65, 'x section', mint)}
        {text(139, 223, 'y section', violet)}
      </>,
    )
  }
  if (id === 'paths') {
    const v = 4 * t - 2,
      P = at([300, 133], 122, 54),
      f = (x: number) => v * x * x
    return diagram(
      'Follow a curved path',
      'Path coefficient',
      print(v),
      M`y=cx^2\quad \frac{x^2y}{x^4+y^2}=\frac{c}{1+c^2}\approx ${print(v / (1 + v * v))}`,
      M`Each parabola approaches the same point but produces a different constant along its punctured trace. Compare $c=0$ and $c=1$. No collection of agreeing straight-line tests could have proved this limit exists.`,
      <>
        {axes(300, 133)}
        {[-2, -1, -0.5, 0.5, 1, 2].map((k) => (
          <g key={k}>
            {curve(
              plot(P, (x) => k * x * x, -2.4, 2.4),
              faint,
              1.5,
              '5 5',
            )}
          </g>
        ))}
        {curve(plot(P, f, -2.35, 2.35), sky, 3)}
        {dot(P(0, 0), amber)}
        {text(393, 156, '(0, 0)', amber)}
      </>,
    )
  }
  const P = at([301, 174], 110, 48),
    f = (x: number) => (x * x) / 2,
    x = 1.8 * (1 - t) + 0.02
  return diagram(
    'A secant tends to the tangent',
    'Horizontal step',
    print(x),
    M`f(x)=x^2/2\quad\frac{f(1+h)-f(1)}{h}\approx ${print(1 + x / 2)}`,
    M`Shrink $h$ toward zero. The secant slope approaches 1 even though the quotient cannot be evaluated at zero. The tangent predicts the nearby function value, with a vertical error of $h^2/2$.`,
    <>
      {axes(301, 174)}
      {curve(plot(P, f, -2.7, 2.7))}
      {curve(
        plot(P, (v) => v - 0.5, -1.5, 3),
        mint,
        2,
      )}
      {curve(
        plot(P, (v) => 0.5 + (1 + x / 2) * (v - 1), -1, 3),
        amber,
        2,
      )}
      {dot(P(1, 0.5), mint)}
      {dot(P(1 + x, f(1 + x)))}
      {text(118, 225, 'tangent', mint)}
      {text(463, 219, 'secant', amber)}
    </>,
  )
}
export function Figure({ id }: { id: string }) {
  const [t, move] = useState(0.62)
  const d = buildFigure(id, t)
  return (
    <figure className="live-figure">
      <div className="toolbar">
        <h3>{d.title}</h3>
        <button className="icon" aria-label="Reset figure" title="Reset figure" onClick={() => move(0.62)}>
          <RotateCcw size={16} />
        </button>
      </div>
      <svg
        role="img"
        aria-label={d.title + ' · ' + d.label + ' ' + d.value}
        viewBox="0 0 600 255"
        preserveAspectRatio="xMidYMid meet"
      >
        {d.view}
      </svg>
      <MathText tex={d.expression} block />
      <label>
        <span className="toolbar">
          {d.label}
          <output>{d.value}</output>
        </span>
        <input
          aria-label={d.label}
          aria-valuetext={d.value}
          type="range"
          min="0"
          max="1"
          step="0.001"
          value={t}
          onChange={(e) => move(+e.target.value)}
        />
      </label>
      <figcaption>
        <Prose text={d.caption} />
      </figcaption>
    </figure>
  )
}
