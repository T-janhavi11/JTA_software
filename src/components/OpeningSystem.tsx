"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { INPUT_LINES } from "@/lib/constants";

const VIEW_W = 960;
const VIEW_H = 380;
const CORE_X = 470;
const CORE_Y = 190;
const NODE_X = 60;
const NODE_YS = [70, 130, 190, 250, 310];
const OUTPUT_X = 900;

function inputPath(nodeY: number) {
  const bendX = CORE_X - 90;
  return `M ${NODE_X} ${nodeY} L ${bendX} ${nodeY} L ${CORE_X} ${CORE_Y}`;
}

export default function OpeningSystem({ onSettled }: { onSettled?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"lines" | "core" | "output" | "glow" | "reveal">("lines");
  const [reducedMotion, setReducedMotion] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 16 });
  const springY = useSpring(my, { stiffness: 60, damping: 16 });
  const rotateY = useTransform(springX, [-1, 1], [-2.2, 2.2]);
  const rotateX = useTransform(springY, [-1, 1], [2, -2]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // One-time env detection on mount — the opening sequence can't be scheduled until we know this.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      setPhase("reveal");
      onSettled?.();
      return;
    }

    const t1 = setTimeout(() => setPhase("core"), 620);
    const t2 = setTimeout(() => setPhase("output"), 1000);
    const t3 = setTimeout(() => setPhase("glow"), 1380);
    const t4 = setTimeout(() => {
      setPhase("reveal");
      onSettled?.();
    }, 1750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mx.set(Math.max(-1, Math.min(1, nx)));
      my.set(Math.max(-1, Math.min(1, ny)));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reducedMotion]);

  const coreShown = phase === "core" || phase === "output" || phase === "glow" || phase === "reveal";
  const outputShown = phase === "output" || phase === "glow" || phase === "reveal";
  const glowShown = phase === "glow" || phase === "reveal";
  const logoShown = phase === "reveal";

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto select-none" aria-hidden="true">
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
        animate={{ opacity: logoShown ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="w-full h-auto overflow-visible"
          fill="none"
        >
          {/* input lines + nodes */}
          {INPUT_LINES.map((line, i) => {
            const nodeY = NODE_YS[i];
            const d = inputPath(nodeY);
            return (
              <g key={line.key}>
                <motion.path
                  d={d}
                  stroke="#008F78"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  cx={NODE_X}
                  cy={nodeY}
                  r={5}
                  fill="#008F78"
                  initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                />
                <motion.text
                  x={NODE_X}
                  y={nodeY - 14}
                  className="font-mono fill-ink"
                  fontSize={11}
                  letterSpacing="0.08em"
                  fillOpacity={0.45}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 0.45 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                >
                  {line.label.toUpperCase()}
                </motion.text>
              </g>
            );
          })}

          {/* processing core: abstract ring + reticle, inspired by the logo's convergence point */}
          <motion.circle
            cx={CORE_X}
            cy={CORE_Y}
            r={44}
            stroke="#008F78"
            strokeWidth={1.2}
            strokeDasharray="4 5"
            initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
            animate={coreShown ? { opacity: 0.55, rotate: 0, scale: 1 } : { opacity: 0, rotate: -30, scale: 0.8 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: `${CORE_X}px ${CORE_Y}px` }}
          />
          {[0, 90, 180, 270].map((deg) => (
            <motion.line
              key={deg}
              x1={CORE_X}
              y1={CORE_Y - 56}
              x2={CORE_X}
              y2={CORE_Y - 48}
              stroke="#008F78"
              strokeWidth={1.2}
              initial={{ opacity: 0 }}
              animate={{ opacity: coreShown ? 0.7 : 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              style={{ transformOrigin: `${CORE_X}px ${CORE_Y}px`, transform: `rotate(${deg}deg)` }}
            />
          ))}
          <motion.circle
            cx={CORE_X}
            cy={CORE_Y}
            r={4.5}
            fill="#F47A2A"
            initial={{ scale: 0 }}
            animate={{ scale: coreShown ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          />

          {/* thick output line */}
          <motion.line
            x1={CORE_X}
            y1={CORE_Y}
            x2={OUTPUT_X}
            y2={CORE_Y}
            stroke="#008F78"
            strokeWidth={3}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={outputShown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* orange output node with single glow pulse */}
          <motion.circle
            cx={OUTPUT_X}
            cy={CORE_Y}
            r={22}
            fill="#F47A2A"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={glowShown ? { opacity: [0, 0.35, 0], scale: [0.4, 1.8, 2.4] } : { opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
          <motion.circle
            cx={OUTPUT_X}
            cy={CORE_Y}
            r={7}
            fill="#F47A2A"
            initial={{ scale: 0 }}
            animate={{ scale: outputShown ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          />
        </svg>
      </motion.div>

      {/* official logo cross-fade */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: logoShown ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/jta-logo.png"
          alt="JTA Software"
          width={520}
          height={455}
          priority
          className="w-[58%] sm:w-[46%] md:w-[40%] h-auto"
        />
      </motion.div>
    </div>
  );
}
