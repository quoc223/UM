// This hook is deprecated - use useDeviceManager instead.
// Kept for backwards compatibility.
import { useMemo } from "react";
import {
  buildSeedDevices,
  buildSeedEmployees,
  rawAssignmentRows
} from "../../main/database/seed-data";

export function useSeedTables() {
  return useMemo(() => {
    const devices = buildSeedDevices(rawAssignmentRows);
    const employees = buildSeedEmployees(rawAssignmentRows);
    return { devices, employees };
  }, []);
}
