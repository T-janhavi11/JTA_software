"use client";

import { BOOKING_URL } from "@/lib/constants";
import { openCalendly } from "@/lib/calendly";
import { hasFunctionalConsent, requestCalendlyConsent } from "@/lib/consent";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export default function BookingLink({ className, children }: Props) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="BOOK"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        if (!hasFunctionalConsent()) {
          requestCalendlyConsent();
          return;
        }
        openCalendly(BOOKING_URL);
      }}
    >
      {children}
    </a>
  );
}
