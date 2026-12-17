"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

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

function logoSignalPath(node: (typeof LOGO_NODES)[number]) {
  const straight = Math.abs(node.y - LOGO_CORE.y) < 8;
  if (straight) return `M ${node.x} ${node.y} L ${LOGO_OUTPUT.x} ${LOGO_OUTPUT.y}`;
  return `M ${node.x} ${node.y} L ${node.bendX} ${node.y} L ${LOGO_CORE.x} ${LOGO_CORE.y} L ${LOGO_OUTPUT.x} ${LOGO_OUTPUT.y}`;
}

const STREAM_BEADS = [
  { path: 0, delay: "0s", dur: "4.8s" },
  { path: 1, delay: "0.95s", dur: "4.8s" },
  { path: 2, delay: "1.9s", dur: "4.8s" },
  { path: 3, delay: "2.85s", dur: "4.8s" },
  { path: 4, delay: "3.8s", dur: "4.8s" },
] as const;

/**
 * Animated interactive stage for the official JTA Software logo PNG.
 * Uses silky-smooth CSS opacity crossfade between day and night marks,
 * delicate pinpoint emerald signals along the real logo paths, and click-to-burst pulses.
 */
export default function AnimatedLogoMark({
  onSettled,
  className = "",
}: {
  onSettled?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [burstId, setBurstId] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-6, 6]);
  const rotateX = useTransform(sy, [-1, 1], [5, -5]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(prefersReduced);
    onSettled?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)));
    my.set(Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)));
  };

  const triggerBurst = () => {
    if (reduced) return;
    setBurstId((n) => n + 1);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={triggerBurst}
      role="button"
      tabIndex={0}
      aria-label="JTA Software animated logo — click to pulse signals"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerBurst();
        }
      }}
      data-cursor="PULSE"
      className={`relative aspect-[1200/1049] select-none outline-none focus-ring ${className}`}
    >
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 800 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
        className="relative h-full w-full"
      >
        {/* Official JTA logo PNGs with silky day/night crossfade */}
        <Image
          src="/jta-logo.png"
          alt="JTA Software"
          width={1200}
          height={1049}
          priority
          className="logo-theme-light h-full w-full object-contain"
        />
        <Image
          src="/jta-logo-on-dark.png"
          alt=""
          aria-hidden
          width={1200}
          height={1049}
          priority
          className="logo-theme-dark pointer-events-none absolute inset-0 h-full w-full object-contain"
        />

        {/* Delicate pinpoint traveling emerald pulses + breathing orange outcome ring */}
        <svg
          viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {LOGO_NODES.map((node, i) => (
            <path key={i} id={`jta-live-sig-${i}`} d={logoSignalPath(node)} fill="none" stroke="transparent" />
          ))}

          {/* Soft breathing orange outcome ring */}
          <circle cx={LOGO_OUTPUT.x} cy={LOGO_OUTPUT.y} r={LOGO_ORANGE_R + 12} fill="#F47A2A" opacity={0.14}>
            {!reduced && (
              <>
                <animate
                  attributeName="r"
                  values={`${LOGO_ORANGE_R + 8};${LOGO_ORANGE_R + 30};${LOGO_ORANGE_R + 8}`}
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate attributeName="opacity" values="0.22;0.04;0.22" dur="3.2s" repeatCount="indefinite" />
              </>
            )}
          </circle>

          {/* Subtle traveling beads riding dead-center along the 5 official lines */}
          {!reduced &&
            STREAM_BEADS.map((b) => (
              <circle key={b.path} r={7.5} fill="#008F78" opacity={0.9}>
                <animateMotion dur={b.dur} begin={b.delay} repeatCount="indefinite" rotate="0">
                  <mpath href={`#jta-live-sig-${b.path}`} />
                </animateMotion>
              </circle>
            ))}

          {/* Click-triggered synchronized 5-track orange spark burst */}
          <AnimatePresence>
            {burstId > 0 && !reduced && (
              <g key={burstId}>
                {LOGO_NODES.map((_, i) => (
                  <circle key={i} r={10} fill="#F47A2A">
                    <animateMotion dur="0.85s" repeatCount="1" fill="freeze">
                      <mpath href={`#jta-live-sig-${i}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.82;1" dur="0.85s" fill="freeze" />
                  </circle>
                ))}
                <motion.circle
                  cx={LOGO_OUTPUT.x}
                  cy={LOGO_OUTPUT.y}
                  r={LOGO_ORANGE_R + 12}
                  stroke="#F47A2A"
                  strokeWidth={6}
                  fill="none"
                  initial={{ scale: 0.6, opacity: 0.9 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.62, ease: "easeOut" }}
                  style={{ transformOrigin: `${LOGO_OUTPUT.x}px ${LOGO_OUTPUT.y}px` }}
                />
              </g>
            )}
          </AnimatePresence>
        </svg>
      </motion.div>
    </div>
  );
}
