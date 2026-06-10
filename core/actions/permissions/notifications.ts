import messaging from "@react-native-firebase/messaging";
import { PermissionStatus } from "@/infrastructure/interfaces/notifications";
import { Alert, Linking, Platform } from "react-native";

/**
 * Solicita permisos de notificaciones usando Firebase Cloud Messaging
 * En iOS: Solicita explícitamente
 * En Android: Los permisos se solicitan durante setupNotificationHandlers
 */
export const requestNotificationPermission =
  async (): Promise<PermissionStatus> => {
    try {
      // En iOS, solicitar permisos explícitamente
      if (Platform.OS === "ios") {
        const authorizationStatus = await messaging().requestPermission();

        if (
          authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authorizationStatus === messaging.AuthorizationStatus.PROVISIONAL
        ) {
          return PermissionStatus.GRANTED;
        } else if (
          authorizationStatus === messaging.AuthorizationStatus.DENIED
        ) {
          manualPermissionRequest();
          return PermissionStatus.DENIED;
        }
      }

      // En Android 13+, solicitar permisos
      if (Platform.OS === "android") {
        const authorizationStatus = await messaging().requestPermission();

        if (
          authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authorizationStatus === messaging.AuthorizationStatus.PROVISIONAL
        ) {
          return PermissionStatus.GRANTED;
        } else if (
          authorizationStatus === messaging.AuthorizationStatus.DENIED
        ) {
          manualPermissionRequest();
          return PermissionStatus.DENIED;
        }
      }

      return PermissionStatus.GRANTED;
    } catch (error) {
      console.error("Error solicitando permisos de notificaciones:", error);
      return PermissionStatus.DENIED;
    }
  };

/**
 * Verifica el estado actual de permisos de notificaciones
 */
export const checkNotificationPermission = async (): Promise<PermissionStatus> => {
  try {
    const authorizationStatus = await messaging().hasPermission();

    switch (authorizationStatus) {
      case messaging.AuthorizationStatus.AUTHORIZED:
      case messaging.AuthorizationStatus.PROVISIONAL:
        return PermissionStatus.GRANTED;
      case messaging.AuthorizationStatus.DENIED:
        return PermissionStatus.DENIED;
      case messaging.AuthorizationStatus.NOT_DETERMINED:
        return PermissionStatus.UNDETERMINED;
      default:
        return PermissionStatus.UNDETERMINED;
    }
  } catch (error) {
    console.error("Error verificando permisos de notificaciones:", error);
    return PermissionStatus.UNDETERMINED;
  }
};

/**
 * Muestra un diálogo manual para solicitar permisos en la configuración del dispositivo
 */
const manualPermissionRequest = async (): Promise<void> => {
  Alert.alert(
    "Permiso de notificaciones necesario",
    "Por favor, habilita el permiso de notificaciones en la configuración de tu dispositivo para recibir recordatorios de recolección.",
    [
      {
        text: "Abrir Configuración",
        onPress: () => {
          Linking.openSettings();
        },
      },
      {
        text: "Cancelar",
        style: "destructive",
      },
    ],
  );
};
