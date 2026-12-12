import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { getRouteId } from "../utils/get-route-id";
import {
  getRouteWaypoints,
  subscribeToRoutePosition,
} from "../services/firebase-route";
import { RoutePosition, RouteWaypoint } from "../interfaces/route-realtime";

const STALE_TIMEOUT_MS = 15000;
const STALE_CHECK_INTERVAL_MS = 1000;
const CLEAR_DELAY_MS = 1500;
const MAX_POSITION_AGE_MS = 15000;

const isRecentTimestamp = (timestamp: number): boolean => {
  if (!timestamp) return false;
  const ms = timestamp < 1e12 ? timestamp * 1000 : timestamp;
  return Date.now() - ms < MAX_POSITION_AGE_MS;
};

interface RouteRealtimeState {
  routeId?: number;
  position?: RoutePosition | null;
  waypoints: RouteWaypoint[];
  path: RoutePosition[];
  loading: boolean;
  error?: string;
  active: boolean;
  stale: boolean;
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
    stale: false,
  });

  const lastReceivedAtRef = useRef<number | null>(null);
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClearTimer = useCallback(() => {
    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
  }, []);

  const refresh = useCallback(async () => {
    cancelClearTimer();
    lastReceivedAtRef.current = null;
    setState((current) => ({
      ...current,
      loading: true,
      error: undefined,
      path: [],
      stale: false,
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
  }, [cancelClearTimer]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!state.routeId) return;

    const unsubscribe = subscribeToRoutePosition(state.routeId, (position) => {
      setState((current) => {
        const isActive = Boolean(
          position &&
            position.timestamp &&
            position.timestamp !== 0 &&
            isRecentTimestamp(position.timestamp),
        );

        if (!position) {
          return { ...current, position: null, active: false };
        }

        lastReceivedAtRef.current = Date.now();
        cancelClearTimer();

        if (current.stale) {
          return { ...current, position, active: isActive, stale: false };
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
          stale: false,
          path: isSamePoint ? current.path : [...current.path, position],
        };
      });
    });

    return () => {
      unsubscribe();
    };
  }, [state.routeId, cancelClearTimer]);

  useEffect(() => {
    if (!state.routeId) return;

    const interval = setInterval(() => {
      if (clearTimerRef.current) return;

      const last = lastReceivedAtRef.current;
      if (last === null) return;
      if (Date.now() - last < STALE_TIMEOUT_MS) return;

      setState((current) => {
        if (current.stale || !lastReceivedAtRef.current) return current;
        return { ...current, stale: true };
      });

      clearTimerRef.current = setTimeout(() => {
        clearTimerRef.current = null;
        lastReceivedAtRef.current = null;
        setState((current) => {
          if (!current.stale) return current;
          return { ...current, position: null, path: [], active: false };
        });
      }, CLEAR_DELAY_MS);
    }, STALE_CHECK_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      cancelClearTimer();
    };
  }, [state.routeId, cancelClearTimer]);

  return useMemo(
    () => ({
      ...state,
      refresh,
    }),
    [state, refresh],
  );
};
