"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-16">
        <SectionHeading eyebrow="07 / PROCESS" title="Clear from first conversation to launch." />

        <div className="relative">
          {/* connecting line — desktop */}
          <div className="hidden md:block absolute top-[19px] left-[6%] right-[6%] h-px bg-emerald/15">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-full bg-emerald"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const isLast = i === PROCESS_STEPS.length - 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.12 }}
                  className="flex md:flex-col items-start md:items-start gap-4 md:gap-5 relative"
                >
                  <span
                    className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full shrink-0 border font-mono text-xs"
                    style={
                      isLast
                        ? { background: "#F47A2A", borderColor: "#F47A2A", color: "#151820", boxShadow: "0 0 12px rgba(244,122,42,0.6)" }
                        : { background: "#151820", borderColor: "#008F78", color: "#F4F0E7" }
                    }
                  >
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1.5 pt-1.5 md:pt-0">
                    <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                    <p className="text-sm font-light text-ink/60 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
