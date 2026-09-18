"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS, PROJECT_RANGE_DISCLAIMER, PROJECT_RANGES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-14">
        <SectionHeading eyebrow="03 / PROCESS" title="Clear from first conversation to launch." />

        <div className="relative">
          <div className="hidden md:block absolute top-[15px] left-[5%] right-[5%] h-px bg-emerald/15">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full bg-emerald"
            />
          </div>
          <div className="md:hidden absolute left-[15px] top-3 bottom-3 w-px bg-emerald/15" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-7 md:gap-5">
            {PROCESS_STEPS.map((step, i) => {
              const isLast = i === PROCESS_STEPS.length - 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.12 }}
                  className="flex md:flex-col items-start gap-3.5 md:gap-3 relative"
                >
                  <span
                    className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full shrink-0 border font-mono text-[10px]"
                    style={
                      isLast
                        ? { background: "#F47A2A", borderColor: "#F47A2A", color: "#151820", boxShadow: "0 0 12px rgba(244,122,42,0.6)" }
                        : { background: "#151820", borderColor: "#008F78", color: "#F4F0E7" }
                    }
                  >
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1 pt-0.5 md:pt-0">
                    <h3 className="text-base font-bold text-ink leading-tight">{step.title}</h3>
                    <span className="mono-label text-[10px] text-emerald">{step.duration}</span>
                    <p className="text-sm font-light text-ink/60 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div id="timelines" data-nav-section className="flex flex-col gap-5 border-t border-emerald/10 pt-10">
          <span className="mono-label text-ink/45 text-[11px]">Indicative project ranges</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PROJECT_RANGES.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex flex-col gap-1.5 rounded-lg border border-emerald/12 px-4 py-3.5"
              >
                <span className="text-sm font-semibold text-ink leading-snug">{item.label}</span>
                <span className="mono-label text-[10px] text-emerald">{item.range}</span>
              </motion.div>
            ))}
          </div>
          <p className="text-sm font-light text-ink/50 leading-relaxed max-w-3xl">{PROJECT_RANGE_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
