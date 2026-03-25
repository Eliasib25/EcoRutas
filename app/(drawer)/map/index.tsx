import { PermissionStatus } from "@/infrastructure/interfaces/location";
import { usePermissionsStore } from "@/presentation/store/use-permissions";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Permission from "@/presentation/ui/permissions/components/Permission";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import React, { useEffect, useState } from "react";
import { AppState, StyleSheet } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";

const MapsScreen = () => {
  const { locationStatus, checkLocationPermission } = usePermissionsStore();
  const [LocationStatus, setLocationStatus] = useState(locationStatus);

  const Navigation = useNavigation();

  const openMenu = () => {
    Navigation.dispatch(DrawerActions.toggleDrawer);
  };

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

  if (LocationStatus === PermissionStatus.GRANTED) {
    return (
      <DrawerLayout withSafeArea={false}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={{
            latitude: 9.302024,
            longitude: -75.405383,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        />
      </DrawerLayout>
    );
  }

  return (
    <DrawerLayout>
      <Permission />
    </DrawerLayout>
  );
};

export default MapsScreen;

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%",
  },
});
