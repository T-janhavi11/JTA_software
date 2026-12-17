"use client";

import { motion } from "framer-motion";
import { BOOKING_URL, PROGRESS } from "@/lib/constants";
import HowWeWorkLine from "./HowWeWorkLine";
import WaysToWork from "./WaysToWork";
import Process from "./Process";
import Experience from "./Experience";
import AnimatedLogoMark from "./fx/AnimatedLogoMark";
import MascotStage from "./fx/MascotStage";
import MagneticButton from "./MagneticButton";

export default function ProgressPage() {
  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-10 min-[900px]:grid min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(240px,0.75fr)] min-[900px]:items-center min-[900px]:gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-w-2xl flex-col gap-4 min-[900px]:max-w-none"
            >
              <AnimatedLogoMark className="w-[7rem] sm:w-[8rem]" />
              <span className="heading-accent" aria-hidden="true" />
              <span className="mono-label section-num">{PROGRESS.eyebrow}</span>
              <h1 className="text-3xl font-extrabold leading-[1.12] text-ink sm:text-4xl md:text-[2.65rem]">
                {PROGRESS.heading.map((part) => (
                  <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                    {part.text}
                  </span>
                ))}
              </h1>
              <p className="text-[15px] font-light leading-relaxed text-ink/70 md:text-base">{PROGRESS.intro}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <div className="w-56 sm:w-64">
                <MascotStage pose="assemble" bubble="Discover → Launch" />
              </div>
              <HowWeWorkLine />
            </motion.div>
          </div>
        </div>
      </section>

      <WaysToWork />
      <Process />
      <Experience />

      {/* Consistent companion closing CTA */}
      <section className="relative border-t border-emerald/12 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center md:px-8">
          <div className="flex flex-col gap-2">
            <span className="mono-label text-[11px] text-emerald">READY TO START?</span>
            <h2 className="text-2xl font-extrabold text-ink md:text-3xl">
              Let&apos;s map out the simplest effective build.
            </h2>
          </div>
          <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
            Book a Consultation
          </MagneticButton>
        </div>
      </section>
    </main>
  );
}
