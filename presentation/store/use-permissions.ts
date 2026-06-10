import {
  checkLocationPermission,
  requestLocationPermission,
} from "@/core/actions/permissions/location";
import {
  checkNotificationPermission,
  requestNotificationPermission,
} from "@/core/actions/permissions/notifications";
import { PermissionStatus } from "@/infrastructure/interfaces/location";
import { create } from "zustand";

interface PermissionsState {
  locationStatus: PermissionStatus;
  notificationStatus: PermissionStatus;
  requestLocationPermission: () => Promise<PermissionStatus>;
  checkLocationPermission: () => Promise<PermissionStatus>;
  requestNotificationPermission: () => Promise<PermissionStatus>;
  checkNotificationPermission: () => Promise<PermissionStatus>;
}

export const usePermissionsStore = create<PermissionsState>()((set) => ({
  locationStatus: PermissionStatus.CHECKING,
  notificationStatus: PermissionStatus.CHECKING,
  requestLocationPermission: async () => {
    const status = await requestLocationPermission();
    set({ locationStatus: status });
    return status;
  },
  checkLocationPermission: async () => {
    const status = await checkLocationPermission();
    set({ locationStatus: status });
    return status;
  },
  requestNotificationPermission: async () => {
    const status = await requestNotificationPermission();
    set({ notificationStatus: status });
    return status;
  },
  checkNotificationPermission: async () => {
    const status = await checkNotificationPermission();
    set({ notificationStatus: status });
    return status;
  },
}));
