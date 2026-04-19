import initSqlJs, { type Database } from "sql.js";
import {
  rawAssignmentRows,
  DEPARTMENTS,
  buildSampleTransfers,
  buildSeedAccounts,
  buildSeedDevices,
  buildSeedEmployees,
  inferDepartmentCodeFromAccountId,
  type SeedDevice,
  type SeedTransfer,
} from "../../main/database/seed-data";
import type { Department } from "../hooks/useDeviceManager";

const SQL_WASM_URL = "https://sql.js.org/dist/sql-wasm.wasm";
const IDB_KEY = "um-sqlite-db-v4";

let db: Database | null = null;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS departments (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    "group" TEXT NOT NULL,
    color TEXT NOT NULL DEFAULT '#3b82f6'
);
CREATE TABLE IF NOT EXISTS accounts (
    id TEXT PRIMARY KEY,
    department_code TEXT NOT NULL REFERENCES departments(id) ON UPDATE CASCADE,
    assigned_device TEXT NOT NULL DEFAULT '',
    assigned_user TEXT NOT NULL DEFAULT '',
    is_active INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS devices (
    id TEXT PRIMARY KEY,
    device_name TEXT NOT NULL,
    device_type TEXT NOT NULL,
    account_name TEXT REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE SET NULL,
    secondary_user TEXT NOT NULL DEFAULT '',
    snapshot_date TEXT NOT NULL DEFAULT '',
    hardware_info TEXT NOT NULL DEFAULT '',
    suggestion TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS employees (
    employee_code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    department_code TEXT NOT NULL REFERENCES departments(id) ON UPDATE CASCADE,
    account_name TEXT REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS transfers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    device_id TEXT NOT NULL,
    from_dept TEXT NOT NULL,
    to_dept TEXT NOT NULL,
    from_user TEXT NOT NULL DEFAULT '',
    to_user TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_device_account ON devices(account_name);
CREATE INDEX IF NOT EXISTS idx_device_name ON devices(device_name);
CREATE INDEX IF NOT EXISTS idx_employee_account ON employees(account_name);
CREATE INDEX IF NOT EXISTS idx_employee_dept ON employees(department_code);
CREATE INDEX IF NOT EXISTS idx_account_dept ON accounts(department_code);
CREATE INDEX IF NOT EXISTS idx_transfer_device ON transfers(device_id);
`;

type Statement = { sql: string; params: any[] };

type DeviceEntity = {
  id: string;
  device_name: string;
  device_type: string;
  account_name: string | null;
  secondary_user: string;
  snapshot_date: string;
  hardware_info: string;
  suggestion: string;
};

type DeviceViewRow = {
  id: string;
  device_name: string;
  device_type: string;
  department_code: string;
  department_name: string;
  account_name: string;
  current_user: string;
  secondary_user: string;
  snapshot_date: string;
  hardware_info: string;
  suggestion: string;
};

type AccountEntity = {
  id: string;
  department_code: string;
  assigned_device: string;
  assigned_user: string;
  is_active: number;
};

export type AccountRow = {
  id: string;
  department_code: string;
  department_name: string;
  assigned_device: string;
  assigned_user: string;
  is_active: number;
};

type EmployeeEntity = {
  employee_code: string;
  name: string;
  department_code: string;
  account_name: string | null;
};

export type EmployeeRow = {
  employee_code: string;
  name: string;
  department_code: string;
  department_name: string;
  device_id: string;
  account_name: string;
};

type LegacyDepartmentRow = {
  id: string;
  name?: string;
  group?: string;
  color?: string;
};

type LegacyDeviceRow = {
  id: string;
  device_name: string;
  device_type: string;
  department_code?: string;
  department_name?: string;
  account_name?: string;
  current_user?: string;
  secondary_user?: string;
  snapshot_date?: string;
  hardware_info?: string;
  suggestion?: string;
};

type LegacyEmployeeRow = {
  employee_code: string;
  name: string;
  department_code?: string;
  department_name?: string;
  device_id?: string;
  account_name?: string;
};

type LegacyAccountRow = {
  id: string;
  department_code?: string;
  department_name?: string;
  assigned_device?: string;
  assigned_user?: string;
  is_active?: number;
};

type LegacyTransferRow = {
  id?: number;
  device_id: string;
  from_dept: string;
  to_dept: string;
  from_user: string;
  to_user: string;
  date: string;
  note: string;
};

function idbSave(data: Uint8Array): Promise<void> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("um-db-store", 1);
    req.onupgradeneeded = () => { req.result.createObjectStore("db"); };
    req.onsuccess = () => {
      const tx = req.result.transaction("db", "readwrite");
      tx.objectStore("db").put(data, IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    };
    req.onerror = () => reject(req.error);
  });
}

function idbLoad(): Promise<Uint8Array | null> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("um-db-store", 1);
    req.onupgradeneeded = () => { req.result.createObjectStore("db"); };
    req.onsuccess = () => {
      const tx = req.result.transaction("db", "readonly");
      const getReq = tx.objectStore("db").get(IDB_KEY);
      getReq.onsuccess = () => resolve(getReq.result ?? null);
      getReq.onerror = () => reject(getReq.error);
    };
    req.onerror = () => reject(req.error);
  });
}

async function persist() {
  if (!db) return;
  await idbSave(db.export());
}

function todayStr(): string {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

function trimText(value: string | undefined | null): string {
  return (value ?? "").trim();
}

function maybeNull(value: string | undefined | null): string | null {
  const trimmed = trimText(value);
  return trimmed ? trimmed : null;
}

function departmentCodeOrDefault(value: string | undefined | null): string {
  const trimmed = trimText(value);
  return trimmed || "BGD";
}

function splitSchema() {
  return SCHEMA.split(";").map((part) => part.trim()).filter(Boolean);
}

function applySchema() {
  if (!db) return;
  for (const statement of splitSchema()) {
    db.run(`${statement};`);
  }
}

function queryAll<T>(sql: string, params: any[] = []): T[] {
  if (!db) return [];
  const result = db.exec(sql, params);
  if (!result.length) return [];
  const { columns, values } = result[0];
  return values.map((row: any[]) => {
    const obj: Record<string, any> = {};
    columns.forEach((col: string, index: number) => { obj[col] = row[index]; });
    return obj as T;
  });
}

function queryOne<T>(sql: string, params: any[] = []): T | undefined {
  return queryAll<T>(sql, params)[0];
}

function run(sql: string, params: any[] = []) {
  if (!db) return;
  db.run(sql, params);
  persist();
}

function runBatch(statements: Statement[]) {
  if (!db) return;
  for (const statement of statements) {
    db.run(statement.sql, statement.params);
  }
  persist();
}

function tableExists(name: string): boolean {
  return !!queryOne<{ name: string }>(
    "SELECT name FROM sqlite_master WHERE type='table' AND name=?",
    [name],
  );
}

function tableColumns(name: string): string[] {
  if (!tableExists(name)) return [];
  return queryAll<{ name: string }>(`PRAGMA table_info(${name})`).map((row) => row.name);
}

function isLegacyCoreSchema(): boolean {
  const deviceCols = tableColumns("devices");
  const employeeCols = tableColumns("employees");
  const accountCols = tableColumns("accounts");

  return (
    deviceCols.includes("department_code") ||
    deviceCols.includes("current_user") ||
    employeeCols.includes("department_name") ||
    employeeCols.includes("device_id") ||
    accountCols.includes("department_name")
  );
}

function findDeviceIdForAssignment(deviceName: string, accountId: string): string | null {
  const name = trimText(deviceName);
  const accountKey = trimText(accountId);
  if (!name || !accountKey) return null;

  const row = queryOne<{ id: string }>(
    `SELECT id
     FROM devices
     WHERE device_name=?
     ORDER BY
       CASE
         WHEN account_name=? THEN 0
         WHEN account_name IS NULL THEN 1
         WHEN TRIM(COALESCE(account_name, ''))='' THEN 1
         ELSE 2
       END,
       id
     LIMIT 1`,
    [name, accountKey],
  );

  return row?.id ?? null;
}

function syncDeviceLinkForAccount(stmts: Statement[], accountId: string, deviceName: string) {
  const accountKey = trimText(accountId);
  if (!accountKey) return;

  const targetName = trimText(deviceName);
  if (!targetName) {
    stmts.push({ sql: "UPDATE devices SET account_name=NULL WHERE account_name=?", params: [accountKey] });
    return;
  }

  const targetId = findDeviceIdForAssignment(targetName, accountKey);
  if (!targetId) return;

  stmts.push({
    sql: "UPDATE devices SET account_name=NULL WHERE account_name=? AND id<>?",
    params: [accountKey, targetId],
  });
  stmts.push({
    sql: "UPDATE devices SET account_name=?, snapshot_date=? WHERE id=?",
    params: [accountKey, todayStr(), targetId],
  });
}

function syncEmployeeLinkForAccount(stmts: Statement[], accountId: string, userName: string, departmentCode: string) {
  const accountKey = trimText(accountId);
  const name = trimText(userName);
  if (!accountKey || !name) return;

  const deptCode = departmentCodeOrDefault(departmentCode);
  stmts.push({
    sql: "INSERT OR IGNORE INTO employees (employee_code, name, department_code, account_name) VALUES (?,?,?,?)",
    params: [accountKey, name, deptCode, accountKey],
  });
  stmts.push({
    sql: "UPDATE employees SET name=?, department_code=?, account_name=? WHERE account_name=? OR employee_code=?",
    params: [name, deptCode, accountKey, accountKey, accountKey],
  });
}

function migrateLegacySchema() {
  if (!db) return;

  const legacyDepartments = tableExists("departments")
    ? queryAll<LegacyDepartmentRow>('SELECT * FROM departments')
    : [];
  const legacyAccounts = tableExists("accounts")
    ? queryAll<LegacyAccountRow>('SELECT * FROM accounts')
    : [];
  const legacyDevices = tableExists("devices")
    ? queryAll<LegacyDeviceRow>('SELECT * FROM devices')
    : [];
  const legacyEmployees = tableExists("employees")
    ? queryAll<LegacyEmployeeRow>('SELECT * FROM employees')
    : [];
  const legacyTransfers = tableExists("transfers")
    ? queryAll<LegacyTransferRow>('SELECT * FROM transfers')
    : [];

  const departments = legacyDepartments.length > 0
    ? legacyDepartments.map((row) => ({
        id: row.id,
        name: trimText(row.name) || row.id,
        group: trimText(row.group) || row.id,
        color: trimText(row.color) || "#3b82f6",
      }))
    : DEPARTMENTS;

  const accountMap = new Map<string, AccountEntity>();
  const employeeMap = new Map<string, EmployeeEntity>();

  const touchAccount = (
    accountId: string,
    departmentCode: string | undefined,
    assignedDevice: string | undefined,
    assignedUser: string | undefined,
    isActive: number | undefined,
  ) => {
    const id = trimText(accountId);
    if (!id) return;

    const prev = accountMap.get(id);
    accountMap.set(id, {
      id,
      department_code: departmentCodeOrDefault(departmentCode ?? prev?.department_code),
      assigned_device: trimText(assignedDevice) || prev?.assigned_device || "",
      assigned_user: trimText(assignedUser) || prev?.assigned_user || "",
      is_active: trimText(assignedUser) ? 1 : (isActive ?? prev?.is_active ?? 0),
    });
  };

  for (const account of legacyAccounts) {
    touchAccount(
      account.id,
      account.department_code,
      account.assigned_device,
      account.assigned_user,
      account.is_active,
    );
  }

  for (const device of legacyDevices) {
    const accountId = trimText(device.account_name);
    if (accountId) {
      touchAccount(
        accountId,
        device.department_code,
        device.device_name,
        device.current_user,
        trimText(device.current_user) ? 1 : 0,
      );
    }
  }

  for (const employee of legacyEmployees) {
    employeeMap.set(employee.employee_code, {
      employee_code: employee.employee_code,
      name: employee.name,
      department_code: departmentCodeOrDefault(employee.department_code),
      account_name: maybeNull(employee.account_name),
    });

    const accountId = trimText(employee.account_name);
    if (accountId) {
      touchAccount(
        accountId,
        employee.department_code,
        employee.device_id,
        employee.name,
        trimText(employee.name) ? 1 : 0,
      );
    }
  }

  const nextDevices: DeviceEntity[] = legacyDevices.map((device) => ({
    id: device.id,
    device_name: device.device_name,
    device_type: device.device_type,
    account_name: maybeNull(device.account_name),
    secondary_user: device.secondary_user ?? "",
    snapshot_date: device.snapshot_date ?? "",
    hardware_info: device.hardware_info ?? "",
    suggestion: device.suggestion ?? "",
  }));

  db.run("DROP TABLE IF EXISTS transfers");
  db.run("DROP TABLE IF EXISTS devices");
  db.run("DROP TABLE IF EXISTS employees");
  db.run("DROP TABLE IF EXISTS accounts");
  db.run("DROP TABLE IF EXISTS departments");
  applySchema();

  for (const department of departments) {
    db.run('INSERT INTO departments (id, name, "group", color) VALUES (?,?,?,?)', [
      department.id,
      department.name,
      department.group,
      department.color,
    ]);
  }

  for (const account of accountMap.values()) {
    db.run("INSERT INTO accounts VALUES (?,?,?,?,?)", [
      account.id,
      departmentCodeOrDefault(account.department_code),
      account.assigned_device,
      account.assigned_user,
      account.is_active,
    ]);
  }

  for (const device of nextDevices) {
    db.run("INSERT INTO devices VALUES (?,?,?,?,?,?,?,?)", [
      device.id,
      device.device_name,
      device.device_type,
      device.account_name,
      device.secondary_user,
      device.snapshot_date,
      device.hardware_info,
      device.suggestion,
    ]);
  }

  for (const employee of employeeMap.values()) {
    db.run("INSERT INTO employees VALUES (?,?,?,?)", [
      employee.employee_code,
      employee.name,
      departmentCodeOrDefault(employee.department_code),
      employee.account_name,
    ]);
  }

  for (const transfer of legacyTransfers) {
    db.run(
      "INSERT INTO transfers (device_id, from_dept, to_dept, from_user, to_user, date, note) VALUES (?,?,?,?,?,?,?)",
      [
        transfer.device_id,
        transfer.from_dept,
        transfer.to_dept,
        transfer.from_user,
        transfer.to_user,
        transfer.date,
        transfer.note,
      ],
    );
  }
}

function seedData() {
  if (!db) return;

  const count = queryOne<{ count: number }>("SELECT COUNT(*) AS count FROM accounts")?.count ?? 0;
  if (count > 0) return;

  for (const department of DEPARTMENTS) {
    db.run('INSERT OR IGNORE INTO departments (id, name, "group", color) VALUES (?,?,?,?)', [
      department.id,
      department.name,
      department.group,
      department.color,
    ]);
  }

  for (const account of buildSeedAccounts(rawAssignmentRows)) {
    db.run("INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)", [
      account.id,
      account.departmentCode,
      account.assignedDevice,
      account.assignedUser,
      account.isActive ? 1 : 0,
    ]);
  }

  for (const device of buildSeedDevices(rawAssignmentRows)) {
    db.run("INSERT OR IGNORE INTO devices VALUES (?,?,?,?,?,?,?,?)", [
      device.id,
      device.deviceName,
      device.deviceType,
      maybeNull(device.accountName),
      device.secondaryUser,
      device.snapshotDate,
      device.hardwareInfo,
      device.suggestion,
    ]);
  }

  for (const employee of buildSeedEmployees(rawAssignmentRows)) {
    db.run("INSERT OR IGNORE INTO employees VALUES (?,?,?,?)", [
      employee.employeeCode,
      employee.name,
      employee.departmentCode,
      maybeNull(employee.accountName),
    ]);
  }

  for (const transfer of buildSampleTransfers()) {
    db.run(
      "INSERT INTO transfers (device_id, from_dept, to_dept, from_user, to_user, date, note) VALUES (?,?,?,?,?,?,?)",
      [
        transfer.deviceId,
        transfer.fromDept,
        transfer.toDept,
        transfer.fromUser,
        transfer.toUser,
        transfer.date,
        transfer.note,
      ],
    );
  }
}

function repairNormalizedLinks() {
  if (!db) return;

  const linkedAccounts = queryAll<{ account_name: string; department_code: string }>(`
    SELECT DISTINCT e.account_name AS account_name, e.department_code AS department_code
    FROM employees e
    WHERE e.account_name IS NOT NULL AND TRIM(e.account_name) <> ''
    UNION
    SELECT DISTINCT d.account_name AS account_name, NULL AS department_code
    FROM devices d
    WHERE d.account_name IS NOT NULL AND TRIM(d.account_name) <> ''
  `);

  for (const row of linkedAccounts) {
    const accountId = trimText(row.account_name);
    if (!accountId) continue;
    const inferredDepartment = inferDepartmentCodeFromAccountId(accountId);
    db.run("INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)", [
      accountId,
      departmentCodeOrDefault(inferredDepartment || row.department_code),
      "",
      "",
      0,
    ]);
  }

  const accounts = queryAll<AccountEntity>("SELECT * FROM accounts ORDER BY id");
  for (const account of accounts) {
    const device = queryOne<DeviceEntity>(
      "SELECT * FROM devices WHERE account_name=? ORDER BY id LIMIT 1",
      [account.id],
    );
    const employee = queryOne<EmployeeEntity>(
      "SELECT * FROM employees WHERE account_name=? ORDER BY employee_code LIMIT 1",
      [account.id],
    );

    const departmentCode = departmentCodeOrDefault(
      inferDepartmentCodeFromAccountId(account.id) || account.department_code || employee?.department_code,
    );
    const assignedDevice = trimText(account.assigned_device) || device?.device_name || "";
    const assignedUser = trimText(account.assigned_user) || employee?.name || "";
    const isActive = assignedUser ? 1 : account.is_active;

    db.run(
      "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      [departmentCode, assignedDevice, assignedUser, isActive, account.id],
    );
    db.run("UPDATE employees SET department_code=? WHERE account_name=?", [departmentCode, account.id]);
  }
}

export async function initDatabase(): Promise<void> {
  const SQL = await initSqlJs({ locateFile: () => SQL_WASM_URL });
  const saved = await idbLoad();
  db = saved ? new SQL.Database(saved) : new SQL.Database();

  db.run("PRAGMA foreign_keys = ON;");
  if (isLegacyCoreSchema()) {
    migrateLegacySchema();
  }
  applySchema();
  seedData();
  repairNormalizedLinks();
  await persist();
}

export function getDepartments(): Department[] {
  return queryAll<Department>('SELECT id, name, "group", color FROM departments ORDER BY id');
}

export function addDepartment(department: Department) {
  run('INSERT INTO departments VALUES (?,?,?,?)', [
    department.id,
    department.name,
    department.group,
    department.color,
  ]);
}

export function updateDepartment(id: string, updates: Partial<Department>) {
  const fields: string[] = [];
  const values: any[] = [];

  if (updates.name !== undefined) {
    fields.push("name=?");
    values.push(updates.name);
  }
  if (updates.group !== undefined) {
    fields.push('"group"=?');
    values.push(updates.group);
  }
  if (updates.color !== undefined) {
    fields.push("color=?");
    values.push(updates.color);
  }
  if (!fields.length) return;

  values.push(id);
  run(`UPDATE departments SET ${fields.join(",")} WHERE id=?`, values);
}

export function deleteDepartment(id: string) {
  run("DELETE FROM departments WHERE id=?", [id]);
}

export function getDevices(): SeedDevice[] {
  return queryAll<DeviceViewRow>(`
    SELECT
      d.id,
      d.device_name,
      d.device_type,
      COALESCE(a.department_code, '') AS department_code,
      COALESCE(dep.name, '') AS department_name,
      COALESCE(d.account_name, '') AS account_name,
      COALESCE(a.assigned_user, '') AS current_user,
      d.secondary_user,
      d.snapshot_date,
      d.hardware_info,
      d.suggestion
    FROM devices d
    LEFT JOIN accounts a ON a.id = d.account_name
    LEFT JOIN departments dep ON dep.id = a.department_code
    ORDER BY COALESCE(a.department_code, ''), d.device_name
  `).map((row) => ({
    id: row.id,
    deviceName: row.device_name,
    deviceType: row.device_type,
    departmentCode: row.department_code,
    departmentName: row.department_name,
    accountName: row.account_name,
    currentUser: row.current_user,
    secondaryUser: row.secondary_user,
    isInUse: trimText(row.current_user) !== "",
    snapshotDate: row.snapshot_date,
    hardwareInfo: row.hardware_info || "",
    suggestion: row.suggestion || "",
  }));
}

function getDeviceEditRow(id: string) {
  return queryOne<DeviceViewRow>(`
    SELECT
      d.id,
      d.device_name,
      d.device_type,
      COALESCE(a.department_code, '') AS department_code,
      COALESCE(dep.name, '') AS department_name,
      COALESCE(d.account_name, '') AS account_name,
      COALESCE(a.assigned_user, '') AS current_user,
      d.secondary_user,
      d.snapshot_date,
      d.hardware_info,
      d.suggestion
    FROM devices d
    LEFT JOIN accounts a ON a.id = d.account_name
    LEFT JOIN departments dep ON dep.id = a.department_code
    WHERE d.id=?
  `, [id]);
}

export function addDevice(device: SeedDevice) {
  const accountId = maybeNull(device.accountName);
  const departmentCode = departmentCodeOrDefault(device.departmentCode);
  const currentUser = trimText(device.currentUser);
  const statements: Statement[] = [];

  if (accountId) {
    statements.push({
      sql: "INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)",
      params: [accountId, departmentCode, device.deviceName, currentUser, currentUser ? 1 : 0],
    });
    statements.push({
      sql: "UPDATE devices SET account_name=NULL WHERE account_name=?",
      params: [accountId],
    });
    statements.push({
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [departmentCode, device.deviceName, currentUser, currentUser ? 1 : 0, accountId],
    });
    syncEmployeeLinkForAccount(statements, accountId, currentUser, departmentCode);
  }

  statements.push({
    sql: "INSERT INTO devices VALUES (?,?,?,?,?,?,?,?)",
    params: [
      device.id,
      device.deviceName,
      device.deviceType,
      accountId,
      device.secondaryUser || "",
      todayStr(),
      device.hardwareInfo || "",
      device.suggestion || "",
    ],
  });

  runBatch(statements);
}

export function updateDevice(id: string, updates: Partial<SeedDevice>) {
  const current = getDeviceEditRow(id);
  if (!current) return;

  const oldAccount = maybeNull(current.account_name);
  const newAccount = updates.accountName !== undefined
    ? maybeNull(updates.accountName)
    : oldAccount;
  const newDeviceName = updates.deviceName ?? current.device_name;
  const newDeviceType = updates.deviceType ?? current.device_type;
  const newDepartmentCode = departmentCodeOrDefault(updates.departmentCode ?? current.department_code);
  const newCurrentUser = trimText(updates.currentUser ?? current.current_user);
  const newSecondaryUser = updates.secondaryUser ?? current.secondary_user;
  const newHardwareInfo = updates.hardwareInfo ?? current.hardware_info;
  const newSuggestion = updates.suggestion ?? current.suggestion;

  const statements: Statement[] = [
    {
      sql: `UPDATE devices
            SET device_name=?, device_type=?, account_name=?, secondary_user=?, snapshot_date=?, hardware_info=?, suggestion=?
            WHERE id=?`,
      params: [
        newDeviceName,
        newDeviceType,
        newAccount,
        newSecondaryUser,
        todayStr(),
        newHardwareInfo,
        newSuggestion,
        id,
      ],
    },
  ];

  if (oldAccount && oldAccount !== newAccount) {
    statements.push({
      sql: "UPDATE accounts SET assigned_device='' WHERE id=? AND assigned_device=?",
      params: [oldAccount, current.device_name],
    });
  }

  if (newAccount) {
    statements.push({
      sql: "INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)",
      params: [newAccount, newDepartmentCode, newDeviceName, newCurrentUser, newCurrentUser ? 1 : 0],
    });
    statements.push({
      sql: "UPDATE devices SET account_name=NULL WHERE account_name=? AND id<>?",
      params: [newAccount, id],
    });
    statements.push({
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [newDepartmentCode, newDeviceName, newCurrentUser, newCurrentUser ? 1 : 0, newAccount],
    });
    syncEmployeeLinkForAccount(statements, newAccount, newCurrentUser, newDepartmentCode);
  }

  runBatch(statements);
}

export function deleteDevice(id: string) {
  const current = getDeviceEditRow(id);
  if (!current) return;

  const accountId = maybeNull(current.account_name);
  const statements: Statement[] = [
    { sql: "DELETE FROM devices WHERE id=?", params: [id] },
  ];

  if (accountId) {
    statements.push({
      sql: "UPDATE accounts SET assigned_device='' WHERE id=? AND assigned_device=?",
      params: [accountId, current.device_name],
    });
  }

  runBatch(statements);
}

export function transferDevice(
  deviceId: string,
  toDept: string,
  toDeptName: string,
  newUser: string,
  note: string,
  keepUser: boolean,
) {
  const devices = getDevices();
  const device = devices.find((row) => row.id === deviceId);
  if (!device) return;

  const shouldKeep = keepUser || trimText(newUser) === "";
  const finalUser = shouldKeep ? device.currentUser : trimText(newUser);
  const finalSecondary = shouldKeep ? device.secondaryUser : "";
  const accountId = maybeNull(device.accountName);
  const statements: Statement[] = [
    {
      sql: "UPDATE devices SET secondary_user=?, snapshot_date=? WHERE id=?",
      params: [finalSecondary, todayStr(), deviceId],
    },
    {
      sql: "INSERT INTO transfers (device_id, from_dept, to_dept, from_user, to_user, date, note) VALUES (?,?,?,?,?,?,?)",
      params: [
        device.deviceName,
        device.departmentCode,
        toDept,
        device.currentUser,
        finalUser,
        todayStr(),
        note || `Chuyen -> ${toDeptName}${shouldKeep ? " (giu nguyen)" : ""}`,
      ],
    },
  ];

  if (accountId) {
    statements.push({
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [toDept, device.deviceName, finalUser, finalUser ? 1 : 0, accountId],
    });
    syncEmployeeLinkForAccount(statements, accountId, finalUser, toDept);
  }

  runBatch(statements);
}

export function getEmployees(): EmployeeRow[] {
  return queryAll<EmployeeRow>(`
    SELECT
      e.employee_code,
      e.name,
      COALESCE(a.department_code, e.department_code) AS department_code,
      COALESCE(dep_account.name, dep_employee.name, '') AS department_name,
      COALESCE(a.assigned_device, '') AS device_id,
      COALESCE(e.account_name, '') AS account_name
    FROM employees e
    LEFT JOIN accounts a ON a.id = e.account_name
    LEFT JOIN departments dep_account ON dep_account.id = a.department_code
    LEFT JOIN departments dep_employee ON dep_employee.id = e.department_code
    ORDER BY COALESCE(a.department_code, e.department_code), e.name
  `);
}

function getEmployeeEditRow(code: string) {
  return queryOne<EmployeeRow>(`
    SELECT
      e.employee_code,
      e.name,
      COALESCE(a.department_code, e.department_code) AS department_code,
      COALESCE(dep_account.name, dep_employee.name, '') AS department_name,
      COALESCE(a.assigned_device, '') AS device_id,
      COALESCE(e.account_name, '') AS account_name
    FROM employees e
    LEFT JOIN accounts a ON a.id = e.account_name
    LEFT JOIN departments dep_account ON dep_account.id = a.department_code
    LEFT JOIN departments dep_employee ON dep_employee.id = e.department_code
    WHERE e.employee_code=?
  `, [code]);
}

export function addEmployee(employee: EmployeeRow) {
  const accountId = maybeNull(employee.account_name);
  const departmentCode = departmentCodeOrDefault(employee.department_code);
  const assignedDevice = trimText(employee.device_id);
  const userName = trimText(employee.name);
  const statements: Statement[] = [];

  if (accountId) {
    statements.push({
      sql: "INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)",
      params: [accountId, departmentCode, assignedDevice, userName, userName ? 1 : 0],
    });
    statements.push({
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [departmentCode, assignedDevice, userName, userName ? 1 : 0, accountId],
    });
  }

  statements.push({
    sql: "INSERT INTO employees VALUES (?,?,?,?)",
    params: [employee.employee_code, employee.name, departmentCode, accountId],
  });

  if (accountId) {
    syncDeviceLinkForAccount(statements, accountId, assignedDevice);
  }

  runBatch(statements);
}

export function updateEmployee(code: string, updates: Partial<EmployeeRow>) {
  const current = getEmployeeEditRow(code);
  if (!current) return;

  const oldAccount = maybeNull(current.account_name);
  const newAccount = updates.account_name !== undefined
    ? maybeNull(updates.account_name)
    : oldAccount;
  const newName = trimText(updates.name ?? current.name);
  const newDepartmentCode = departmentCodeOrDefault(updates.department_code ?? current.department_code);
  const newDeviceId = trimText(updates.device_id ?? current.device_id);

  const statements: Statement[] = [
    {
      sql: "UPDATE employees SET name=?, department_code=?, account_name=? WHERE employee_code=?",
      params: [newName, newDepartmentCode, newAccount, code],
    },
  ];

  if (oldAccount && oldAccount !== newAccount) {
    statements.push({
      sql: "UPDATE accounts SET assigned_user='' WHERE id=? AND assigned_user=?",
      params: [oldAccount, current.name],
    });
  }

  if (newAccount) {
    statements.push({
      sql: "INSERT OR IGNORE INTO accounts VALUES (?,?,?,?,?)",
      params: [newAccount, newDepartmentCode, newDeviceId, newName, newName ? 1 : 0],
    });
    statements.push({
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [newDepartmentCode, newDeviceId, newName, newName ? 1 : 0, newAccount],
    });
    syncDeviceLinkForAccount(statements, newAccount, newDeviceId);
  }

  runBatch(statements);
}

export function deleteEmployee(code: string) {
  const current = getEmployeeEditRow(code);
  if (!current) return;

  const accountId = maybeNull(current.account_name);
  const statements: Statement[] = [
    { sql: "DELETE FROM employees WHERE employee_code=?", params: [code] },
  ];

  if (accountId) {
    statements.push({
      sql: "UPDATE accounts SET assigned_user='', is_active=0 WHERE id=? AND assigned_user=?",
      params: [accountId, current.name],
    });
  }

  runBatch(statements);
}

export function getAccounts(): AccountRow[] {
  return queryAll<AccountRow>(`
    SELECT
      a.id,
      a.department_code,
      COALESCE(dep.name, '') AS department_name,
      a.assigned_device,
      a.assigned_user,
      a.is_active
    FROM accounts a
    LEFT JOIN departments dep ON dep.id = a.department_code
    ORDER BY a.department_code, a.id
  `);
}

export function addAccount(account: AccountRow) {
  const departmentCode = departmentCodeOrDefault(account.department_code);
  const assignedDevice = trimText(account.assigned_device);
  const assignedUser = trimText(account.assigned_user);
  const statements: Statement[] = [
    {
      sql: "INSERT INTO accounts VALUES (?,?,?,?,?)",
      params: [account.id, departmentCode, assignedDevice, assignedUser, account.is_active],
    },
  ];

  syncDeviceLinkForAccount(statements, account.id, assignedDevice);
  syncEmployeeLinkForAccount(statements, account.id, assignedUser, departmentCode);
  runBatch(statements);
}

export function updateAccount(id: string, updates: Partial<AccountRow>) {
  const current = getAccounts().find((row) => row.id === id);
  if (!current) return;

  const next: AccountRow = {
    id,
    department_code: departmentCodeOrDefault(updates.department_code ?? current.department_code),
    department_name: updates.department_name ?? current.department_name,
    assigned_device: trimText(updates.assigned_device ?? current.assigned_device),
    assigned_user: trimText(updates.assigned_user ?? current.assigned_user),
    is_active: updates.is_active ?? current.is_active,
  };

  const statements: Statement[] = [
    {
      sql: "UPDATE accounts SET department_code=?, assigned_device=?, assigned_user=?, is_active=? WHERE id=?",
      params: [next.department_code, next.assigned_device, next.assigned_user, next.is_active, id],
    },
    {
      sql: "UPDATE employees SET department_code=? WHERE account_name=?",
      params: [next.department_code, id],
    },
  ];

  syncDeviceLinkForAccount(statements, id, next.assigned_device);
  syncEmployeeLinkForAccount(statements, id, next.assigned_user, next.department_code);
  runBatch(statements);
}

export function deleteAccount(id: string) {
  const statements: Statement[] = [
    { sql: "UPDATE devices SET account_name=NULL WHERE account_name=?", params: [id] },
    { sql: "UPDATE employees SET account_name=NULL WHERE account_name=?", params: [id] },
    { sql: "DELETE FROM accounts WHERE id=?", params: [id] },
  ];

  runBatch(statements);
}

export function getTransfers(): SeedTransfer[] {
  return queryAll<any>("SELECT * FROM transfers ORDER BY id DESC").map((row) => ({
    id: row.id,
    deviceId: row.device_id,
    fromDept: row.from_dept,
    toDept: row.to_dept,
    fromUser: row.from_user,
    toUser: row.to_user,
    date: row.date,
    note: row.note,
  }));
}

export function resetDatabase() {
  if (!db) return;

  db.run("DELETE FROM transfers");
  db.run("DELETE FROM devices");
  db.run("DELETE FROM employees");
  db.run("DELETE FROM accounts");
  db.run("DELETE FROM departments");
  seedData();
  repairNormalizedLinks();
  persist();
}

export function exportDbFile(): Uint8Array | null {
  return db ? db.export() : null;
}
