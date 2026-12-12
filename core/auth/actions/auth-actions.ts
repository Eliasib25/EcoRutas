import axios from "axios";

import { ecorutasApi } from "@/core/api/ecorutasApi";
import {
  LoginResponse,
  ProfileResponse,
  RegisterResponse,
} from "../interface/auth-response";
import { User } from "../interface/user";

export interface AuthResult {
  ok: boolean;
  user?: User;
  token?: string;
  message?: string;
}

export interface RegisterPayload {
  identificationtype: string;
  identification: string;
  names: string;
  lastnames: string;
  email: string;
  phone: string;
  address: string;
  neighborhood: string;
  userName: string;
  password: string;
  lat?: number;
  lng?: number;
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

export const authLogin = async (
  userName: string,
  password: string,
): Promise<AuthResult> => {
  try {
    const { data } = await ecorutasApi.post<LoginResponse>("/login", {
      userName,
      password,
    });

    if (!data.success || !data.data) {
      return {
        ok: false,
        message: data.message || "Usuario o contraseña incorrectos",
      };
    }

    return {
      ok: true,
      user: data.data.user,
      token: data.data.token,
    };
  } catch (error) {
    return {
      ok: false,
      message: getErrorMessage(error, "No fue posible iniciar sesion"),
    };
  }
};

export const authCheckStatus = async (): Promise<{ ok: boolean }> => {
  try {
    const { data } = await ecorutasApi.get<ProfileResponse>("/profile");
    return { ok: Boolean(data.success) };
  } catch (error) {
    return { ok: false };
  }
};

export const authRegister = async (
  payload: RegisterPayload,
): Promise<{ ok: boolean; message?: string }> => {
  try {
    const { data } = await ecorutasApi.post<RegisterResponse>(
      "/register",
      payload,
    );

    if (!data.success) {
      return {
        ok: false,
        message: data.message || "No fue posible registrar el usuario",
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message: getErrorMessage(error, "No fue posible registrar el usuario"),
    };
  }
};
