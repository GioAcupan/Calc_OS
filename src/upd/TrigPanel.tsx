import { useState } from 'react'
import { Shuffle, RotateCcw } from 'lucide-react'
import { MathText, Prose } from '../Math'
import { functions, transform } from './trig'

export function TrigPanel() {
  const [[family, m, n], select] = useState([0, 3, 4])
  const [revealed, show] = useState(true)
  const result = transform(family, m, n)
  function challenge() {
    const current = 81 * family + 9 * m + n
    const choice = (current + 1 + Math.floor(Math.random() * 242)) % 243
    select([Math.floor(choice / 81), Math.floor((choice % 81) / 9), choice % 9])
    show(false)
  }
  return (
    <section className="live-figure upd-trig">
      <div className="toolbar">
        <strong>Which factor would you save?</strong>
        <button
          className="icon"
          aria-label="Reset powers"
          onClick={() => {
            select([0, 3, 4])
            show(true)
          }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <div className="upd-choices">
        {functions.map(([a, b], i) => (
          <button
            key={a}
            className="btn compact"
            aria-pressed={i === family}
            onClick={() => select([i, m, n])}
          >
            {a} · {b}
          </button>
        ))}
      </div>
      {functions[family].map((fn, i) => (
        <label key={fn}>
          <span>{fn} power</span>
          <input
            type="range"
            aria-label={fn + ' power'}
            min={0}
            max={8}
            value={i ? n : m}
            onChange={(e) => select(i ? [family, m, +e.target.value] : [family, +e.target.value, n])}
          />
          <output>{i ? n : m}</output>
        </label>
      ))}
      <MathText tex={result.integral} block />
      {revealed && (
        <div className="upd-solution" aria-live="polite">
          <strong>{result.title}</strong>
          <MathText tex={result.math} block />
          <p>
            <Prose text={result.why} />
          </p>
        </div>
      )}
      <div className="actions">
        <button className="btn compact" onClick={() => show(!revealed)}>
          {revealed ? 'Hide method' : 'Show method'}
        </button>
        <button className="text" onClick={challenge}>
          <Shuffle />
          Quiz me
        </button>
      </div>
    </section>
  )
}
