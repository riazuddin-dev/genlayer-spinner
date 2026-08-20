"use client";

interface GenLayerSpinnerProps {
  size?: number;
  className?: string;
}

export default function GenLayerSpinner({
  size = 64,
  className = "",
}: GenLayerSpinnerProps) {
  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative" }}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E37DF7" />
            <stop offset="50%" stopColor="#9B6AF6" />
            <stop offset="100%" stopColor="#110FFF" />
          </linearGradient>
        </defs>

        {/* Soft outer ring */}
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#gl-grad)"
          strokeWidth="1.2"
          opacity="0.18"
        />

        {/* Spinning arc */}
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#gl-grad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="45 130"
          style={{
            transformOrigin: "center",
            animation: "spin 1.6s linear infinite",
          }}
        />

        {/* Validator Nodes (pulse one by one) */}
        {[
          [32, 6],
          [54, 18],
          [54, 46],
          [32, 58],
          [10, 46],
          [10, 18],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill="#110FFF"
            style={{
              animation: `nodePulse 1.8s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}

        {/* Static GenLayer Mark (মাঝখানে স্থির) */}
        <g
          fill="#110FFF"
          transform="translate(32,32) scale(0.19) translate(-48.88,-45.965)"
        >
          <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35" />
          <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35" />
          <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78" />
        </g>
      </svg>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes nodePulse {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(0.85);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }
      `}</style>
    </div>
  );
}