import { useEffect, useState } from 'react'
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Scan,
  ScanLine,
} from 'lucide-react'
import { argumentsByTopic } from '../data/arguments'
import { prefs, useStudy } from '../state'
import { Prose, MathText } from '../Math'
import { chime } from '../audio'
import { comparison } from '../data/pairs'

export function Comparison({ id, pairs = comparison }: { id: string; pairs?: typeof comparison }) {
  const [answer, choose] = useState('')
  const { prompt, formulas, correct, why } = pairs[id]
  const letters = ['A', 'B']
  return (
    <section className="compare" aria-label="Compare the pair">
      <h3>Compare the pair</h3>
      <p>
        <Prose text={prompt} />
      </p>
      <div className="alternatives">
        {letters.map((letter, i) => (
          <button
            key={letter}
            data-silent
            aria-pressed={answer === letter}
            aria-label={'Choose ' + letter}
            aria-describedby={'pair-' + letter}
            onClick={() => {
              choose(letter)
              chime(correct === letter, 1)
            }}
          >
            <b>{letter}</b>
            <span style={{ minWidth: 0 }} id={'pair-' + letter}>
              <MathText tex={formulas[i]} block />
            </span>
          </button>
        ))}
      </div>
      {!answer ? (
        <small>Choose A or B, then check both solutions.</small>
      ) : (
        <div className="contrast-proof" role="status">
          <div className="toolbar">
            <strong className={answer === correct ? 'success' : 'fail'}>
              {answer === correct ? 'Correct' : 'Look again'} · {correct}
            </strong>
            <button className="text" onClick={() => choose('')}>
              <RotateCcw />
              Reset
            </button>
          </div>
          {why.map((explain, i) => (
            <p key={i}>
              <b>{letters[i]}</b> <Prose text={explain} />
            </p>
          ))}
        </div>
      )}
    </section>
  )
}

export function Argument({ id }: { id: string }) {
  const section = argumentsByTopic[id]
  const [choice, respond] = useState<boolean | null>(null)
  return (
    <section id="argument">
      <h2>{section.heading}</h2>
      <p>
        <Prose text={section.opening} />
      </p>
      <div className="deduction">
        <MathText tex={section.math} block />
      </div>
      <p>
        <Prose text={section.middle} />
      </p>
      <p>
        <Prose text={section.closing} />
      </p>
      <div className="concept-check">
        <h3>Does this claim hold?</h3>
        <p>
          <Prose text={section.claim} />
        </p>
        <div className="actions">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              data-silent
              aria-pressed={choice === v}
              className={'btn compact ' + (choice === v ? 'picked-answer' : '')}
              onClick={() => {
                respond(v)
                chime(v === section.truth, 1)
              }}
            >
              {v ? 'Yes' : 'No'}
              {choice === v && v === section.truth && <Check />}
            </button>
          ))}
          {choice !== null && (
            <button className="text" onClick={() => respond(null)}>
              <RotateCcw />
              Try again
            </button>
          )}
        </div>
        {choice !== null && (
          <div className="proof" role="status">
            <b className={choice === section.truth ? 'success' : 'fail'}>
              {choice === section.truth ? 'Correct. ' : section.truth ? 'It holds. ' : 'It fails. '}
            </b>
            <Prose text={section.proof} />
          </div>
        )}
      </div>
    </section>
  )
}
const defaultSections = [
  ['intro', 'Core idea'],
  ['illustration', 'Interactive figure'],
  ['argument', 'Derivation & claim'],
  ['worked', 'Worked example'],
  ['workshop', 'Technique workshop'],
  ['recall', 'Recall & practice'],
]
export const withUPD = [...defaultSections.slice(0, 5), ['upd-exercise', 'UPD practice'], defaultSections[5]]
export function Tools({ sections = defaultSections }: { sections?: string[][] }) {
  const { settings: s } = useStudy()
  const [at, mark] = useState(0),
    [open, toggle] = useState(false)
  useEffect(() => {
    let frame = 0
    const inspect = () => {
      frame = 0
      let i = 0
      sections.forEach(([id], j) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= 185) i = j
      })
      mark(i)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(inspect)
    }
    inspect()
    addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
    }
  }, [sections])
  return (
    <div className="reading-tools">
      <div className="reader-nav">
        <button aria-expanded={open} className="text" onClick={() => toggle(!open)}>
          <BookOpen />
          {sections[at][1]}
          <ChevronDown />
        </button>
        <div className="reader-buttons">
          <button
            aria-label="Decrease reading size"
            className="icon"
            disabled={s.readSize <= 16}
            onClick={() => prefs({ readSize: s.readSize - 1 })}
          >
            <Minus />
          </button>
          <span>Aa</span>
          <button
            aria-label="Increase reading size"
            className="icon"
            disabled={s.readSize >= 25}
            onClick={() => prefs({ readSize: s.readSize + 1 })}
          >
            <Plus />
          </button>
          <button
            className="icon"
            title="Focus reading"
            aria-label="Focus reading"
            aria-pressed={s.focusReading}
            onClick={() => prefs({ focusReading: !s.focusReading })}
          >
            {s.focusReading ? <ScanLine /> : <Scan />}
          </button>
        </div>
      </div>
      {open && (
        <div className="toc">
          {sections.map(([id, label], i) => (
            <button
              key={id}
              aria-current={at === i ? 'location' : undefined}
              onClick={() => {
                toggle(false)
                requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
              }}
            >
              {label}
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
      )}
      <div className="step-dashes">
        {sections.map(([id, label], i) => (
          <button
            title={label}
            aria-label={'Go to ' + label}
            key={id}
            className={i <= at ? 'seen' : ''}
            onClick={() => {
              toggle(false)
              requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
            }}
          />
        ))}
      </div>
    </div>
  )
}
