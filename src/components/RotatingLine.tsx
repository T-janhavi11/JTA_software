"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ROTATING_LINES } from "@/lib/constants";

export default function RotatingLine() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // One-time env detection on mount — SSR has no window to read this from.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % ROTATING_LINES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-6 flex items-center font-mono text-sm text-emerald overflow-hidden">
      {reducedMotion ? (
        <span>{ROTATING_LINES[index]}</span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {ROTATING_LINES[index]}
          </motion.span>
        </AnimatePresence>
      )}
    </div>
  );
}
