import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import { Notice } from "../interfaces/notice";

interface NoticesResponse {
  success: boolean;
  message: string;
  data?: {
    notices: Notice[];
  };
}

export interface GetNoticesResult {
  ok: boolean;
  notices: Notice[];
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

export const getNotices = async (): Promise<GetNoticesResult> => {
  try {
    const { data } = await ecorutasApi.get<NoticesResponse>("/notices");

    if (!data.success || !data.data) {
      return {
        ok: false,
        notices: [],
        message: data.message || "No se pudieron cargar los avisos",
      };
    }

    const sortedNotices = data.data.notices.sort(
      (a, b) =>
        new Date(b.fechaCreacion).getTime() -
        new Date(a.fechaCreacion).getTime(),
    );

    return {
      ok: true,
      notices: sortedNotices,
    };
  } catch (error) {
    return {
      ok: false,
      notices: [],
      message: getErrorMessage(error, "No se pudieron cargar los avisos"),
    };
  }
};
