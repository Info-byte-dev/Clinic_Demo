"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, ArrowUp, Phone, Calendar } from "lucide-react";
import { useLocationContext } from "@/components/providers/LocationProvider";
import { buildWhatsappUrl } from "@/lib/clinic-utils";

export function FloatingExtras() {
  const { selectedLocation } = useLocationContext();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsappUrl(
    selectedLocation.whatsapp,
    `Hello Aanya Dental Care (${selectedLocation.shortName}), I would like to enquire about an appointment.`
  );

  return (
    <>
      {/* Desktop & Mobile Floating WhatsApp + Back to top */}
      <div className="fixed bottom-20 right-4 z-30 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--heading)] shadow-md transition-colors hover:bg-[var(--bg-mint)]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with ${selectedLocation.shortName} clinic`}
          className="inline-flex items-center gap-2 rounded-full bg-[#1f8b4c] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#19743f]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp ({selectedLocation.shortName})</span>
        </a>
      </div>

      {/* Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-white/95 px-3 py-2 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${selectedLocation.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-white py-2.5 text-sm font-semibold text-[var(--heading)]"
          >
            <Phone className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Call {selectedLocation.shortName}</span>
          </a>
          <Link
            href={`/appointment?location=${selectedLocation.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] py-2.5 text-sm font-semibold text-white"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </>
  );
}
