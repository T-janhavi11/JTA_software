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

const LOGO_W = 1200;
const LOGO_H = 1049;
const LOGO_CORE = { x: 575, y: 434.5 };
const LOGO_OUTPUT = { x: 1168.7, y: 434.5 };
const LOGO_ORANGE_R = 19;
const LOGO_NODES = [
  { x: 46.5, y: 306.4, bendX: 400 },
  { x: 45.8, y: 368.8, bendX: 408 },
  { x: 45.8, y: 432.1, bendX: 432 },
  { x: 45.9, y: 493.4, bendX: 400 },
  { x: 45.8, y: 555.0, bendX: 394 },
] as const;

const SIGNAL_DUR = "7.6s";
const SIGNAL_PARTICLES = [
  { path: 0, delay: "0s" },
  { path: 1, delay: "1.4s" },
  { path: 2, delay: "2.7s" },
  { path: 3, delay: "4.1s" },
  { path: 4, delay: "5.5s" },
] as const;

function inputPath(nodeY: number) {
  const bendX = CORE_X - 90;
  return `M ${NODE_X} ${nodeY} L ${bendX} ${nodeY} L ${CORE_X} ${CORE_Y}`;
}

function logoSignalPath(node: (typeof LOGO_NODES)[number]) {
  const straight = Math.abs(node.y - LOGO_CORE.y) < 8;
  if (straight) {
    return `M ${node.x} ${node.y} L ${LOGO_OUTPUT.x} ${LOGO_OUTPUT.y}`;
  }
  return `M ${node.x} ${node.y} L ${node.bendX} ${node.y} L ${LOGO_CORE.x} ${LOGO_CORE.y} L ${LOGO_OUTPUT.x} ${LOGO_OUTPUT.y}`;
}

function LogoSignals({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const motionOn = active && !reducedMotion;

  return (
    <svg
      viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
      className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
      fill="none"
      aria-hidden="true"
    >
      {LOGO_NODES.map((node, i) => (
        <path key={i} id={`jta-logo-signal-${i}`} d={logoSignalPath(node)} fill="none" stroke="transparent" />
      ))}
      <circle
        cx={LOGO_OUTPUT.x}
        cy={LOGO_OUTPUT.y}
        r={LOGO_ORANGE_R + 8}
        fill="#F47A2A"
        opacity={reducedMotion ? 0.2 : 0.08}
      >
        {motionOn && (
          <animate
            attributeName="opacity"
            values="0.08;0.08;0.26;0.08"
            keyTimes="0;0.86;0.92;1"
            dur={SIGNAL_DUR}
            repeatCount="indefinite"
          />
        )}
      </circle>
      {motionOn &&
        SIGNAL_PARTICLES.map((particle) => (
          <circle key={particle.path} r={8} fill="#008F78" opacity={0.9}>
            <animateMotion dur={SIGNAL_DUR} begin={particle.delay} repeatCount="indefinite" rotate="0">
              <mpath href={`#jta-logo-signal-${particle.path}`} />
            </animateMotion>
          </circle>
        ))}
    </svg>
  );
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
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[min(56rem,92vw)] select-none"
      aria-hidden="true"
    >
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
        animate={{ opacity: logoShown ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-auto w-full overflow-visible" fill="none">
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

      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: logoShown ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div data-hero-logo className="relative h-full aspect-[1200/1049]">
          <Image
            src="/jta-logo.png"
            alt="JTA Software"
            width={1200}
            height={1049}
            priority
            className="logo-theme-light h-full w-auto max-w-none"
          />
          <Image
            src="/jta-logo-on-dark.png"
            alt=""
            width={1200}
            height={1049}
            priority
            className="logo-theme-dark absolute inset-0 h-full w-auto max-w-none"
          />
          <LogoSignals active={logoShown} reducedMotion={reducedMotion} />
        </div>
      </motion.div>
    </div>
  );
}
