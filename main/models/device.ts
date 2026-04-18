export type DeviceStatus = "ACTIVE" | "BORROWED" | "BROKEN" | "RETIRED";

export type Device = {
  id: string;
  deviceName: string;
  deviceType: string;
  serialNumber?: string;
  purchaseDate?: string;
  departmentId?: string;
  assignedTo?: string;
  status: DeviceStatus;
};
