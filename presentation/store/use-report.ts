import { createReport } from "@/core/report/actions/create-report";
import { getReportTypes } from "@/core/report/actions/get-report-types";
import { ReportPayload } from "@/core/report/interfaces/report";
import { create } from "zustand";

interface ReportState {
  types: string[];
  isLoadingTypes: boolean;
  errorMessage?: string;
  fetchReportTypes: () => Promise<boolean>;
  submitReport: (payload: ReportPayload) => Promise<{
    ok: boolean;
    message?: string;
  }>;
}

export const useReportStore = create<ReportState>()((set) => ({
  types: [],
  isLoadingTypes: false,
  errorMessage: undefined,

  fetchReportTypes: async () => {
    set({ isLoadingTypes: true, errorMessage: undefined });
    const result = await getReportTypes();

    if (!result.ok) {
      set({
        isLoadingTypes: false,
        types: [],
        errorMessage: result.message,
      });
      return false;
    }

    set({
      isLoadingTypes: false,
      types: result.types,
      errorMessage: undefined,
    });
    return true;
  },

  submitReport: async (payload: ReportPayload) => {
    const result = await createReport(payload);

    if (!result.ok) {
      return { ok: false, message: result.message };
    }

    return { ok: true };
  },
}));
