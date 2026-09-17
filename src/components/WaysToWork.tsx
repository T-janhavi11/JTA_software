"use client";

import { motion } from "framer-motion";
import { BOOKING_URL, WAYS_TO_WORK } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function WaysToWork() {
  const bookingHref = BOOKING_URL.startsWith("#") ? `/${BOOKING_URL}` : BOOKING_URL;

  return (
    <section id="ways-to-work" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-14">
        <SectionHeading eyebrow="02 / WAYS TO WORK" title="Choose the engagement that fits." />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WAYS_TO_WORK.map((way, i) => (
            <motion.div
              key={way.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="flex flex-col gap-5 rounded-2xl border border-emerald/15 bg-surface-raised/40 p-7 hover:border-emerald/40 transition-colors"
            >
              <span className="section-num text-sm">0{i + 1}</span>
              <h3 className="text-xl font-bold text-ink">{way.title}</h3>
              <p className="text-sm font-light text-ink/60 leading-relaxed flex-1">{way.description}</p>
              <MagneticButton href={bookingHref} variant="ghost" cursorLabel="BOOK" className="!py-2.5 !px-5 !text-[11px] w-fit">
                Book a Consultation
              </MagneticButton>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-base md:text-lg font-light text-ink/70 max-w-2xl mx-auto"
        >
          Not sure which option fits? Tell us what you want to launch, fix or automate. We&apos;ll recommend the
          simplest sensible approach.
        </motion.p>
      </div>
    </section>
  );
}
