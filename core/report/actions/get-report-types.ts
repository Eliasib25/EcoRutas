import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";

interface ReportTypesResponse {
  success: boolean;
  message: string;
  data?: {
    types: string[];
  };
}

export interface ReportTypesResult {
  ok: boolean;
  types: string[];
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

export const getReportTypes = async (): Promise<ReportTypesResult> => {
  try {
    const { data } =
      await ecorutasApi.get<ReportTypesResponse>("/reports/types");

    if (!data.success || !data.data) {
      return {
        ok: false,
        types: [],
        message: data.message || "No se pudieron cargar los tipos de reporte",
      };
    }

    return {
      ok: true,
      types: data.data.types,
    };
  } catch (error) {
    return {
      ok: false,
      types: [],
      message: getErrorMessage(
        error,
        "No se pudieron cargar los tipos de reporte",
      ),
    };
  }
};
