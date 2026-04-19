-- Enable foreign keys
PRAGMA foreign_keys = ON;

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
