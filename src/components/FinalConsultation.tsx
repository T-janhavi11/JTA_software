"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { BOOKING_URL, BUDGET_RANGES, CONTACT_EMAIL, PROJECT_TYPES, TIMELINES } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

const inputClass =
  "w-full rounded-lg border border-ink-inverse/15 bg-surface-inverse px-4 py-3 text-sm text-ink-inverse placeholder:text-ink-inverse/40 focus-ring focus:border-emerald outline-none transition-colors";

export default function FinalConsultation() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString() ?? "";
    const company = form.get("company")?.toString() ?? "";
    const email = form.get("email")?.toString() ?? "";
    const details = form.get("details")?.toString() ?? "";
    const projectType = form.get("projectType")?.toString() ?? "";
    const timeline = form.get("timeline")?.toString() ?? "";
    const budget = form.get("budget")?.toString() ?? "";

    const subject = `Consultation request — ${name || "New enquiry"}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      `Desired timeline: ${timeline}`,
      `Approximate budget: ${budget}`,
      "",
      "What they'd like to build, improve or automate:",
      details,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      body
    )}`;
    setStatus("opened");
  };

  return (
    <section id="consultation" className="relative py-24 md:py-32 bg-surface-inverse text-ink-inverse overflow-hidden">
      <svg
        className="absolute inset-y-0 left-0 w-1/2 h-full opacity-[0.14] pointer-events-none hidden lg:block"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="0" y1="200" x2="400" y2="200" stroke="#008F78" strokeWidth="4" />
        <circle cx="400" cy="200" r="7" fill="#F47A2A" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 lg:sticky lg:top-32"
        >
          <span className="mono-label" style={{ color: "#008F78" }}>
            09 / START A CONVERSATION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold leading-[1.1] text-ink-inverse">
            What should your business be able to do next?
          </h2>
          <p className="text-base md:text-lg font-light text-ink-inverse/70 leading-relaxed max-w-lg">
            Launch a website, replace a manual process or explore a custom AI system. Start with a conversation
            and we&apos;ll help determine the right level of technology.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              data-cursor="EMAIL"
              className="mono-label text-[12px] text-ink-inverse/60 hover:text-ink-inverse transition-colors focus-ring"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </motion.div>

        <motion.form
          id="consultation-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-4 rounded-2xl border border-ink-inverse/10 bg-ink-inverse/5 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required name="name" placeholder="Name" className={inputClass} />
            <input name="company" placeholder="Company" className={inputClass} />
          </div>
          <input required type="email" name="email" placeholder="Email" className={inputClass} />
          <textarea
            required
            name="details"
            rows={3}
            placeholder="What would you like to build, improve or automate?"
            className={`${inputClass} resize-none`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select name="projectType" defaultValue="" className={inputClass}>
              <option value="" disabled>
                Project type
              </option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select name="timeline" defaultValue="" className={inputClass}>
              <option value="" disabled>
                Desired timeline
              </option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select name="budget" defaultValue="" className={inputClass}>
              <option value="" disabled>
                Budget range
              </option>
              {BUDGET_RANGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            data-cursor="SEND"
            className="focus-ring mt-2 self-start rounded-full bg-surface px-7 py-3.5 font-mono text-[13px] tracking-[0.08em] uppercase text-ink hover:bg-surface/85 transition-colors"
          >
            Send Enquiry
          </button>
          <p className="text-xs text-ink-inverse/45 font-light">
            {status === "opened"
              ? "Opening your email client with this enquiry pre-filled — send it from there to reach us."
              : "Submitting opens a pre-filled email to our team — nothing is sent automatically."}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
