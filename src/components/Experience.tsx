"use client";

import { motion } from "framer-motion";

const BADGES = ["Porsche Engineering — Internship & Thesis", "Microsoft Certified: Azure Data Scientist Associate"];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-24 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl flex flex-col gap-6"
        >
          <span className="heading-accent" aria-hidden="true" />
          <span className="mono-label section-num">08 / EXPERIENCE BEHIND JTA</span>
          <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">
            JTA brings together experience across software engineering, applied AI, data science, computer vision
            and production systems. The experience behind the company includes internship and thesis work at
            Porsche Engineering and the Microsoft Certified: Azure Data Scientist Associate credential.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {BADGES.map((badge) => (
              <span
                key={badge}
                className="mono-label text-[10px] text-ink/60 border border-emerald/20 rounded-full px-4 py-2"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
