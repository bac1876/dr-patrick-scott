import React from "react";

export interface OrbitRingsProps {
  /** Additional positioning or sizing classes */
  className?: string;
  /** Square SVG width & height in pixels (viewBox is 600x600) */
  size?: number;
  /** Stroke palette: 'light' for dark midnight surfaces, 'dark' for alabaster/ice-mist surfaces, 'gold' for warm accents */
  variant?: "light" | "dark" | "gold";
  /** Enable subtle slow CSS rotation (automatically paused under prefers-reduced-motion) */
  animate?: boolean;
  /** Overall opacity multiplier (0 to 1) */
  opacity?: number;
}

const STROKE_MAP: Record<
  NonNullable<OrbitRingsProps["variant"]>,
  { primary: string; secondary: string; node: string }
> = {
  light: {
    primary: "rgba(216, 206, 230, 0.24)",
    secondary: "rgba(255, 188, 125, 0.22)",
    node: "rgba(255, 188, 125, 0.65)",
  },
  dark: {
    primary: "rgba(24, 5, 43, 0.14)",
    secondary: "rgba(104, 88, 125, 0.2)",
    node: "rgba(104, 88, 125, 0.55)",
  },
  gold: {
    primary: "rgba(255, 188, 125, 0.34)",
    secondary: "rgba(255, 188, 125, 0.18)",
    node: "rgba(255, 188, 125, 0.85)",
  },
};

export function OrbitRings({
  className = "",
  size = 560,
  variant = "light",
  animate = true,
  opacity = 1,
}: OrbitRingsProps) {
  const palette = STROKE_MAP[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Static outer framing rings */}
      <circle
        cx="300"
        cy="300"
        r="282"
        stroke={palette.primary}
        strokeWidth="0.9"
      />
      <circle
        cx="300"
        cy="300"
        r="214"
        stroke={palette.primary}
        strokeWidth="0.85"
        strokeDasharray="3 7"
      />
      <circle
        cx="300"
        cy="300"
        r="142"
        stroke={palette.secondary}
        strokeWidth="0.9"
      />
      <circle
        cx="300"
        cy="300"
        r="74"
        stroke={palette.primary}
        strokeWidth="0.85"
      />

      {/* Slowly rotating tilted orbital ellipses echoing the ILS emblem */}
      <g className={animate ? "animate-orbit-slow" : undefined}>
        <ellipse
          cx="300"
          cy="300"
          rx="274"
          ry="116"
          transform="rotate(-24 300 300)"
          stroke={palette.secondary}
          strokeWidth="0.9"
        />
        <circle cx="550" cy="189" r="3" fill={palette.node} />
        <circle cx="50" cy="411" r="2.2" fill={palette.node} />
      </g>

      <g className={animate ? "animate-orbit-reverse" : undefined}>
        <ellipse
          cx="300"
          cy="300"
          rx="258"
          ry="104"
          transform="rotate(36 300 300)"
          stroke={palette.primary}
          strokeWidth="0.85"
        />
        <circle cx="300" cy="18" r="2.6" fill={palette.node} />
        <circle cx="300" cy="582" r="2.2" fill={palette.node} />
      </g>

      {/* Delicate center alignment point */}
      <circle cx="300" cy="300" r="3.5" fill={palette.node} />
      <circle
        cx="300"
        cy="300"
        r="18"
        stroke={palette.secondary}
        strokeWidth="0.75"
      />
    </svg>
  );
}
