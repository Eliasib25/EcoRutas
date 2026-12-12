import axios from "axios";
import { Platform } from "react-native";

import { AUTH_TOKEN_KEY } from "@/core/auth/constants/auth-storage";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";

const STAGE = process.env.EXPO_PUBLIC_STAGE || "dev";

export const API_URL =
  STAGE === "prod"
    ? process.env.EXPO_PUBLIC_API_URL
    : Platform.OS === "ios"
      ? process.env.EXPO_PUBLIC_API_URL_IOS
      : process.env.EXPO_PUBLIC_API_URL_ANDROID;

console.log({ STAGE, [Platform.OS]: API_URL });

const ecorutasApi = axios.create({
  baseURL: API_URL,
});

ecorutasApi.interceptors.request.use(async (config) => {
  const token = await SecureStorageAdapter.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export { ecorutasApi };

