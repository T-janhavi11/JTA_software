"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { BOOKING_URL, BUDGET_RANGES, CONTACT_EMAIL, PROJECT_TYPES, TIMELINES } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import MascotStage from "./fx/MascotStage";

const inputClass =
  "w-full rounded-xl border border-ink-inverse/15 bg-surface-inverse px-4 py-3 text-sm text-ink-inverse placeholder:text-ink-inverse/40 focus-ring focus:border-emerald outline-none transition-colors";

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
    <section
      id="consultation"
      className="relative overflow-hidden bg-surface-inverse py-24 text-ink-inverse md:py-32"
    >
      {/* Animated converging emerald signal beam flowing into the consultation card */}
      <svg
        className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-1/2 opacity-20 lg:block"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="0" y1="200" x2="400" y2="200" stroke="#008F78" strokeWidth="2.5" />
        <motion.circle
          cy="200"
          r="6"
          fill="#F47A2A"
          animate={{ cx: [0, 400] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 lg:grid-cols-12 md:px-8">
        {/* Left: Playful Companion holding the glowing outcome orb + Conversation headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-6"
        >
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="w-36 shrink-0 sm:w-44">
              <MascotStage pose="orb" inverse />
            </div>
            <div className="flex flex-col gap-3">
              <span className="mono-label" style={{ color: "#008F78" }}>
                06 / START A CONVERSATION
              </span>
              <h2 className="text-3xl font-extrabold leading-[1.08] text-ink-inverse sm:text-4xl">
                What should your business be able to do next?
              </h2>
            </div>
          </div>

          <p className="max-w-lg text-base font-light leading-relaxed text-ink-inverse/70 md:text-lg">
            Launch a website, replace a manual process or explore a custom AI system. Start with a conversation
            and we&apos;ll help determine the right level of technology.
          </p>

          <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center">
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              data-cursor="EMAIL"
              className="mono-label text-[12px] text-ink-inverse/60 transition-colors hover:text-ink-inverse focus-ring"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </motion.div>

        {/* Right: Consultation form */}
        <motion.form
          id="consultation-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-4 rounded-3xl border border-ink-inverse/12 bg-ink-inverse/5 p-6 shadow-2xl md:p-8 lg:col-span-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            data-cursor="SEND"
            className="focus-ring mt-2 self-start rounded-full bg-surface px-7 py-3.5 font-mono text-[13px] uppercase tracking-[0.08em] text-ink transition-colors hover:bg-surface/85"
          >
            Send Enquiry
          </motion.button>
          <p className="text-xs font-light text-ink-inverse/45">
            {status === "opened"
              ? "Opening your email client with this enquiry pre-filled — send it from there to reach us."
              : "Submitting opens a pre-filled email to our team — nothing is sent automatically."}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
