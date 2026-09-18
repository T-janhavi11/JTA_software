"use client";

import { NETWORKING } from "@/lib/constants";

function Participant({ accent = false }: { accent?: boolean }) {
  return (
    <div
      className={`relative flex min-h-[5.5rem] items-end justify-center overflow-hidden rounded-lg border ${
        accent ? "border-orange/50 bg-emerald/10" : "border-emerald/20 bg-emerald/10"
      }`}
    >
      <svg viewBox="0 0 80 90" className="h-[4.6rem] w-auto text-ink/35" aria-hidden="true">
        <circle cx="40" cy="28" r="14" fill="currentColor" />
        <path d="M14 86c4-22 18-32 26-32s22 10 26 32" fill="currentColor" />
      </svg>
      {accent ? (
        <span className="absolute top-2 left-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          <span className="mono-label text-[8px] text-orange">Live</span>
        </span>
      ) : null}
    </div>
  );
}

export default function MeetingGridVisual() {
  return (
    <figure className="flex flex-col gap-3">
      <div className="rounded-2xl border border-emerald/20 bg-surface p-3 md:p-4">
        <div className="mb-3 flex items-center justify-between gap-3 px-1">
          <span className="mono-label text-[10px] text-ink/45">Online session</span>
          <span className="flex items-center gap-1.5">
            <span className="meeting-live-dot h-1.5 w-1.5 rounded-full bg-orange" />
            <span className="mono-label text-[9px] text-ink/40">In progress</span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Participant accent />
          <Participant />
          <Participant />
          <Participant />
          <Participant />
          <Participant />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-emerald/12 pt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 px-2.5 py-1">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-emerald" aria-hidden="true">
              <rect x="1" y="3" width="6" height="6" rx="1.2" fill="currentColor" />
              <rect x="9" y="3" width="6" height="4" rx="1.2" fill="currentColor" opacity="0.7" />
              <rect x="9" y="9" width="6" height="4" rx="1.2" fill="currentColor" opacity="0.45" />
            </svg>
            <span className="mono-label text-[9px] text-ink/65">Meet</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 px-2.5 py-1">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-emerald" aria-hidden="true">
              <rect x="1.5" y="4" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10 7.2 14.5 4.8v6.4L10 8.8Z" fill="currentColor" />
            </svg>
            <span className="mono-label text-[9px] text-ink/65">Zoom</span>
          </span>
        </div>
      </div>
      <figcaption className="text-xs font-light text-ink/45 leading-relaxed">{NETWORKING.visualCaption}</figcaption>
    </figure>
  );
}
