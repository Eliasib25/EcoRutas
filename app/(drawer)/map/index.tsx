import { darkMapStyle } from "@/core/map/constants/map-styles";
import { useRouteRealtime } from "@/core/map/hooks/use-route-realtime";
import { PermissionStatus } from "@/infrastructure/interfaces/location";
import { usePermissionsStore } from "@/presentation/store/use-permissions";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Permission from "@/presentation/ui/permissions/components/Permission";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useColorScheme } from "@/presentation/ui/theme/hooks/use-color-scheme";
import React, { useEffect, useMemo, useState } from "react";
import { AppState, StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";

const MapsScreen = () => {
  const { locationStatus, checkLocationPermission } = usePermissionsStore();
  const [LocationStatus, setLocationStatus] = useState(locationStatus);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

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

  const { position, waypoints, path, loading, error, active } =
    useRouteRealtime();

  const initialRegion = useMemo(() => {
    const firstWaypoint = waypoints[0];
    if (firstWaypoint) {
      return {
        latitude: firstWaypoint.lat,
        longitude: firstWaypoint.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
    }

    if (position) {
      return {
        latitude: position.lat,
        longitude: position.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
    }

    return {
      latitude: 9.302024,
      longitude: -75.405383,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    };
  }, [waypoints, position]);

  const polylineCoordinates = useMemo(() => {
    if (path.length > 0) {
      return path.map((point) => ({
        latitude: point.lat,
        longitude: point.lng,
      }));
    }

    return waypoints.map((point) => ({
      latitude: point.lat,
      longitude: point.lng,
    }));
  }, [path, waypoints]);

  if (LocationStatus === PermissionStatus.GRANTED) {
    return (
      <DrawerLayout withSafeArea={false}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={initialRegion}
          customMapStyle={isDark ? darkMapStyle : []}
        >
          {polylineCoordinates.length > 1 ? (
            <Polyline
              coordinates={polylineCoordinates}
              strokeColor="#3B82F6"
              strokeWidth={4}
            />
          ) : null}
          {position ? (
            <Marker
              coordinate={{
                latitude: position.lat,
                longitude: position.lng,
              }}
              title="Ruta en tiempo real"
            />
          ) : null}
        </MapView>
        {loading || error || !active ? (
          <View
            style={[
              styles.statusContainer,
              {
                backgroundColor: isDark
                  ? "rgba(30, 30, 30, 0.9)"
                  : "rgba(255, 255, 255, 0.9)",
              },
            ]}
          >
            {loading ? (
              <ThemedText className="text-sm">Cargando ruta...</ThemedText>
            ) : null}
            {error ? (
              <ThemedText className="text-sm text-red-500">{error}</ThemedText>
            ) : null}
            {!active && !loading && !error ? (
              <ThemedText className="text-sm">
                La ruta no ha empezado
              </ThemedText>
            ) : null}
          </View>
        ) : null}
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
  statusContainer: {
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    gap: 4,
  },
});
