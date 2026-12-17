"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONSULTATION_ANCHOR, USE_CASES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import MascotStage from "./fx/MascotStage";

export default function UseCaseExplorer() {
  const [activeKey, setActiveKey] = useState<string>(USE_CASES[1].key);
  const activeIndex = Math.max(
    0,
    USE_CASES.findIndex((u) => u.key === activeKey)
  );
  const active = USE_CASES[activeIndex] ?? USE_CASES[0];

  return (
    <section id="solutions" className="relative border-t border-emerald/12 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="03 / SOLUTIONS"
          title="Tell us what needs to change."
          copy="Pick the bottleneck that sounds most familiar — watch how we turn it into one calm, dependable system."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Playful conversational prompt stack */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {USE_CASES.map((useCase, i) => {
              const isActive = useCase.key === activeKey;
              return (
                <button
                  key={useCase.key}
                  type="button"
                  onClick={() => setActiveKey(useCase.key)}
                  data-cursor="PICK"
                  aria-pressed={isActive}
                  className="relative flex items-start gap-4 rounded-2xl px-5 py-4 text-left transition-colors focus-ring"
                >
                  {isActive && (
                    <motion.span
                      layoutId="solution-active-card"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                      className="absolute inset-0 rounded-2xl border border-emerald/45 raised-panel shadow-[0_12px_28px_rgba(21,24,32,0.07)]"
                    />
                  )}
                  <span
                    className={`relative z-10 mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[9px] transition-colors ${
                      isActive ? "bg-orange text-obsidian font-bold" : "bg-emerald/15 text-emerald"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`relative z-10 text-base leading-snug transition-colors md:text-[17px] ${
                      isActive ? "font-semibold text-ink" : "font-light text-ink/60 hover:text-ink/85"
                    }`}
                  >
                    &ldquo;{useCase.problem}&rdquo;
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: JTA Companion assembling the solution + live response card */}
          <div className="flex flex-col gap-6 rounded-3xl border border-emerald/20 raised-panel raised-panel-60 p-6 md:p-8 lg:col-span-7">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="mx-auto w-full max-w-[260px] sm:col-span-5 sm:max-w-none">
                <MascotStage pose="assemble" bubble={`Step 0${activeIndex + 1} · Assembling`} />
              </div>

              <div className="flex flex-col justify-between gap-6 sm:col-span-7">
                {/* Sliding problem -> JTA -> outcome micro-story strip */}
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="rounded-full border border-emerald/25 bg-surface px-2.5 py-1 text-ink/60">
                    Challenge
                  </span>
                  <motion.span
                    key={`arrow-${active.key}`}
                    initial={{ x: -6, opacity: 0.4 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-emerald"
                  >
                    →
                  </motion.span>
                  <span className="rounded-full bg-orange/15 px-2.5 py-1 text-orange">JTA Solution</span>
                </div>

                <div className="min-h-[126px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.key}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col gap-2.5"
                    >
                      <span className="mono-label text-[10px] text-emerald">HOW WE SOLVE IT</span>
                      <p className="text-base font-light leading-relaxed text-ink/90 md:text-lg">
                        {active.response}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div>
                  <MagneticButton href={CONSULTATION_ANCHOR} variant="primary" cursorLabel="BOOK">
                    {active.cta}
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
