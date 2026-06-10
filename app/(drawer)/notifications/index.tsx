import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Notification from "@/presentation/ui/notifications/Notification";
import { StoredNotification } from "@/infrastructure/interfaces/notifications";
import { notificationStorageAdapter } from "@/core/notifications/services/storage-adapter";
import React, { useState, useCallback, useEffect } from "react";
import { View, FlatList, RefreshControl } from "react-native";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useFocusEffect } from "@react-navigation/native";

const NotificationScreen = (): React.JSX.Element => {
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Función para cargar notificaciones
  const loadNotifications = useCallback(async (): Promise<void> => {
    try {
      const storedNotifications =
        await notificationStorageAdapter.getNotificationsSorted();
      setNotifications(storedNotifications);
    } catch (error) {
      console.error("Error cargando notificaciones:", error);
    }
  }, []);

  // Cargar notificaciones cuando la pantalla se enfoca
  useFocusEffect(
    React.useCallback(() => {
      const loadWithLoading = async (): Promise<void> => {
        setLoading(true);
        await loadNotifications();
        setLoading(false);
      };

      loadWithLoading();
    }, [loadNotifications])
  );

  // Suscribirse a nuevas notificaciones persistidas
  useEffect(() => {
    const unsubscribe = notificationStorageAdapter.onNotificationAdded(() => {
      loadNotifications();
    });
    return unsubscribe;
  }, [loadNotifications]);

  // Manejador para Pull-to-Refresh
  const handleRefresh = useCallback(async (): Promise<void> => {
    setRefreshing(true);
    try {
      await loadNotifications();
    } catch (error) {
      console.error("Error recargando notificaciones:", error);
    } finally {
      setRefreshing(false);
    }
  }, [loadNotifications]);

  const renderNotification = ({
    item,
  }: {
    item: StoredNotification;
  }): React.JSX.Element => {
    const date = new Date(item.date);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    const formattedDate = `${day}-${month}-${year}`;

    return (
      <Notification title={item.body} date={formattedDate} hour={item.hour} />
    );
  };

  return (
    <DrawerLayout withContainer={false} title="NOTIFICACIONES">
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ThemedText>Cargando notificaciones...</ThemedText>
        </View>
      ) : notifications.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <ThemedText>No tienes notificaciones</ThemedText>
        </View>
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 8 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        />
      )}
    </DrawerLayout>
  );
};

export default NotificationScreen;
