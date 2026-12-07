/*
 * Lugu sound: Web Audio synthesis, no files (design-bible E). One AudioContext,
 * created and resumed only after a user gesture. Quiet by default, one switch
 * mutes it, the choice lives in localStorage. Sound never carries information
 * alone, and prefers-reduced-motion does not silence it (separate axis).
 */
import { ref, readonly } from 'vue'

export type SoundName =
  | 'tik'
  | 'muhur'
  | 'dogru'
  | 'yanlis-yumusak'
  | 'pop'
  | 'whoosh'
  | 'kutlama-kucuk'
  | 'kutlama-buyuk'
  | 'seri-pof'
  | 'piko'
  | 'lav-tik'
  | 'hover-basis'
  | 'horoz'
  | 'kart-cevir'
  | 'bolum-bitti'
  | 'test-bitti'

const KEY = 'lugu.sound.muted'
const MASTER = 0.5
/** Default is quiet: sfx channel below full, music off. */
const SFX_LEVEL = 0.6

function readMuted(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

const mutedRef = ref(readMuted())
export const soundMuted = readonly(mutedRef)

let ctx: AudioContext | undefined
let master: GainNode | undefined
let sfx: GainNode | undefined
/** Opt-in extras, off by default. */
const optional = { 'lav-tik': false, 'hover-basis': false }

export function setSoundMuted(m: boolean) {
  mutedRef.value = m
  try {
    localStorage.setItem(KEY, m ? '1' : '0')
  } catch {
    /* storage blocked: the switch still works for this visit */
  }
  if (master && ctx) master.gain.setTargetAtTime(m ? 0 : MASTER, ctx.currentTime, 0.01)
}

export function toggleSoundMuted() {
  setSoundMuted(!mutedRef.value)
}

export function enableOptionalSound(name: 'lav-tik' | 'hover-basis', on: boolean) {
  optional[name] = on
}

/** A real tap/key has happened: the only time an AudioContext may be opened. */
let unlocked = false
function userHasActed(): boolean {
  return unlocked || (typeof navigator !== 'undefined' && !!navigator.userActivation?.hasBeenActive)
}

function ensure(): AudioContext | undefined {
  if (ctx) return ctx
  if (typeof window === 'undefined' || !userHasActed()) return undefined
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return undefined
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = mutedRef.value ? 0 : MASTER
  sfx = ctx.createGain()
  sfx.gain.value = SFX_LEVEL
  sfx.connect(master)
  master.connect(ctx.destination)
  return ctx
}

/** Call from the first real tap/key; before that no AudioContext exists. */
let armed = false
export function armSound() {
  if (armed || typeof window === 'undefined') return
  armed = true
  const unlock = () => {
    unlocked = true
    const c = ensure()
    if (c?.state === 'suspended') void c.resume()
    for (const e of ['pointerdown', 'keydown', 'touchend'] as const) window.removeEventListener(e, unlock)
  }
  for (const e of ['pointerdown', 'keydown', 'touchend'] as const) window.addEventListener(e, unlock, { passive: true })
}

/** One envelope-shaped oscillator note; ends with an exponential ramp (no clicks). */
function tone(c: AudioContext, o: {
  type: OscillatorType
  f0: number
  f1?: number
  at: number
  dur: number
  gain: number
  filter?: { type: BiquadFilterType; freq: number }
  vibrato?: number
}) {
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = o.type
  osc.frequency.setValueAtTime(o.f0, o.at)
  if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, o.at + o.dur)
  g.gain.setValueAtTime(o.gain, o.at)
  g.gain.exponentialRampToValueAtTime(0.0001, o.at + o.dur)
  let node: AudioNode = osc
  if (o.filter) {
    const f = c.createBiquadFilter()
    f.type = o.filter.type
    f.frequency.value = o.filter.freq
    node.connect(f)
    node = f
  }
  node.connect(g)
  g.connect(sfx!)
  if (o.vibrato) {
    const lfo = c.createOscillator()
    const lg = c.createGain()
    lfo.frequency.value = o.vibrato
    lg.gain.value = 8
    lfo.connect(lg)
    lg.connect(osc.frequency)
    lfo.start(o.at)
    lfo.stop(o.at + o.dur + 0.02)
  }
  osc.start(o.at)
  osc.stop(o.at + o.dur + 0.02)
}

function noise(c: AudioContext, o: { at: number; dur: number; gain: number; filter: BiquadFilterType; f0: number; f1?: number }) {
  const len = Math.max(1, Math.floor(c.sampleRate * o.dur))
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = o.filter
  f.frequency.setValueAtTime(o.f0, o.at)
  if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, o.at + o.dur)
  const g = c.createGain()
  g.gain.setValueAtTime(o.gain, o.at)
  g.gain.exponentialRampToValueAtTime(0.0001, o.at + o.dur)
  src.connect(f)
  f.connect(g)
  g.connect(sfx!)
  src.start(o.at)
  src.stop(o.at + o.dur + 0.02)
}

const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 }

const RECIPES: Record<SoundName, (c: AudioContext, t: number) => void> = {
  tik: (c, t) => tone(c, { type: 'square', f0: 880, f1: 440, at: t, dur: 0.06, gain: 0.15 }),
  muhur: (c, t) => {
    tone(c, { type: 'sine', f0: 140, f1: 70, at: t, dur: 0.12, gain: 0.2 })
    noise(c, { at: t, dur: 0.04, gain: 0.2, filter: 'lowpass', f0: 1200 })
  },
  /* Correct answer: a quick bright "ding-ding!" with a sparkle on top. */
  dogru: (c, t) => {
    tone(c, { type: 'triangle', f0: NOTE.E5 * 2, at: t, dur: 0.09, gain: 0.11 })
    tone(c, { type: 'sine', f0: NOTE.E5, at: t, dur: 0.12, gain: 0.07 })
    tone(c, { type: 'triangle', f0: NOTE.C6 * 1.5, at: t + 0.08, dur: 0.22, gain: 0.1 })
    tone(c, { type: 'sine', f0: NOTE.G5, at: t + 0.08, dur: 0.25, gain: 0.07 })
    noise(c, { at: t + 0.1, dur: 0.18, gain: 0.025, filter: 'highpass', f0: 7000 })
  },
  'yanlis-yumusak': (c, t) => tone(c, { type: 'sine', f0: 330, f1: 262, at: t, dur: 0.2, gain: 0.1, filter: { type: 'lowpass', freq: 900 } }),
  pop: (c, t) => tone(c, { type: 'sine', f0: 600, f1: 1200, at: t, dur: 0.08, gain: 0.15 }),
  whoosh: (c, t) => noise(c, { at: t, dur: 0.2, gain: 0.1, filter: 'bandpass', f0: 400, f1: 2000 }),
  'kutlama-kucuk': (c, t) =>
    [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5, NOTE.A5].forEach((f, i) => tone(c, { type: 'triangle', f0: f, at: t + i * 0.06, dur: 0.06, gain: 0.12 })),
  'kutlama-buyuk': (c, t) => {
    ;[NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) => {
      tone(c, { type: 'sine', f0: f, at: t + i * 0.12, dur: 0.14, gain: 0.12 })
      tone(c, { type: 'triangle', f0: f, at: t + i * 0.12, dur: 0.14, gain: 0.08 })
    })
    noise(c, { at: t + 0.48, dur: 0.08, gain: 0.06, filter: 'highpass', f0: 6000 })
  },
  'seri-pof': (c, t) => tone(c, { type: 'sine', f0: 300, f1: 150, at: t, dur: 0.12, gain: 0.08, filter: { type: 'lowpass', freq: 600 } }),
  piko: (c, t) => tone(c, { type: 'sine', f0: 392, f1: 330, at: t, dur: 0.18, gain: 0.1, vibrato: 6 }),
  'lav-tik': (c, t) => tone(c, { type: 'square', f0: 220, at: t, dur: 0.03, gain: 0.05 }),
  'hover-basis': (c, t) => tone(c, { type: 'sine', f0: 1000, at: t, dur: 0.02, gain: 0.06 }),
  /* Word card flip: a soft paper "fwip" that rises. */
  'kart-cevir': (c, t) => {
    noise(c, { at: t, dur: 0.12, gain: 0.07, filter: 'bandpass', f0: 800, f1: 3200 })
    tone(c, { type: 'sine', f0: 500, f1: 900, at: t + 0.04, dur: 0.08, gain: 0.05 })
  },
  /* Section complete: a bouncy rising arpeggio that lands on a ringing bell. */
  'bolum-bitti': (c, t) => {
    ;[NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) => tone(c, { type: 'square', f0: f, at: t + i * 0.08, dur: 0.09, gain: 0.05, filter: { type: 'lowpass', freq: 3000 } }))
    tone(c, { type: 'sine', f0: NOTE.C6 * 2, at: t + 0.34, dur: 0.9, gain: 0.08 })
    tone(c, { type: 'sine', f0: NOTE.G5 * 2, at: t + 0.34, dur: 0.7, gain: 0.05 })
    noise(c, { at: t + 0.34, dur: 0.3, gain: 0.03, filter: 'highpass', f0: 8000 })
  },
  /* Test finished: a cartoon brass "ta-da-daaa!" with a cymbal. */
  'test-bitti': (c, t) => {
    const brass = (f: number, at: number, dur: number) => {
      tone(c, { type: 'sawtooth', f0: f, at, dur, gain: 0.07, filter: { type: 'lowpass', freq: 2200 }, vibrato: dur > 0.3 ? 5 : undefined })
      tone(c, { type: 'sawtooth', f0: f * 1.5, at, dur, gain: 0.035, filter: { type: 'lowpass', freq: 2200 } })
    }
    brass(NOTE.G5 / 2, t, 0.12)
    brass(NOTE.G5 / 2, t + 0.15, 0.12)
    brass(NOTE.C5, t + 0.3, 0.75)
    noise(c, { at: t + 0.3, dur: 0.6, gain: 0.05, filter: 'highpass', f0: 5000 })
    ;[NOTE.C6, NOTE.E5 * 2, NOTE.G5 * 2].forEach((f, i) => tone(c, { type: 'triangle', f0: f, at: t + 0.45 + i * 0.07, dur: 0.12, gain: 0.05 }))
  },
  /* Cartoon rooster "ü-ürü-üüü!" for the end of a break: four squawky syllables, the third long and wobbly. */
  horoz: (c, t) => {
    const crow = (f0: number, f1: number, at: number, dur: number, vibrato?: number) => {
      tone(c, { type: 'sawtooth', f0, f1, at, dur, gain: 0.09, filter: { type: 'bandpass', freq: 1400 }, vibrato })
      tone(c, { type: 'square', f0: f0 * 2, f1: f1 * 2, at, dur, gain: 0.025, filter: { type: 'lowpass', freq: 2600 }, vibrato })
    }
    crow(520, 700, t, 0.16)
    crow(640, 820, t + 0.2, 0.16)
    crow(760, 1050, t + 0.4, 0.22)
    crow(1050, 940, t + 0.6, 0.65, 9)
    crow(900, 520, t + 1.25, 0.3)
  },
}

/** Play one effect. No-op when muted, before the first gesture, or without Web Audio. */
export function playSound(name: SoundName) {
  if (mutedRef.value) return
  if (name in optional && !optional[name as keyof typeof optional]) return
  const c = ctx ?? ensure()
  if (!c || !sfx) return
  if (c.state === 'suspended') void c.resume()
  try {
    RECIPES[name](c, c.currentTime + 0.005)
  } catch {
    /* a failed sound is never an error for the learner */
  }
}
