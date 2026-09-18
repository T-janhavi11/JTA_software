"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { isCalendlyUrl, openCalendly } from "@/lib/calendly";
import { hasFunctionalConsent, requestCalendlyConsent } from "@/lib/consent";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  cursorLabel?: string;
  className?: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export default function MagneticButton({
  href,
  children,
  variant = "primary",
  cursorLabel,
  className = "",
  external,
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });
  const isCalendly = isCalendlyUrl(href);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.28);
    y.set(relY * 0.4);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (!isCalendly) return;
    event.preventDefault();
    if (!hasFunctionalConsent()) {
      requestCalendlyConsent();
      return;
    }
    openCalendly(href);
  };

  const base =
    "focus-ring relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-mono text-[13px] tracking-[0.08em] uppercase transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-orange text-obsidian hover:bg-[#ff8b3d]"
      : "border border-emerald/50 text-ink hover:border-emerald hover:bg-emerald/10";

  const isAnchor = href.startsWith("#");

  const content = (
    <motion.span
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor={cursorLabel}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (isCalendly || external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-full focus-ring"
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  if (isAnchor) {
    return (
      <a href={href} className="inline-block rounded-full focus-ring" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className="inline-block rounded-full focus-ring" onClick={onClick}>
      {content}
    </Link>
  );
}
