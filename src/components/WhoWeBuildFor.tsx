"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { INDUSTRIES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import KineticCube from "./fx/KineticCube";

const CUBE_CYCLE = ["emerald", "orange", "ivory", "obsidian", "emerald"] as const;

export default function WhoWeBuildFor() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Gentle scroll-linked opposing horizontal glide (Premotio / Meraia feel)
  const rowOneX = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], [22, -18]);

  const topRow = INDUSTRIES.slice(0, 3);
  const bottomRow = INDUSTRIES.slice(3);

  return (
    <section
      ref={ref}
      id="who-we-build-for"
      className="relative overflow-hidden border-t border-emerald/12 py-24 md:py-32"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading
          eyebrow="04 / WHO WE BUILD FOR"
          title="Technology shaped around the business."
          copy="We work with law firms, professional-service businesses, manufacturers, growing companies and founders who need dependable technology without building an entire internal engineering team."
        />

        {/* Kinetic two-track sliding tile ribbon */}
        <div className="flex flex-col gap-4">
          <motion.div style={{ x: rowOneX }} className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {topRow.map((industry, i) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex items-center gap-4 rounded-2xl border border-emerald/20 raised-panel raised-panel-60 px-5 py-4 shadow-[0_6px_20px_rgba(21,24,32,0.04)] transition-colors hover:border-emerald/50"
              >
                <KineticCube variant={CUBE_CYCLE[i]} size={32} className="shrink-0 transition-transform duration-300 group-hover:rotate-6" />
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-emerald">
                    0{i + 1} / SECTOR
                  </span>
                  <p className="text-sm font-semibold leading-snug text-ink md:text-[15px]">{industry}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div style={{ x: rowTwoX }} className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:px-10">
            {bottomRow.map((industry, i) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ duration: 0.4, delay: (i + 3) * 0.06 }}
                className="group flex items-center gap-4 rounded-2xl border border-emerald/20 raised-panel raised-panel-60 px-5 py-4 shadow-[0_6px_20px_rgba(21,24,32,0.04)] transition-colors hover:border-orange/50"
              >
                <KineticCube
                  variant={CUBE_CYCLE[(i + 3) % CUBE_CYCLE.length]}
                  size={32}
                  className="shrink-0 transition-transform duration-300 group-hover:-rotate-6"
                />
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-emerald">
                    0{i + 4} / SECTOR
                  </span>
                  <p className="text-sm font-semibold leading-snug text-ink md:text-[15px]">{industry}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
