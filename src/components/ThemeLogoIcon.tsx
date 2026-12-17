import Image from "next/image";

/**
 * Smoothly crossfading official JTA Software icon mark for Nav & Footer.
 * Uses the official light and dark PNG crops — never redraws the mark.
 */
export default function ThemeLogoIcon({
  className = "h-6 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`relative inline-block aspect-[128/91] ${className}`}>
      <Image
        src="/jta-icon-128.png"
        alt="JTA Software"
        width={128}
        height={91}
        priority={priority}
        className="logo-theme-light h-full w-full object-contain"
      />
      <Image
        src="/jta-icon-on-dark-128.png"
        alt=""
        aria-hidden
        width={128}
        height={91}
        priority={priority}
        className="logo-theme-dark pointer-events-none absolute inset-0 h-full w-full object-contain"
      />
    </span>
  );
}
