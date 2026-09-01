"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BOOKING_URL } from "@/lib/constants";
import OpeningSystem from "./OpeningSystem";
import MagneticButton from "./MagneticButton";
import RotatingLine from "./RotatingLine";

const contentVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Hero() {
  const [settled, setSettled] = useState(false);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="grid-backdrop" />
      <div className="noise-veil" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <OpeningSystem onSettled={() => setSettled(true)} />

        <div className="mt-10 md:mt-14 flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          <motion.span
            custom={0}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="mono-label text-emerald"
          >
            AI / AUTOMATION / SOFTWARE
          </motion.span>

          <motion.h1
            custom={1}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.08] text-ink"
          >
            Simple when it should be.
            <br />
            <span className="hero-accent">Powerful when it needs to be.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="text-base md:text-lg font-light text-ink/65 max-w-2xl leading-relaxed"
          >
            From fast, polished websites to custom AI systems and business automation, JTA Software turns
            ideas and manual processes into technology that works.
          </motion.p>

          <motion.div custom={3} initial="hidden" animate={settled ? "visible" : "hidden"} variants={contentVariants}>
            <RotatingLine />
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          >
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
            <MagneticButton href="#services" variant="ghost" cursorLabel="VIEW">
              Explore What We Can Build
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
