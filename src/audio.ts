import { get, prefs } from './state'
let ctx: AudioContext | undefined, ambient: GainNode, feedback: GainNode, analyser: AnalyserNode
let current = -1,
  timer = 0
const active = new Set<OscillatorNode>()
const chords = [
  [146.83, 220, 329.63, 440],
  [164.81, 246.94, 369.99, 493.88],
  [130.81, 196, 293.66, 392],
  [110, 164.81, 246.94, 329.63],
]
export function unlock() {
  if (!window.AudioContext) return
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'playback' })
    ambient = ctx.createGain()
    feedback = ctx.createGain()
    analyser = ctx.createAnalyser()
    ambient.connect(analyser).connect(ctx.destination)
    feedback.connect(ctx.destination)
    changeSound()
  }
  if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
}
function note(freq: number, length: number, amp: number, music = false, delay = 0) {
  if (!ctx) return
  const osc = ctx.createOscillator(),
    gain = ctx.createGain()
  const t = ctx.currentTime + delay
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(amp, t + (music ? 1.65 : 0.014))
  gain.gain.exponentialRampToValueAtTime(0.00001, t + length)
  osc.connect(gain).connect(music ? ambient : feedback)
  if (music) active.add(osc)
  osc.onended = () => {
    active.delete(osc)
    osc.disconnect()
    gain.disconnect()
  }
  osc.start(t)
  osc.stop(t + length + 0.01)
}
function chord() {
  current = (current + 1) % chords.length
  const lite = matchMedia('(pointer:coarse)').matches
  chords[current].slice(0, lite ? 3 : 4).forEach((hz, i) => note(hz, 8, 0.035, true, i * 0.18))
  note(chords[current][2] * 2, 3, 0.012, true, 2.4)
}
export function changeSound() {
  if (!ctx) return
  const { music, effects, volume } = get().settings
  const playing = music && !document.hidden
  ambient.gain.setTargetAtTime(playing ? volume / 65 : 0, ctx.currentTime, 0.08)
  feedback.gain.setTargetAtTime(effects ? volume / 100 : 0, ctx.currentTime, 0.03)
  if (playing && !timer) {
    chord()
    timer = window.setInterval(chord, 5600)
  }
  if (!playing && timer) {
    clearInterval(timer)
    timer = 0
    for (const osc of active) osc.stop(ctx.currentTime + 0.4)
  }
}
export function chime(ok: boolean, combo: number) {
  if (!ctx || !get().settings.effects) return
  const notes = chords[Math.max(0, current)]
  if (ok) {
    const idx = Math.max(combo - 1, 0) % 4
    note(notes[idx] * 2, 0.48, 0.104)
    note(notes[(idx + 1) % 4] * (idx === 3 ? 4 : 2), 0.64, 0.065, false, 0.09)
  } else note(146.83, 0.28, 0.06)
}
export function toggleMusic() {
  unlock()
  prefs({ music: !get().settings.music })
  changeSound()
}
export function status() {
  if (!ctx) return null
  const arr = new Float32Array(analyser.fftSize)
  analyser.getFloatTimeDomainData(arr)
  return { rms: Math.sqrt(arr.reduce((a, b) => a + b * b, 0) / arr.length), voices: active.size, current }
}
document.addEventListener('visibilitychange', changeSound)
window.addEventListener('pointerdown', unlock, { capture: true })
window.addEventListener('keydown', unlock, { capture: true })
Object.assign(window, { calcAudioStatus: status })
