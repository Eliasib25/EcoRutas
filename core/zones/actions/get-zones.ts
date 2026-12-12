import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import { Zone } from "../interfaces/zone";

interface ZonesResponse {
  success: boolean;
  message: string;
  data?: {
    zones: Zone[];
  };
}

export interface ZonesResult {
  ok: boolean;
  zones: Zone[];
  message?: string;
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string" && message.length > 0) {
      return message;
    }
  }
  return fallback;
};

export const getZones = async (): Promise<ZonesResult> => {
  try {
    const { data } = await ecorutasApi.get<ZonesResponse>("/zones");

    if (!data.success || !data.data) {
      return {
        ok: false,
        zones: [],
        message: data.message || "No se pudieron cargar las zonas",
      };
    }

    return {
      ok: true,
      zones: data.data.zones,
    };
  } catch (error) {
    return {
      ok: false,
      zones: [],
      message: getErrorMessage(error, "No se pudieron cargar las zonas"),
    };
  }
};
