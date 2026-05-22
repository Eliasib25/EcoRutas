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
import { useAuthStore } from "@/presentation/store/use-auth";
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

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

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
