import { off, onValue, ref, get } from "firebase/database";
import { firebaseDatabase } from "@/core/config/firebase-web";
import { RoutePosition, RouteWaypoint } from "../interfaces/route-realtime";

const isValidPoint = (point: any) =>
  point &&
  typeof point.lat === "number" &&
  Number.isFinite(point.lat) &&
  typeof point.lng === "number" &&
  Number.isFinite(point.lng);

export const getRouteWaypoints = async (
  routeId: number,
): Promise<RouteWaypoint[]> => {
  const snapshot = await get(ref(firebaseDatabase, `routes/${routeId}/waypoints`));
  const rawValue = snapshot.val();

  if (!rawValue) {
    return [];
  }

  if (Array.isArray(rawValue)) {
    return rawValue
      .filter(isValidPoint)
      .map((point) => ({
        seq: point.seq || 0,
        lat: point.lat,
        lng: point.lng,
      }))
      .sort((a, b) => a.seq - b.seq);
  }

  return Object.values(rawValue)
    .filter(isValidPoint)
    .map((point: any) => ({
      seq: point.seq || 0,
      lat: point.lat,
      lng: point.lng,
    }))
    .sort((a, b) => a.seq - b.seq);
};

export const subscribeToRoutePosition = (
  routeId: number,
  onUpdate: (position: RoutePosition | null) => void,
): (() => void) => {
  const positionRef = ref(firebaseDatabase, `routes/${routeId}/position`);

  const handler = onValue(positionRef, (snapshot) => {
    const value = snapshot.val();

    if (!isValidPoint(value)) {
      onUpdate(null);
      return;
    }

    onUpdate({
      lat: value.lat,
      lng: value.lng,
      timestamp: value.timestamp || 0,
    });
  });

  return () => {
    off(positionRef, "value", handler);
  };
};
