import { ecorutasApi } from "@/core/api/ecorutasApi";
import { getFCMToken } from "./get-push-token";

interface RegisterTokenResponse {
  ok: boolean;
  message?: string;
}

/**
 * Registra el FCM token de Firebase en el backend
 * El token ahora es un FCM token válido de Firebase, no un token de Expo
 */
export const registerFCMToken = async (): Promise<RegisterTokenResponse> => {
  try {
    const fcmToken = await getFCMToken();

    if (!fcmToken) {
      console.warn("No se pudo obtener el FCM token");
      return {
        ok: false,
        message: "No se pudo obtener el FCM token",
      };
    }

    // console.log("Registrando FCM token en backend:", fcmToken.substring(0, 20) + "...");

    const response = await ecorutasApi.post<RegisterTokenResponse>(
      "/user/fcm-token",
      { fcm_token: fcmToken },
    );

    if (response.status === 200 || response.status === 201) {
      // console.log("✓ FCM token registrado exitosamente");
      return { ok: true };
    }

    return {
      ok: false,
      message: "Error al registrar el FCM token",
    };
  } catch (error) {
    console.error("Error registrando FCM token:", error);
    return {
      ok: false,
      message: "Error al registrar el FCM token",
    };
  }
};
