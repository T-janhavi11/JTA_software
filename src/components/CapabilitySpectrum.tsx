"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPECTRUM_STAGES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function CapabilitySpectrum() {
  const [active, setActive] = useState(2);
  const stage = SPECTRUM_STAGES[active];

  return (
    <section id="spectrum" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-14">
        <SectionHeading
          eyebrow="01 / CAPABILITY RANGE"
          title="From a one-page launch to a connected AI system."
          copy="Not every business needs a complicated platform. We choose the level of technology that fits the problem — whether that means launching a focused static website or engineering software across AI, data and daily operations."
        />

        <div className="flex flex-col gap-10">
          <div className="relative">
            <div className="absolute top-[9px] left-0 right-0 h-px bg-emerald/25" />
            <div className="flex justify-between relative">
              {SPECTRUM_STAGES.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.key}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    data-cursor="VIEW"
                    className="group flex flex-col items-center gap-4 focus-ring rounded-sm px-1"
                    aria-pressed={isActive}
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive ? "w-[18px] h-[18px] bg-orange" : "w-[10px] h-[10px] bg-emerald group-hover:bg-orange/70"
                      }`}
                      style={isActive ? { boxShadow: "0 0 10px rgba(244,122,42,0.7)" } : undefined}
                    />
                    <span
                      className={`mono-label text-[10px] sm:text-[11px] text-center leading-tight transition-colors ${
                        isActive ? "text-orange" : "text-ink/50 group-hover:text-ink/80"
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-h-[92px] flex items-center justify-center rounded-2xl border border-emerald/15 raised-panel raised-panel-60 px-6 py-8 md:px-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={stage.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg md:text-xl font-light text-ink/85 text-center max-w-2xl"
              >
                {stage.example}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
