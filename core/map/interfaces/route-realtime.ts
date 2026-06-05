export interface RoutePosition {
  lat: number;
  lng: number;
  timestamp: number;
}

export interface RouteWaypoint {
  seq: number;
  lat: number;
  lng: number;
}

export interface RouteRealtimeSnapshot {
  waypoints?: RouteWaypoint[];
  position?: RoutePosition;
}
