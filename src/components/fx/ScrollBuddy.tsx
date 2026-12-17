"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

const RING_R = 23;
const RING_C = 2 * Math.PI * RING_R;

/**
 * Consistent floating JTA companion medallion across ALL pages (docked above ThemeToggle).
 * Shows the real 3D JTA companion inside a live emerald scroll-progress ring — click to hop or glide to top.
 */
export default function ScrollBuddy() {
  const [reduced, setReduced] = useState(false);
  const [hopCount, setHopCount] = useState(0);
  const [scrolledDown, setScrolledDown] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 });
  const dashOffset = useTransform(smoothProgress, [0, 1], [RING_C, 0]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onScroll = () => setScrolledDown(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    setHopCount((c) => c + 1);
    if (scrolledDown) {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={scrolledDown ? "Back to top" : "JTA companion — Just Think Ahead"}
      data-cursor={scrolledDown ? "TOP" : "HI"}
      key={`buddy-${hopCount}`}
      animate={
        reduced
          ? undefined
          : hopCount > 0
            ? { y: [0, -10, 1, -3, 0], rotate: [0, -6, 4, 0] }
            : { y: [0, -3, 0] }
      }
      transition={
        hopCount > 0
          ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
          : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
      }
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      className="group fixed bottom-20 right-5 z-40 hidden h-[54px] w-[54px] items-center justify-center rounded-full border border-emerald/25 bg-surface/95 shadow-[0_10px_28px_rgba(21,24,32,0.14)] backdrop-blur-md transition-colors hover:border-orange/55 focus-ring sm:flex"
    >
      {/* Continuous scroll progress ring */}
      <svg viewBox="0 0 54 54" className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="27" cy="27" r={RING_R} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="2" />
        <motion.circle
          cx="27"
          cy="27"
          r={RING_R}
          fill="none"
          stroke="#008F78"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={RING_C}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>

      {/* Real 3D companion portrait avatar (day & night matched) */}
      <span className="relative h-10 w-10 overflow-hidden rounded-full">
        <Image
          src="/art/mascot-orb-light.jpg"
          alt=""
          aria-hidden
          fill
          sizes="40px"
          className="logo-theme-light scale-[1.22] object-cover object-top"
        />
        <Image
          src="/art/mascot-orb-dark.jpg"
          alt=""
          aria-hidden
          fill
          sizes="40px"
          className="logo-theme-dark scale-[1.22] object-cover object-top"
        />
      </span>

      {/* Tiny orange status dot */}
      <span className="pointer-events-none absolute -top-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-orange" />

      {/* Playful hover tooltip */}
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full border border-emerald/25 bg-surface px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink opacity-0 shadow-sm transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100">
        {scrolledDown ? "Back to top ↑" : "Just Think Ahead"}
      </span>
    </motion.button>
  );
}
