"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONSULTATION_ANCHOR, SERVICES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Glyph from "./Glyph";
import ServiceScene from "./fx/ServiceScenes";

export default function Services() {
  const [openKey, setOpenKey] = useState<string>(SERVICES[0].key);
  const active = SERVICES.find((s) => s.key === openKey) ?? SERVICES[0];

  return (
    <section id="services" className="relative border-t border-emerald/12 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="02 / SERVICES"
          title="What can we build for you?"
          copy="Start with a clear business need. We'll help determine the simplest effective way to design, build and launch it."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive spring-highlighted service chapters */}
          <ol className="flex flex-col gap-2.5 lg:col-span-6">
            {SERVICES.map((service) => {
              const isOpen = openKey === service.key;
              return (
                <li key={service.key} className="relative">
                  <div
                    className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isOpen
                        ? "border-emerald/40 raised-panel shadow-[0_14px_34px_rgba(21,24,32,0.06)]"
                        : "border-emerald/12 bg-surface-raised/35 hover:border-emerald/30"
                    }`}
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="service-active-bar"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-orange"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setOpenKey(service.key)}
                      onMouseEnter={() => setOpenKey(service.key)}
                      data-cursor="EXPLORE"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-ring md:px-6 md:py-5"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isOpen
                              ? "border-orange/35 bg-orange/12 text-orange"
                              : "border-emerald/20 bg-surface text-emerald"
                          }`}
                        >
                          <Glyph type={service.glyph} className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="section-num block text-[10px]">{service.number}</span>
                          <span
                            className={`text-base font-bold tracking-tight transition-colors md:text-lg ${
                              isOpen ? "text-ink" : "text-ink/75"
                            }`}
                          >
                            {service.title}
                          </span>
                        </div>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: "spring", stiffness: 280, damping: 22 }}
                        className={`font-mono text-lg leading-none ${isOpen ? "text-orange" : "text-emerald/60"}`}
                        aria-hidden
                      >
                        +
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="caps"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="grid grid-cols-1 gap-2 border-t border-emerald/10 px-6 pb-5 pt-4 sm:grid-cols-2">
                            {service.capabilities.map((cap, idx) => (
                              <motion.li
                                key={cap}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.25, delay: idx * 0.03 }}
                                className="flex items-start gap-2 text-xs font-light leading-relaxed text-ink/70 md:text-sm"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                                {cap}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Right: Sticky animated kinetic scene for the active service */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-5"
              >
                <ServiceScene serviceKey={active.key} />

                <div className="flex flex-col gap-3 rounded-2xl border border-emerald/15 raised-panel raised-panel-60 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-[11px] text-emerald">
                      {active.number} / {active.title}
                    </span>
                    <a
                      href={CONSULTATION_ANCHOR}
                      data-cursor="ASK"
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange transition-transform hover:translate-x-0.5 focus-ring"
                    >
                      Discuss this →
                    </a>
                  </div>
                  <p className="text-sm font-light leading-relaxed text-ink/75 md:text-base">{active.summary}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
