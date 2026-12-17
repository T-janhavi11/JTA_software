"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPECTRUM_STAGES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import KineticCube from "./fx/KineticCube";

const STAGE_BLOCKS = [
  { label: "Brand & Page", variant: "emerald" as const, x: 0, y: 12 },
  { label: "CMS & SEO", variant: "ivory" as const, x: -56, y: -6 },
  { label: "Portal & Auth", variant: "obsidian" as const, x: 56, y: -6 },
  { label: "Workflows", variant: "emerald" as const, x: -32, y: -48 },
  { label: "AI Intelligence", variant: "orange" as const, x: 32, y: -48 },
] as const;

export default function CapabilitySpectrum() {
  const [active, setActive] = useState(2);
  const stage = SPECTRUM_STAGES[active];
  const visibleCount = active + 1;

  return (
    <section id="spectrum" className="relative border-t border-emerald/12 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading
          eyebrow="01 / CAPABILITY RANGE"
          title="From a one-page launch to a connected AI system."
          copy="Not every business needs a complicated platform. We choose the level of technology that fits the problem — whether that means launching a focused static website or engineering software across AI, data and daily operations."
        />

        <div className="flex flex-col gap-8">
          {/* Tactile sliding stage rail */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-emerald/15 bg-surface-raised/65 p-2 sm:grid-cols-5">
            {SPECTRUM_STAGES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.key}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  data-cursor="BUILD"
                  aria-pressed={isActive}
                  className="relative flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-center transition-colors focus-ring"
                >
                  {isActive && (
                    <motion.span
                      layoutId="spectrum-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl border border-emerald/30 bg-surface shadow-[0_6px_18px_rgba(21,24,32,0.08)]"
                    />
                  )}
                  <span
                    className={`relative z-10 font-mono text-[10px] tracking-[0.16em] ${
                      isActive ? "text-orange" : "text-emerald/75"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`relative z-10 text-xs font-semibold leading-tight sm:text-[13px] ${
                      isActive ? "text-ink" : "text-ink/55 hover:text-ink/80"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive assembling blocks stage + stage description */}
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-emerald/20 raised-panel raised-panel-60 p-6 md:grid-cols-12 md:p-10">
            {/* Left: Interactive stacking & combining 3D cubes */}
            <div className="relative flex min-h-[210px] items-center justify-center rounded-2xl border border-emerald/15 bg-surface-raised/60 md:col-span-5">
              {/* Subtle glowing connection rings */}
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.25, 0.45, 0.25] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute h-36 w-36 rounded-full border border-dashed border-emerald/35"
              />

              <div className="relative flex h-40 w-44 items-center justify-center">
                <AnimatePresence>
                  {STAGE_BLOCKS.slice(0, visibleCount).map((block, idx) => {
                    const isTopOutcome = idx === visibleCount - 1;
                    return (
                      <motion.div
                        key={block.label}
                        initial={{ opacity: 0, y: block.y - 46, x: block.x, scale: 0.6 }}
                        animate={{
                          opacity: 1,
                          x: block.x,
                          y: [block.y, block.y - 5, block.y],
                          scale: isTopOutcome ? 1.1 : 1,
                        }}
                        exit={{ opacity: 0, y: block.y - 36, scale: 0.5 }}
                        transition={{
                          opacity: { duration: 0.28 },
                          scale: { type: "spring", stiffness: 280, damping: 18 },
                          x: { type: "spring", stiffness: 260, damping: 20 },
                          y: { duration: 3.2 + idx * 0.35, repeat: Infinity, ease: "easeInOut" },
                        }}
                        className="absolute flex flex-col items-center"
                        style={{ zIndex: idx + 1 }}
                      >
                        <KineticCube variant={isTopOutcome ? "orange" : block.variant} size={46} />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald">
                {visibleCount} {visibleCount === 1 ? "block" : "blocks"} combined
              </span>
            </div>

            {/* Right: Stage story & scale bar */}
            <div className="flex flex-col gap-5 md:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  Level 0{active + 1} · {stage.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                  Right-sized scope
                </span>
              </div>

              <div className="min-h-[84px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={stage.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="text-xl font-light leading-relaxed text-ink/90 md:text-2xl"
                  >
                    {stage.example}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Active module tags + sliding progress meter */}
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {STAGE_BLOCKS.slice(0, visibleCount).map((b, idx) => (
                    <motion.span
                      key={b.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        idx === visibleCount - 1
                          ? "border-orange/45 bg-orange/12 text-orange"
                          : "border-emerald/25 bg-surface text-ink/70"
                      }`}
                    >
                      + {b.label}
                    </motion.span>
                  ))}
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald/12">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-emerald to-orange"
                    animate={{ width: `${(visibleCount / SPECTRUM_STAGES.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
