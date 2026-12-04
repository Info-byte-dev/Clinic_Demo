"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { locations } from "@/data/locations";
import { useLocationContext } from "@/components/providers/LocationProvider";

interface LocationSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function LocationSwitcher({
  compact = false,
  className = "",
}: LocationSwitcherProps) {
  const { selectedLocationId, setSelectedLocationId } = useLocationContext();

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
      <label htmlFor="global-location-select" className="sr-only">
        Select Jaipur clinic location
      </label>
      <select
        id="global-location-select"
        value={selectedLocationId}
        onChange={(e) => setSelectedLocationId(e.target.value)}
        className={`rounded-md border border-[var(--border)] bg-white font-medium text-[var(--heading)] transition-colors hover:border-[var(--primary)] ${
          compact ? "px-2 py-1 text-xs" : "px-2.5 py-1.5 text-sm"
        }`}
      >
        {locations.map((loc) => (
          <option key={loc.id} value={loc.id}>
            {loc.shortName}
          </option>
        ))}
      </select>
    </div>
  );
}
