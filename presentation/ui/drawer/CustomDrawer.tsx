import { useAuthStore } from "@/presentation/store/use-auth";
import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { router } from "expo-router";
import React from "react";
import { Pressable, View } from "react-native";
import ThemedText from "../theme/components/themed-text";
import ThemedView from "../theme/components/themed-view";
import { useThemeColor } from "../theme/hooks/use-theme-color";

const CustomDrawer = (props: DrawerContentComponentProps) => {
  const backgroundColor = useThemeColor({}, "background");
  const primaryColor = useThemeColor({}, "primary");
  const { logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.replace("/auth/Login");
  };

  return (
    <DrawerContentScrollView
      style={{ backgroundColor: backgroundColor, flex: 1 }}
      {...props}
    >
      <ThemedView className="gap-32">
        <Pressable
          className="flex-row items-center gap-2"
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={44} color={primaryColor} />
          <ThemedText type="semi-bold" className="text-lg">
            Cerrar sesión
          </ThemedText>
        </Pressable>
        <View className="gap-4">
          <DrawerItemList {...props} />
        </View>
        <View>
          <ThemedText type="h1" className="font-bold text-center">
            EcoRutas
          </ThemedText>
        </View>
      </ThemedView>
    </DrawerContentScrollView>
  );
};

export default CustomDrawer;
