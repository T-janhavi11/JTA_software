"use client";

type CubeVariant = "emerald" | "ivory" | "obsidian" | "orange";

const PALETTE: Record<CubeVariant, { top: string; left: string; right: string; glow?: string }> = {
  emerald: { top: "#15ad93", left: "#008f78", right: "#006958" },
  ivory: { top: "#faf7f0", left: "#f4f0e7", right: "#dfd7c5" },
  obsidian: { top: "#2c3242", left: "#1c202b", right: "#11141c" },
  orange: { top: "#ff9b55", left: "#f47a2a", right: "#cc5c14", glow: "rgba(244,122,42,0.45)" },
};

/** Sculpted matte isometric 3D rounded ceramic cube — Sums Lab / Geode tactile motif. */
export default function KineticCube({
  variant = "emerald",
  size = 44,
  className = "",
  label,
}: {
  variant?: CubeVariant;
  size?: number;
  className?: string;
  label?: string;
}) {
  const c = PALETTE[variant];
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{
        width: size,
        height: size,
        filter: c.glow ? `drop-shadow(0 8px 18px ${c.glow})` : "drop-shadow(0 8px 14px rgba(21,24,32,0.14))",
      }}
      aria-hidden={!label}
      title={label}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" className="overflow-visible">
        {/* Top face */}
        <path
          d="M32 6 L56 19.5 Q57.5 20.4 56 21.3 L32 34.8 L8 21.3 Q6.5 20.4 8 19.5 Z"
          fill={c.top}
          stroke={c.top}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Left face */}
        <path
          d="M8 21.3 L32 34.8 L32 58 L8 44.5 Q7 43.8 7 42.5 L7 22.8 Q7 21.7 8 21.3 Z"
          fill={c.left}
          stroke={c.left}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Right face */}
        <path
          d="M56 21.3 L32 34.8 L32 58 L56 44.5 Q57 43.8 57 42.5 L57 22.8 Q57 21.7 56 21.3 Z"
          fill={c.right}
          stroke={c.right}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Soft specular edge highlight */}
        <path d="M12 20.5 L32 31.8 L52 20.5" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
