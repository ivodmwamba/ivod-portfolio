
import { useId } from "react";

function WaveBackground() {
  const gradientId = useId().replace(/:/g, "");

  const cyanGradient = `wave-cyan-${gradientId}`;
  const purpleGradient = `wave-purple-${gradientId}`;

  return (
    <svg
      className="wave-background pointer-events-none absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={cyanGradient}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#20C5C8" />
          <stop offset="50%" stopColor="#536DFE" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>

        <linearGradient
          id={purpleGradient}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#20C5C8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Main wave */}
      <path
        className="wave-main"
        d="M0 250 C200 100 350 400 600 230 S1000 100 1200 250 S1350 350 1440 180 V500 H0 Z"
        fill={`url(#${cyanGradient})`}
        opacity="0.12"
      />

      {/* Secondary wave */}
      <path
        className="wave-line"
        d="M0 330 C250 180 400 450 650 300 S1000 180 1200 320 S1350 400 1440 270"
        fill="none"
        stroke={`url(#${purpleGradient})`}
        strokeWidth="3"
        opacity="0.7"
      />

      {/* Bottom wave */}
      <path
        className="wave-line wave-line-secondary"
        d="M0 390 C220 280 400 480 650 370 S1050 260 1440 350"
        fill="none"
        stroke="#20C5C8"
        strokeWidth="1.5"
        opacity="0.45"
      />
    </svg>
  );
}

export default WaveBackground;
