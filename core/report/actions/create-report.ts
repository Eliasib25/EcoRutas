import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import { ReportPayload } from "../interfaces/report";

interface CreateReportResponse {
  success: boolean;
  message: string;
  data?: {
    report: ReportPayload;
  };
}

export interface CreateReportResult {
  ok: boolean;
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

export const createReport = async (
  payload: ReportPayload,
): Promise<CreateReportResult> => {
  try {
    const { data } = await ecorutasApi.post<CreateReportResponse>(
      "/reports",
      payload,
    );

    if (!data.success) {
      return {
        ok: false,
        message: data.message || "No fue posible crear el reporte",
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: getErrorMessage(error, "No fue posible crear el reporte"),
    };
  }
};
