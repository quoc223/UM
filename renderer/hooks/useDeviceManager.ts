import { useState, useEffect, useCallback, useMemo } from "react";
import * as DB from "../services/database";
import type { SeedDevice, SeedTransfer, ServerAccount, SeedEmployee } from "../../main/database/seed-data";

export type Department = { id: string; name: string; group: string; color: string };

export function useDeviceManager() {
  const [devices, setDevices] = useState<SeedDevice[]>([]);
  const [employees, setEmployees] = useState<SeedEmployee[]>([]);
  const [accounts, setAccounts] = useState<ServerAccount[]>([]);
  const [transfers, setTransfers] = useState<SeedTransfer[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [ready, setReady] = useState(false);

  // ─── Load all data from SQLite ───
  const reload = useCallback(() => {
    setDevices(DB.getDevices());
    setDepartments(DB.getDepartments());
    setTransfers(DB.getTransfers());
    const empRows = DB.getEmployees();
    setEmployees(empRows.map(e => ({
      employeeCode: e.employee_code, name: e.name, departmentCode: e.department_code,
      departmentName: e.department_name, deviceId: e.device_id, accountName: e.account_name,
    })));
    const accRows = DB.getAccounts();
    setAccounts(accRows.map(a => ({
      id: a.id, departmentCode: a.department_code, departmentName: a.department_name,
      assignedDevice: a.assigned_device, assignedUser: a.assigned_user, isActive: !!a.is_active,
    })));
  }, []);

  // ─── Init DB then load ───
  useEffect(() => {
    DB.initDatabase().then(() => { reload(); setReady(true); });
  }, [reload]);

  // ─── Device actions ───
  const addDevice = useCallback((d: SeedDevice) => { DB.addDevice(d); reload(); }, [reload]);
  const editDevice = useCallback((id: string, u: Partial<SeedDevice>) => { DB.updateDevice(id, u); reload(); }, [reload]);
  const deleteDevice = useCallback((id: string) => { DB.deleteDevice(id); reload(); }, [reload]);
  const transferDevice = useCallback((deviceId: string, toDept: string, toDeptName: string, newUser: string, note: string, keepUser: boolean) => {
    DB.transferDevice(deviceId, toDept, toDeptName, newUser, note, keepUser); reload();
  }, [reload]);

  // ─── Employee actions ───
  const addEmployee = useCallback((e: SeedEmployee) => {
    DB.addEmployee({ employee_code: e.employeeCode, name: e.name, department_code: e.departmentCode, department_name: e.departmentName, device_id: e.deviceId, account_name: e.accountName });
    reload();
  }, [reload]);
  const editEmployee = useCallback((code: string, u: Partial<SeedEmployee>) => {
    const map: Record<string, string> = { name:'name', departmentCode:'department_code', departmentName:'department_name', deviceId:'device_id', accountName:'account_name' };
    const dbUpdates: any = {};
    for (const [k, v] of Object.entries(u)) { if (map[k]) dbUpdates[map[k]] = v; }
    DB.updateEmployee(code, dbUpdates); reload();
  }, [reload]);
  const deleteEmployee = useCallback((code: string) => { DB.deleteEmployee(code); reload(); }, [reload]);

  // ─── Account actions ───
  const addAccount = useCallback((a: ServerAccount) => {
    DB.addAccount({ id: a.id, department_code: a.departmentCode, department_name: a.departmentName, assigned_device: a.assignedDevice, assigned_user: a.assignedUser, is_active: a.isActive ? 1 : 0 });
    reload();
  }, [reload]);
  const editAccount = useCallback((id: string, u: Partial<ServerAccount>) => {
    const map: Record<string, string> = { departmentCode:'department_code', departmentName:'department_name', assignedDevice:'assigned_device', assignedUser:'assigned_user' };
    const dbUpdates: any = {};
    for (const [k, v] of Object.entries(u)) { if (map[k]) dbUpdates[map[k]] = v; }
    if (u.isActive !== undefined) dbUpdates.is_active = u.isActive ? 1 : 0;
    DB.updateAccount(id, dbUpdates); reload();
  }, [reload]);
  const deleteAccount = useCallback((id: string) => { DB.deleteAccount(id); reload(); }, [reload]);

  // ─── Department actions ───
  const addDept = useCallback((d: Department) => { DB.addDepartment(d); reload(); }, [reload]);
  const editDept = useCallback((id: string, u: Partial<Department>) => { DB.updateDepartment(id, u); reload(); }, [reload]);
  const deleteDept = useCallback((id: string) => { DB.deleteDepartment(id); reload(); }, [reload]);

  // ─── Stats ───
  const stats = useMemo(() => {
    const total = devices.length;
    const inUse = devices.filter(d => d.currentUser.trim() !== '').length;
    const free = total - inUse;
    const desktops = devices.filter(d => d.deviceType === "MÁY BÀN").length;
    const laptops = devices.filter(d => d.deviceType === "LAPTOP").length;
    const byDept = departments.map(dept => ({
      ...dept,
      count: devices.filter(d => d.departmentCode === dept.id).length,
      inUse: devices.filter(d => d.departmentCode === dept.id && d.currentUser.trim() !== '').length,
    }));
    return { total, inUse, free, desktops, laptops, byDept };
  }, [devices, departments]);

  // ─── Reset ───
  const resetData = useCallback(() => { DB.resetDatabase(); reload(); }, [reload]);

  return {
    devices, employees, accounts, transfers, departments, stats, ready,
    addDevice, editDevice, deleteDevice, transferDevice,
    addEmployee, editEmployee, deleteEmployee,
    addAccount, editAccount, deleteAccount,
    addDept, editDept, deleteDept,
    resetData,
  };
}
