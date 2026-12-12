import { AUTH_USER_KEY } from "@/core/auth/constants/auth-storage";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";
import { Profile } from "../interfaces/profile";

export interface GetProfileResult {
  ok: boolean;
  profile?: Profile;
  message?: string;
}

export const getProfile = async (): Promise<GetProfileResult> => {
  const profile = await SecureStorageAdapter.getObject<Profile>(AUTH_USER_KEY);

  if (!profile) {
    return {
      ok: false,
      message: "No se encontro informacion del usuario",
    };
  }

  return {
    ok: true,
    profile,
  };
};
