interface LogoProps {
  className?: string;
}

// scripts/generate-brand-images.mjs の LOGO_VIEWBOX / LOGO_PATHS と同じ形を保つこと
const LOGO_VIEWBOX = "-2 3 224 34";
const LOGO_PATHS = [
  "M1 34V6l21 28V6",
  "M65.4 20a14.4 14.4 0 1 1-28.8 0a14.4 14.4 0 1 1 28.8 0",
  "M79 6l12 28.4L103 6",
  "M146.4 20a14.4 14.4 0 1 1-28.8 0a14.4 14.4 0 1 1 28.8 0",
  "M161 34V6h9.5a8 8 0 0 1 0 16H161M169.5 22L181 34",
  "M194 34L206 5.6 218 34M197.8 25h16.4",
];

/** NOVORAワードマーク（透過SVG）。色は currentColor。高さは className（h-*）で指定する。 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <svg
      role="img"
      aria-label="NOVORA"
      viewBox={LOGO_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeMiterlimit={12}
      className={`w-auto ${className}`}
    >
      {LOGO_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
