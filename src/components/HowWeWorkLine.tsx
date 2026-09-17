"use client";

import { useEffect, useRef, useState } from "react";
import { PROGRESS } from "@/lib/constants";

const NODE_X = 12;
const NODE_YS = [16, 56, 96, 136] as const;

export default function HowWeWorkLine() {
  const pulseRef = useRef<SVGCircleElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(prefersReduced);
  }, []);

  useEffect(() => {
    const pulse = pulseRef.current;
    const glow = glowRef.current;
    if (!pulse || !glow) return;

    pulse.setAttribute("cy", String(NODE_YS[0]));
    glow.setAttribute("cy", String(NODE_YS[0]));
    if (reducedMotion) return;

    const from = NODE_YS[0];
    const to = NODE_YS[NODE_YS.length - 1];
    const duration = 6800;
    const rest = 700;
    const ease = (t: number) => 1 - (1 - t) ** 3;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const cycle = (now - start) % (duration + rest);
      const t = cycle >= duration ? 1 : ease(cycle / duration);
      const y = from + (to - from) * t;
      pulse.setAttribute("cy", String(y));
      glow.setAttribute("cy", String(y));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  return (
    <div
      className="relative w-full max-w-[220px] h-[168px] mx-auto min-[900px]:mx-0"
      role="img"
      aria-label={`How we work: ${PROGRESS.steps.map((step) => step.label).join(", ")}`}
    >
      <svg viewBox="0 0 32 168" className="absolute left-0 top-0 h-full w-8 overflow-visible" aria-hidden="true">
        <line
          x1={NODE_X}
          y1={NODE_YS[0]}
          x2={NODE_X}
          y2={NODE_YS[NODE_YS.length - 1]}
          stroke="rgba(0, 143, 120, 0.4)"
          strokeWidth="1.5"
        />
        <circle ref={glowRef} cx={NODE_X} r="7" fill="rgba(244, 122, 42, 0.2)" />
        <circle ref={pulseRef} cx={NODE_X} r="3.5" fill="#F47A2A" />
        {NODE_YS.map((y) => (
          <circle key={y} cx={NODE_X} cy={y} r="5.5" fill="#ffffff" stroke="#008F78" strokeWidth="1.5" />
        ))}
      </svg>
      <ol className="relative h-full">
        {PROGRESS.steps.map((step, i) => (
          <li key={step.key} className="absolute left-8 leading-none" style={{ top: NODE_YS[i] - 6 }}>
            <span className="mono-label text-[11px] text-ink/75">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
