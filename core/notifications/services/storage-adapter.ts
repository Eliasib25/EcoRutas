import AsyncStorage from "@react-native-async-storage/async-storage";
import { StoredNotification } from "@/infrastructure/interfaces/notifications";

const NOTIFICATIONS_KEY = "@ecorutas/notifications";
const LAST_CLEANUP_DATE_KEY = "@ecorutas/last_cleanup_date";

type NotificationCallback = (notification: StoredNotification) => void;

class NotificationStorageAdapter {
  private listeners: Set<NotificationCallback> = new Set();

  onNotificationAdded(callback: NotificationCallback): () => void {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners(notification: StoredNotification): void {
    this.listeners.forEach((cb) => cb(notification));
  }

  /**
   * Obtener todas las notificaciones almacenadas
   */
  async getNotifications(): Promise<StoredNotification[]> {
    try {
      await this.cleanupOldNotifications();
      const data = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error obteniendo notificaciones:", error);
      return [];
    }
  }

  /**
   * Agregar una nueva notificación
   */
  async addNotification(notification: StoredNotification): Promise<void> {
    try {
      const notifications = await this.getNotifications();
      notifications.push(notification);
      await AsyncStorage.setItem(
        NOTIFICATIONS_KEY,
        JSON.stringify(notifications)
      );
      this.notifyListeners(notification);
    } catch (error) {
      console.error("Error agregando notificación:", error);
    }
  }

  /**
   * Limpiar notificaciones del día anterior
   * Se ejecuta automáticamente al iniciar la app o cambiar de día
   */
  private async cleanupOldNotifications(): Promise<void> {
    try {
      const lastCleanupDate = await AsyncStorage.getItem(LAST_CLEANUP_DATE_KEY);
      const today = new Date().toDateString();

      // Si la última limpieza fue hoy, no hacer nada
      if (lastCleanupDate === today) {
        return;
      }

      // Obtener notificaciones actuales
      const data = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
      const notifications: StoredNotification[] = data ? JSON.parse(data) : [];

      if (notifications.length === 0) {
        // Actualizar fecha de limpieza aunque no haya notificaciones
        await AsyncStorage.setItem(LAST_CLEANUP_DATE_KEY, today);
        return;
      }

      // Filtrar notificaciones de hoy
      const today_start = new Date(today);
      today_start.setHours(0, 0, 0, 0);

      const todayNotifications = notifications.filter((notif) => {
        const notifDate = new Date(notif.date);
        return notifDate >= today_start;
      });

      // Guardar solo notificaciones de hoy
      await AsyncStorage.setItem(
        NOTIFICATIONS_KEY,
        JSON.stringify(todayNotifications)
      );

      // Actualizar fecha de última limpieza
      await AsyncStorage.setItem(LAST_CLEANUP_DATE_KEY, today);

      console.log(
        `Limpieza ejecutada: ${notifications.length - todayNotifications.length} notificaciones removidas`
      );
    } catch (error) {
      console.error("Error en cleanup de notificaciones:", error);
    }
  }

  /**
   * Limpiar todas las notificaciones
   */
  async clearAllNotifications(): Promise<void> {
    try {
      await AsyncStorage.removeItem(NOTIFICATIONS_KEY);
      console.log("Todas las notificaciones han sido eliminadas");
    } catch (error) {
      console.error("Error limpiando notificaciones:", error);
    }
  }

  /**
   * Obtener notificaciones ordenadas de más reciente a más antigua
   */
  async getNotificationsSorted(): Promise<StoredNotification[]> {
    const notifications = await this.getNotifications();
    return notifications.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }
}

export const notificationStorageAdapter = new NotificationStorageAdapter();
