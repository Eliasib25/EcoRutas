import messaging from "@react-native-firebase/messaging";
import { PermissionStatus } from "@/infrastructure/interfaces/notifications";
import { Alert, Linking, PermissionsAndroid, Platform } from "react-native";

export const requestNotificationPermission =
  async (): Promise<PermissionStatus> => {
    try {
      // iOS: usar messaging().requestPermission()
      if (Platform.OS === "ios") {
        const status = await messaging().requestPermission();
        if (
          status === messaging.AuthorizationStatus.AUTHORIZED ||
          status === messaging.AuthorizationStatus.PROVISIONAL
        ) {
          return PermissionStatus.GRANTED;
        }
        manualPermissionRequest();
        return PermissionStatus.DENIED;
      }

      // Android 13+: usar PermissionsAndroid para POST_NOTIFICATIONS
      if (Platform.OS === "android" && Platform.Version >= 33) {
        const result = await PermissionsAndroid.request(
          "android.permission.POST_NOTIFICATIONS",
        );

        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          return PermissionStatus.GRANTED;
        }
        if (result === PermissionsAndroid.RESULTS.DENIED) {
          manualPermissionRequest();
          return PermissionStatus.DENIED;
        }
        // NEVER_ASK_AGAIN
        return PermissionStatus.BLOCKED;
      }

      // Android < 13: notificaciones habilitadas por defecto
      return PermissionStatus.GRANTED;
    } catch (error) {
      console.error("Error solicitando permisos de notificaciones:", error);
      return PermissionStatus.DENIED;
    }
  };

export const checkNotificationPermission =
  async (): Promise<PermissionStatus> => {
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
