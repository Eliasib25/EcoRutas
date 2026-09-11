import { darkMapStyle } from "@/core/map/constants/map-styles";
import { useColorScheme } from "@/presentation/ui/theme/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useRef, useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Callout, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";
import { useThemeColor } from "../theme/hooks/use-theme-color";

interface LocationPickerProps {
  visible: boolean;
  onConfirm: (lat: number, lng: number) => void;
  onCancel: () => void;
  initialLocation?: { lat: number; lng: number };
}

const DEFAULT_LOCATION = {
  lat: 9.304785,
  lng: -75.393074,
};

const LocationPicker = ({
  visible,
  onConfirm,
  onCancel,
  initialLocation,
}: LocationPickerProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const primaryColor = useThemeColor({}, "primary");
  const backgroundColor = useThemeColor({}, "background");

  const [marker, setMarker] = useState<{
    lat: number;
    lng: number;
  } | null>(initialLocation ?? null);

  const mapRef = useRef<MapView>(null);

  const handleCurrentLocation = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permiso requerido",
        "Necesitamos acceso a tu ubicación para usar esta función.",
      );
      return;
    }
    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;
    setMarker({ lat: latitude, lng: longitude });
    mapRef.current?.animateToRegion(
      {
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      },
      1000,
    );
  }, []);

  const handleMapPress = (e: {
    nativeEvent: { coordinate: { latitude: number; longitude: number } };
  }) => {
    setMarker({
      lat: e.nativeEvent.coordinate.latitude,
      lng: e.nativeEvent.coordinate.longitude,
    });
  };

  const handleConfirm = () => {
    if (marker) {
      onConfirm(marker.lat, marker.lng);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
    >
      <View style={styles.container}>
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          customMapStyle={isDark ? darkMapStyle : []}
          initialRegion={{
            latitude: initialLocation?.lat ?? DEFAULT_LOCATION.lat,
            longitude: initialLocation?.lng ?? DEFAULT_LOCATION.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onPress={handleMapPress}
        >
          {marker && (
            <Marker
              coordinate={{
                latitude: marker.lat,
                longitude: marker.lng,
              }}
              draggable
              onDragEnd={(e) => {
                setMarker({
                  lat: e.nativeEvent.coordinate.latitude,
                  lng: e.nativeEvent.coordinate.longitude,
                });
              }}
            >
              <Callout tooltip>
                <View
                  style={[
                    styles.calloutContainer,
                    isDark && styles.calloutContainerDark,
                  ]}
                >
                  <Text
                    style={[
                      styles.calloutText,
                      isDark && styles.calloutTextDark,
                    ]}
                  >
                    {`Lat: ${marker.lat.toFixed(6)}`}
                  </Text>
                  <Text
                    style={[
                      styles.calloutText,
                      isDark && styles.calloutTextDark,
                    ]}
                  >
                    {`Lng: ${marker.lng.toFixed(6)}`}
                  </Text>
                </View>
              </Callout>
            </Marker>
          )}
        </MapView>

        {/* Header with cancel */}
        <View style={[styles.header, isDark && styles.headerDark]}>
          <Pressable onPress={onCancel} style={styles.headerButton}>
            <Ionicons name="close" size={24} color={isDark ? "#fff" : "#333"} />
          </Pressable>
          <Text style={[styles.headerTitle, isDark && styles.headerTitleDark]}>
            Seleccione la ubicación de su casa
          </Text>
          <View style={styles.headerButton} />
        </View>

        {/* Confirm button */}
        <View style={[styles.footer, isDark && styles.footerDark]}>
          <Pressable
            onPress={handleConfirm}
            disabled={!marker}
            style={[
              styles.confirmButton,
              { backgroundColor: !marker ? "#aaa" : primaryColor },
            ]}
          >
            <Ionicons name="checkmark-circle" size={22} color="#fff" />
            <Text style={styles.confirmButtonText}>
              {marker
                ? "Confirmar ubicación"
                : "Toque el mapa para ubicar su casa"}
            </Text>
          </Pressable>
          <Pressable
            onPress={handleCurrentLocation}
            style={[
              styles.currentLocationButton,
              isDark && styles.currentLocationButtonDark,
            ]}
          >
            <Ionicons
              name="locate"
              size={20}
              color={isDark ? "#fff" : primaryColor}
            />
            <Text
              style={[
                styles.currentLocationButtonText,
                { color: isDark ? "#fff" : primaryColor },
              ]}
            >
              Usar mi ubicación actual
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default LocationPicker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  headerDark: {
    backgroundColor: "rgba(30, 30, 30, 0.95)",
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  headerTitleDark: {
    color: "#fff",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  footerDark: {
    backgroundColor: "rgba(30, 30, 30, 0.95)",
  },
  confirmButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 12,
  },
  confirmButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  currentLocationButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: "rgba(2, 62, 115, 0.08)",
  },
  currentLocationButtonDark: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  currentLocationButtonText: {
    fontSize: 15,
    fontWeight: "500",
  },
  calloutContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: "center",
  },
  calloutContainerDark: {
    backgroundColor: "rgba(30, 30, 30, 0.95)",
  },
  calloutText: {
    fontSize: 13,
    color: "#333",
    fontWeight: "500",
    textAlign: "center",
  },
  calloutTextDark: {
    color: "#fff",
  },
});
