let audioCtx = null

function getCtx() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function vibrate(pattern) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern)
    }
  } catch {
    // Ignore on browsers without vibration support
  }
}

export function playPop(muted = false) {
  vibrate(18)
  if (muted) return
  try {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(420, now)
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.08)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.14, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.13)
  } catch {
    // Ignore audio errors
  }
}

export function playBonk(muted = false) {
  vibrate([35, 25, 60])
  if (muted) return
  try {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(340, now)
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.16)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.21)

    // Tiny comedic slap click
    const slap = ctx.createOscillator()
    const sGain = ctx.createGain()
    slap.type = 'square'
    slap.frequency.setValueAtTime(190, now)
    slap.frequency.exponentialRampToValueAtTime(60, now + 0.045)
    sGain.gain.setValueAtTime(0.08, now)
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055)
    slap.connect(sGain)
    sGain.connect(ctx.destination)
    slap.start(now)
    slap.stop(now + 0.06)
  } catch {
    // Ignore audio errors
  }
}

export function playParty(muted = false) {
  vibrate([22, 30, 35])
  if (muted) return
  try {
    const ctx = getCtx()
    if (!ctx) return
    const notes = [523.25, 659.25, 783.99, 1046.5] // C5 E5 G5 C6
    const now = ctx.currentTime
    notes.forEach((freq, i) => {
      const start = now + i * 0.065
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.11, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.3)
    })
  } catch {
    // Ignore audio errors
  }
}

export function playSadFade(muted = false) {
  vibrate([45, 40, 45])
  if (muted) return
  try {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime
    const notes = [392.0, 349.23, 311.13] // G4 F4 Eb4
    notes.forEach((freq, i) => {
      const start = now + i * 0.16
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.linearRampToValueAtTime(0.09, start + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.38)
    })
  } catch {
    // Ignore audio errors
  }
}
