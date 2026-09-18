"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONSULTATION_ANCHOR, USE_CASES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function UseCaseExplorer() {
  const [activeKey, setActiveKey] = useState<string>(USE_CASES[1].key);
  const active = USE_CASES.find((u) => u.key === activeKey) ?? USE_CASES[0];

  return (
    <section id="solutions" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-14">
        <SectionHeading eyebrow="03 / SOLUTIONS" title="Tell us what needs to change." />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 items-start">
          <div className="flex flex-col gap-2">
            {USE_CASES.map((useCase) => {
              const isActive = useCase.key === activeKey;
              return (
                <button
                  key={useCase.key}
                  onClick={() => setActiveKey(useCase.key)}
                  data-cursor="VIEW"
                  aria-pressed={isActive}
                  className={`text-left px-5 py-4 rounded-xl border transition-all duration-300 focus-ring flex items-center gap-4 ${
                    isActive
                      ? "border-emerald/50 raised-panel"
                      : "border-transparent hover:border-emerald/20 raised-panel-hover"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                      isActive ? "bg-orange" : "bg-emerald/40"
                    }`}
                  />
                  <span className={`text-base md:text-lg font-light ${isActive ? "text-ink" : "text-ink/60"}`}>
                    &ldquo;{useCase.problem}&rdquo;
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-emerald/15 raised-panel raised-panel-60 p-8 md:p-10 min-h-[280px] flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-4"
              >
                <span className="mono-label text-emerald">RESPONSE</span>
                <p className="text-lg md:text-xl font-light text-ink/90 leading-relaxed">{active.response}</p>
              </motion.div>
            </AnimatePresence>
            <div>
              <MagneticButton href={CONSULTATION_ANCHOR} variant="primary" cursorLabel="BOOK">
                {active.cta}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
