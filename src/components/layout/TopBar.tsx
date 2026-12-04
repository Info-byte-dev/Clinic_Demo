"use client";

import React, { useEffect, useState } from "react";
import { Phone, Mail, Clock, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocationContext } from "@/components/providers/LocationProvider";
import { LocationSwitcher } from "@/components/ui/LocationSwitcher";
import { isLocationOpenNow } from "@/lib/clinic-utils";

export function TopBar() {
  const { selectedLocation } = useLocationContext();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setTick((t) => t + 1), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // Re-evaluate open/closed status whenever location or minute tick changes
  const status = tick >= 0 ? isLocationOpenNow(selectedLocation) : { isOpen: false, label: "Closed now" };

  return (
    <div className="border-b border-[var(--border)] bg-[var(--bg-mint)]/70 text-xs text-[var(--body)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="font-heading font-bold text-[var(--heading)]">
            {siteConfig.name}
          </span>

          <a
            href={`tel:${selectedLocation.phone}`}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--heading)] hover:text-[var(--primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
            <span>{selectedLocation.phoneDisplay}</span>
          </a>

          <a
            href={`tel:${siteConfig.emergencyPhone}`}
            className="hidden items-center gap-1.5 text-[var(--body)] hover:text-[var(--primary)] md:inline-flex"
          >
            <AlertCircle className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Emergency: {siteConfig.emergencyPhoneDisplay.replace(" [Placeholder]", "")}</span>
          </a>

          <a
            href={`mailto:${selectedLocation.email}`}
            className="hidden items-center gap-1.5 text-[var(--body)] hover:text-[var(--primary)] xl:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
            <span>{selectedLocation.email}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden text-[var(--muted)] lg:inline">
            {selectedLocation.addressLine2} · {selectedLocation.hoursSummary}
          </span>

          <LocationSwitcher compact />

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              status.isOpen
                ? "bg-emerald-100 text-emerald-800"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span>{status.label}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
