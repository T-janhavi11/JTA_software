"use client";

import { motion } from "framer-motion";
import { CLIENT_EXAMPLES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

const CASE_FIELDS = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "result", label: "Result" },
  { key: "impact", label: "Impact" },
] as const;

export default function SelectedProof() {
  return (
    <section id="work" className="relative py-20 md:py-24 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
        <SectionHeading
          eyebrow="05 / SELECTED PROOF"
          title="A glimpse of what our team can build."
          copy="Brand identity, web development and private operational systems — work that sits in production, not in a slide deck."
        />

        <div className="flex flex-col gap-6">
          <span className="mono-label text-ink/45 text-[11px]">JTA client examples</span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CLIENT_EXAMPLES.map((client, i) => (
              <motion.div
                key={client.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col gap-4 rounded-xl border border-emerald/12 raised-panel raised-panel-40 p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-ink">{client.name}</h3>
                  <span className="mono-label text-[9px] text-emerald/80">{client.category}</span>
                </div>
                <p className="text-sm font-light text-ink/60 leading-relaxed">{client.description}</p>
                <dl className="flex flex-col gap-3 border-t border-emerald/10 pt-4">
                  {CASE_FIELDS.map((field) => (
                    <div key={field.key} className="grid grid-cols-1 sm:grid-cols-[5.5rem_1fr] gap-1 sm:gap-3">
                      <dt className="mono-label text-[9px] text-emerald/80 pt-0.5">{field.label}</dt>
                      <dd className="text-sm font-light text-ink/65 leading-relaxed">{client[field.key]}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <MagneticButton href={client.href} variant="ghost" cursorLabel="VIEW" className="!py-2.5 !px-5 !text-[11px]">
                    {client.cta}
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
