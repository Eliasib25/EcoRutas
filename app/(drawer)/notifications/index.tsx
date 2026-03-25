import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Notification from "@/presentation/ui/notifications/Notification";
import React from "react";
import { View } from "react-native";

const notifications = [
  {
    id: 1,
    title: "En 5 minutos pasará el camión recolector por tu ubicación",
    date: "24-03-2026",
    hour: "07:15 A.M.",
  },
  {
    id: 2,
    title: "En 10 minutos pasará el camión recolector por tu ubicación",
    date: "24-03-2026",
    hour: "07:10 A.M.",
  },
  {
    id: 3,
    title: "En 15 minutos pasará el camión recolector por tu ubicación",
    date: "24-03-2026",
    hour: "07:05 A.M.",
  },
  {
    id: 4,
    title: "En 20 minutos pasará el camión recolector por tu ubicación",
    date: "24-03-2026",
    hour: "07:00 A.M.",
  },
];

const NotificationScreen = () => {
  return (
    <DrawerLayout withContainer={false} title="NOTIFICACIONES">
      <View className="items-center flex-1 gap-3">
        {notifications.map(({ id, title, date, hour }) => (
          <Notification key={id} title={title} date={date} hour={hour} />
        ))}
      </View>
    </DrawerLayout>
  );
};

export default NotificationScreen;
