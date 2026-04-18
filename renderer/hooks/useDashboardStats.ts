export type DashboardStats = {
  totalEmployees: number;
  totalDevices: number;
  borrowedDevices: number;
  accountingDevices: number;
  overdueDevices: number;
};

export function useDashboardStats(): DashboardStats {
  // TODO: replace with data loaded from sqlite via IPC.
  return {
    totalEmployees: 0,
    totalDevices: 0,
    borrowedDevices: 0,
    accountingDevices: 0,
    overdueDevices: 0
  };
}
