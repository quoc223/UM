CREATE TABLE employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_code TEXT UNIQUE,
    name TEXT,
    department_id TEXT,
    position TEXT,
    email TEXT,
    phone TEXT,
    device_id TEXT,
    account_name TEXT,
    has_accounting_software INTEGER DEFAULT 0,
    created_at TEXT,
    updated_at TEXT
);

CREATE TABLE departments (
    id TEXT PRIMARY KEY,
    name TEXT
);

CREATE TABLE devices (
    id TEXT PRIMARY KEY,
    device_name TEXT,
    device_type TEXT,
    serial_number TEXT,
    purchase_date TEXT,
    department_id TEXT,
    assigned_to TEXT,
    status TEXT DEFAULT 'ACTIVE'
);

CREATE TABLE device_transfers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    device_id TEXT,
    from_account TEXT,
    from_dept_id TEXT,
    from_user TEXT,
    to_account TEXT,
    to_dept_id TEXT,
    to_user TEXT,
    transfer_date TEXT,
    expected_return TEXT,
    actual_return TEXT,
    reason TEXT,
    transferred_by TEXT,
    status TEXT DEFAULT 'DANG_MUON',
    notes TEXT
);

CREATE INDEX idx_device ON device_transfers(device_id);
CREATE INDEX idx_status ON device_transfers(status);
