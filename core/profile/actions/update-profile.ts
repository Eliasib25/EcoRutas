import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import { Profile } from "../interfaces/profile";

interface UpdateProfileResponse {
  success: boolean;
  message: string;
  data?: {
    user: Profile;
  };
}

export interface UpdateProfilePayload {
  names?: string;
  lastnames?: string;
  phone?: string;
  email?: string;
  address?: string;
  currentPassword?: string;
  newPassword?: string;
}

export interface UpdateProfileResult {
  ok: boolean;
  profile?: Profile;
  message?: string;
  status?: number;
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

export const updateProfile = async (
  payload: UpdateProfilePayload,
): Promise<UpdateProfileResult> => {
  try {
    const { data } = await ecorutasApi.patch<UpdateProfileResponse>(
      "/profile",
      payload,
    );

    if (!data.success || !data.data) {
      return {
        ok: false,
        message: data.message || "No fue posible actualizar el perfil",
      };
    }

    return {
      ok: true,
      profile: data.data.user,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return {
        ok: false,
        status: error.response?.status,
        message: getErrorMessage(error, "No fue posible actualizar el perfil"),
      };
    }

    return {
      ok: false,
      message: getErrorMessage(error, "No fue posible actualizar el perfil"),
    };
  }
};
