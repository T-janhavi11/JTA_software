"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ABOUT } from "@/lib/constants";

const NODE_POS = [
  { left: "50%", top: "8%" },
  { left: "92%", top: "50%" },
  { left: "50%", top: "92%" },
  { left: "8%", top: "50%" },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

function PrincipleCopy({
  text,
  reducedMotion,
  className,
}: {
  text: string;
  reducedMotion: boolean;
  className?: string;
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.p
        key={text}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, ease }}
        className={className}
      >
        {text}
      </motion.p>
    </AnimatePresence>
  );
}

function PrincipleLabel({
  title,
  active,
  className,
  onActivate,
  onRelease,
}: {
  title: string;
  active: boolean;
  className: string;
  onActivate: () => void;
  onRelease: (next: EventTarget | null) => void;
}) {
  return (
    <button
      type="button"
      onPointerEnter={onActivate}
      onFocus={onActivate}
      onBlur={(e) => onRelease(e.relatedTarget)}
      onClick={onActivate}
      aria-pressed={active}
      className={`focus-ring rounded-sm ${className}`}
    >
      <span
        className={`block text-[13px] sm:text-base min-[900px]:text-sm xl:text-base font-bold leading-tight hyphens-none transition-colors duration-300 ${
          active ? "text-ink" : "text-ink/45"
        }`}
      >
        {title}
      </span>
    </button>
  );
}

export default function PrincipleOrbit() {
  const principles = ABOUT.principles;
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // One-time env detection on mount — SSR has no window to read this from.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(prefersReduced);
  }, []);

  useEffect(() => {
    if (reducedMotion || pinned) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % principles.length);
    }, 3600);
    return () => clearInterval(id);
  }, [pinned, reducedMotion, principles.length]);

  const activate = (index: number) => {
    setActive(index);
    setPinned(true);
  };

  const releaseIfOutside = (next: EventTarget | null) => {
    if (!rootRef.current?.contains(next as Node | null)) setPinned(false);
  };

  const current = principles[active];
  const copyClass = "font-light text-ink/65 leading-relaxed text-center";

  return (
    <div
      ref={rootRef}
      className="relative mx-auto w-full max-w-[40rem] min-[900px]:max-w-none min-[900px]:justify-self-center"
      onPointerLeave={() => setPinned(false)}
    >
      <h2 className="sr-only">Operating principles</h2>

      <PrincipleLabel
        title={principles[0].title}
        active={active === 0}
        className="mx-auto mb-5 sm:mb-6 min-[900px]:mb-3 block max-w-[11rem] text-center"
        onActivate={() => activate(0)}
        onRelease={releaseIfOutside}
      />

      <div className="flex items-center gap-2 sm:gap-4 min-[900px]:gap-3">
        <PrincipleLabel
          title={principles[3].title}
          active={active === 3}
          className="w-[6rem] sm:w-[9rem] min-[900px]:w-[7.25rem] shrink-0 text-right"
          onActivate={() => activate(3)}
          onRelease={releaseIfOutside}
        />

        <div className="relative mx-auto aspect-square min-w-0 w-full max-w-[22rem] min-[900px]:max-w-[16.5rem]">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
            <circle cx="50" cy="50" r="42" stroke="#008F78" strokeWidth="0.7" opacity="0.42" />
          </svg>

          {principles.map((principle, i) => {
            const on = i === active;
            const pos = NODE_POS[i];
            return (
              <button
                key={principle.title}
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                onPointerEnter={() => activate(i)}
                onClick={() => activate(i)}
                className="absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ left: pos.left, top: pos.top }}
              >
                {on && !reducedMotion ? (
                  <motion.span
                    key={`pulse-${principle.title}`}
                    className="pointer-events-none absolute h-3 w-3 rounded-full border border-orange"
                    initial={{ scale: 1, opacity: 0.4 }}
                    animate={{ scale: 2.35, opacity: 0 }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: "easeOut" }}
                  />
                ) : null}
                <motion.span
                  className="block h-3 w-3 rounded-full bg-emerald"
                  animate={{
                    scale: on ? 1.45 : 1,
                    backgroundColor: on ? "#F47A2A" : "#008F78",
                    boxShadow: on ? "0 0 12px rgba(244,122,42,0.4)" : "0 0 0 rgba(244,122,42,0)",
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease }}
                />
              </button>
            );
          })}

          <div
            className="pointer-events-none absolute inset-[26%] hidden items-center justify-center sm:flex"
            aria-hidden="true"
          >
            <PrincipleCopy
              text={current.copy}
              reducedMotion={reducedMotion}
              className={`text-sm min-[900px]:text-xs xl:text-sm ${copyClass}`}
            />
          </div>
        </div>

        <PrincipleLabel
          title={principles[1].title}
          active={active === 1}
          className="w-[6rem] sm:w-[9rem] min-[900px]:w-[7.25rem] shrink-0 text-left"
          onActivate={() => activate(1)}
          onRelease={releaseIfOutside}
        />
      </div>

      <PrincipleLabel
        title={principles[2].title}
        active={active === 2}
        className="mx-auto mt-5 sm:mt-6 min-[900px]:mt-3 block max-w-[11rem] text-center"
        onActivate={() => activate(2)}
        onRelease={releaseIfOutside}
      />

      <div className="sm:hidden mt-5 min-h-[4.5rem] px-1" aria-hidden="true">
        <PrincipleCopy text={current.copy} reducedMotion={reducedMotion} className={`text-xs ${copyClass}`} />
      </div>
      <p className="sr-only" aria-live="polite">
        {current.title}. {current.copy}
      </p>
    </div>
  );
}
