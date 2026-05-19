import { getZones } from "@/core/zones/actions/get-zones";
import { Zone } from "@/core/zones/interfaces/zone";
import { create } from "zustand";

interface ZonesState {
  zones: Zone[];
  isLoading: boolean;
  errorMessage?: string;
  fetchZones: () => Promise<void>;
}

export const useZonesStore = create<ZonesState>()((set) => ({
  zones: [],
  isLoading: false,
  errorMessage: undefined,

  fetchZones: async () => {
    set({ isLoading: true, errorMessage: undefined });

    const result = await getZones();
    if (!result.ok) {
      set({ isLoading: false, zones: [], errorMessage: result.message });
      return;
    }

    set({ isLoading: false, zones: result.zones, errorMessage: undefined });
  },
}));
