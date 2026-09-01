"use client";

import { motion } from "framer-motion";
import { INDUSTRIES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";

export default function WhoWeBuildFor() {
  return (
    <section id="who-we-build-for" className="relative py-24 md:py-32 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
        <SectionHeading
          eyebrow="04 / WHO WE BUILD FOR"
          title="Technology shaped around the business."
          copy="We work with law firms, professional-service businesses, manufacturers, growing companies and founders who need dependable technology without building an entire internal engineering team."
        />

        <div className="flex flex-wrap gap-3">
          {INDUSTRIES.map((industry, i) => (
            <motion.span
              key={industry}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="mono-label text-[11px] text-ink/70 border border-emerald/25 rounded-full px-4 py-2.5 hover:border-emerald/60 hover:text-ink transition-colors"
            >
              {industry}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
