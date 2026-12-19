import { useState } from 'react'
import { MathText, Prose } from './Math'
import type { Prediction } from './review/lessons'
import './reading.css'

export function NextMove({ prompt }: { prompt?: string }) {
  if (!prompt) return null
  return (
    <div className="next-move">
      <Prose text={prompt} />
    </div>
  )
}

export function Passage({ text }: { text: string }) {
  return (
    <div className="passage">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('##')) return <h3 key={i}>{line.slice(2)}</h3>
        if (/^\$[^$]+\$$/.test(line)) return <MathText key={i} tex={line.slice(1, -1)} block />
        return (
          <p key={i}>
            <Prose text={line} />
          </p>
        )
      })}
    </div>
  )
}

// A prediction is a conversation inside the explanation. It carries no grade.
export function Predict({ check }: { check: Prediction }) {
  const [selected, choose] = useState<number>()
  const response = selected === undefined ? null : check.choices[selected]
  return (
    <section className="predict" aria-label="Quick question">
      <div className="eyebrow">Pause and predict · Ungraded</div>
      <p>
        <Prose text={check.prompt} />
      </p>
      <div className="predict-choices">
        {check.choices.map((v, i) => (
          <button type="button" key={v.label} aria-pressed={selected === i} onClick={() => choose(i)}>
            <Prose text={v.label} />
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {response && (
          <p className={response.correct ? 'confirmed' : 'rethink'}>
            <b>{response.correct ? 'Yes. ' : 'Try again. '}</b>
            <Prose text={response.reason} />
          </p>
        )}
      </div>
    </section>
  )
}
