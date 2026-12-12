export enum PermissionStatus {
  CHECKING = "checking",
  GRANTED = "granted",
  DENIED = "denied",
  BLOCKED = "locked",
  LIMITED = "limited",
  UNAVAILABLE = "unavailable",
  UNDETERMINED = "undetermined",
}

export type StoredNotification = {
  id: string;
  title: string;
  body: string;
  date: string;   // ISO 8601
  hour: string;   // "HH:mm"
};
