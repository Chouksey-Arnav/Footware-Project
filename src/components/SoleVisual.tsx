/**
 * Concept illustration: a sole seen from above senses an obstacle ahead, and
 * the motor on the left side pulses to steer the wearer around it. Exposed to
 * assistive tech as one image with a plain description, since for many of
 * the people this is for, the description is the illustration.
 */
export function SoleVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-[22rem]">
      <svg
        viewBox="0 0 400 540"
        role="img"
        aria-labelledby="sole-visual-title sole-visual-desc"
        className="h-auto w-full"
      >
        <title id="sole-visual-title">How Waysole guides a step</title>
        <desc id="sole-visual-desc">
          A shoe sole seen from above. A sensor at the toe detects an obstacle
          ahead and to the right. The motor on the left side of the sole pulses,
          and a dotted path curves to the left, around the obstacle.
        </desc>

        <defs>
          <radialGradient id="sole-glow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffd43b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffd43b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sole-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#232731" />
            <stop offset="100%" stopColor="#15181e" />
          </linearGradient>
        </defs>

        <ellipse cx="200" cy="300" rx="190" ry="230" fill="url(#sole-glow)" />

        {/* Obstacle, ahead and to the right */}
        <g>
          <rect
            x="232"
            y="44"
            width="64"
            height="44"
            rx="10"
            fill="#1a1d24"
            stroke="#ff9b8f"
            strokeWidth="2.5"
          />
          <path
            d="M252 66h24"
            stroke="#ff9b8f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Guidance path curving left around the obstacle */}
        <path
          d="M200 176C200 130 150 118 156 70 158 52 170 36 184 24"
          fill="none"
          stroke="#ffd43b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />

        {/* Sensing waves from the toe */}
        <g fill="none" stroke="#ffd43b" strokeWidth="3" strokeLinecap="round">
          <path d="M168 168a46 46 0 0 1 64 0" opacity="0.9" />
          <path
            d="M146 146a78 78 0 0 1 108 0"
            opacity="0.55"
          />
          <path
            className="motion-decor animate-wave"
            d="M124 124a110 110 0 0 1 152 0"
            opacity="0.35"
          />
        </g>

        {/* Sole */}
        <path
          d="M200 186c50 0 68 45 66 100-2 50-20 70-22 110-2 40 12 80-8 102-14 16-58 16-72 0-18-22-6-62-8-102-2-40-20-60-22-110-2-55 16-100 66-100Z"
          fill="url(#sole-fill)"
          stroke="#6b7483"
          strokeWidth="2"
        />
        {/* Tread lines */}
        <g stroke="#2e333d" strokeWidth="2" strokeLinecap="round">
          <path d="M162 250h76M158 280h84M160 310h80M166 340h68M170 430h60M168 460h64" />
        </g>

        {/* Sensor at the toe */}
        <circle cx="200" cy="204" r="8" fill="#ffd43b" />

        {/* Microcontroller in the midsole */}
        <rect
          x="182"
          y="364"
          width="36"
          height="26"
          rx="5"
          fill="#1a1d24"
          stroke="#aeb6c2"
          strokeWidth="1.8"
        />

        {/* Haptic motors: left active, right idle */}
        <circle
          className="motion-decor animate-ping-soft"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          cx="150"
          cy="296"
          r="9"
          fill="#ffd43b"
          opacity="0.5"
        />
        <circle cx="150" cy="296" r="9" fill="#ffd43b" />
        <circle
          cx="250"
          cy="296"
          r="9"
          fill="none"
          stroke="#8c95a3"
          strokeWidth="2.5"
        />
      </svg>

      <figcaption className="mt-4 grid grid-cols-3 gap-3 font-mono text-sm leading-snug text-subtle">
        <span>
          <span className="block text-signal" aria-hidden="true">
            ●
          </span>
          Toe sensor
        </span>
        <span>
          <span className="block text-muted" aria-hidden="true">
            ▢
          </span>
          Controller
        </span>
        <span>
          <span className="block text-signal" aria-hidden="true">
            ◉
          </span>
          Left motor pulses
        </span>
      </figcaption>
    </figure>
  );
}
