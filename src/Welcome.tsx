import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { prefs, saveIssue, useStudy } from './state'
import { Sky } from './Observatory'
import { cue } from './audio'
export default function Welcome() {
  const s = useStudy()
  const [name, write] = useState('')
  const begin = (value: string) => {
    prefs({ name: value.trim(), welcomed: true })
    cue('ready')
  }
  return (
    <div className="first-night">
      <header>
        <div className="brand">
          <img src="/mark.svg" alt="" />
          <span>
            Calc<span>OS</span>
          </span>
        </div>
        <span className="imprint">
          MTH 1205 <i /> Calculus II
        </span>
      </header>
      <div className="entry-layout">
        <section className="entry-copy">
          <h1>
            Welcome to <em>CalcOS.</em>
          </h1>
          <p>
            {s.attempts.length || s.opened.length
              ? 'Your lessons, notes and practice history are still here. Set a display name to continue.'
              : 'Explore Calculus II through interactive figures, worked examples and fresh practice problems.'}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (name.trim()) begin(name)
            }}
          >
            <label htmlFor="welcome-name">What should we call you?</label>
            <input
              autoComplete="given-name"
              id="welcome-name"
              maxLength={32}
              value={name}
              onChange={(e) => write(e.target.value)}
              placeholder="Your name or nickname"
            />
            <div className="actions">
              <button data-silent className="btn primary" disabled={!name.trim()}>
                Start studying <ArrowRight />
              </button>
              <button data-silent className="text" type="button" onClick={() => begin('')}>
                Continue as guest
              </button>
            </div>
          </form>
          <small>
            {saveIssue
              ? 'Browser storage is unavailable. Export a backup before leaving.'
              : 'Your progress stays in this browser unless you turn on sync. Change your name anytime in Settings.'}
          </small>
        </section>
        <figure className="welcome-figure">
          <Sky />
          <figcaption>
            <i /> Trefoil knot <span /> t ∈ [0, 2π]
          </figcaption>
        </figure>
      </div>
      <footer>
        <span>Calculus II</span>
        <span>PLM · FTC practice</span>
      </footer>
    </div>
  )
}
