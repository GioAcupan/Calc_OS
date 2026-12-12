import { useState } from 'react'
import { AudioLines, Music2, SlidersHorizontal } from 'lucide-react'
import { changeSound, chime, textures, toggleMusic } from './audio'
import { useStudy, prefs } from './state'
import { Modal } from './ui'

export function Mixer() {
  const { settings: s } = useStudy()
  const patch = (obj: Partial<typeof s>) => {
    prefs(obj)
    changeSound()
  }
  return (
    <section className="mixer">
      <label className="switch">
        Ambient sound
        <input type="checkbox" checked={s.music} onChange={toggleMusic} />
      </label>
      <div className="sound-list">
        {textures.map((v, i) => (
          <button
            data-silent
            className={'sound-' + i}
            type="button"
            key={v.name}
            aria-pressed={s.texture === i}
            onClick={() => patch({ texture: i, music: true })}
          >
            <svg viewBox="0 0 72 40" width="66" aria-hidden="true" fill="none" stroke="currentColor">
              {Array.from({ length: 6 }, (_, j) => (
                <path
                  key={j}
                  opacity={0.4 + j * 0.1}
                  strokeWidth="1"
                  d={Array.from(
                    { length: 56 },
                    (_, k) =>
                      (k ? 'L' : 'M') +
                      (7 + k) +
                      ' ' +
                      (18 + (j - 2) * 3 + 6 * Math.sin(k * (i + 1) * 0.11 + j * 0.52)),
                  ).join(' ')}
                />
              ))}
            </svg>
            <span>
              <strong>{v.name}</strong>
              <small>{v.detail}</small>
            </span>
          </button>
        ))}
      </div>
      <label>
        Ambience · {s.volume}%
        <input
          type="range"
          min="0"
          max="100"
          value={s.volume}
          onChange={(e) => patch({ volume: +e.target.value })}
        />
      </label>
      <label className="switch">
        Chimes and interactions
        <input
          type="checkbox"
          checked={s.effects}
          onChange={(e) => {
            patch({ effects: e.target.checked })
            if (e.target.checked) chime(true, 1)
          }}
        />
      </label>
      <label>
        Effects · {s.fxVolume}%
        <input
          type="range"
          min="0"
          max="100"
          value={s.fxVolume}
          disabled={!s.effects}
          onChange={(e) => patch({ fxVolume: +e.target.value })}
          onPointerUp={() => chime(true, 1)}
          onKeyUp={() => chime(true, 1)}
        />
      </label>
    </section>
  )
}
export default function Sound() {
  const s = useStudy()
  const [open, show] = useState(false)
  return (
    <div className="sound-controls">
      <button
        className={'icon music ' + (s.settings.music ? 'running' : '')}
        aria-pressed={s.settings.music}
        aria-label="Toggle music"
        title="Toggle ambience (M)"
        onClick={toggleMusic}
      >
        {s.settings.music ? <AudioLines size={20} /> : <Music2 size={19} />}
      </button>
      <button
        className="icon mix-btn"
        aria-label="Sound mixer"
        title="Sound mixer"
        onClick={() => show(true)}
      >
        <SlidersHorizontal size={15} />
      </button>
      {open && (
        <Modal title="Sound mixer" close={() => show(false)}>
          <Mixer />
        </Modal>
      )}
    </div>
  )
}
