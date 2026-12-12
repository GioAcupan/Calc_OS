import { get, prefs } from './state'
export const textures = [
  { name: 'Blue hour', detail: 'Warm, drifting harmonics and a distant wash of air.' },
  { name: 'Far shore', detail: 'Slow swells, deep water and suspended glass tones.' },
  { name: 'Rain on glass', detail: 'Soft stereo rain with no pitched layer.' },
]
type Source = AudioBufferSourceNode | OscillatorNode
type Voice = { bus: GainNode; sources: Source[]; preset: number }
let ctx: AudioContext | undefined
let music: GainNode, fx: GainNode, room: ConvolverNode, meter: AnalyserNode, fxMeter: AnalyserNode
let air: AudioBuffer, voice: Voice | undefined
let lastFx = -1,
  played = 0

function stereo(c: AudioContext, seconds: number, impulse = false) {
  const buffer = c.createBuffer(2, Math.floor(seconds * c.sampleRate), c.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const a = buffer.getChannelData(ch)
    let low = 0
    for (let i = 0; i < a.length; i++) {
      const white = Math.random() * 2 - 1
      low += 0.32 * (white - low)
      a[i] = impulse ? low * (1 - i / a.length) ** 3 * Math.min(1, i / 620) : white
    }
  }
  return buffer
}
export function unlock() {
  if (!window.AudioContext) return
  if (!ctx) {
    try {
      const c = (ctx = new AudioContext({ latencyHint: 'interactive' }))
      music = c.createGain()
      fx = c.createGain()
      meter = c.createAnalyser()
      fxMeter = c.createAnalyser()
      meter.fftSize = 4096
      music.connect(meter).connect(c.destination)
      fx.connect(fxMeter).connect(c.destination)
      room = c.createConvolver()
      room.buffer = stereo(c, 2.75, true)
      const wet = c.createGain()
      wet.gain.value = 0.26
      room.connect(wet).connect(c.destination)
      fx.connect(room)
      music.connect(room)
      music.gain.value = 0
      fx.gain.value = 0
      changeSound()
    } catch {
      return
    }
  }
  if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
}
function layer(c: AudioContext, preset: number): Voice {
  const v: Voice = { bus: c.createGain(), sources: [], preset }
  const bus = v.bus
  bus.gain.value = 0
  bus.gain.setTargetAtTime(1, c.currentTime, 0.72)
  bus.connect(music)
  function run(s: Source) {
    v.sources.push(s)
    s.onended = () => s.disconnect()
    s.start()
  }
  function drift(dest: AudioParam, depth: number, period: number) {
    const osc = c.createOscillator(),
      amount = c.createGain()
    osc.frequency.value = 1 / period
    amount.gain.value = depth
    osc.connect(amount).connect(dest)
    run(osc)
  }
  // Independent slow envelopes, no sequencer, repeating chord or metrical pulse.
  const shore = preset === 1,
    rain = preset === 2
  if (!rain) {
    const root = shore ? 73.416 : 87.307
    const pitches = shore ? [1, 2, 3, 4.5, 6, 8, 10] : [1, 1.5, 2, 3, 3.75, 4.5, 6, 8, 9]
    const levels = [0.024, 0.021, 0.016, 0.013, 0.01, 0.008, 0.005, 0.003, 0.002]
    pitches.forEach((ratio, i) => {
      const osc = c.createOscillator(),
        vol = c.createGain(),
        pan = c.createStereoPanner()
      const level = levels[i]
      osc.frequency.value = root * ratio
      vol.gain.value = level
      pan.pan.value = i === 0 ? 0 : i % 2 ? -0.42 : 0.42
      osc.connect(vol).connect(pan).connect(bus)
      drift(vol.gain, (i < 2 ? 0.35 : 0.92) * level * (i % 2 ? -1 : 1), 18.7 + ((i * 17) % 53))
      drift(osc.detune, i < 3 ? 1.7 : 4.9, 11.9 + ((i * 7.31) % 23))
      drift(pan.pan, 0.21, 31 + i * 8.3)
      run(osc)
    })
  }
  if (!air) air = stereo(c, 7.17)
  const noise = (low: number, high: number, gain: number, period: number, amount: number, rate: number) => {
    const src = c.createBufferSource(),
      a = c.createBiquadFilter(),
      b = c.createBiquadFilter(),
      vol = c.createGain()
    src.buffer = air
    src.loop = true
    src.playbackRate.value = rate
    a.type = 'highpass'
    a.frequency.value = low
    a.Q.value = -5
    b.type = 'lowpass'
    b.frequency.value = high
    b.Q.value = -5
    vol.gain.value = gain
    src.connect(a).connect(b).connect(vol).connect(bus)
    drift(vol.gain, gain * amount, period)
    drift(b.frequency, 0.23 * high, period * 1.47)
    run(src)
  }
  if (rain) {
    noise(130, 1150, 0.34, 29, 0.16, 0.78)
    noise(950, 3950, 0.085, 19, 0.2, 1.2)
    noise(380, 620, 0.12, 39, 0.26, 1)
  } else if (shore) {
    noise(52, 470, 0.31, 10.7, 0.65, 0.84)
    noise(255, 1650, 0.088, 13.8, 0.67, 1.12)
  } else noise(180, 1200, 0.055, 22, 0.54, 0.94)
  return v
}
function retire(v: Voice, c: AudioContext) {
  v.bus.gain.setTargetAtTime(0, c.currentTime, 0.075)
  for (const s of v.sources) s.stop(c.currentTime + 0.43)
  window.setTimeout(() => v.bus.disconnect(), 510)
}
export function changeSound() {
  if (!ctx) return
  const { effects, volume, fxVolume, music: enabled, texture } = get().settings
  const play = enabled && !document.hidden && volume > 0
  const time = ctx.currentTime
  music.gain.setTargetAtTime(play ? volume / 92 : 0, time, 0.07)
  fx.gain.setTargetAtTime(effects ? fxVolume / 100 : 0, time, 0.012)
  if (voice && (!play || texture !== voice.preset)) {
    retire(voice, ctx)
    voice = undefined
  }
  if (play && !voice) voice = layer(ctx, texture)
}
export function toggleMusic() {
  unlock()
  prefs({ music: !get().settings.music })
  changeSound()
}
function bell(hz: number, length: number, peak: number, delay = 0) {
  if (!ctx) return
  const time = ctx.currentTime + 0.003 + delay
  for (const [ratio, amp, decay] of [
    [1, 1, 1],
    [2.006, 0.18, 0.53],
    [3.01, 0.049, 0.28],
  ]) {
    const o = ctx.createOscillator(),
      v = ctx.createGain()
    o.frequency.value = hz * ratio
    const dur = length * decay
    v.gain.setValueAtTime(0.00001, time)
    v.gain.linearRampToValueAtTime(peak * amp, time + 0.006)
    v.gain.exponentialRampToValueAtTime(0.00001, time + 0.012 + dur)
    o.connect(v).connect(fx)
    o.onended = () => {
      o.disconnect()
      v.disconnect()
    }
    o.start(time)
    o.stop(time + dur + 0.03)
  }
}
export function chime(ok: boolean, combo: number) {
  if (!ctx || !get().settings.effects) return
  played++
  lastFx = ctx.currentTime
  if (!ok) {
    bell(220, 0.23, 0.062)
    bell(164.81, 0.3, 0.036, 0.085)
    return
  }
  const base = [349.23, 392, 440, 523.25, 587.33][Math.max(0, combo - 1) % 5]
  bell(base, 0.64, 0.074)
  bell(base * 1.5, 0.85, 0.06, 0.105)
  if (combo > 0 && combo % 3 === 0) bell(base * 2, 1, 0.035, 0.205)
}
export function cue(event: 'leaf' | 'pin' | 'ready' | 'tap' | 'open') {
  if (!ctx || !get().settings.effects || ctx.currentTime - lastFx < 0.07) return
  lastFx = ctx.currentTime
  played++
  if (event === 'ready') {
    bell(349.23, 1.1, 0.06)
    bell(523.25, 1.2, 0.055, 0.19)
    bell(698.46, 1.3, 0.045, 0.4)
  } else if (event === 'pin') {
    bell(659.25, 0.32, 0.045)
    bell(987.77, 0.44, 0.035, 0.073)
  } else if (event === 'leaf') {
    bell(392, 0.15, 0.035)
    bell(523.25, 0.24, 0.036, 0.048)
  } else if (event === 'open') bell(493.88, 0.31, 0.044)
  else bell(587.33, 0.12, 0.031)
}
function interact(e: MouseEvent) {
  if (!(e.target instanceof Element)) return
  const b = e.target.closest('button,a,summary')
  if (!b || b.matches('[disabled],.music,[data-silent],.answer-box button,.keypad button')) return
  if (b.matches('[aria-label*="Bookmark"],.mark,.stage-mark,.stage-time,.save-experiment')) cue('pin')
  else if (b.matches('.nav-link,.link-row,.topic-row,.method-nav button,.week button,.option,.tabs button'))
    cue('leaf')
  else if (b.matches('.btn.primary,summary,.icon')) cue('open')
  else cue('tap')
}
export function status() {
  if (!ctx) return null
  const rms = (m: AnalyserNode) => {
    const a = new Float32Array(m.fftSize)
    m.getFloatTimeDomainData(a)
    return Math.sqrt(a.reduce((v, x) => v + x * x, 0) / a.length)
  }
  return {
    rms: rms(meter),
    fx: rms(fxMeter),
    voices: voice?.sources.length ?? 0,
    current: voice?.preset ?? -1,
    played,
  }
}
document.addEventListener('visibilitychange', changeSound)
window.addEventListener('pointerdown', unlock, { capture: true })
window.addEventListener('keydown', unlock, { capture: true })
window.addEventListener('click', interact)
Object.assign(window, { calcAudioStatus: status })
