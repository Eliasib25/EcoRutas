import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";

interface Problem {
  identification: number;
  name: string;
  state: string;
}

interface ProblemsResponse {
  success: boolean;
  message: string;
  data?: {
    problems: Problem[];
  };
}

export interface ReportTypesResult {
  ok: boolean;
  types: { identification: number; name: string }[];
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
    const { data } = await ecorutasApi.get<ProblemsResponse>("/problems");

    if (!data.success || !data.data) {
      return {
        ok: false,
        types: [],
        message: data.message || "No se pudieron cargar los tipos de reporte",
      };
    }

    const activeProblems = data.data.problems.filter(
      (problem) => problem.state === "activo",
    );

    return {
      ok: true,
      types: activeProblems.map((problem) => ({
        identification: problem.identification,
        name: problem.name,
      })),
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
