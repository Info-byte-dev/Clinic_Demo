"use client";

import React, { createContext, useContext, useState } from "react";
import { locations, getLocationById } from "@/data/locations";
import { siteConfig } from "@/config/site";
import type { LocationItem } from "@/lib/types";

interface LocationContextValue {
  selectedLocationId: string;
  selectedLocation: LocationItem;
  setSelectedLocationId: (id: string) => void;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    siteConfig.defaultLocationId
  );

  const selectedLocation =
    getLocationById(selectedLocationId) ?? locations[0];

  return (
    <LocationContext.Provider
      value={{
        selectedLocationId,
        selectedLocation,
        setSelectedLocationId,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    throw new Error("useLocationContext must be used within LocationProvider");
  }
  return ctx;
}
