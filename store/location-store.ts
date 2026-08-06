"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocationState {
  regionCode: string | null;
  comunaName: string | null;
  setLocation: (regionCode: string, comunaName: string) => void;
  clearLocation: () => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      regionCode: null,
      comunaName: null,
      setLocation: (regionCode, comunaName) => set({ regionCode, comunaName }),
      clearLocation: () => set({ regionCode: null, comunaName: null }),
    }),
    { name: "hora-punta-location" }
  )
);
