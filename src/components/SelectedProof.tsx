"use client";

import { motion } from "framer-motion";
import { CLIENT_EXAMPLES, PROJECTS } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function SelectedProof() {
  return (
    <section id="work" className="relative py-20 md:py-24 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
        <SectionHeading
          eyebrow="05 / SELECTED PROOF"
          title="A glimpse of what our team can build."
          copy="Our capabilities are backed by hands-on work across websites, automation, document systems, computer vision and AI-powered retrieval."
        />

        <div className="flex flex-col gap-6">
          <span className="mono-label text-ink/45 text-[11px]">Selected projects built by the people behind JTA</span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECTS.map((project, i) => (
              <motion.a
                key={project.key}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VIEW"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group flex flex-col gap-4 rounded-xl border border-emerald/12 bg-surface-raised/40 p-6 hover:border-emerald/40 transition-colors focus-ring"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-ink">{project.name}</h3>
                  <span className="text-emerald group-hover:text-orange transition-colors font-mono text-sm">
                    ↗
                  </span>
                </div>
                <p className="text-sm font-light text-ink/60 leading-relaxed flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="mono-label text-[9px] text-emerald/80 border border-emerald/20 rounded-full px-2.5 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-6 border-t border-emerald/10">
          <span className="mono-label text-ink/45 text-[11px]">JTA client examples</span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CLIENT_EXAMPLES.map((client, i) => (
              <motion.div
                key={client.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col gap-4 rounded-xl border border-emerald/12 bg-surface-raised/40 p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-ink">{client.name}</h3>
                  <span className="mono-label text-[9px] text-emerald/80">{client.category}</span>
                </div>
                <p className="text-sm font-light text-ink/60 leading-relaxed">{client.description}</p>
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
