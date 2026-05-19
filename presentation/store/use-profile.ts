import { AUTH_USER_KEY } from "@/core/auth/constants/auth-storage";
import { getProfile } from "@/core/profile/actions/get-profile";
import {
    UpdateProfilePayload,
    updateProfile,
} from "@/core/profile/actions/update-profile";
import { Profile } from "@/core/profile/interfaces/profile";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";
import { create } from "zustand";

interface ProfileState {
  profile?: Profile;
  isLoading: boolean;
  errorMessage?: string;
  loadProfile: () => Promise<void>;
  saveProfile: (
    payload: UpdateProfilePayload,
  ) => Promise<{ ok: boolean; message?: string; status?: number }>;
}

export const useProfileStore = create<ProfileState>()((set) => ({
  profile: undefined,
  isLoading: false,
  errorMessage: undefined,

  loadProfile: async () => {
    set({ isLoading: true, errorMessage: undefined });
    const result = await getProfile();

    if (!result.ok || !result.profile) {
      set({
        isLoading: false,
        profile: undefined,
        errorMessage: result.message,
      });
      return;
    }

    set({ isLoading: false, profile: result.profile, errorMessage: undefined });
  },

  saveProfile: async (payload: UpdateProfilePayload) => {
    set({ isLoading: true, errorMessage: undefined });

    const result = await updateProfile(payload);
    if (!result.ok || !result.profile) {
      set({ isLoading: false, errorMessage: result.message });
      return {
        ok: false,
        message: result.message,
        status: result.status,
      };
    }

    await SecureStorageAdapter.setObject(AUTH_USER_KEY, result.profile);
    set({ isLoading: false, profile: result.profile, errorMessage: undefined });

    return { ok: true };
  },
}));
