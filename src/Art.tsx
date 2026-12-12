import { memo, useEffect, useRef } from 'react'
const gauss = (u: number, v: number) => Math.exp(-u * u - v * v)
export function landscape(x: number, y: number) {
  return (
    1.32 * gauss((x - 0.22) * 2.75, (y + 0.1) * 1.85) -
    0.38 * gauss((x + 0.29) * 4, (y + 0.02) * 2.5) +
    0.67 * gauss((x + 0.73) * 3, (y - 0.35) * 2.2) +
    0.92 * gauss((x - 0.98) * 3, (y - 0.73) * 2.7) +
    0.23 * Math.cos(x * 4 + y * 2)
  )
}
export const Landscape = memo(function Landscape() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const g = canvas.getContext('2d')!
    g.scale(2, 2)
    const point = (x: number, y: number) =>
      [390 + 255 * x + 107 * y, 211 + 92 * y - 17 * x - 106 * landscape(x, y)] as [number, number]
    let seed = 97
    const rand = () => {
      seed = (seed * 48271) % 2147483647
      return seed / 2147483647
    }
    for (let i = 0; i < 165; i++) {
      const x = rand() * 760,
        y = rand() * 280
      g.fillStyle = 'rgba(219,239,255,' + (0.13 + 0.63 * rand()) + ')'
      g.beginPath()
      g.arc(x, y, rand() * 0.95, 0, 2 * Math.PI)
      g.fill()
    }
    for (let y = 21; y < 300; y += 46)
      for (let x = 25; x < 760; x += 46) {
        g.strokeStyle = '#c3ccff48'
        g.lineWidth = 0.65
        g.beginPath()
        g.moveTo(x - 2.5, y)
        g.lineTo(x + 2.5, y)
        g.moveTo(x, y - 2.5)
        g.lineTo(x, y + 2.5)
        g.stroke()
      }
    const path = (pts: [number, number][]) => {
      g.beginPath()
      pts.forEach(([x, y]) => g.lineTo(x, y))
    }
    const line = (x1: number, y1: number, x2: number, y2: number) => {
      path([
        [x1, y1],
        [x2, y2],
      ])
      g.stroke()
    }
    g.strokeStyle = '#d0d7ff8c'
    g.lineWidth = 0.8
    line(55, 243, 731, 74)
    line(220, 63, 740, 260)
    line(528, 282, 528, 21)
    line(528, 21, 524, 28)
    line(528, 21, 532, 28)
    g.fillStyle = '#d8ddff'
    g.font = 'italic 15px Georgia'
    g.fillText('z', 539, 24)
    g.fillText('x', 208, 61)
    g.fillText('y', 715, 68)
    for (let i = 0; i < 14; i++) line(525, 37 + i * 15, 531, 37 + i * 15)
    const segments = 104,
      rows = 54
    const row = (j: number) =>
      Array.from({ length: segments + 1 }, (_, i) =>
        point(-1.55 + (3 * i) / segments, -1.12 + (2.46 * j) / rows),
      )
    let prev = row(0)
    for (let j = 1; j <= rows; j++) {
      const next = row(j)
      const grad = g.createLinearGradient(0, 45, 0, 303)
      grad.addColorStop(0, '#7497fb')
      grad.addColorStop(0.33, '#5252d9')
      grad.addColorStop(0.7, '#3736a6')
      grad.addColorStop(1, '#1c1c70')
      path([...prev, ...[...next].reverse()])
      g.fillStyle = grad
      g.fill()
      const stroke = g.createLinearGradient(0, 35, 0, 298)
      stroke.addColorStop(0, '#edffff')
      stroke.addColorStop(0.28, '#94eaff')
      stroke.addColorStop(0.56, '#afacff')
      stroke.addColorStop(1, '#7367fd')
      g.strokeStyle = stroke
      g.globalAlpha = 0.88
      g.lineWidth = 0.82
      path(next)
      g.stroke()
      g.globalAlpha = 0.77
      g.lineWidth = 0.62
      g.beginPath()
      next.forEach(([x, y], i) => {
        g.moveTo(...prev[i])
        g.lineTo(x, y)
      })
      g.stroke()
      g.globalAlpha = 1
      prev = next
    }
    for (const [x, y] of [
      [0.26, -0.16],
      [-0.69, 0.42],
      [0.64, 0.51],
    ]) {
      const [px, py] = point(x, y)
      g.lineWidth = 1
      g.setLineDash([3, 4])
      g.strokeStyle = '#e0e9ffbb'
      line(px, py, px, py + 93)
      g.setLineDash([])
      g.fillStyle = '#b9f8ff'
      g.shadowColor = '#b5f9ff'
      g.shadowBlur = 14
      g.beginPath()
      g.arc(px, py, 3.7, 0, Math.PI * 2)
      g.fill()
      g.shadowBlur = 0
      g.beginPath()
      g.arc(px, py, 7.8, 0, Math.PI * 2)
      g.stroke()
    }
  }, [])
  return <canvas className="landscape" width="1520" height="600" ref={ref} aria-hidden="true" />
})
export function UnitArt({ u }: { u: number }) {
  const path = (fn: (t: number) => number[], n = 160) =>
    Array.from({ length: n + 1 }, (_, i) => (i ? 'L' : 'M') + fn(i / n).join(' ')).join(' ')
  return (
    <span className={'unit-art tint' + u}>
      <svg
        viewBox="0 0 50 50"
        aria-hidden="true"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.65"
      >
        {u === 1 ? (
          <>
            <path d="M6 39H45M12 43V7" />
            <path d="M12 35C24 34 24 7 41 11V39H12Z" fill="currentColor" fillOpacity=".12" stroke="none" />
            {[16, 20, 24, 28, 32, 36, 40].map((x, i) => (
              <path key={x} opacity=".59" d={'M' + x + ' 39V' + [34, 30, 24, 18, 13, 11, 11][i]} />
            ))}
            <path d="M7 36C28 38 20 6 44 11" strokeWidth="2.4" />
          </>
        ) : u === 2 ? (
          <>
            <path d="M4 25h42M25 4v42" opacity=".43" />
            <path
              d={path((t) => {
                const a = t * 2 * Math.PI,
                  r = 19 * Math.cos(3 * a + 0.7)
                return [25 + r * Math.cos(a), 25 + r * Math.sin(a)]
              })}
              fill="currentColor"
              fillOpacity=".11"
              strokeWidth="2"
            />
          </>
        ) : u === 3 ? (
          <>
            <path d="M25 5L42 15V35L25 45L8 35V15ZM25 45V25L8 15M25 25L42 15" />
            <path d="M25 5v20M8 35L25 25L42 35" strokeDasharray="2 3" opacity=".45" />
            <path d="M8 35L34 10M27 11L34 10L33 17" strokeWidth="2.4" />
          </>
        ) : (
          <>
            {Array.from({ length: 14 }, (_, i) => {
              const u = ((i % 7) - 3) / 3
              return (
                <path
                  key={i}
                  d={path((t) => {
                    const v = t * 2 - 1,
                      x = i < 7 ? u : v,
                      y = i < 7 ? v : u
                    return [25 + 10.7 * (x + y), 25 + 6 * (y - x) - 11 * (x * x - y * y)]
                  }, 24)}
                  strokeWidth="1.3"
                />
              )
            })}
          </>
        )}
      </svg>
    </span>
  )
}
