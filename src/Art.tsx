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
