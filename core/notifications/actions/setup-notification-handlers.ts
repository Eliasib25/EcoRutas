import notifee from "@notifee/react-native";
import messaging from "@react-native-firebase/messaging";
import { Platform } from "react-native";
import { notificationStorageAdapter } from "../services/storage-adapter";

/**
 * Crea un canal de notificaciones para Android
 * Los canales son obligatorios en Android 8.0+
 */
const createNotificationChannel = async (): Promise<void> => {
  try {
    await notifee.createChannel({
      id: "ecorutas-reminders",
      name: "Recordatorios de recolección",
      description: "Notificaciones de recordatorio para recolección de basura",
      importance: 4, // High importance
      sound: "default",
      vibration: true,
      lights: true,
      lightColor: "#70E67C",
    });
    // console.log("✓ Canal de notificaciones creado");
  } catch (error) {
    console.error("Error creando canal de notificaciones:", error);
  }
};

/**
 * Muestra una notificación visual en foreground usando notifee
 */
const displayForegroundNotification = async (
  title: string,
  body: string,
): Promise<void> => {
  try {
    await notifee.displayNotification({
      title: title,
      body: body,
      android: {
        channelId: "ecorutas-reminders",
        pressAction: { id: "default" },
        color: "#70E67C",
        importance: 4, // HIGH
      },
      ios: {
        sound: "default",
      },
    });
  } catch (error) {
    console.error("Error mostrando notificación en foreground:", error);
  }
};

/**
 * Configura los handlers para notificaciones de Firebase Cloud Messaging
 * Maneja notificaciones en foreground, background y respuestas del usuario
 */
export const setupNotificationHandlers = async (): Promise<void> => {
  try {
    // Crear canal de notificaciones para Android
    if (Platform.OS === "android") {
      await createNotificationChannel();
    }

    // Solicitar permisos de notificaciones
    const authorizationStatus = await messaging().requestPermission();

    if (
      authorizationStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authorizationStatus === messaging.AuthorizationStatus.PROVISIONAL
    ) {
      console.log("✓ Permisos de notificaciones concedidos");
    } else {
      console.warn("Permisos de notificaciones no concedidos");
    }

    // Handler para notificaciones recibidas en foreground
    messaging().onMessage(async (remoteMessage) => {
      try {
        // console.log("📬 Notificación recibida en foreground:", remoteMessage);

        const id = remoteMessage.messageId || `${Date.now()}`;
        const title =
          remoteMessage.notification?.title || "Notificación de EcoRutas";
        const body =
          remoteMessage.notification?.body || "Tienes un nuevo recordatorio";
        const timestamp = Date.now();

        // Formatear fecha y hora
        const date = new Date(timestamp);
        const isoDate = date.toISOString();
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const period = hours >= 12 ? "p.m." : "a.m.";
        const displayHours = hours % 12 || 12;
        const hour = `${displayHours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")} ${period}`;

        // Persistir notificación en AsyncStorage
        await notificationStorageAdapter.addNotification({
          id,
          title,
          body,
          date: isoDate,
          hour,
        });

        // console.log("✓ Notificación guardada en AsyncStorage");

        // Mostrar notificación visual en foreground
        await displayForegroundNotification(title, body);
      } catch (error) {
        console.error("Error al procesar notificación en foreground:", error);
      }
    });

    // Handler para notificaciones en background (cuando el usuario hace tap)
    messaging().onNotificationOpenedApp((remoteMessage) => {
      try {
        // console.log("📭 Notificación abierta desde background:", remoteMessage);
      } catch (error) {
        console.error("Error procesando notificación en background:", error);
      }
    });

    // Handler para notificaciones que abren la app cuando estaba cerrada
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          try {
            // console.log(
            //   "📴 Notificación abierta desde estado cerrado:",
            //   remoteMessage,
            // );
          } catch (error) {
            console.error("Error procesando notificación inicial:", error);
          }
        }
      })
      .catch(() => {});

    // console.log("✓ Handlers de notificaciones configurados exitosamente");
  } catch (error) {
    console.error("Error configurando notification handlers:", error);
  }
};
