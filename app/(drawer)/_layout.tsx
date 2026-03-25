import CustomDrawer from "@/presentation/ui/drawer/CustomDrawer";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { Drawer } from "expo-router/drawer";
import React from "react";

const _layout = () => {
  const backgroundColor = useThemeColor({}, "background");
  const primaryColor = useThemeColor({}, "primary");
  const secondaryColor = useThemeColor({}, "secondary");

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: backgroundColor,
        },
        sceneStyle: {
          backgroundColor: backgroundColor,
        },
        headerShadowVisible: false,
        headerTitleAlign: "center",
        headerShown: false,
        // Estilos de los items del drawer
        drawerActiveTintColor: "black",
        drawerInactiveTintColor: "black",
        drawerActiveBackgroundColor: secondaryColor,
        drawerInactiveBackgroundColor: primaryColor,
        drawerItemStyle: {
          borderRadius: 50,
          marginVertical: 4,
          width: "90%",
          alignSelf: "center",
        },
        drawerLabelStyle: {
          fontWeight: "semibold",
          fontSize: 18,
          textAlign: "center",
          fontFamily: "roboto",
        },
      }}
    >
      <Drawer.Screen
        name="map/index"
        options={{
          drawerLabel: "Inicio",
          title: "Mapa",
        }}
      />
      <Drawer.Screen
        name="schedule/index"
        options={{
          drawerLabel: "Calendario",
          title: "Calendario de recolección",
        }}
      />
      <Drawer.Screen
        name="recyclinginformation/index"
        options={{
          drawerLabel: "Información sobre reciclaje",
          title: "Información sobre reciclaje",
        }}
      />
      <Drawer.Screen
        name="report/index"
        options={{
          drawerLabel: "Reportes",
          title: "Reportes",
        }}
      />
      <Drawer.Screen
        name="notifications/index"
        options={{
          drawerLabel: "Notificaciones",
          title: "Notificaciones",
        }}
      />
      <Drawer.Screen
        name="profilesettings/index"
        options={{
          drawerLabel: "Perfil",
          title: "Configuración de perfil",
        }}
      />
    </Drawer>
  );
};

export default _layout;
