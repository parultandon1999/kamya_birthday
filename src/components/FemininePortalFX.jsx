const HEART_PATH =
  'M0 -6 C0 -14, 15 -14, 15 -4 C15 4, 5 11, 0 16 C-5 11, -15 4, -15 -4 C-15 -14, 0 -14, 0 -6 Z'

// Deterministic swirl of hearts, rose petals, and gold sparkles blooming from center
const BURST_ITEMS = Array.from({ length: 22 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 22 + (i % 2 === 0 ? 0.08 : -0.06)
  const dist = 34 + (i % 4) * 14
  const types = ['heart', 'petal', 'sparkle', 'petal']
  const colors = ['#ff2d8b', '#ffb3d3', '#ffe47a', '#ff70b3', '#ffd6e8', '#ffffff']
  return {
    id: i,
    type: types[i % types.length],
    color: colors[i % colors.length],
    dx: `${(Math.cos(angle) * dist).toFixed(1)}vmax`,
    dy: `${(Math.sin(angle) * dist - 6).toFixed(1)}vmax`,
    rot: `${(i * 47) % 360 - 180}deg`,
    scale: (0.75 + (i % 3) * 0.28).toFixed(2),
    delay: `${(i % 5) * 0.04}s`,
  }
})

// Delicate falling petals drifting gently over the edges of the video
const DRIFT_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.4 + 3) % 94}%`,
  delay: `${(i * 0.14).toFixed(2)}s`,
  dur: `${(2.4 + (i % 4) * 0.45).toFixed(2)}s`,
  drift: `${i % 2 === 0 ? 18 : -18}px`,
  color: ['#ffc2dc', '#ff99c7', '#ffe2ef', '#ffb3d6'][i % 4],
  size: `${11 + (i % 3) * 4}px`,
}))

function BurstGlyph({ type, color }) {
  if (type === 'heart') {
    return (
      <svg viewBox="-18 -18 36 36" fill={color} aria-hidden="true">
        <path d={HEART_PATH} />
      </svg>
    )
  }
  if (type === 'sparkle') {
    return (
      <svg viewBox="0 0 32 32" fill={color} aria-hidden="true">
        <path d="M16 1C17.4 10 22 14.6 31 16C22 17.4 17.4 22 16 31C14.6 22 10 17.4 1 16C10 14.6 14.6 10 16 1Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 28 36" fill={color} aria-hidden="true">
      <path d="M14 2C22 8 26 19 20 29C16 34 12 34 8 29C2 19 6 8 14 2Z" />
    </svg>
  )
}

/**
 * Pure GPU-composited ultra-feminine heart portal curtain.
 * Opens smoothly from the center button revealing the full-screen video inside a glowing heart!
 */
export function HeartPortalCurtain() {
  return (
    <div className="heart-portal-curtain" aria-hidden="true">
      <svg
        className="heart-portal-svg"
        viewBox="-50 -50 100 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="portalGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4d9f" />
            <stop offset="50%" stopColor="#fff0f6" />
            <stop offset="100%" stopColor="#ffd966" />
          </linearGradient>
          <filter id="heartBloomGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Blush pink silk veil with a cutout heart in the center */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          fill="#ffdbe9"
          d={`M-2000 -2000 H2000 V2000 H-2000 Z ${HEART_PATH}`}
        />

        {/* Soft outer rose halo outline */}
        <path
          d={HEART_PATH}
          fill="none"
          stroke="url(#portalGlowGrad)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="url(#heartBloomGlow)"
        />
        {/* Crisp white lace-like inner heart rim */}
        <path
          d={HEART_PATH}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.15"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.95"
        />
      </svg>
    </div>
  )
}

/**
 * Swirling fountain of blush hearts, rose petals & golden sparkles.
 */
export function FeminineSparkleBurst() {
  return (
    <div className="feminine-burst-layer" aria-hidden="true">
      {BURST_ITEMS.map((item) => (
        <span
          key={item.id}
          className={`fem-burst-piece fem-${item.type}`}
          style={{
            '--dx': item.dx,
            '--dy': item.dy,
            '--rot': item.rot,
            '--sc': item.scale,
            animationDelay: item.delay,
          }}
        >
          <BurstGlyph type={item.type} color={item.color} />
        </span>
      ))}
    </div>
  )
}

/**
 * Soft drifting rose petals around the screen edges during video opening/closing.
 */
export function RosePetalShower() {
  return (
    <div className="rose-petal-layer" aria-hidden="true">
      {DRIFT_PETALS.map((p) => (
        <span
          key={p.id}
          className="rose-petal-item"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--drift': p.drift,
            animationDelay: p.delay,
            animationDuration: p.dur,
          }}
        >
          <BurstGlyph type="petal" color={p.color} />
        </span>
      ))}
    </div>
  )
}
