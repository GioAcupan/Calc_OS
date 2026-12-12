import { useRef, useState, useEffect, type ReactNode } from 'react'
import { ArrowRight, Bookmark, Check, ChevronRight, Lightbulb, Pause, Play, RotateCcw } from 'lucide-react'
import { landscape } from '../Art'
import { MathText } from '../Math'
import { parse } from '../practice/answer'
import { get, go, set, useStudy } from '../state'
import { PageTitle } from '../ui'
import { lookup } from '../data/course'
const names = {
  surface: 'Surfaces',
  area: 'Integral studio',
  mirror: 'Reflection',
  polar: 'Polar curves',
  contours: 'Gradients',
}
type View = keyof typeof names
const tau = Math.PI * 2
const fmt = (x: number) => Number(x.toFixed(4))
function Slider({
  label,
  v,
  min,
  max,
  step = 1,
  change,
  suffix = '',
}: {
  label: string
  v: number
  min: number
  max: number
  step?: number
  change: (x: number) => void
  suffix?: string
}) {
  return (
    <label className="slider">
      <span className="toolbar">
        {label}
        <b>
          {fmt(v)}
          {suffix}
        </b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => change(+e.target.value)}
      />
    </label>
  )
}
function Frame({
  title,
  subtitle,
  readout,
  tip,
  controls,
  children,
  id,
  math,
}: {
  title: string
  subtitle: string
  readout: string
  tip: string
  controls: ReactNode
  children: ReactNode
  id: string
  math?: string
}) {
  const [saved, mark] = useState(''),
    [note, type] = useState('')
  const key = title + ' · ' + readout + '\n' + note
  return (
    <>
      <div className="lab-grid">
        <section className="card plot">
          <div className="plot-header">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <div className="graph">{children}</div>
          <div className="readout">{readout}</div>
        </section>
        <section className="card lab-controls">
          <h3>Controls</h3>
          {math && <MathText tex={math} block />}
          {controls}
          <div className="lab-tip">
            <Lightbulb size={19} />
            <p>{tip}</p>
          </div>
          <button className="text" onClick={() => go('lesson/' + id)}>
            {lookup[id].title} <ArrowRight />
          </button>
        </section>
      </div>
      <section className="card notebook-strip">
        <label>
          Observation
          <input
            placeholder="What stayed the same when you changed the inputs?"
            maxLength={600}
            value={note}
            onChange={(e) => type(e.target.value)}
          />
        </label>
        <button
          className="btn tint1"
          disabled={saved === key}
          onClick={() => {
            set({ labNotes: [key, ...get().labNotes] })
            mark(key)
          }}
        >
          {saved === key ? (
            <>
              <Check />
              Saved
            </>
          ) : (
            <>
              <Bookmark />
              Save experiment
            </>
          )}
        </button>
        <button className="text" onClick={() => go('notebook/labs')}>
          Notebook <ChevronRight />
        </button>
      </section>
    </>
  )
}
const path = (f: (t: number) => number[], n = 300) =>
  Array.from(
    { length: n + 1 },
    (_, i) =>
      (i ? 'L' : 'M') +
      f(i / n)
        .map((v) => v.toFixed(3))
        .join(','),
  ).join('')
function Plane({
  children,
  x = 320,
  y = 200,
  unit = 40,
}: {
  children: ReactNode
  x?: number
  y?: number
  unit?: number
}) {
  return (
    <svg
      className="plot-svg"
      viewBox="0 0 640 400"
      role="img"
      aria-label="Live coordinate plot. Use the labeled controls to adjust it."
    >
      <defs>
        <pattern id="grid" x={x} y={y} width={unit} height={unit} patternUnits="userSpaceOnUse">
          <path d={'M0 ' + unit + 'V0H' + unit} stroke="#d6d9f0" fill="none" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={640} height={400} fill="url(#grid)" />
      <path d={'M0 ' + y + 'h640M' + x + ' 0v400'} stroke="#9ba2be" fill="none" strokeWidth="1.5" />
      <text x="618" y={y - 9}>
        x
      </text>
      <text x={x + 10} y="21">
        y
      </text>
      {children}
    </svg>
  )
}
function Mirror() {
  const [p, power] = useState(5),
    [pair, together] = useState(true),
    [r, at] = useState(0.26)
  const f = (x: number) => x ** p / (x ** p + (1 - x) ** p)
  const point = (x: number) => [65 + x * 510, 342 - 278 * f(x)]
  const curve = path(point)
  return (
    <Frame
      id="strategy"
      title="An integral and its mirror"
      subtitle="The indigo curve is f(x). Reflect it about x = ½ and stack the two heights."
      math={String.raw`f(x)=\frac{x^{${p}}}{x^{${p}}+(1-x)^{${p}}}`}
      readout={
        'p = ' + p + ' · f(' + r + ') = ' + fmt(f(r)) + ' · Reflected = ' + fmt(1 - f(r)) + ' · Sum = 1'
      }
      tip="The two shaded regions have equal area. Together they cover a unit square, so each integral is exactly ½ for every positive power."
      controls={
        <>
          <Slider label="Power" min={1} max={14} v={p} change={power} />
          <Slider label="Probe x" min={0} max={1} step={0.01} v={r} change={at} />
          <label className="switch">
            Stack reflected area
            <input type="checkbox" checked={pair} onChange={(e) => together(e.target.checked)} />
          </label>
        </>
      }
    >
      <Plane x={65} y={342} unit={51}>
        <path d={curve + 'L575 342H65Z'} fill="#6256f33a" />
        {pair && <path d={curve + 'L65 64Z'} fill="#16c79b38" />}
        <path d={curve} fill="none" stroke="#5147eb" strokeWidth="4" />
        <path
          d={path((x) => [65 + x * 510, 342 - 278 * f(1 - x)])}
          fill="none"
          stroke="#079980"
          strokeWidth="3"
          strokeDasharray="7 7"
        />
        <path d="M320 64V342 M65 64H575V342" stroke="#989fb8" fill="none" strokeDasharray="5 5" />
        <line x1={point(r)[0]} x2={point(r)[0]} y1={342} y2={point(r)[1]} stroke="#5147eb" strokeWidth="7" />
        {pair && (
          <line x1={point(r)[0]} x2={point(r)[0]} y1={64} y2={point(r)[1]} stroke="#05957c" strokeWidth="7" />
        )}
        <circle cx={point(r)[0]} cy={point(r)[1]} r="6" fill="#5147eb" stroke="white" strokeWidth="2" />
        <text x={42} y={66}>
          1
        </text>
        <text x={42} y={364}>
          0
        </text>
        <text x={572} y={364}>
          1
        </text>
        <text x={310} y={364}>
          ½
        </text>
      </Plane>
    </Frame>
  )
}
function Polar() {
  const [n, freq] = useState(3),
    [kind, choose] = useState('Rose'),
    [angle, turn] = useState(116),
    [play, playing] = useState(false)
  const motion = useStudy().settings.motion
  const t = (angle * Math.PI) / 180
  const radial = (x: number) =>
    kind === 'Rose'
      ? Math.cos(n * x)
      : kind === 'Cardioid'
        ? (1 + Math.cos(x)) / 2
        : kind === 'Circle'
          ? Math.cos(x)
          : x / tau
  const xy = (x: number) => [320 + 166 * radial(x) * Math.cos(x), 200 - 166 * radial(x) * Math.sin(x)]
  const [x, y] = xy(t),
    remap = (u: number) => xy(t * u)
  const swept = Array.from({ length: 600 }, (_, i) => (radial(((i + 0.5) * t) / 600) ** 2 * t) / 1200).reduce(
    (a, b) => a + b,
    0,
  )
  useEffect(() => {
    if (!play || !motion) return
    const timer = setInterval(() => turn((v) => (v >= 360 ? 0 : v + 1)), 32)
    return () => clearInterval(timer)
  }, [play, motion])
  return (
    <Frame
      id="polarcalc"
      title="Trace a signed radius"
      subtitle="Follow the moving point. The dashed guide shows one full turn of the input angle."
      math={
        kind === 'Rose'
          ? String.raw`r=\cos(${n}\theta)`
          : kind === 'Cardioid'
            ? String.raw`r=(1+\cos\theta)/2`
            : kind === 'Circle'
              ? String.raw`r=\cos\theta`
              : String.raw`r=\theta/(2\pi)`
      }
      readout={
        kind +
        (kind === 'Rose' ? ' n = ' + n : '') +
        ' · θ = ' +
        angle +
        '° · r = ' +
        fmt(radial(t)) +
        ' · Swept area ≈ ' +
        fmt(swept)
      }
      tip={
        kind === 'Rose'
          ? n % 2
            ? 'An odd-frequency rose repeats after 180°. The integral from 0 to 360° counts its area twice.'
            : 'An even-frequency rose needs the full turn for all 2n petals.'
          : kind === 'Circle'
            ? 'A negative radius reverses the ray. This circle is already complete at 180°.'
            : 'Swept area integrates half the squared radius. Retraced sectors are counted again.'
      }
      controls={
        <>
          <label>
            Curve
            <select value={kind} onChange={(e) => choose(e.target.value)}>
              {['Rose', 'Cardioid', 'Circle', 'Spiral'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          {kind === 'Rose' && <Slider label="Frequency" min={1} max={9} v={n} change={freq} />}
          <Slider
            label="Angle"
            min={0}
            max={360}
            v={angle}
            suffix="°"
            change={(v) => {
              playing(false)
              turn(v)
            }}
          />
          <div className="row">
            {motion && (
              <button className="btn tint1" onClick={() => playing(!play)}>
                {play ? (
                  <>
                    <Pause />
                    Pause
                  </>
                ) : (
                  <>
                    <Play />
                    Trace
                  </>
                )}
              </button>
            )}
            <button
              className="btn"
              onClick={() => {
                turn(0)
                playing(false)
              }}
            >
              <RotateCcw />
              Reset
            </button>
          </div>
        </>
      }
    >
      <Plane>
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <circle key={r} cx={320} cy={200} r={166 * r} stroke="#d0d3e9" fill="none" />
        ))}
        <path
          d={path((t) => xy(t * tau), 900)}
          stroke="#a29de0"
          fill="none"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <path d={path(remap, 600) + 'L320 200Z'} fill="#5147e329" />
        <path d={path(remap, 600)} stroke="#5147e6" strokeWidth="3.5" fill="none" />
        <line
          x1={320}
          y1={200}
          x2={320 + 180 * Math.cos(t)}
          y2={200 - 180 * Math.sin(t)}
          stroke="#d7892e"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <line x1={320} y1={200} x2={x} y2={y} stroke="#078a7b" strokeWidth="3" />
        <circle cx={x} cy={y} r={7} fill="#0b8975" stroke="white" strokeWidth="2" />
      </Plane>
    </Frame>
  )
}
function Contours() {
  const [angle, turn] = useState(24),
    [a, adjust] = useState(2)
  const u = (angle * Math.PI) / 180,
    p = 150 * Math.cos(u),
    q = 150 * Math.sin(u)
  const norm = Math.hypot(a, 1),
    projection = (a * p + q) / norm
  const line = (v: number) => {
    const x = 320 + (v * a) / norm,
      y = 200 - v / norm
    return 'M' + (x - 450 / norm) + ' ' + (y - (450 * a) / norm) + 'l' + 900 / norm + ' ' + (900 * a) / norm
  }
  return (
    <Frame
      id="lagrange"
      title="Catch the last contour"
      subtitle="Maximize a linear function on the unit circle. The green arrow is the objective gradient, scaled for the plot."
      math={String.raw`f=${a}x+y,\quad x^2+y^2=1`}
      readout={
        'a = ' +
        a +
        ' · θ = ' +
        fmt(angle) +
        '° · f = ' +
        fmt((projection * norm) / 150) +
        ' · Maximum = ' +
        fmt(norm)
      }
      controls={
        <>
          <Slider label="Coefficient a" v={a} change={adjust} min={1} max={8} />
          <Slider label="Point angle" v={angle} change={turn} min={0} max={360} step={0.01} suffix="°" />
          <button className="btn tint1" onClick={() => turn((Math.atan2(1, a) * 180) / Math.PI)}>
            Align gradients
          </button>
        </>
      }
      tip="At the maximum the indigo level line touches the circle just once. Its normal is parallel to the radius. Move slightly away to see a second intersection appear."
    >
      <Plane unit={37.5}>
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} d={line((i - 11) * 34)} stroke="#b5b0fd" strokeWidth="1.3" />
        ))}
        <circle cx="320" cy="200" r="150" stroke="#273361" strokeWidth="3" fill="#5147e309" />
        <path d={line(projection)} stroke="#5147e6" strokeWidth="4" />
        <path d={'M320 200l' + p + ' ' + -q} stroke="#de8223" strokeWidth="3" />
        <g
          transform={'translate(320 200) rotate(' + (-Math.atan2(1, a) * 180) / Math.PI + ')'}
          fill="#098875"
        >
          <path d="M0 0H105" stroke="#098875" strokeWidth="5" />
          <path d="M118 0L102 -9V9Z" />
        </g>
        <circle cx={320 + p} cy={200 - q} r="7" fill="#5147e6" stroke="white" strokeWidth="2" />
      </Plane>
    </Frame>
  )
}
function Area() {
  const [expr, type] = useState('x^2 - 1'),
    [lo, lower] = useState(-2),
    [hi, upper] = useState(2),
    [n, count] = useState(8)
  const [mode, choose] = useState('Left')
  let f: (x: number) => number = () => 0,
    issue = ''
  const span = hi - lo
  let values: number[] = [],
    ys: number[] = []
  try {
    if (span <= 0) throw Error('Choose an upper limit greater than the lower limit.')
    const ev = parse(expr, true)
    f = (x) => ev(x)[0]
    values = Array.from({ length: 1025 }, (_, i) => f(lo + (i * span) / 1024))
    ys = Array.from({ length: n }, (_, i) =>
      f(lo + ((i + (mode === 'Left' ? 0 : mode === 'Right' ? 1 : 0.5)) * span) / n),
    )
    if ([...values, ...ys].some((y) => !Number.isFinite(y) || Math.abs(y) > 1e7))
      throw Error('Value out of range. Check the domain or narrow the bounds.')
  } catch (e) {
    issue = (e as Error).message
  }
  const sum = ys.reduce((s, y) => s + (y * span) / n, 0)
  const estimate = values.reduce(
    (s, y, i) => s + (y * (i === 0 || i === 1024 ? 1 : i % 2 ? 4 : 2) * span) / 3072,
    0,
  )
  const scale = 156 / Math.max(0.01, ...values.map(Math.abs), ...ys.map(Math.abs))
  const X = (x: number) => 50 + (540 * (x - lo)) / span
  const Y = (y: number) => 200 - y * scale
  return (
    <Frame
      title="Build a Riemann sum"
      subtitle="Type a real function. Indigo rectangles add area and amber rectangles subtract it."
      id="definite"
      readout={
        issue ||
        expr +
          ' on [' +
          lo +
          ', ' +
          hi +
          '] · ' +
          mode +
          ' sum (' +
          n +
          ') = ' +
          fmt(sum) +
          ' · Simpson estimate = ' +
          fmt(estimate)
      }
      tip="Try x^3, sin(x) or exp(-x^2). Increase the number of slices. The comparison uses 1,024 subintervals and assumes a smooth curve. Sampling can miss singularities."
      controls={
        <>
          <label>
            f(x)
            <input value={expr} onChange={(e) => type(e.target.value)} maxLength={120} spellCheck="false" />
          </label>
          <div className="pair bounds">
            <label>
              Lower
              <input type="number" step=".5" value={lo} onChange={(e) => lower(+e.target.value)} />
            </label>
            <label>
              Upper
              <input type="number" step=".5" value={hi} onChange={(e) => upper(+e.target.value)} />
            </label>
          </div>
          <Slider label="Rectangles" min={1} max={100} v={n} change={count} />
          <label>
            Sample at
            <select value={mode} onChange={(e) => choose(e.target.value)}>
              {['Left', 'Midpoint', 'Right'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        </>
      }
    >
      {!issue ? (
        <Plane x={X(0)}>
          {ys.map((y, i) => (
            <rect
              key={i}
              x={50 + (i * 540) / n}
              width={540 / n}
              y={Math.min(200, Y(y))}
              height={Math.abs(y * scale)}
              fill={y < 0 ? '#e69026' : '#544ae8'}
              fillOpacity=".29"
              stroke={y < 0 ? '#e69026' : '#544ae8'}
            />
          ))}
          <path
            d={path((u) => [50 + u * 540, Y(values[Math.round(u * 1024)])], 1024)}
            fill="none"
            stroke="#232964"
            strokeWidth="3"
          />
          <text x={40} y={227}>
            {lo}
          </text>
          <text x={585} y={227}>
            {hi}
          </text>
        </Plane>
      ) : (
        <div className="loading">Edit the function or limits to draw the graph.</div>
      )}
    </Frame>
  )
}
export default function Lab({ param }: { param: string }) {
  const page: View = Object.hasOwn(names, param) ? (param as View) : 'surface'
  return (
    <>
      <PageTitle title="Visual lab" sub="Make a prediction, adjust the model and save what you discover." />
      <div className="tabs section-tabs">
        {(Object.keys(names) as View[]).map((v) => (
          <button key={v} className={page === v ? 'active' : ''} onClick={() => go('lab/' + v)}>
            {names[v]}
          </button>
        ))}
      </div>
      {page === 'surface' ? (
        <Surface />
      ) : page === 'area' ? (
        <Area />
      ) : page === 'mirror' ? (
        <Mirror />
      ) : page === 'polar' ? (
        <Polar />
      ) : (
        <Contours />
      )}
    </>
  )
}
function Surface() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [type, choose] = useState(0),
    [angle, rotate] = useState(32),
    [tilt, raise] = useState(26),
    [cut, height] = useState(0.35)
  const drag = useRef({ x: 0, y: 0, a: 0, t: 0 })
  const forms = [
    'Dashboard peaks',
    'Saddle',
    'Paraboloid',
    'Cone',
    'Ellipsoid',
    'One-sheet hyperboloid',
    'Two-sheet hyperboloid',
    'Torus',
    'Parabolic cylinder',
  ]
  const tips = [
    'A height field built from four Gaussian peaks and a cosine. Rotate to see the valley the front crest hides.',
    'Horizontal slices are hyperbolas. At height zero they cross in two straight lines.',
    'Horizontal slices above the vertex are circles. Negative heights miss this bowl.',
    'Move the slice to zero. Both halves meet at just one vertex.',
    'A slice shrinks to a point near either pole. The largest section is at the center.',
    'The narrowest circle at zero has a nonzero radius. The surface stays connected.',
    'There is no cross section for heights strictly between −0.5 and 0.5.',
    'A horizontal slice through the center yields two concentric circles.',
    'The y-coordinate is free. Slide any point parallel to that axis and you remain on the surface.',
  ]
  const formulas = [
    '',
    String.raw`z=x^2-y^2`,
    String.raw`z=x^2+y^2`,
    String.raw`z^2=x^2+y^2`,
    String.raw`x^2+\frac{y^2}{0.49}+z^2=1`,
    String.raw`x^2+y^2-z^2=0.25`,
    String.raw`z^2-x^2-y^2=0.25`,
    String.raw`(\sqrt{x^2+y^2}-.8)^2+z^2=.09`,
    'z=x^2',
  ]
  useEffect(() => {
    const ctx = canvas.current!.getContext('2d')!
    const a = (angle * Math.PI) / 180,
      t = (tilt * Math.PI) / 180
    type Pt = [number, number, number, number]
    const proj = (x: number, y: number, z: number): Pt => {
      const u = x * Math.cos(a) + y * Math.sin(a),
        v = y * Math.cos(a) - x * Math.sin(a)
      return [
        320 + u * 144,
        209 - 144 * (v * Math.sin(t) + z * Math.cos(t)),
        v * Math.cos(t) - z * Math.sin(t),
        z,
      ]
    }
    const loc = (u: number, v: number, side: number) => {
      const x = u * 2 - 1,
        y = v * 2 - 1,
        b = u * tau,
        c = Math.cos(b),
        s = Math.sin(b)
      if (!type) return proj(x, y, landscape(x, y) * 0.88 - 0.38)
      if (type === 1) return proj(x, y, x * x - y * y)
      if (type === 2) return proj(c * v, s * v, v * v)
      if (type === 3) return proj(c * v, s * v, side * v)
      if (type === 4)
        return proj(c * Math.sin(v * Math.PI), 0.7 * s * Math.sin(v * Math.PI), Math.cos(v * Math.PI))
      if (type === 5) {
        const r = Math.hypot(0.5, y)
        return proj(r * c, r * s, y)
      }
      if (type === 6) return proj(c * v * 0.9, s * v * 0.9, side * Math.hypot(0.5, v * 0.9))
      if (type === 7) {
        const r = 0.8 + 0.3 * Math.cos(v * tau)
        return proj(r * c, r * s, 0.3 * Math.sin(v * tau))
      }
      return proj(x, y, x * x)
    }
    ctx.setTransform(2, 0, 0, 2, 0, 0)
    ctx.clearRect(0, 0, 640, 410)
    const stroke = (points: Pt[], color: string, width: number, fill?: string) => {
      ctx.beginPath()
      for (const [x, y] of points) ctx.lineTo(x, y)
      if (fill) {
        ctx.closePath()
        ctx.fillStyle = fill
        ctx.fill()
      }
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.stroke()
    }
    ctx.fillStyle = '#414875'
    ctx.font = 'italic 16px Georgia'
    ;[
      [1.65, 0, 0],
      [0, 1.65, 0],
      [0, 0, 1.35],
    ].forEach(([x, y, z], i) => {
      const pt = proj(x, y, z)
      stroke([proj(-x, -y, -z), pt], '#a4abc8', 1)
      ctx.fillText('xyz'[i], pt[0] + 6, pt[1])
    })
    const quads: { pts: Pt[]; depth: number }[] = []
    const N = 48,
      D = 32
    for (const side of type === 3 || type === 6 ? [1, -1] : [1]) {
      const mesh = Array.from({ length: N + 1 }, (_, i) =>
        Array.from({ length: D + 1 }, (_, j) => loc(i / N, j / D, side)),
      )
      for (let i = 0; i < N; i++)
        for (let j = 0; j < D; j++) {
          const pts = [mesh[i][j], mesh[i + 1][j], mesh[i + 1][j + 1], mesh[i][j + 1]]
          quads.push({ pts, depth: pts.reduce((s, p) => s + p[2], 0) })
        }
    }
    const traces: Pt[][] = []
    for (const { pts } of quads.sort((a, b) => b.depth - a.depth)) {
      const z = pts.reduce((s, p) => s + p[3], 0) / 4
      stroke(pts, '#433cad91', 0.65, `hsl(${240 - 27 * z} 83% ${77 + z * 9}%)`)
      const intersections: Pt[] = []
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % 4]
        if (p[3] < cut !== q[3] < cut) {
          const m = (cut - p[3]) / (q[3] - p[3])
          intersections.push([p[0] + m * (q[0] - p[0]), p[1] + m * (q[1] - p[1]), 0, cut])
        }
      })
      if (intersections.length >= 2) traces.push(intersections)
    }
    ctx.lineCap = 'round'
    for (const pts of traces) stroke(pts, '#ff9f24', 3.3)
  }, [type, angle, tilt, cut])
  return (
    <Frame
      title={forms[type]}
      subtitle="Drag to rotate. The amber trace shows the horizontal slice, including its hidden side."
      readout={forms[type] + ' · Slice z = ' + cut + ' · Rotation ' + angle + '° · Elevation ' + tilt + '°'}
      id={type === 7 ? 'revolve' : 'quadrics'}
      math={formulas[type]}
      tip={tips[type]}
      controls={
        <>
          <label>
            Surface
            <select
              value={type}
              onChange={(e) => {
                choose(+e.target.value)
                height(+e.target.value === 7 ? 0 : 0.35)
              }}
            >
              {forms.map((f, i) => (
                <option value={i} key={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>
          <Slider label="Slice height" min={-1} max={1} step={0.01} v={cut} change={height} />
          <Slider label="Rotation" min={0} max={360} suffix="°" v={angle} change={rotate} />
          <Slider label="Elevation" min={5} max={90} suffix="°" v={tilt} change={raise} />
        </>
      }
    >
      <canvas
        ref={canvas}
        className="plot-svg mesh"
        width="1280"
        height="820"
        aria-label={forms[type] + ' surface at rotation ' + angle}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { x: e.clientX, y: e.clientY, a: angle, t: tilt }
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const d = drag.current
            rotate(Math.round((3600 + d.a + e.clientX - d.x) % 360))
            raise(Math.min(90, Math.max(5, Math.round(d.t + e.clientY - d.y))))
          }
        }}
      />
    </Frame>
  )
}
