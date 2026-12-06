import { useId } from "react";

interface SparkLogoProps {
  className?: string;
  /** "auto" adapts to light/dark theme; "light-on-dark" forces white letters on dark backgrounds */
  tone?: "auto" | "light-on-dark";
}

/**
 * Complete intact letter "P" matching "R" geometry (stem x: 50..62, bowl x: 50..98, y: 0..48).
 * Rendered cleanly above the lightning layer so SPARK is always unmistakably legible.
 */
const P_LETTER_PATH = `
  M 50,0 L 81,0
  C 92,0 98,5.5 98,14
  C 98,21.5 93,26.5 84,28
  L 62,28 L 62,48 L 50,48 Z
  M 62,8.8 L 62,19.5 L 78,19.5
  C 83,19.5 85.5,17.5 85.5,14.2
  C 85.5,10.8 83,8.8 78,8.8 Z
`;

/**
 * Integrated diagonal red lightning bolt framing the letter "P" with a clean 2.5-unit visual gap:
 * - Upper blade enters diagonally above P's crest (y = -19 to -2.5)
 * - Lower jagged strike emerges cleanly below P's bowl & right of stem (y = 30.5 to 73)
 */
const BOLT_TOP_PATH = "M 77,-19 L 98,-19 L 83,-2.5 L 67,-2.5 Z";
const BOLT_LOWER_PATH = `
  M 64.5,30.5
  L 92,30.5
  L 72,48
  L 81,48
  L 42,73
  L 55,50.5
  L 46,50.5
  Z
`;

function ElectricBoltDefs({ uid }: { uid: string }) {
  const boltGradId = `sparkBolt-${uid}`;
  const pulseGradId = `sparkPulse-${uid}`;
  const ambientGlowId = `sparkAmbient-${uid}`;
  const neonGlowId = `sparkNeon-${uid}`;
  const reflectGlowId = `sparkReflect-${uid}`;
  const arcGlowId = `sparkArcGlow-${uid}`;

  return (
    <defs>
      {/* Rich Electric Crimson-Red Bolt Gradient */}
      <linearGradient id={boltGradId} x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#FF5A2C" />
        <stop offset="42%" stopColor="#EF2B12" />
        <stop offset="100%" stopColor="#B80F06" />
      </linearGradient>

      {/* Traveling Hot Electric Pulse Gradient */}
      <linearGradient id={pulseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFD2C4" />
        <stop offset="45%" stopColor="#FF2E17" />
        <stop offset="100%" stopColor="#FF7745" />
      </linearGradient>

      {/* Layer 3: Wider Subtle Ambient Red Light */}
      <filter
        id={ambientGlowId}
        x="-65%"
        y="-65%"
        width="230%"
        height="230%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" />
      </filter>

      {/* Layer 2: Controlled Soft Crimson Neon Glow */}
      <filter
        id={neonGlowId}
        x="-45%"
        y="-45%"
        width="190%"
        height="190%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.1" result="crimsonNeon" />
        <feMerge>
          <feMergeNode in="crimsonNeon" />
          <feMergeNode in="crimsonNeon" />
        </feMerge>
      </filter>

      {/* Layer 5: Subtle Reflected Red Illumination Behind P */}
      <filter
        id={reflectGlowId}
        x="-40%"
        y="-40%"
        width="180%"
        height="180%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.6" />
      </filter>

      {/* Layer 4: Sharp Micro-Spark Glow */}
      <filter
        id={arcGlowId}
        x="-50%"
        y="-50%"
        width="200%"
        height="200%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="sparkBlur" />
        <feMerge>
          <feMergeNode in="sparkBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

function ElectricPReflection({ uid }: { uid: string }) {
  const reflectGlowId = `sparkReflect-${uid}`;
  return (
    <path
      d={P_LETTER_PATH}
      fill="none"
      stroke="#E11D0B"
      strokeWidth="2.8"
      filter={`url(#${reflectGlowId})`}
      className="spark-p-reflect"
    />
  );
}

function ElectricBoltLayers({ uid }: { uid: string }) {
  const boltGradId = `sparkBolt-${uid}`;
  const pulseGradId = `sparkPulse-${uid}`;
  const ambientGlowId = `sparkAmbient-${uid}`;
  const neonGlowId = `sparkNeon-${uid}`;
  const arcGlowId = `sparkArcGlow-${uid}`;

  return (
    <g>
      {/* Layer 3: Wider Subtle Ambient Red Light */}
      <g filter={`url(#${ambientGlowId})`} className="spark-bolt-aura" opacity="0.55">
        <path fill="#B91C1C" d={BOLT_TOP_PATH} />
        <path fill="#B91C1C" d={BOLT_LOWER_PATH} />
      </g>

      {/* Layer 2: Soft Crimson Neon Glow Surrounding Bolt */}
      <g filter={`url(#${neonGlowId})`} className="spark-bolt-aura">
        <path
          fill="#DC2626"
          stroke="#FF240D"
          strokeWidth="2.6"
          strokeLinejoin="miter"
          strokeMiterlimit="3"
          d={BOLT_TOP_PATH}
        />
        <path
          fill="#DC2626"
          stroke="#FF240D"
          strokeWidth="2.6"
          strokeLinejoin="miter"
          strokeMiterlimit="3"
          d={BOLT_LOWER_PATH}
        />
      </g>

      {/* Core Crimson-Red Lightning Bolt */}
      <path fill={`url(#${boltGradId})`} d={BOLT_TOP_PATH} />
      <path fill={`url(#${boltGradId})`} d={BOLT_LOWER_PATH} />

      {/* Layer 1: Sharp Illuminated Red Outline + Warm White-Hot Edge Highlight */}
      <g className="spark-bolt-outline">
        <path
          fill="none"
          stroke="#FF2E17"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="miter"
          strokeMiterlimit="3"
          d={BOLT_TOP_PATH}
        />
        <path
          fill="none"
          stroke="#FF2E17"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="miter"
          strokeMiterlimit="3"
          d={BOLT_LOWER_PATH}
        />
        {/* Thin white-hot / warm-red edge highlight along upper-left & tip ridges */}
        <path
          fill="none"
          stroke="#FFD2C4"
          strokeWidth="0.7"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          opacity="0.85"
          d="M 77,-19 L 98,-19 M 64.5,30.5 L 92,30.5 M 42,73 L 55,50.5"
        />
      </g>

      {/* Animated Traveling Electrical Pulse */}
      <path
        fill="none"
        stroke={`url(#${pulseGradId})`}
        strokeWidth="1.9"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="spark-bolt-pulse"
        d={`${BOLT_TOP_PATH} ${BOLT_LOWER_PATH}`}
      />

      {/* Layer 4: Tiny Electrical Sparks & Delicate Branching Discharges */}
      <g filter={`url(#${arcGlowId})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Upper-right crest discharge */}
        <g className="spark-arc-a">
          <path
            d="M 96,-19 L 103,-24 L 101,-18.5 L 108.5,-21"
            stroke="#FF4A2B"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 103,-24 L 107,-25"
            stroke="#FFD2C4"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="110" cy="-21.5" r="1" fill="#FFD2C4" />
        </g>

        {/* Right jag & lower-right edge micro-sparks */}
        <g className="spark-arc-b">
          <path
            d="M 91.5,31 L 98,28.5 L 96,33 L 102,31.5"
            stroke="#FF3B1F"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="103.5" cy="31.5" r="0.95" fill="#FF9B71" />
          <path
            d="M 65,58 L 71.5,61 L 69,56.5 L 75.5,59"
            stroke="#FF4A2B"
            strokeWidth="1.05"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Lower-left barb & sharp bottom tip spark */}
        <g className="spark-arc-c">
          <path
            d="M 48,54 L 41.5,57.5 L 44.5,60 L 38.5,63.5"
            stroke="#FF4A2B"
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 42.5,72.5 L 35.5,76 L 39.5,77"
            stroke="#FF2E17"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="34.5" cy="76.5" r="1.05" fill="#FFD2C4" />
        </g>
      </g>
    </g>
  );
}

export function SparkLogo({ className = "h-11 w-auto", tone = "auto" }: SparkLogoProps) {
  const uid = useId().replace(/:/g, "");
  const textClass =
    tone === "light-on-dark"
      ? "text-white"
      : "text-[#101010] dark:text-white";

  return (
    <svg
      viewBox="0 0 320 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`overflow-visible ${textClass} ${className}`}
    >
      <ElectricBoltDefs uid={uid} />
      <g transform="translate(26, 29) skewX(-13)">
        {/* Reflected Red Illumination Behind P (Layer 5) */}
        <ElectricPReflection uid={uid} />

        {/* Lightning Bolt Layer (Visually Separated Behind/Around P) */}
        <ElectricBoltLayers uid={uid} />

        {/* S */}
        <path
          fill="currentColor"
          d="
            M 40,13
            C 38,4 31,0 20,0
            C 7,0 0,5.5 0,14.5
            C 0,22.5 6,26.5 17,28.5
            L 24.5,30
            C 29,31 31,32.5 31,35
            C 31,38.5 26.5,40.5 19.5,40.5
            C 12.5,40.5 8,38.5 6,34.5
            L -2,39.5
            C 2,46 9.5,48.5 19.5,48.5
            C 33.5,48.5 42.5,42.5 42.5,33.5
            C 42.5,24.5 36,20.5 25,18.5
            L 17.5,17
            C 12.5,16 10.5,14.5 10.5,12
            C 10.5,9 14,7.2 20,7.2
            C 26,7.2 29.5,9.2 31.5,13
            Z"
        />

        {/* P — Intact White Letterform Layered Above Lightning Effect */}
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d={P_LETTER_PATH}
        />

        {/* A */}
        <path
          fill="currentColor"
          d="M 120,0 L 136,0 L 154,48 L 140.5,48 L 136.5,37 L 119,37 L 122.5,28.5 L 134,28.5 L 127.5,11 L 112.5,48 L 99.5,48 Z"
        />

        {/* R */}
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="
            M 161,0 L 192,0
            C 203,0 209,5.5 209,14
            C 209,21.5 204,26.5 195,28
            L 173,28 L 173,48 L 161,48 Z
            M 173,8.8 L 173,19.5 L 189,19.5 C 194,19.5 196.5,17.5 196.5,14.2 C 196.5,10.8 194,8.8 189,8.8 Z"
        />
        <path fill="currentColor" d="M 180,31 L 194,31 L 208,48 L 193.5,48 Z" />

        {/* K */}
        <path fill="currentColor" d="M 216,0 L 228,0 L 228,48 L 216,48 Z" />
        <path fill="currentColor" d="M 245.5,0 L 260.5,0 L 239,22.5 L 230.5,22.5 L 230.5,15 Z" />
        <path fill="currentColor" d="M 231.5,25.5 L 244,25.5 L 261,48 L 246,48 Z" />
      </g>
    </svg>
  );
}

export function SparkBoltMark({ className = "h-10 w-10" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 96 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`overflow-visible text-[#101010] dark:text-white ${className}`}
    >
      <ElectricBoltDefs uid={uid} />
      <g transform="translate(-24, 29) skewX(-13)">
        <ElectricPReflection uid={uid} />
        <ElectricBoltLayers uid={uid} />
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d={P_LETTER_PATH}
        />
      </g>
    </svg>
  );
}
