"use client";

import { motion } from "framer-motion";
import { PROGRESS } from "@/lib/constants";
import HowWeWorkLine from "./HowWeWorkLine";
import WaysToWork from "./WaysToWork";
import Process from "./Process";
import Experience from "./Experience";

export default function ProgressPage() {
  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-12 md:pt-32 md:pb-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-10 min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(220px,0.7fr)] min-[900px]:items-center min-[900px]:gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4 max-w-2xl min-[900px]:max-w-none"
            >
              <span className="heading-accent" aria-hidden="true" />
              <span className="mono-label section-num">{PROGRESS.eyebrow}</span>
              <h1 className="text-3xl sm:text-4xl md:text-[2.55rem] font-extrabold leading-[1.12] text-ink">
                {PROGRESS.heading.map((part) => (
                  <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                    {part.text}
                  </span>
                ))}
              </h1>
              <p className="text-[15px] md:text-base font-light text-ink/70 leading-relaxed">{PROGRESS.intro}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <HowWeWorkLine />
            </motion.div>
          </div>
        </div>
      </section>

      <WaysToWork />
      <Process />
      <Experience />
    </main>
  );
}
