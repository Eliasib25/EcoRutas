import { AUTH_USER_KEY } from "@/core/auth/constants/auth-storage";
import { User } from "@/core/auth/interface/user";
import { darkMapStyle } from "@/core/map/constants/map-styles";
import { useRouteRealtime } from "@/core/map/hooks/use-route-realtime";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";
import { PermissionStatus } from "@/infrastructure/interfaces/location";
import { usePermissionsStore } from "@/presentation/store/use-permissions";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import FAB from "@/presentation/ui/map/FAB";
import Permission from "@/presentation/ui/permissions/components/Permission";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useColorScheme } from "@/presentation/ui/theme/hooks/use-color-scheme";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AppState, Image, StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";

const truckIcon = require("@/assets/images/map/garbage-truck.png");
const homeIcon = require("@/assets/images/map/home.png");

const haversineMeters = (
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number => {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
};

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

  const { position, waypoints, path, loading, error, active, stale } =
    useRouteRealtime();

  const mapRef = useRef<MapView>(null);
  const [isFollowingRoute, setIsFollowingRoute] = useState(true);
  const [showPolyline, setShowPolyline] = useState(true);
  const [homeLocation, setHomeLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const lastCenterRef = useRef<{ lat: number; lng: number } | null>(null);
  const hasInitialCenteredRef = useRef(false);
  const hasAnimatedOnStaleRef = useRef(false);

  useEffect(() => {
    const loadHomeLocation = async () => {
      const user = await SecureStorageAdapter.getObject<User>(AUTH_USER_KEY);
      const lat = Number(user?.last_latitude);
      const lng = Number(user?.last_longitude);
      if (lat && lng) {
        setHomeLocation({ lat, lng });
      }
    };
    loadHomeLocation();
  }, []);

  const moveCameraTo = (lat: number, lng: number) => {
    mapRef.current?.animateCamera({
      center: { latitude: lat, longitude: lng },
      zoom: 18,
    });
    lastCenterRef.current = { lat, lng };
  };

  useEffect(() => {
    if (!position) return;
    if (!isFollowingRoute) return;
    if (!active) return;
    if (stale) return;

    if (!hasInitialCenteredRef.current) {
      hasInitialCenteredRef.current = true;
      moveCameraTo(position.lat, position.lng);
      return;
    }

    const last = lastCenterRef.current;
    if (!last) {
      moveCameraTo(position.lat, position.lng);
      return;
    }

    if (haversineMeters(last, position) > 5) {
      moveCameraTo(position.lat, position.lng);
    }
  }, [position, isFollowingRoute, active, stale]);

  useEffect(() => {
    if (isFollowingRoute && position) {
      moveCameraTo(position.lat, position.lng);
    }
  }, [isFollowingRoute]);

  useEffect(() => {
    if (stale && !hasAnimatedOnStaleRef.current) {
      hasAnimatedOnStaleRef.current = true;
      mapRef.current?.animateCamera(
        {
          center: { latitude: 9.302024, longitude: -75.405383 },
          zoom: 14,
          heading: 0,
          pitch: 0,
        },
        { duration: 1500 },
      );
    } else if (!stale) {
      hasAnimatedOnStaleRef.current = false;
    }
  }, [stale]);

  const focusOnHome = () => {
    if (homeLocation) {
      moveCameraTo(homeLocation.lat, homeLocation.lng);
    }
  };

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
      latitude: 9.304785,
      longitude: -75.393074,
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
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={initialRegion}
          customMapStyle={isDark ? darkMapStyle : []}
          onTouchStart={() => setIsFollowingRoute(false)}
        >
          {showPolyline && polylineCoordinates.length > 1 ? (
            <Polyline
              coordinates={polylineCoordinates}
              strokeColor="#3B82F6"
              strokeWidth={6}
            />
          ) : null}
          {position ? (
            <Marker
              coordinate={{
                latitude: position.lat,
                longitude: position.lng,
              }}
              title="Camión de basuras"
            >
              <Image source={truckIcon} style={{ width: 40, height: 40 }} />
            </Marker>
          ) : null}
          {homeLocation ? (
            <Marker
              coordinate={{
                latitude: homeLocation.lat,
                longitude: homeLocation.lng,
              }}
              title="Mi ubicación"
              tracksViewChanges={false}
            >
              <Image source={homeIcon} style={{ width: 40, height: 40 }} />
            </Marker>
          ) : null}
        </MapView>

        <FAB
          iconName="locate-outline"
          onPress={focusOnHome}
          style={styles.fabLocate}
        />
        <FAB
          iconName={isFollowingRoute ? "walk-outline" : "accessibility-outline"}
          onPress={() => setIsFollowingRoute(!isFollowingRoute)}
          style={styles.fabFollow}
        />
        <FAB
          iconName={showPolyline ? "eye-outline" : "eye-off-outline"}
          onPress={() => setShowPolyline(!showPolyline)}
          style={styles.fabPolyline}
        />
        {loading || error || !active || stale ? (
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
            {stale && !loading && !error ? (
              <ThemedText className="text-sm text-amber-500">
                Sin señal del camión
              </ThemedText>
            ) : null}
            {!active && !loading && !error && !stale ? (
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
  fabLocate: {
    bottom: 96,
    right: 20,
  },
  fabFollow: {
    bottom: 160,
    right: 20,
  },
  fabPolyline: {
    bottom: 224,
    right: 20,
  },
});
