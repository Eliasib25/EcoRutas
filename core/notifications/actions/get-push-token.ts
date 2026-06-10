import messaging from "@react-native-firebase/messaging";
import { Platform } from "react-native";

/**
 * Obtiene el FCM token de Firebase Cloud Messaging
 * Este es un token válido de Firebase que puede ser usado con Firebase Admin SDK
 * Formato: cadena larga de ~152 caracteres
 *
 * Nota: Los warnings de deprecation sobre la API namespaced son solo warnings.
 * La API modular de React Native Firebase no está disponible aún (v25+).
 * La API actual funciona correctamente en v24.x.
 */
export const getFCMTokenFromFirebase = async (): Promise<string | null> => {
  try {
    if (Platform.OS === "web") {
      console.warn("Las notificaciones push no están soportadas en web");
      return null;
    }

    const token = await messaging().getToken();

    if (!token) {
      console.error("No se pudo obtener el FCM token de Firebase");
      return null;
    }

    // console.log("FCM Token obtenido exitosamente:", token.substring(0, 20) + "...");
    return token;
  } catch (error) {
    console.error("Error obteniendo FCM token de Firebase:", error);
    return null;
  }
};

/**
 * Alias para mantener compatibilidad con código existente
 */
export const getFCMToken = async (): Promise<string | null> => {
  return getFCMTokenFromFirebase();
};
