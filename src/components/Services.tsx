"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Glyph from "./Glyph";

export default function Services() {
  const [openKey, setOpenKey] = useState<string | null>(SERVICES[0].key);

  return (
    <section id="services" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-14">
        <SectionHeading
          eyebrow="02 / SERVICES"
          title="What can we build for you?"
          copy="Start with a clear business need. We'll help determine the simplest effective way to design, build and launch it."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service) => {
            const isOpen = openKey === service.key;
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen ? "border-emerald/50 raised-panel" : "border-emerald/12 raised-panel raised-panel-40"
                }`}
              >
                <Glyph
                  type={service.glyph}
                  className={`absolute -right-3 -top-3 w-28 h-28 md:w-32 md:h-32 text-emerald transition-opacity duration-300 ${
                    isOpen ? "opacity-[0.12]" : "opacity-[0.06]"
                  }`}
                />

                <button
                  onClick={() => setOpenKey(isOpen ? null : service.key)}
                  data-cursor="OPEN"
                  className="relative w-full text-left px-6 py-7 md:px-8 md:py-8 flex flex-col gap-3 focus-ring"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center justify-between">
                    <span className="section-num text-sm">{service.number}</span>
                    <span
                      className={`font-mono text-xs text-emerald transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-ink">{service.title}</h3>
                  <p className="text-sm md:text-base font-light text-ink/60 leading-relaxed max-w-md">
                    {service.summary}
                  </p>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="relative overflow-hidden"
                    >
                      <ul className="px-6 md:px-8 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {service.capabilities.map((cap, i) => (
                          <motion.li
                            key={cap}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.04 * i, duration: 0.3 }}
                            className="flex items-start gap-2.5 text-sm text-ink/70 font-light"
                          >
                            <span className="mt-2 w-1 h-1 rounded-full bg-emerald shrink-0" />
                            {cap}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-lg md:text-xl font-light text-ink/80 border-t border-emerald/10 pt-12 max-w-3xl mx-auto"
        >
          Need a simple website? We&apos;ll launch it properly. Need AI connected to your operations? We can
          engineer that too.
        </motion.p>
      </div>
    </section>
  );
}
