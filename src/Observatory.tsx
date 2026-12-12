import { lazy, Suspense, memo, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, Pause, Play, RotateCcw } from 'lucide-react'
import { go, useStudy } from './state'
import { Modal } from './ui'
const MathText = lazy(() => import('./Math'))
import { rng, M } from './practice/base'

const { sin, cos, PI } = Math
const tau = PI * 2
type Point = [number, number, number]
const studies = [
  {
    name: 'Trefoil knot',
    topic: 'param',
    desc: 'The center strand goes twice around the axis as its radius oscillates three times. Rotate the view to separate apparent crossings. The curve lives in three dimensions.',
    formula: M`r=1+0.49\cos(3t)\quad (x,y,z)=(r\cos(2t),r\sin(2t),0.49\sin(3t))`,
  },
  {
    name: 'Five-petal rose',
    topic: 'polar',
    desc: 'The central rose closes in half a revolution. A negative radius places a point on the opposite ray. The fine lines show nearby rotations of the same curve.',
    formula: M`r=\cos(5\theta)\qquad 0\le\theta\le\pi`,
  },
  {
    name: 'Lissajous curve',
    topic: 'param',
    desc: 'The central line combines three horizontal oscillations with two vertical ones. Change the phase to see the same two frequencies draw a different path.',
    formula: M`x=\sin(3t+\phi)\qquad y=\sin(2t)`,
  },
]
function position(t: number, j: number, kind: number, phase: number): Point {
  const u = tau * t
  if (kind === 1) {
    const theta = PI * t + 0.18 * j + phase,
      r = 223 * cos(5 * PI * t) * (1 + 0.09 * j)
    return [r * cos(theta), -r * sin(theta), sin(u * 5 + j)]
  }
  if (kind === 2)
    return [211 * sin(3 * u + phase + 0.27 * j) * (1 + j * 0.12), 149 * sin(2 * u) * (1 - j * 0.18), sin(u)]
  const theta = 2 * u + 0.39,
    phi = 3 * u
  const r = 1 + (0.49 + 0.24 * j) * cos(phi + 0.28 * j)
  const x = r * cos(theta),
    y = r * sin(theta),
    z = (0.49 + 0.24 * j) * sin(phi + 0.28 * j)
  const a = phase + 0.38,
    b = -0.12
  const Y = y * cos(a) - z * sin(a),
    Z = y * sin(a) + z * cos(a)
  return [148 * (x * cos(b) - Y * sin(b)), 148 * (x * sin(b) + Y * cos(b)), Z]
}
function bounds(kind: number, phase: number) {
  const points = Array.from({ length: 256 }, (_, i) => position(i / 256, 0, kind, phase))
  const mid = (axis: number) =>
    -(Math.min(...points.map((p) => p[axis])) + Math.max(...points.map((p) => p[axis]))) / 2
  return [mid(0), mid(1)]
}
function render(canvas: HTMLCanvasElement, kind: number, phase: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const g = ctx
  g.setTransform(2, 0, 0, 2, 0, 0)
  g.clearRect(0, 0, 800, 560)
  g.translate(400, 280)
  const rand = rng(1501)
  function light(x: number, y: number, width: number, color: string, opacity: number) {
    const w = g.createRadialGradient(x, y, 0, x, y, width)
    w.addColorStop(0, color)
    w.addColorStop(1, 'transparent')
    g.globalAlpha = opacity
    g.fillStyle = w
    g.fillRect(x - width, y - width, 2 * width, 2 * width)
    g.globalAlpha = 1
  }
  function dot(x: number, y: number, r: number, fill: string) {
    g.fillStyle = fill
    g.beginPath()
    g.arc(x, y, r, 0, tau)
    g.fill()
  }
  function arc(r: number, c: string, w = 0.8, from = 0, to = tau) {
    g.beginPath()
    g.arc(0, 0, r, from, to)
    g.strokeStyle = c
    g.lineWidth = w
    g.stroke()
  }
  function line(x: number, y: number, x1: number, y1: number, color: string, w = 1) {
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x1, y1)
    g.strokeStyle = color
    g.lineWidth = w
    g.stroke()
  }
  light(-82, 19, 316, '#104472', 0.5)
  light(121, -16, 303, '#383b84', 0.53)
  light(40, 96, 230, '#27145d', 0.32)
  for (let i = 0; i < 1300; i++) {
    const x = rand() * 800 - 400,
      y = rand() * 560 - 280
    const v = rand()
    g.globalAlpha = rand() * 0.68 + 0.1
    dot(x, y, 0.22 + v ** 5 * 1.12, i % 3 ? '#aff4ff' : '#dfdeff')
    if (v > 0.991) {
      line(x - 4, y, x + 4, y, '#c0e9ff88', 0.9)
      line(x, y - 4, x, y + 4, '#c0e9ff88', 0.9)
      light(x, y, 12, '#a3d9ff', 0.42)
    }
  }
  g.globalAlpha = 1
  arc(249, '#718ca94d', 1)
  arc(238, '#a4d7ff23')
  arc(178, '#758ece25')
  g.setLineDash([2, 6])
  arc(285, '#7bb9db58')
  arc(110, '#78acd04a')
  line(-360, 0, 360, 0, '#abc4ed4a')
  line(0, -273, 0, 273, '#abc4ed4a')
  g.setLineDash([])
  for (let i = 0; i < 144; i++) {
    const a = (tau * i) / 144,
      n = i % 12 === 0 ? 13 : i % 3 === 0 ? 6 : 2.5
    line(
      249 * cos(a),
      249 * sin(a),
      (249 + n) * cos(a),
      (249 + n) * sin(a),
      i % 12 ? '#7ca9d456' : '#c1e1ff94',
      1,
    )
  }
  g.save()
  g.rotate(-0.34)
  g.beginPath()
  g.ellipse(0, 0, 354, 107, 0, 0, tau)
  g.strokeStyle = '#a9bbed44'
  g.lineWidth = 1
  g.stroke()
  dot(-354, 0, 3, '#cddfff')
  dot(354, 0, 3, '#cddfff')
  g.restore()
  const [offX, offY] = bounds(kind, phase)
  g.save()
  g.translate(offX, offY)
  // Render small strips in depth order so the back strands show through the gaps.
  const segments = Array.from({ length: 108 }, (_, i) => ({
    i,
    z: position((i + 0.5) / 108, 0, kind, phase)[2],
  })).sort((a, b) => a.z - b.z)
  const colors = [
    '#6df5e7',
    '#62daff',
    '#658afe',
    '#9685ff',
    '#bc97ff',
    '#e3c3ff',
    '#818eff',
    '#5aa3fc',
    '#52e0ff',
    '#84f6ff',
    '#6df5e7',
  ]
  function tint(u: number) {
    const k = (u * 10) % 10,
      l = Math.floor(k),
      mix = k - l
    const ch = (i: number, n: number) => parseInt(colors[i].slice(n, n + 2), 16)
    return [1, 3, 5].map((n) => Math.round(ch(l, n) * (1 - mix) + ch(l + 1, n) * mix))
  }
  g.lineJoin = 'round'
  g.globalCompositeOperation = 'lighter'
  for (const { i, z } of segments) {
    const hue = tint((i + 0.5) / 108)
    for (let j = -32; j <= 32; j++) {
      const f = j / 32
      g.beginPath()
      for (let k = 0; k <= 8; k++) {
        const [x, y] = position((i + k / 8) / 108, f, kind, phase)
        if (k === 0) g.moveTo(x, y)
        else g.lineTo(x, y)
      }
      const bright = j === 0 || Math.abs(j) === 32
      g.lineWidth = bright ? 1.65 : 0.69
      g.strokeStyle =
        'rgba(' + hue.join(',') + ',' + Math.min(0.95, (bright ? 0.83 : 0.45) * (1 + 0.4 * z)) + ')'
      g.stroke()
    }
  }
  for (let i = 0; i < 2200; i++) {
    const u = rand(),
      v = (rand() - 0.5) * 2.4
    const [x, y] = position(u, v, kind, phase)
    g.globalAlpha = 0.08 + rand() * 0.46
    dot(x + (rand() - 0.5) * 9, y + (rand() - 0.5) * 9, rand() * 0.95, colors[Math.floor(10 * u)])
  }
  g.globalAlpha = 1
  for (const t of [0.127, 0.303, 0.54, 0.826]) {
    const [x, y] = position(t, 0, kind, phase)
    light(x, y, 21, '#6cd3ff', 0.7)
    dot(x, y, 3, '#e0faff')
  }
  g.restore()
  g.font = 'italic 17px Georgia'
  g.textAlign = 'center'
  g.fillStyle = '#a9bbd2'
  g.fillText('π', -270, 6)
  g.fillText('0', 271, 6)
  for (const theta of [-0.81, 2.21, 3.78]) {
    const x = 249 * cos(theta),
      y = 249 * sin(theta)
    dot(x, y, 4.5, '#adc8ed')
    dot(x, y, 3, '#0c1830')
  }
}
export const Sky = memo(function Sky({
  kind = 0,
  phase = 0,
  paused = false,
}: {
  kind?: number
  phase?: number
  paused?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [x, y] = bounds(kind, phase)
  useEffect(() => {
    if (ref.current) render(ref.current, kind, phase)
  }, [kind, phase])
  const s = useStudy()
  const animate =
    !paused &&
    s.settings.motion &&
    !(matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer:coarse)').matches)
  const trace = Array.from({ length: 451 }, (_, i) => {
    const p = position(i / 450, 0, kind, phase)
    return (i ? 'L' : 'M') + (400 + x + p[0]).toFixed(1) + ' ' + (280 + y + p[1]).toFixed(1)
  }).join(' ')
  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={ref} width="1600" height="1120" />
      {animate && (
        <svg viewBox="0 0 800 560">
          <g>
            <circle r="15" fill="#9feeff" fillOpacity=".14" />
            <circle r="7" fill="#a0eeff" fillOpacity=".6" />
            <circle r="4" fill="#fff" />
            <animateMotion dur="29s" path={trace} repeatCount="indefinite" />
          </g>
        </svg>
      )}
    </div>
  )
})
export function Observatory() {
  const [kind, choose] = useState(0),
    [open, show] = useState(false),
    [u, update] = useState(0),
    [paused, pause] = useState(false)
  const s = useStudy()
  const current = studies[kind]
  const turn = (n: number) => {
    choose((kind + n + studies.length) % studies.length)
    update(0)
  }
  return (
    <figure className="orrery">
      <button className="sky-trigger" aria-label={'Explore ' + current.name} onClick={() => show(true)}>
        <Sky kind={kind} paused={paused || open} />
      </button>
      <figcaption>
        <button className="icon" aria-label="Previous curve" onClick={() => turn(-1)}>
          <ChevronLeft />
        </button>
        <button className="curve-title" onClick={() => show(true)}>
          {current.name} <Maximize2 size={13} />
        </button>
        <button className="icon" aria-label="Next curve" onClick={() => turn(1)}>
          <ChevronRight />
        </button>
        {s.settings.motion && (
          <button
            className="icon play-curve"
            aria-label={paused ? 'Play trace' : 'Pause trace'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </figcaption>
      {open && (
        <Modal title={current.name} close={() => show(false)}>
          <div className="plot-modal">
            <Sky kind={kind} phase={(u * PI) / 180} paused={paused} />
            <Suspense fallback={<div>Loading equation…</div>}>
              <MathText tex={current.formula} block />
            </Suspense>
            <p>{current.desc}</p>
            <label>
              <span className="toolbar">
                {kind === 2 ? 'Phase' : 'Rotation'}
                <output>{u}°</output>
              </span>
              <input
                aria-label="Curve angle"
                type="range"
                min="-180"
                max="180"
                value={u}
                onChange={(e) => update(+e.target.value)}
              />
            </label>
            <div className="toolbar">
              <button className="text" onClick={() => update(0)}>
                <RotateCcw /> Reset
              </button>
              <button className="btn primary compact" onClick={() => go('lesson/' + current.topic)}>
                Study {kind === 1 ? 'polar' : 'parametric'} curves
                <ArrowRight />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </figure>
  )
}
