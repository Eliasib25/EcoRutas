import { PermissionStatus } from "@/infrastructure/interfaces/location";
import DrawerLayout from "@/presentation/layouts/DrawerLayout";
import Permission from "@/presentation/permissions/Permission";
import { usePermissionsStore } from "@/presentation/store/use-permissions";
import ThemedText from "@/presentation/theme/components/themed-text";
import React, { useEffect, useState } from "react";
import { AppState, ScrollView, View } from "react-native";

const MapsScreen = () => {
  const { locationStatus, checkLocationPermission } = usePermissionsStore();
  const [LocationStatus, setLocationStatus] = useState(locationStatus);

  useEffect(() => {
    setLocationStatus(locationStatus);
  }, [locationStatus]);

  useEffect(() => {
    checkLocationPermission();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "active") {
        checkLocationPermission();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <DrawerLayout withContainer={false}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flex: 1 }}>
        {LocationStatus === PermissionStatus.GRANTED ? (
          <View className="items-center justify-center flex-1">
            <ThemedText className="text-xl">Maps Screen</ThemedText>
          </View>
        ) : LocationStatus !== PermissionStatus.CHECKING ? (
          <Permission />
        ) : (
          <View className="items-center justify-center flex-1">
            <ThemedText className="text-xl">Checking permissions...</ThemedText>
          </View>
        )}
      </ScrollView>
    </DrawerLayout>
  );
};

export default MapsScreen;
