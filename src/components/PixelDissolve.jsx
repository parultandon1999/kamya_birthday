import { useEffect, useRef } from 'react'

/**
 * Full-screen GPU-friendly pixel-by-pixel tile dissolve overlay.
 * mode:
 *  - 'fill': covers the screen pixel by pixel in blush white (#fff0f5)
 *  - 'clear': reveals what is underneath pixel by pixel
 */
export function PixelDissolve({ mode, duration = 1050, onComplete }) {
  const canvasRef = useRef(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = window.innerWidth
    const height = window.innerHeight
    canvas.width = Math.ceil(width * dpr)
    canvas.height = Math.ceil(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Crisp square tiles sized cleanly for mobile screens (~18-24px)
    const tileSize = Math.max(18, Math.round(Math.min(width, height) / 20))
    const cols = Math.ceil(width / tileSize)
    const rows = Math.ceil(height / tileSize)
    const total = cols * rows

    // Pre-shuffle indices once with Fisher-Yates for even organic dissolve
    const order = new Uint32Array(total)
    for (let i = 0; i < total; i += 1) order[i] = i
    for (let i = total - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = order[i]
      order[i] = order[j]
      order[j] = tmp
    }

    const fillColor = '#fff0f5'
    ctx.fillStyle = fillColor
    if (mode === 'clear') {
      ctx.fillRect(0, 0, width, height)
    } else {
      ctx.clearRect(0, 0, width, height)
    }

    let drawn = 0
    let rafId = 0
    const start = performance.now()

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const target = Math.floor(progress * total)

      while (drawn < target) {
        const idx = order[drawn]
        const col = idx % cols
        const row = (idx - col) / cols
        const x = col * tileSize
        const y = row * tileSize
        if (mode === 'fill') {
          ctx.fillRect(x, y, tileSize + 0.5, tileSize + 0.5)
        } else {
          ctx.clearRect(x, y, tileSize + 0.5, tileSize + 0.5)
        }
        drawn += 1
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        onCompleteRef.current?.()
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [mode, duration])

  return (
    <canvas
      ref={canvasRef}
      className="pixel-dissolve-canvas"
      aria-hidden="true"
    />
  )
}
