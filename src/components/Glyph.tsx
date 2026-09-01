type GlyphType = "code" | "app" | "automation" | "ai" | "cloud";

export default function Glyph({ type, className = "" }: { type: GlyphType; className?: string }) {
  const common = "stroke-current fill-none";

  switch (type) {
    case "code":
      return (
        <span className={`font-mono font-bold ${className}`} aria-hidden>
          {"</>"}
        </span>
      );
    case "app":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <rect x="8" y="12" width="48" height="40" rx="3" strokeWidth="2" className={common} />
          <line x1="8" y1="22" x2="56" y2="22" strokeWidth="2" className={common} />
          <circle cx="15" cy="17" r="1.6" className="fill-current stroke-none" />
          <circle cx="21" cy="17" r="1.6" className="fill-current stroke-none" />
        </svg>
      );
    case "automation":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <path
            d="M48 24a16 16 0 1 0 3 9"
            strokeWidth="2"
            strokeLinecap="round"
            className={common}
          />
          <path d="M51 15v10h-10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={common} />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <circle cx="20" cy="20" r="3" className="fill-current stroke-none" />
          <circle cx="46" cy="22" r="3" className="fill-current stroke-none" />
          <circle cx="32" cy="46" r="3" className="fill-current stroke-none" />
          <path d="M20 20 46 22 32 46 20 20" strokeWidth="1.4" className={common} />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden>
          <path
            d="M20 42a10 10 0 0 1-1-19.9A12 12 0 0 1 42 18a9 9 0 0 1 3 17.9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={common}
          />
          <line x1="20" y1="42" x2="45" y2="42" strokeWidth="2" strokeLinecap="round" className={common} />
        </svg>
      );
    default:
      return null;
  }
}
