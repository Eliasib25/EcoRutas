import { AUTH_USER_KEY } from "@/core/auth/constants/auth-storage";
import { getUserRoute } from "@/core/schedule/actions/get-user-route";
import { User } from "@/core/auth/interface/user";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";

export interface RouteIdResult {
  ok: boolean;
  routeId?: number;
  message?: string;
  status?: number;
}

export const getRouteId = async (): Promise<RouteIdResult> => {
  const storedUser = await SecureStorageAdapter.getObject<User>(AUTH_USER_KEY);
  const storedRouteId = storedUser?.routesIdentification;

  if (storedRouteId) {
    return { ok: true, routeId: storedRouteId };
  }

  const result = await getUserRoute();
  if (!result.ok || !result.route) {
    return { ok: false, message: result.message };
  }

  return { ok: true, routeId: result.route.identification };
};
