import {
    authCheckStatus,
    authLogin,
    authRegister,
    RegisterPayload,
} from "@/core/auth/actions/auth-actions";
import {
    AUTH_TOKEN_KEY,
    AUTH_USER_KEY,
} from "@/core/auth/constants/auth-storage";
import { User } from "@/core/auth/interface/user";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";
import { create } from "zustand";

export type AuthStatus = "authenticated" | "unauthenticated" | "checking";

interface AuthState {
  status: AuthStatus;
  token?: string;
  user?: User;
  errorMessage?: string;
  login: (
    userName: string,
    password: string,
  ) => Promise<{ ok: boolean; message?: string }>;
  register: (payload: RegisterPayload) => Promise<{
    ok: boolean;
    message?: string;
  }>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set) => ({
  status: "checking",
  token: undefined,
  user: undefined,
  errorMessage: undefined,

  login: async (userName: string, password: string) => {
    set({ status: "checking", errorMessage: undefined });

    const result = await authLogin(userName, password);
    if (!result.ok || !result.token || !result.user) {
      set({
        status: "unauthenticated",
        token: undefined,
        user: undefined,
        errorMessage: result.message || "Usuario o contrasena incorrectos",
      });
      return { ok: false, message: result.message };
    }

    await SecureStorageAdapter.setItem(AUTH_TOKEN_KEY, result.token);
    await SecureStorageAdapter.setObject(AUTH_USER_KEY, result.user);

    set({
      status: "authenticated",
      token: result.token,
      user: result.user,
      errorMessage: undefined,
    });

    return { ok: true };
  },

  register: async (payload: RegisterPayload) => {
    const result = await authRegister(payload);
    if (!result.ok) {
      set({ errorMessage: result.message });
      return { ok: false, message: result.message };
    }

    return { ok: true };
  },

  logout: async () => {
    await SecureStorageAdapter.deleteItem(AUTH_TOKEN_KEY);
    await SecureStorageAdapter.deleteItem(AUTH_USER_KEY);
    set({ status: "unauthenticated", token: undefined, user: undefined });
  },

  checkAuth: async () => {
    const token = await SecureStorageAdapter.getItem(AUTH_TOKEN_KEY);
    const storedUser =
      await SecureStorageAdapter.getObject<User>(AUTH_USER_KEY);

    if (!token || !storedUser) {
      set({ status: "unauthenticated", token: undefined, user: undefined });
      return;
    }

    const result = await authCheckStatus();
    if (!result.ok) {
      await SecureStorageAdapter.deleteItem(AUTH_TOKEN_KEY);
      await SecureStorageAdapter.deleteItem(AUTH_USER_KEY);
      set({ status: "unauthenticated", token: undefined, user: undefined });
      return;
    }

    set({ status: "authenticated", token, user: storedUser });
  },
}));
