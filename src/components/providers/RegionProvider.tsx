"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { RegionCode, RegionalInfo } from "@/types";
import { REGIONS } from "@/data/site";

interface RegionContextValue {
  region: RegionCode;
  regionInfo: RegionalInfo;
  setRegion: (code: RegionCode) => void;
}

const RegionContext = createContext<RegionContextValue>({
  region: "IN",
  regionInfo: REGIONS.IN,
  setRegion: () => {},
});

const STORAGE_KEY = "junoxen-region";

export function RegionProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegionState] = useState<RegionCode>("IN");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY) as RegionCode | null;
        if (saved && (saved === "IN" || saved === "AU" || saved === "AE")) {
          setRegionState(saved);
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const setRegion = (code: RegionCode) => {
    setRegionState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        regionInfo: REGIONS[region],
        setRegion,
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  return useContext(RegionContext);
}
