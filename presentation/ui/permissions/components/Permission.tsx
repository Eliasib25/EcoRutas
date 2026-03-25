import { usePermissionsStore } from "@/presentation/store/use-permissions";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";
import ThemedButton from "../../theme/components/themed-button";
import ThemedText from "../../theme/components/themed-text";
import { useThemeColor } from "../../theme/hooks/use-theme-color";

const Permission = () => {
  const { locationStatus, requestLocationPermission } = usePermissionsStore();
  const primaryColor = useThemeColor({}, "primary");

  return (
    <View className="items-center justify-center flex-1">
      <View className="items-center gap-4 p-6 mx-4 bg-gray-100 shadow-lg dark:shadow-none dark:bg-zinc-800 rounded-3xl">
        <Ionicons name="location" size={40} color={primaryColor} />
        <ThemedText type="h2" className="font-bold text-center">
          Permiso de ubicación
        </ThemedText>

        <ThemedText className="text-base text-center">
          Se necesita permiso para acceder a la ubicación
        </ThemedText>

        <ThemedText className="text-sm text-center opacity-60">
          Estado actual: {locationStatus}
        </ThemedText>

        <ThemedButton textSize="text-xl" onPress={requestLocationPermission}>
          Permitir
        </ThemedButton>
      </View>
    </View>
  );
};

export default Permission;
