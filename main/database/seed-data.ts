export type RawAssignmentRow = {
  rowNo: number;
  departmentCode: string;
  deviceType: string;
  departmentName: string;
  accountName: string;
  deviceCode: string;
  userName: string;
  borrowedTo?: string;
  hasAccountingSoftware: boolean;
  snapshotDate: string; // dd/mm/yyyy
};

export type SeedDepartment = {
  id: string;
  name: string;
};

export type SeedDevice = {
  id: string;
  device_name: string;
  device_type: string;
  purchase_date: string;
  department_id: string;
  assigned_to?: string;
  status: "ACTIVE";
};

export type SeedEmployee = {
  employee_code: string;
  name: string;
  department_id: string;
  position: string;
  device_id?: string;
  account_name: string;
  has_accounting_software: 0 | 1;
  created_at: string;
  updated_at: string;
};

// Dataset provided by user on 2026-04-18.
export const rawAssignmentRows: RawAssignmentRow[] = [
  { rowNo: 1, departmentCode: "BGD", deviceType: "MAY BAN", departmentName: "Ban Giam Doc", accountName: "GD1", deviceCode: "M-04", userName: "NGUYEN NGOC THANG", hasAccountingSoftware: true, snapshotDate: "20/11/2025" },
  { rowNo: 2, departmentCode: "BGD", deviceType: "MAY BAN", departmentName: "Ban Giam Doc", accountName: "GD2", deviceCode: "M-10", userName: "PHAN KIEU LAM", hasAccountingSoftware: true, snapshotDate: "20/11/2025" },
  { rowNo: 3, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN01", deviceCode: "M-12", userName: "TRAN TUAN ANH", borrowedTo: "TTS30-NGOC ANH", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 4, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN02", deviceCode: "M-16", userName: "VU THI LAN HUONG", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 5, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN03", deviceCode: "M-15", userName: "HOANG THI THUY NGA", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 6, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN04", deviceCode: "M-09", userName: "NGUYEN NGO MAI TRAM", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 7, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN05", deviceCode: "M-21", userName: "PHAM NGUYEN LAN ANH", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 8, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN06", deviceCode: "M-18", userName: "NGUYEN HOANG KIEN AN", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 9, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN07", deviceCode: "M-20", userName: "NGUYEN THI NGOC HUONG", borrowedTo: "VU DINH HOANG", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 10, departmentCode: "KIEM TOAN", deviceType: "MAY BAN", departmentName: "Phong Kiem Toan", accountName: "KIEMTOAN08", deviceCode: "M-11", userName: "NGUYEN THI LE TRINH", hasAccountingSoftware: true, snapshotDate: "22/11/2025" },
  { rowNo: 11, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT01", deviceCode: "M-02", userName: "NGUYEN THI YEN", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 12, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT02", deviceCode: "M-06", userName: "TRINH THI CHAU", borrowedTo: "TRAN THI KIEU MY", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 13, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT03", deviceCode: "M-01", userName: "NGUYEN NGOC KHA", borrowedTo: "TRAN THI KIEU MY", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 14, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT04", deviceCode: "M-05", userName: "NGUYEN THI NGOC HUONG", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 15, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT05", deviceCode: "M-07", userName: "NGUYEN VAN TRA", borrowedTo: "NGUYEN THI LE VY", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 16, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT06", deviceCode: "M-03", userName: "NGUYEN ANH QUOC", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 17, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT07", deviceCode: "M-07", userName: "NGUYEN THI LE VY", hasAccountingSoftware: false, snapshotDate: "21/11/2025" },
  { rowNo: 18, departmentCode: "KE TOAN", deviceType: "MAY BAN", departmentName: "Phong Ke Toan", accountName: "KT08", deviceCode: "M-22", userName: "NGUYEN THI TUYET NGOC", borrowedTo: "ANH KIET", hasAccountingSoftware: true, snapshotDate: "21/11/2025" },
  { rowNo: 23, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS07", deviceCode: "M-17", userName: "NGUYEN VIET TUNG", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 24, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS11", deviceCode: "M-19", userName: "TRAN THI CAM TUYET", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 25, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS09", deviceCode: "M-11", userName: "NGUYEN THI LE TRINH", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 22, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS06", deviceCode: "M-01", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 26, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS29", deviceCode: "M-20", userName: "", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 31, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS15", deviceCode: "M-01", userName: "PKT1-VU THI HOANG HA", hasAccountingSoftware: true, snapshotDate: "27/11/2025" },
  { rowNo: 36, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS20", deviceCode: "M-13", userName: "PKT2-TUAN PHAT", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 19, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS01", deviceCode: "M-13 LAP-13-SEP", userName: "", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 20, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS02", deviceCode: "M-14", userName: "PKT2-TUAN", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 28, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS12", deviceCode: "LAP-10", userName: "PKT1-Quynh", hasAccountingSoftware: true, snapshotDate: "03/03/2026" },
  { rowNo: 29, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS13", deviceCode: "LAP-01", userName: "PKT2-Lam Dat", hasAccountingSoftware: false, snapshotDate: "03/03/2026" },
  { rowNo: 30, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS14", deviceCode: "", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "03/03/2026" },
  { rowNo: 21, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS03", deviceCode: "LAP-11", userName: "Kieu Linh", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 32, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS16", deviceCode: "", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 33, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS17", deviceCode: "", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 34, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS18", deviceCode: "", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 27, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS10", deviceCode: "LAP-12", userName: "PKT2-QUYNH NHU", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 35, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS19", deviceCode: "LAP-CYEN", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 37, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS22", deviceCode: "LAP-06", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 38, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS23", deviceCode: "LAP-08", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 39, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS24", deviceCode: "LAP-07", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 40, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS25", deviceCode: "", userName: "PKT1-Kieu Oanh", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 41, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS26", deviceCode: "LAP-09", userName: "Khong nguoi dung", hasAccountingSoftware: true, snapshotDate: "23/11/2025" },
  { rowNo: 42, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS28", deviceCode: "LAP-05-SEP", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 43, departmentCode: "THUC TAP", deviceType: "MAY BAN", departmentName: "Thuc tap sinh", accountName: "TTS27", deviceCode: "M-20", userName: "PKT1-VO MINH TAN", hasAccountingSoftware: true, snapshotDate: "26/11/2025" },
  { rowNo: 44, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS08", deviceCode: "LAP-03", userName: "PKT1-Khanh Bang", hasAccountingSoftware: true, snapshotDate: "01/12/2025" },
  { rowNo: 45, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS05", deviceCode: "", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "23/11/2025" },
  { rowNo: 46, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS04", deviceCode: "LAP-04", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "01/12/2025" },
  { rowNo: 47, departmentCode: "THUC TAP", deviceType: "LAPTOP", departmentName: "Thuc tap sinh", accountName: "TTS21", deviceCode: "LAP-02", userName: "Khong nguoi dung", hasAccountingSoftware: false, snapshotDate: "01/12/2025" }
];

function toIsoDate(dateValue: string): string {
  const [day, month, year] = dateValue.split("/");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function clean(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.toUpperCase() === "KHONG NGUOI DUNG") {
    return undefined;
  }
  return trimmed;
}

export function buildSeedDepartments(rows: RawAssignmentRow[]): SeedDepartment[] {
  const map = new Map<string, SeedDepartment>();

  for (const row of rows) {
    if (!map.has(row.departmentCode)) {
      map.set(row.departmentCode, {
        id: row.departmentCode,
        name: row.departmentName
      });
    }
  }

  return Array.from(map.values());
}

export function buildSeedDevices(rows: RawAssignmentRow[]): SeedDevice[] {
  const map = new Map<string, SeedDevice>();

  for (const row of rows) {
    const deviceId = clean(row.deviceCode);
    if (!deviceId) {
      continue;
    }

    map.set(deviceId, {
      id: deviceId,
      device_name: deviceId,
      device_type: row.deviceType,
      purchase_date: toIsoDate(row.snapshotDate),
      department_id: row.departmentCode,
      assigned_to: clean(row.userName),
      status: "ACTIVE"
    });
  }

  return Array.from(map.values());
}

export function buildSeedEmployees(rows: RawAssignmentRow[]): SeedEmployee[] {
  const now = new Date().toISOString();
  const results: SeedEmployee[] = [];

  for (const row of rows) {
    const account = clean(row.accountName);
    if (!account) {
      continue;
    }

    results.push({
      employee_code: account,
      name: clean(row.userName) ?? "Chua gan",
      department_id: row.departmentCode,
      position: row.departmentName,
      device_id: clean(row.deviceCode),
      account_name: account,
      has_accounting_software: row.hasAccountingSoftware ? 1 : 0,
      created_at: now,
      updated_at: now
    });
  }

  return results;
}
