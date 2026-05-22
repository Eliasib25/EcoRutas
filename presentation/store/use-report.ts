import { createReport } from "@/core/report/actions/create-report";
import { ReportPayload } from "@/core/report/interfaces/report";
import { create } from "zustand";

interface ReportState {
  submitReport: (payload: ReportPayload) => Promise<{
    ok: boolean;
    message?: string;
  }>;
}

export const useReportStore = create<ReportState>()(() => ({
  submitReport: async (payload: ReportPayload) => {
    const result = await createReport(payload);

    if (!result.ok) {
      return { ok: false, message: result.message };
    }

    return { ok: true };
  },
}));
