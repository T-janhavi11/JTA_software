"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  onLight?: boolean;
};

export default function SectionHeading({ eyebrow, title, copy, align = "left", onLight = false }: Props) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const titleInk = onLight ? "text-obsidian" : "text-ink";
  const copyInk = onLight ? "text-obsidian/70" : "text-ink/65";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col gap-4 max-w-3xl ${alignClass}`}
    >
      <span className="heading-accent" aria-hidden="true" />
      <span className="mono-label section-num">{eyebrow}</span>
      <h2 className={`text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold leading-[1.1] ${titleInk}`}>{title}</h2>
      {copy && <p className={`text-base md:text-lg font-light leading-relaxed max-w-2xl ${copyInk}`}>{copy}</p>}
    </motion.div>
  );
}
