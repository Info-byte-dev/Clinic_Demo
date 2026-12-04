"use client";

import React, { useState } from "react";
import { X, Info } from "lucide-react";

export function DemoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="status"
      className="border-b border-[var(--border)] bg-[var(--accent-soft)] px-4 py-2 text-xs text-[var(--heading)] sm:text-sm"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <p className="font-medium">
            <span className="font-semibold">Demo website for portfolio purposes.</span>{" "}
            <span className="hidden sm:inline">
              Clinic names, doctor profiles, registration numbers, and contact details are placeholders.
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss demo notice"
          className="rounded-md p-1 text-[var(--muted)] transition-colors hover:bg-white/70 hover:text-[var(--heading)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
