import { useState, type ReactNode } from 'react'
import { RotateCcw } from 'lucide-react'
import { Prose } from '../Math'

const ice = '#80dafa',
  amber = '#f2c487',
  mint = '#70e1bf',
  grid = '#2c4159'
const many = (n: number) => Array.from({ length: n }, (_, i) => i)
type Point = [number, number]
const path = (p: (t: number) => Point, start: number, end: number, n = 180) =>
  many(n + 1)
    .map((i) =>
      p(start + ((end - start) * i) / n)
        .map((x) => x.toFixed(2))
        .join(','),
    )
    .join(' ')
const curve = (points: string, color = ice, dash = false) => (
  <polyline
    fill="none"
    points={points}
    stroke={color}
    strokeDasharray={dash ? '6 6' : undefined}
    style={{ strokeWidth: dash ? 2.2 : 3, filter: dash ? '' : 'drop-shadow(0 0 5px ' + color + '55)' }}
  />
)
const dot = ([x, y]: Point, color = amber, r = 5) => <circle cx={x} cy={y} r={r} fill={color} />
const label = (x: number, y: number, text: string, color = ice) => (
  <text x={x} y={y} fill={color} fontSize="18" fontFamily="Plex, monospace" textAnchor="middle">
    {text}
  </text>
)
const horizontal = (y: number, color = grid) => (
  <line x1="18" x2="542" y1={y} y2={y} stroke={color} strokeDasharray={color === grid ? '' : '5 5'} />
)
const sum = (n: number, term: (k: number) => number) => many(n).reduce((s, k) => s + term(k + 1), 0)
const decimal = (x: number) => Number(x.toFixed(5))
const controls: Record<string, [string, string, number, number, number]> = {
  sequences: ['A shrinking envelope', 'Term n', 1, 22, 5],
  sums: ['Half the gap each time', 'Terms included', 1, 10, 4],
  comparison: ['Rectangles above a tail', 'First rectangle', 1, 7, 2],
  alternating: ['The next term brackets the sum', 'Terms included', 1, 16, 5],
  'absolute-series': ['A geometric threshold', 'Ratio', 65, 120, 92],
  intervals: ['One radius, two verdicts', 'Input x', -3, 5, 1],
  expansions: ['Expand a reciprocal', 'Highest index', 0, 12, 3],
  taylor: ['Cosine and its approximation', 'Even degree', 0, 16, 4],
  error: ['The next omitted term', 'Polynomial degree', 1, 10, 3],
  frame: ['Ride the helix', 'Angle in degrees', 0, 360, 48],
  slices: ['From chord to square', 'Position', -20, 20, 7],
  average: ['Balance a rectangle', 'Right endpoint', 1, 6, 4],
}
export function Plot({ id, compact = false }: { id: string; compact?: boolean }) {
  const [title, control, min, max, initial] = controls[id]
  const [n, move] = useState(initial)
  let figure: ReactNode,
    explain = '',
    readout = String(n)
  if (id === 'frame') {
    const t = (n * Math.PI) / 180
    const pos = (t: number): Point => [280 + 138 * Math.cos(t), 119 + 50 * Math.sin(t) - 15 * (t - Math.PI)]
    const [x, y] = pos(t)
    const arrow = (dx: number, dy: number, name: string, color: string) => (
      <g>
        <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={color} style={{ strokeWidth: 3 }} />
        {dot([x + dx, y + dy], color, 4)}
        {label(x + 1.22 * dx, y + 1.22 * dy + 6, name, color)}
      </g>
    )
    // Project the helix (2 cos t,2 sin t,t) and its orthonormal frame through the same linear map.
    figure = (
      <>
        {curve(path(pos, -2, 8))}
        {arrow(-58 * Math.sin(t), 21 * Math.cos(t) - 6.3, 'T', amber)}
        {arrow(-65 * Math.cos(t), -23.55 * Math.sin(t), 'N', mint)}
        {arrow(29 * Math.sin(t), -10.5 * Math.cos(t) - 12.6, 'B', '#d2bbff')}
        {dot([x, y], 'white')}
      </>
    )
    explain =
      'The helix has radius 2 and rises one unit per radian. T follows motion, N points inward and B completes the frame. The projection can make perpendicular vectors appear to cross at other angles.'
    readout = n + '°'
  } else if (id === 'slices') {
    const u = n / 10,
      w = Math.sqrt(4 - u * u)
    const pt = (x: number, y: number, z: number): Point => [280 + 82 * x + 39 * y, 165 - 22 * y - 32 * z]
    const corners = (v: number) => {
      const r = Math.sqrt(4 - v * v)
      return [pt(v, -r, 0), pt(v, r, 0), pt(v, r, 2 * r), pt(v, -r, 2 * r)].join(' ')
    }
    figure = (
      <>
        {curve(path((t) => pt(2 * Math.cos(t), 2 * Math.sin(t), 0), 0, 2 * Math.PI))}
        {many(15).map((i) => (
          <polygon key={i} points={corners((i - 7) / 4)} fill="none" stroke="#80dafa35" />
        ))}
        <polygon points={corners(u)} fill="#70e1bf26" stroke={mint} />
        {curve([pt(u, -w, 0), pt(u, w, 0)].join(' '), amber)}
        {dot(pt(u, 0, 0))}
      </>
    )
    readout = 'x = ' + u
    explain = `The gold chord is the side of a square. On this radius-two base, width is ${decimal(2 * w)} and area is ${decimal(4 * w * w)}. The two tips have zero area.`
  } else if (id === 'average') {
    const x = (v: number) => 45 + v * 76,
      y = (v: number) => 207 - 4.8 * v
    const avg = (n * n) / 3,
      c = Math.sqrt(avg)
    figure = (
      <>
        {horizontal(207)}
        <rect x={45} y={y(avg)} width={76 * n} height={207 - y(avg)} stroke={amber} fill="#f2c4871c" />
        {curve(path((t) => [x(t), y(t * t)], 0, 6))}
        {dot([x(c), y(avg)])}
        {label(x(n), 231, String(n), amber)}
        {label(96, 42, 'y = x²')}
      </>
    )
    explain = `From zero to ${n}, the rectangle and the area under the parabola match. Its height is ${decimal(avg)}. The curve meets it at x ≈ ${decimal(c)}.`
  } else if (id === 'intervals') {
    const pt = (x: number): Point => [280 + 60 * (x - 1), 118]
    figure = (
      <>
        {horizontal(118)}
        {curve([pt(-1), pt(3)].join(' '), mint)}
        {many(9).map((i) => (
          <g key={i}>{label(pt(i - 3)[0], 157, String(i - 3), i === 4 ? ice : '#aabdd1')}</g>
        ))}
        {dot(pt(-1), mint, 7)}
        <circle cx={400} cy={118} r={7} fill="#0b1728" stroke={mint} />
        {label(pt(n)[0], 68, 'x=' + n, amber)}
        <path d={`M${pt(n)[0]} 79v25`} stroke={amber} />
        {dot([pt(n)[0], 103])}
        {label(280, 211, '[−1, 3)', mint)}
      </>
    )
    explain = `For $\\sum_{k=1}^\\infty ((x-1)/2)^k/k$ the base is ${(n - 1) / 2}. ${n === -1 ? 'Alternating harmonic cancellation includes this endpoint.' : n === 3 ? 'A harmonic series excludes this endpoint.' : Math.abs(n - 1) > 2 ? 'The terms fail to approach zero.' : 'The magnitudes have a convergent geometric bound.'}`
  } else if (id === 'comparison') {
    const point = (v: number): Point => [22 + 47 * (v - 1), 212 - 182 / v ** 2]
    const area = sum(5, (k) => 1 / (k + n - 1) ** 2)
    figure = (
      <>
        {horizontal(212)}
        {many(5).map((i) => {
          const [x, y] = point(n + i)
          return <rect key={i} x={x} y={y} width="47" height={212 - y} stroke={amber} fill="#f2c48720" />
        })}
        {curve(path(point, 1, 12))}
        {label(point(n)[0], 234, String(n), amber)}
        {label(point(n + 5)[0], 234, String(n + 5), amber)}
        {label(394, 64, 'y = 1/x²')}
      </>
    )
    explain = `The five left rectangles total ${decimal(area)}. The area from ${n} to ${n + 5} is ${decimal(1 / n - 1 / (n + 5))}. Decrease makes each rectangle an overestimate.`
  } else if (['taylor', 'expansions', 'error'].includes(id)) {
    const cos = id === 'taylor',
      log = id === 'error'
    const f = (x: number) => (cos ? Math.cos(x) : log ? Math.log1p(x) : 1 / (1 + x * x))
    function poly(x: number) {
      if (log) return sum(n, (k) => ((-1) ** (k + 1) * x ** k) / k)
      let total = 1,
        term = 1
      for (let j = 1; j <= (cos ? n / 2 : n); j++) {
        term *= (-x * x) / (cos ? 2 * j * (2 * j - 1) : 1)
        total += term
      }
      return total
    }
    const right = cos ? 5 : log ? 1 : 1.25,
      left = log ? 0 : -right
    const x = (t: number) => 22 + (516 * (t - left)) / (right - left),
      y = (v: number) => (cos ? 120 - 74 * v : 208 - 158 * v)
    const probe = cos ? 4 : 0.8
    const err = Math.abs(f(probe) - poly(probe))
    figure = (
      <>
        {horizontal(y(0))}
        <path d={`M${x(0)} 12v207`} stroke={grid} />
        {curve(path((t) => [x(t), y(f(t))], left, right))}
        {curve(
          path((t) => [x(t), y(Math.max(-4, Math.min(4, poly(t))))], left, right),
          amber,
          true,
        )}
        {dot([x(probe), y(f(probe))], ice)}
        {dot([x(probe), y(poly(probe))])}
        {label(x(probe), 231, 'x=' + probe, amber)}
        {!cos &&
          !log &&
          [-1, 1].map((t) => <path key={t} stroke={mint} strokeDasharray="3 6" d={`M${x(t)} 20v188`} />)}
      </>
    )
    explain = `${cos ? 'The dashed polynomial matches cos x near zero.' : log ? 'Compare the dashed log approximation with ln(1 + x).' : 'The dashed geometric sum follows 1/(1 + x²) between the vertical guides.'} At x = ${probe}, the absolute error is ${err < 0.00001 ? '< 0.00001' : decimal(err)}.${log ? ' The bound is ' + decimal(probe ** (n + 1) / (n + 1)) + '.' : ''}`
  } else {
    const seq = id === 'sequences',
      alt = id === 'alternating',
      ratio = id === 'absolute-series'
    const size = ratio ? 14 : alt ? 17 : max
    const value = (k: number) =>
      seq ? (-1) ** k / k : alt ? sum(k, (i) => (-1) ** (i + 1) / i) : ratio ? (n / 100) ** k : 1 - 2 ** -k
    const y = (v: number) =>
      seq ? 119 - 88 * v : alt ? 205 - 260 * (v - 0.4) : ratio ? 209 - 146 * Math.min(1.28, v) : 207 - 166 * v
    const pt = (k: number): Point => [27 + (506 * (k - 1)) / (size - 1), y(value(k))]
    const target = seq ? 0 : alt ? Math.LN2 : 1
    figure = (
      <>
        {horizontal(y(target), mint)}
        {seq && <rect x={pt(n)[0]} y={y(1 / n)} height={176 / n} width={542 - pt(n)[0]} fill="#70e1bf30" />}
        {alt && (
          <rect
            x={pt(n)[0]}
            y={Math.min(pt(n)[1], pt(n + 1)[1])}
            height={260 / (n + 1)}
            width={542 - pt(n)[0]}
            fill="#f2c4873b"
          />
        )}
        {many(size).map((i) => {
          const [x, h] = pt(i + 1)
          return (
            <g key={i}>
              {ratio ? (
                <rect x={x - 8} y={h} width={16} height={209 - h} fill={n > 100 ? amber : ice} />
              ) : (
                <>
                  <line x1={x} x2={x} y1={y(target)} y2={h} stroke="#607c9d" />
                  {dot([x, h], n === i + 1 ? amber : ice, n === i + 1 ? 6 : 3.5)}
                </>
              )}
            </g>
          )
        })}
        {label(34, 233, '1')}
        {label(523, 233, String(size))}
      </>
    )
    if (ratio) readout = 'r = ' + n / 100
    explain = seq
      ? `Each dot is $(-1)^k/k$. From term ${n} on the error is at most 1/${n}. The green band encloses the whole remaining sequence.`
      : alt
        ? `The alternating harmonic totals ${decimal(value(n))} and ${decimal(value(n + 1))} enclose ln 2. The gap is 1/${n + 1}.`
        : ratio
          ? `Terms are powers of ${n / 100}. ${n < 100 ? 'They shrink geometrically, so their series converges.' : n === 100 ? 'The constant terms fail the zero test.' : 'They grow. Bars above 1.28 are clipped.'}`
          : `The first ${n} powers of 1/2 starting at exponent one add to ${decimal(value(n))}. The missing amount is exactly 1/${2 ** n}.`
  }
  return (
    <figure className={'upd-plot ' + (compact ? 'compact-plot' : 'live-figure')}>
      <div className="toolbar">
        <strong>{title}</strong>
        <button className="icon" aria-label="Reset plot" title="Reset plot" onClick={() => move(initial)}>
          <RotateCcw size={16} />
        </button>
      </div>
      <svg role="img" viewBox="0 0 560 246" aria-label={title}>
        {many(13).map((i) => (
          <line key={i} x1={40 + 40 * i} x2={40 + 40 * i} y1="12" y2="217" stroke="#192c42" />
        ))}
        {many(5).map((i) => (
          <g key={i}>{horizontal(40 + 40 * i, '#1e3449')}</g>
        ))}
        {figure}
      </svg>
      <label>
        <span>{control}</span>
        <input
          aria-label={control}
          aria-valuetext={readout}
          type="range"
          min={min}
          max={max}
          step={id === 'taylor' ? 2 : 1}
          value={n}
          onChange={(e) => move(Number(e.target.value))}
        />
        <output>{readout}</output>
      </label>
      <figcaption>
        <Prose text={explain} />
      </figcaption>
    </figure>
  )
}
