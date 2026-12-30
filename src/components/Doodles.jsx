export function YellowSparkle({ className = '', style }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 5C33.8 19.5 41.5 28.2 59 32C41.5 35.8 33.8 44.5 32 59C30.2 44.5 22.5 35.8 5 32C22.5 28.2 30.2 19.5 32 5Z"
        fill="#ffe663"
        stroke="#d68f15"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function DoubleSparkleTop({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 92 128"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="twinkle-a"
        d="M49 8C51.6 28.5 62.2 40.2 84 46C62.2 51.8 51.6 63.5 49 84C46.4 63.5 35.8 51.8 14 46C35.8 40.2 46.4 28.5 49 8Z"
        fill="#ffe45e"
        stroke="#d99416"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        className="twinkle-b"
        d="M27 89C28.1 97.6 32.8 102.6 42 105C32.8 107.4 28.1 112.4 27 121C25.9 112.4 21.2 107.4 12 105C21.2 102.6 25.9 97.6 27 89Z"
        fill="#ffe45e"
        stroke="#d99416"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoubleSparkleBottom({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 108"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="twinkle-a"
        d="M36 10C38.4 28.2 47.4 39.4 66 44C47.4 48.6 38.4 59.8 36 78C33.6 59.8 24.6 48.6 6 44C24.6 39.4 33.6 28.2 36 10Z"
        fill="#ffe45e"
        stroke="#d99416"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        className="twinkle-b"
        d="M72 60C73.2 69.2 78.2 74.8 88 77.5C78.2 80.2 73.2 85.8 72 95C70.8 85.8 65.8 80.2 56 77.5C65.8 74.8 70.8 69.2 72 60Z"
        fill="#ffe45e"
        stroke="#d99416"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HeroHeart({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 116 146"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 131C30 98 20 68 15 48C10 27 25 14 40 28C49 36 53 50 53 60C58 46 73 25 90 29C106 33 108 51 96 68C79 92 49 116 32 131Z"
        stroke="#ff2d8b"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M93 11L98 6"
        stroke="#ff2d8b"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M32 132C48 117 75 94 94 72"
        stroke="#ff62aa"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MiniHeart({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M34 69C23 56 8 41 11 23C14 10 29 9 37 22C38 24 39 27 40 28C46 14 61 12 63 25C65 40 49 55 34 69Z"
        stroke="#ff2d8b"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SwashUnderline({ className = '', variant = 'hero' }) {
  if (variant === 'sub') {
    return (
      <svg
        className={className}
        viewBox="0 0 380 62"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 38C105 22 252 10 370 14C275 17 156 32 82 52C146 39 218 29 292 25"
          stroke="#ff4c9c"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (variant === 'footer') {
    return (
      <svg
        className={className}
        viewBox="0 0 300 44"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 28C88 18 190 12 290 14C198 18 112 28 38 36"
          stroke="#ff55a3"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      className={className}
      viewBox="0 0 265 56"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 22C74 14 166 8 254 11C178 18 98 28 46 39C105 32 168 30 226 36C184 36 122 38 66 47"
        stroke="#ff4c9c"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CakeDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 132"
      fill="none"
      aria-hidden="true"
    >
      {/* Flames */}
      <path
        className="flame-a"
        d="M41 26C39 20 43 13 46 9C49 14 52 21 48 27C46 29 42 29 41 26Z"
        stroke="#6b1434"
        strokeWidth="3.5"
        fill="#ffe45e"
        strokeLinejoin="round"
      />
      <path
        className="flame-b"
        d="M66 21C64 15 68 8 71 4C74 9 77 16 73 22C71 24 67 24 66 21Z"
        stroke="#6b1434"
        strokeWidth="3.5"
        fill="#ffe45e"
        strokeLinejoin="round"
      />
      {/* Candles */}
      <rect
        x="40"
        y="30"
        width="10"
        height="22"
        rx="3"
        fill="#fff6f8"
        stroke="#6b1434"
        strokeWidth="3.8"
      />
      <rect
        x="65"
        y="25"
        width="10"
        height="24"
        rx="3"
        fill="#fff6f8"
        stroke="#6b1434"
        strokeWidth="3.8"
      />
      {/* Top tier */}
      <path
        d="M27 60C28 50 48 45 64 46C80 47 93 52 94 63L92 78C71 84 44 83 25 76L27 60Z"
        fill="#fff5f8"
        stroke="#6b1434"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M27 64C34 71 42 61 50 67C58 73 66 61 75 68C83 73 89 65 93 64"
        stroke="#6b1434"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom tier */}
      <path
        d="M14 86C16 76 37 72 62 73C90 74 111 79 113 92L111 114C86 123 39 122 14 111L14 86Z"
        fill="#fff5f8"
        stroke="#6b1434"
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <path
        d="M15 92C27 101 38 89 50 96C62 103 74 90 86 98C96 104 105 94 112 93"
        stroke="#6b1434"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 106L34 104M72 109L78 108M96 105L101 104"
        stroke="#ff62aa"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CrownDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 102"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 72L13 28L46 52L69 16L88 53L119 32L108 77C81 84 46 84 18 72Z"
        stroke="#ff55a3"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="rgba(255, 224, 238, 0.35)"
      />
      <path
        d="M22 65C47 75 79 75 109 67"
        stroke="#ff7bb8"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="24" r="5" fill="#ff55a3" />
      <circle cx="69" cy="12" r="5.5" fill="#ff55a3" />
      <circle cx="121" cy="28" r="5" fill="#ff55a3" />
      <circle cx="52" cy="60" r="3" fill="#ff55a3" />
      <circle cx="76" cy="60" r="3" fill="#ff55a3" />
      <path
        d="M15 84C42 93 80 94 111 85"
        stroke="#ff7bb8"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function HairBurstLines({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 92 92"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M52 14L72 34"
        stroke="#5a0f2a"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M19 36L49 52"
        stroke="#5a0f2a"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      <path
        d="M15 74L44 72"
        stroke="#5a0f2a"
        strokeWidth="9.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ButtonRays({ className = '', side = 'left' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 74 120"
      fill="none"
      aria-hidden="true"
      style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M44 18L60 32"
        stroke="#ff2d8b"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M12 52L54 64"
        stroke="#ff2d8b"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M18 101L55 92"
        stroke="#ff2d8b"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PointerCursor({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 108"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 11L73 51L47 59L61 88L45 96L31 67L12 84L15 11Z"
        fill="#ffffff"
        stroke="#5a0f2a"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function GiftDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 156 172"
      fill="none"
      aria-hidden="true"
    >
      {/* Bow loops */}
      <path
        d="M78 55C60 38 41 26 29 36C18 46 33 61 52 60"
        fill="#ffe8f1"
        stroke="#6b1434"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M78 55C96 34 114 22 126 33C137 44 120 58 101 59"
        fill="#ffe8f1"
        stroke="#6b1434"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M77 56L58 84M80 56L99 84"
        stroke="#6b1434"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Box body */}
      <rect
        x="24"
        y="80"
        width="108"
        height="76"
        rx="6"
        fill="#ffe6ef"
        stroke="#6b1434"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Vertical ribbon */}
      <rect
        x="67"
        y="80"
        width="22"
        height="76"
        fill="#ff8ec0"
        stroke="#6b1434"
        strokeWidth="4.5"
      />
      {/* Horizontal ribbon */}
      <rect
        x="24"
        y="107"
        width="108"
        height="18"
        fill="#ff8ec0"
        stroke="#6b1434"
        strokeWidth="4"
        opacity="0.72"
      />
      {/* Lid */}
      <rect
        x="16"
        y="59"
        width="124"
        height="25"
        rx="6"
        fill="#ffd6e6"
        stroke="#6b1434"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect
        x="66"
        y="59"
        width="24"
        height="25"
        fill="#ff72b1"
        stroke="#6b1434"
        strokeWidth="4.5"
      />
    </svg>
  )
}

export function SoftClouds({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 941 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M-20 120C28 76 110 88 134 150C170 144 210 176 210 226C256 205 310 224 330 270C390 250 456 278 480 326C545 268 640 264 700 296C750 256 850 248 960 288V360H-20V120Z"
        fill="#ffc4dc"
        opacity="0.7"
      />
      <path
        d="M-20 185C35 152 120 165 162 225C208 214 256 244 274 294C350 266 430 286 472 338C560 288 672 282 742 320C805 282 885 278 960 308V360H-20V185Z"
        fill="#ffb7d5"
        opacity="0.48"
      />
    </svg>
  )
}

/* ——— Angry / "No" Screen Doodles ——— */

export function AngerVein({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 112 108"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 44C36 42 44 33 42 18"
        stroke="#ff3d8f"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M66 14C64 29 72 39 88 38"
        stroke="#ff3d8f"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M94 64C78 62 70 72 74 88"
        stroke="#ff3d8f"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M46 92C48 76 38 66 22 70"
        stroke="#ff3d8f"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AngrySteamFace({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 176 168"
      fill="none"
      aria-hidden="true"
    >
      {/* Steam puff */}
      <path
        className="steam-puff"
        d="M114 44C122 36 121 20 133 14C144 8 158 14 159 27C160 37 151 46 140 46C132 46 124 44 114 44Z"
        stroke="#6b1434"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="#fff5f8"
      />
      {/* Head circle */}
      <circle
        cx="72"
        cy="98"
        r="52"
        stroke="#6b1434"
        strokeWidth="7.5"
        fill="rgba(255, 240, 246, 0.55)"
      />
      {/* Furrowed eyebrows */}
      <path
        d="M43 79L63 90"
        stroke="#6b1434"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M101 76L82 89"
        stroke="#6b1434"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx="53" cy="94" r="5" fill="#6b1434" />
      <circle cx="91" cy="93" r="5" fill="#6b1434" />
      {/* Grumpy frown */}
      <path
        d="M49 124C61 108 86 108 96 123"
        stroke="#6b1434"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StormScribble({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 184 184"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M28 52C64 12 138 14 146 50C154 88 86 112 46 92C12 74 22 36 62 32C112 28 148 56 132 90C118 118 76 126 60 106C46 88 68 62 102 68C136 74 142 110 118 134C102 150 82 146 78 132C74 116 96 106 122 118C144 128 154 150 146 168"
        stroke="#6b1434"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoubleExclaim({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 128 140"
      fill="none"
      aria-hidden="true"
    >
      {/* First exclamation */}
      <path
        d="M24 22L44 15L58 84L44 89L24 22Z"
        stroke="#6b1434"
        strokeWidth="7"
        strokeLinejoin="round"
        fill="rgba(255, 240, 246, 0.45)"
      />
      <circle
        cx="54"
        cy="112"
        r="11"
        stroke="#6b1434"
        strokeWidth="7"
        fill="rgba(255, 240, 246, 0.45)"
      />
      {/* Second exclamation */}
      <path
        d="M68 12L89 12L84 82L70 81L68 12Z"
        stroke="#6b1434"
        strokeWidth="7"
        strokeLinejoin="round"
        fill="rgba(255, 240, 246, 0.45)"
      />
      <circle
        cx="77"
        cy="106"
        r="11"
        stroke="#6b1434"
        strokeWidth="7"
        fill="rgba(255, 240, 246, 0.45)"
      />
    </svg>
  )
}

export function AngryBurstRight({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 40L44 14"
        stroke="#6b1434"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M42 64L84 44"
        stroke="#6b1434"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M36 92L92 98"
        stroke="#6b1434"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function DoublePinkLine({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 24C120 16 232 10 348 12"
        stroke="#ff4c9c"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M48 34C144 26 236 22 316 24"
        stroke="#ff8ec1"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ChappalSwingLines({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 96"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M52 12C34 26 22 46 18 70"
        stroke="#6b1434"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M72 26C56 40 44 58 40 80"
        stroke="#6b1434"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ChappalIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      {/* Flip-flop sole */}
      <path
        d="M19 10C28 5 41 11 45 23C48 33 45 45 38 52C31 59 19 57 15 48C11 39 10 15 19 10Z"
        fill="#f7c8d6"
        stroke="#6b1434"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Sole inner pattern line */}
      <path
        d="M22 15C29 12 37 16 40 25C42 33 40 42 34 48C29 53 21 51 18 45C15 38 15 19 22 15Z"
        fill="#fde5ec"
      />
      {/* Cute floral dot */}
      <circle cx="29" cy="40" r="3" fill="#ff7db5" />
      <circle cx="24" cy="43" r="2" fill="#ffa3cb" />
      <circle cx="34" cy="36" r="2" fill="#ffa3cb" />
      {/* V-strap */}
      <path
        d="M16 33C21 25 25 21 28 19C32 21 37 25 43 32"
        stroke="#d96b90"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 33C21 25 25 21 28 19C32 21 37 25 43 32"
        stroke="#6b1434"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="19" r="3" fill="#6b1434" />
    </svg>
  )
}
