import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css";

import { queryClient } from "@/core/query/query-client";
import { setupNotificationHandlers } from "@/core/notifications/actions/setup-notification-handlers";
import { registerFCMToken } from "@/core/notifications/actions/register-push-token";
import { useAuthStore } from "@/presentation/store/use-auth";
import { usePermissionsStore } from "@/presentation/store/use-permissions";
import { useColorScheme } from "@/presentation/ui/theme/hooks/use-color-scheme";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { useEffect } from "react";
import { View } from "react-native";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const backgroundColor = useThemeColor({}, "background");
  const router = useRouter();
  const segments = useSegments();
  const { status, checkAuth } = useAuthStore();
  const {
    requestNotificationPermission,
    requestLocationPermission,
  } = usePermissionsStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Configurar handlers de notificaciones al montar
  useEffect(() => {
    const initializeNotifications = async (): Promise<void> => {
      await setupNotificationHandlers();
    };
    initializeNotifications();
  }, []);

  // Solicitar permisos de notificación y ubicación al abrir la app
  useEffect(() => {
    const requestPermissions = async (): Promise<void> => {
      await requestNotificationPermission();
      await requestLocationPermission();
    };
    requestPermissions();
  }, [requestNotificationPermission, requestLocationPermission]);

  // Registrar FCM token cuando el usuario esté autenticado
  useEffect(() => {
    if (status === "authenticated") {
      registerFCMToken();
    }
  }, [status]);

  useEffect(() => {
    if (status === "checking") return;

    const inAuthGroup = segments[0] === "auth";

    if (status === "unauthenticated" && !inAuthGroup) {
      router.replace("/auth/Login");
      return;
    }

    if (status === "authenticated" && inAuthGroup) {
      router.replace("/(drawer)/map");
    }
  }, [router, segments, status]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <View style={{ backgroundColor }} className="flex-1">
          <Stack
            screenOptions={{
              headerShown: false,
              animation: "slide_from_right",
            }}
          ></Stack>
          <StatusBar style="auto" />
        </View>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
