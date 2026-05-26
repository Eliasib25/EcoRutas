import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import { UserRoute } from "../interfaces/user-route";

interface UserRouteResponse {
  success: boolean;
  message: string;
  data?: {
    route: UserRoute;
  };
}

export interface UserRouteResult {
  ok: boolean;
  route?: UserRoute;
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

export const getUserRoute = async (): Promise<UserRouteResult> => {
  try {
    const { data } = await ecorutasApi.get<UserRouteResponse>("/user/route");

    if (!data.success || !data.data) {
      return {
        ok: false,
        message: data.message || "No fue posible cargar la ruta",
      };
    }

    return {
      ok: true,
      route: data.data.route,
    };
  } catch (error) {
    return {
      ok: false,
      message: getErrorMessage(error, "No fue posible cargar la ruta"),
    };
  }
};
