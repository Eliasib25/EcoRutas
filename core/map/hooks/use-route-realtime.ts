import { useCallback, useEffect, useMemo, useState } from "react";

import { getRouteId } from "../utils/get-route-id";
import {
  getRouteWaypoints,
  subscribeToRoutePosition,
} from "../services/firebase-route";
import { RoutePosition, RouteWaypoint } from "../interfaces/route-realtime";

interface RouteRealtimeState {
  routeId?: number;
  position?: RoutePosition | null;
  waypoints: RouteWaypoint[];
  path: RoutePosition[];
  loading: boolean;
  error?: string;
  active: boolean;
}

interface RouteRealtimeResult extends RouteRealtimeState {
  refresh: () => void;
}

export const useRouteRealtime = (): RouteRealtimeResult => {
  const [state, setState] = useState<RouteRealtimeState>({
    waypoints: [],
    path: [],
    loading: true,
    active: false,
  });

  const refresh = useCallback(async () => {
    setState((current) => ({
      ...current,
      loading: true,
      error: undefined,
      path: [],
    }));

    const routeResult = await getRouteId();
    if (!routeResult.ok || !routeResult.routeId) {
      setState((current) => ({
        ...current,
        loading: false,
        error: routeResult.message || "No fue posible obtener la ruta",
        routeId: undefined,
      }));
      return;
    }

    const waypoints = await getRouteWaypoints(routeResult.routeId);

    setState((current) => ({
      ...current,
      routeId: routeResult.routeId,
      waypoints: waypoints,
      loading: false,
    }));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!state.routeId) return;

    const unsubscribe = subscribeToRoutePosition(state.routeId, (position) => {
      setState((current) => {
        const isActive = Boolean(
          position && position.timestamp && position.timestamp !== 0,
        );

        if (!position) {
          return { ...current, position: null, active: false };
        }

        const lastPoint = current.path[current.path.length - 1];
        const isSamePoint =
          lastPoint &&
          lastPoint.lat === position.lat &&
          lastPoint.lng === position.lng;

        return {
          ...current,
          position: position,
          active: isActive,
          path: isSamePoint ? current.path : [...current.path, position],
        };
      });
    });

    return () => {
      unsubscribe();
    };
  }, [state.routeId]);

  return useMemo(() => ({
    ...state,
    refresh,
  }), [state, refresh]);
};
