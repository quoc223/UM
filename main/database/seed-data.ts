export type RawAssignmentRow = {
  rowNo: number;
  departmentCode: string;
  deviceType: string;
  departmentName: string;
  accountName: string;
  deviceCode: string;
  userName: string;
  secondaryUser?: string;
  isInUse: boolean;
  snapshotDate: string;
};

export type SeedDevice = {
  id: string;
  deviceName: string;
  deviceType: string;
  departmentCode: string;
  departmentName: string;
  accountName: string;
  currentUser: string;
  secondaryUser: string;
  isInUse: boolean;
  snapshotDate: string;
  hardwareInfo: string;
  suggestion: string;
};

export type SeedEmployee = {
  employeeCode: string;
  name: string;
  departmentCode: string;
  departmentName: string;
  deviceId: string;
  accountName: string;
};

export type SeedTransfer = {
  id: number;
  deviceId: string;
  fromDept: string;
  toDept: string;
  fromUser: string;
  toUser: string;
  date: string;
  note: string;
};

/** Server account - tài khoản trên server công ty */
export type ServerAccount = {
  id: string;          // accountName (GD1, KT01, TTS07...)
  departmentCode: string;
  departmentName: string;
  assignedDevice: string;
  assignedUser: string;
  isActive: boolean;
};

export function inferDepartmentCodeFromAccountId(accountId: string): string {
  const normalized = accountId
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z0-9]/g, "");

  if (normalized.startsWith("TTS")) return "THUC TAP";
  if (normalized.startsWith("KIEMTOAN")) return "KIEM TOAN";
  if (normalized.startsWith("KT")) return "KE TOAN";
  if (normalized.startsWith("GD") || normalized.startsWith("BGD")) return "BGD";
  return "";
}

export const rawAssignmentRows: RawAssignmentRow[] = [
  { rowNo:1, departmentCode:"BGD", deviceType:"MÁY BÀN", departmentName:"Ban Giám Đốc", accountName:"GD1", deviceCode:"M-04", userName:"NGUYEN NGOC THANG", isInUse:true, snapshotDate:"20/11/2025" },
  { rowNo:2, departmentCode:"BGD", deviceType:"MÁY BÀN", departmentName:"Ban Giám Đốc", accountName:"GD2", deviceCode:"M-10", userName:"PHAN KIEU LAM", isInUse:true, snapshotDate:"20/11/2025" },
  { rowNo:3, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN01", deviceCode:"M-12", userName:"TRAN TUAN ANH", secondaryUser:"TTS30-NGOC ANH", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:4, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN02", deviceCode:"M-16", userName:"VU THI LAN HUONG", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:5, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN03", deviceCode:"M-15", userName:"HOANG THI THUY NGA", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:6, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN04", deviceCode:"M-09", userName:"NGUYEN NGO MAI TRAM", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:7, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN05", deviceCode:"M-21", userName:"PHAM NGUYEN LAN ANH", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:8, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN06", deviceCode:"M-18", userName:"NGUYEN HOANG KIEN AN", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:9, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN07", deviceCode:"M-20", userName:"NGUYEN THI NGOC HUONG", secondaryUser:"VŨ ĐÌNH HOÀNG", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:10, departmentCode:"KIEM TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kiểm Toán", accountName:"KIEMTOAN08", deviceCode:"M-11", userName:"NGUYEN THI LE TRINH", isInUse:true, snapshotDate:"22/11/2025" },
  { rowNo:11, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT01", deviceCode:"M-02", userName:"NGUYEN THI YEN", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:12, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT02", deviceCode:"M-06", userName:"TRINH THI CHAU", secondaryUser:"TRAN THI KIEU MY", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:13, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT03", deviceCode:"M-01", userName:"NGUYEN NGOC KHA", secondaryUser:"TRAN THI KIEU MY", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:14, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT04", deviceCode:"M-05", userName:"NGUYEN THI NGOC HUONG", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:15, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT05", deviceCode:"M-07", userName:"NGUYEN VAN TRA", secondaryUser:"NGUYEN THI LE VY", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:16, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT06", deviceCode:"M-03", userName:"NGUYỄN ANH QUỐC", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:17, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT07", deviceCode:"M-07", userName:"NGUYEN THI LE VY", isInUse:false, snapshotDate:"21/11/2025" },
  { rowNo:18, departmentCode:"KE TOAN", deviceType:"MÁY BÀN", departmentName:"Phòng Kế Toán", accountName:"KT08", deviceCode:"M-22", userName:"NGUYEN THI TUYET NGOC", secondaryUser:"Anh Kiệt", isInUse:true, snapshotDate:"21/11/2025" },
  { rowNo:23, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS07", deviceCode:"M-17", userName:"NGUYEN VIET TUNG", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:24, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS11", deviceCode:"M-19", userName:"TRẦN THỊ CẨM TUYẾT", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:25, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS09", deviceCode:"M-11", userName:"NGUYEN THI LE TRINH", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:22, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS06", deviceCode:"M-01", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:26, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS29", deviceCode:"M-20", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:31, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS15", deviceCode:"M-01", userName:"PKT1-VŨ THỊ HOÀNG HÀ", isInUse:true, snapshotDate:"27/11/2025" },
  { rowNo:36, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS20", deviceCode:"M-13", userName:"PKT2-TUẤN PHÁT", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:19, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS01", deviceCode:"LAP-13-SEP", userName:"", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:20, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS02", deviceCode:"M-14", userName:"PKT2-TUẤN", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:28, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS12", deviceCode:"LAP-10", userName:"PKT1-Quỳnh", isInUse:true, snapshotDate:"03/03/2026" },
  { rowNo:29, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS13", deviceCode:"LAP-01", userName:"PKT2-Lâm Đạt", isInUse:false, snapshotDate:"03/03/2026" },
  { rowNo:30, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS14", deviceCode:"", userName:"", isInUse:false, snapshotDate:"03/03/2026" },
  { rowNo:21, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS03", deviceCode:"LAP-11", userName:"Kiều Linh", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:32, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS16", deviceCode:"", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:33, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS17", deviceCode:"", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:34, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS18", deviceCode:"", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:27, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS10", deviceCode:"LAP-12", userName:"PKT2-QUỲNH NHƯ", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:35, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS19", deviceCode:"LAP-CYEN", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:37, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS22", deviceCode:"LAP-06", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:38, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS23", deviceCode:"LAP-08", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:39, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS24", deviceCode:"LAP-07", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:40, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS25", deviceCode:"", userName:"PKT1-Kiều oanh", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:41, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS26", deviceCode:"LAP-09", userName:"", isInUse:true, snapshotDate:"23/11/2025" },
  { rowNo:42, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS28", deviceCode:"LAP-05-SEP", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:43, departmentCode:"THUC TAP", deviceType:"MÁY BÀN", departmentName:"Thực tập sinh", accountName:"TTS27", deviceCode:"M-20", userName:"PKT1-VÕ MINH TẤN", isInUse:true, snapshotDate:"26/11/2025" },
  { rowNo:44, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS08", deviceCode:"LAP-03", userName:"PKT1-Khánh Băng", isInUse:true, snapshotDate:"01/12/2025" },
  { rowNo:45, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS05", deviceCode:"", userName:"", isInUse:false, snapshotDate:"23/11/2025" },
  { rowNo:46, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS04", deviceCode:"LAP-04", userName:"", isInUse:false, snapshotDate:"01/12/2025" },
  { rowNo:47, departmentCode:"THUC TAP", deviceType:"LAPTOP", departmentName:"Thực tập sinh", accountName:"TTS21", deviceCode:"LAP-02", userName:"", isInUse:false, snapshotDate:"01/12/2025" },
];

/** Departments with group and color for visual grouping */
export const DEPARTMENTS: { id: string; name: string; group: string; color: string }[] = [
  { id: "BGD",       name: "Ban Giám Đốc",    group: "BGD",       color: "#f59e0b" },
  { id: "KE TOAN",   name: "Phòng Kế Toán",   group: "KE TOAN",   color: "#3b82f6" },
  { id: "KIEM TOAN", name: "Phòng Kiểm Toán",  group: "KIEM TOAN", color: "#10b981" },
  { id: "THUC TAP",  name: "Thực Tập Sinh",    group: "THUC TAP",  color: "#8b5cf6" },
];
/** Hardware specs from datapc.xlsx — mapped by short user name */
const HARDWARE_MAP: { user: string; config: string; suggest: string }[] = [
  { user: "NGUYỄN ANH QUỐC", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB", suggest: "" },
  { user: "NGUYEN NGOC THANG", config: "MAIN: VP-H81-PLUS | CPU: i5-4460 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 500GB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "NGUYEN THI YEN", config: "Main: Asus Prime H410M-K | CPU: Pentium Gold G6400 | RAM: 4GB+8GB DDR4 | SSD: 240GB | HDD: 2x1TB | VGA: GT705", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "TRAN THI KIEU MY", config: "MAIN: VP-H81D | CPU: i5-4590 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 1TB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "NGUYEN THI NGOC HUONG", config: "MAIN: VP-H81-PLUS | CPU: i5-4460 | RAM: 2x4GB DDR3 | SSD: 240GB", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "NGUYEN THI LE VY", config: "MAIN: ASROCK H310M | CPU: Pentium Gold G5400 | RAM: 4GB+8GB DDR4 | SSD: 240GB (70%) | HDD: 1TB", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "NGUYEN NGO MAI TRAM", config: "MAIN: VP-H81-PLUS | CPU: i5-4570 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 500GB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "TRAN TUAN ANH", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB", suggest: "" },
  { user: "TUẤN PHÁT", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB", suggest: "" },
  { user: "NGUYEN THI NGOC HUONG", config: "MAIN: VP-H81-PLUS | CPU: i5-4570 | RAM: 2x4GB DDR3 | SSD: 240GB | HDD: 1TB", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "VŨ THỊ HOÀNG HÀ", config: "MAIN: ASROCK H310M | CPU: Pentium Gold G5420 | RAM: 4GB DDR4 | SSD: 120GB", suggest: "Lắp Thêm Ram 16gb ddr4" },
  { user: "VŨ ĐÌNH HOÀNG", config: "MAIN: VP-H81-PLUS | CPU: i5-4460 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 1TB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "NGUYEN VIET TUNG", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB", suggest: "" },
  { user: "VU THI LAN HUONG", config: "MAIN: VP-H81D | CPU: i5-4590 | RAM: 2x4GB DDR3 | SSD: 240GB", suggest: "Thay 1 thanh ram 4gb bằng Ram 8gb ddr4" },
  { user: "HOANG THI THUY NGA", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
  { user: "PHAM NGUYEN LAN ANH", config: "MAIN: VP-H81D | CPU: i5-4590 | RAM: 2x4GB DDR3 | SSD: 240GB", suggest: "Thay 1 thanh ram 4gb bằng Ram 8gb ddr4" },
  { user: "NGUYEN HOANG KIEN AN", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
  { user: "NGUYEN THI LE TRINH", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB", suggest: "" },
  { user: "TRẦN THỊ CẨM TUYẾT", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
  { user: "Kiều Linh", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
  { user: "PKT2-QUỲNH NHƯ", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
  { user: "PKT1-Khánh Băng", config: "MODEL: HP PROBOOK 450G5 | CPU: i5-7200U | RAM: 8GB DDR4 | SSD: 256GB", suggest: "Lắp Thêm Ram 8gb ddr4" },
  { user: "PKT1-Quỳnh", config: "MODEL: HP PROBOOK 450G7 | CPU: i5-10210U | RAM: 8GB DDR4 | SSD: 256GB", suggest: "Lắp Thêm Ram 8gb ddr4" },
  { user: "PHAN KIEU LAM", config: "MAIN: VP-H81-PLUS | CPU: i5-4460 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 500GB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "NGUYEN NGOC KHA", config: "MAIN: VP-H81D | CPU: i5-4590 | RAM: 8GB DDR3 | SSD: 240GB | HDD: 1TB", suggest: "Nâng cấp thêm 1 Thanh ram 8GB" },
  { user: "NGUYEN VAN TRA", config: "MAIN: VP-H81-PLUS | CPU: i5-4460 | RAM: 2x4GB DDR3 | SSD: 240GB", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "NGUYEN THI TUYET NGOC", config: "MODEL: HP PROBOOK 450G7 | CPU: i5-10210U | RAM: 8GB DDR4 | SSD: 256GB", suggest: "Lắp Thêm Ram 8gb ddr4" },
  { user: "TRINH THI CHAU", config: "MAIN: ASROCK H310M | CPU: Pentium Gold G5400 | RAM: 4GB+8GB DDR4 | SSD: 240GB (70%) | HDD: 1TB", suggest: "Thay 1 thanh ram 4gb bằng thanh 8gb" },
  { user: "PKT2-TUẤN", config: "MODEL: HP PROBOOK 450G5 | CPU: i5-7200U | RAM: 2x4GB DDR4 | SSD: 256GB", suggest: "Thay 1 thanh ram 4gb bằng Ram 8gb ddr4" },
  { user: "PKT2-Lâm Đạt", config: "MODEL: HP PROBOOK 450G7 | CPU: i5-10210U | RAM: 8GB DDR4 | SSD: 256GB", suggest: "Lắp Thêm Ram 8gb ddr4" },
  { user: "VÕ MINH TẤN", config: "MAIN: Asus H510M-K | CPU: Pentium Gold G6405 | RAM: 16GB DDR4 | SSD: 500GB | HDD: 500GB", suggest: "" },
];

function normalize(s: string): string {
  return s.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

function findHardware(userName: string): { config: string; suggest: string } {
  if (!userName) return { config: "", suggest: "" };
  const norm = normalize(userName);
  // Exact match first
  for (const h of HARDWARE_MAP) {
    if (normalize(h.user) === norm) return { config: h.config, suggest: h.suggest };
  }
  // Partial match (last name)
  const parts = norm.split(" ");
  const last2 = parts.slice(-2).join(" ");
  for (const h of HARDWARE_MAP) {
    const hParts = normalize(h.user).split(" ");
    if (hParts.slice(-2).join(" ") === last2) return { config: h.config, suggest: h.suggest };
  }
  // Single word match
  const lastName = parts[parts.length - 1];
  for (const h of HARDWARE_MAP) {
    const hLast = normalize(h.user).split(" ").pop();
    if (hLast === lastName && lastName.length > 2) return { config: h.config, suggest: h.suggest };
  }
  return { config: "", suggest: "" };
}

export function buildSeedDevices(rows: RawAssignmentRow[]): SeedDevice[] {
  return rows
    .filter(r => r.deviceCode.trim() !== "")
    .map(r => {
      const hw = findHardware(r.userName);
      return {
        id: `${r.accountName}-${r.deviceCode}`,
        deviceName: r.deviceCode,
        deviceType: r.deviceType,
        departmentCode: r.departmentCode,
        departmentName: r.departmentName,
        accountName: r.accountName,
        currentUser: r.userName,
        secondaryUser: r.secondaryUser ?? "",
        isInUse: r.isInUse,
        snapshotDate: r.snapshotDate,
        hardwareInfo: hw.config,
        suggestion: hw.suggest,
      };
    });
}

export function buildSeedEmployees(rows: RawAssignmentRow[]): SeedEmployee[] {
  const seen = new Set<string>();
  const result: SeedEmployee[] = [];
  for (const r of rows) {
    if (!r.userName || seen.has(r.userName)) continue;
    seen.add(r.userName);
    result.push({
      employeeCode: r.accountName, name: r.userName, departmentCode: r.departmentCode,
      departmentName: r.departmentName, deviceId: r.deviceCode, accountName: r.accountName,
    });
  }
  return result;
}

export function buildSeedAccounts(rows: RawAssignmentRow[]): ServerAccount[] {
  return rows.map(r => ({
    id: r.accountName,
    departmentCode: inferDepartmentCodeFromAccountId(r.accountName) || r.departmentCode,
    departmentName: r.departmentName,
    assignedDevice: r.deviceCode,
    assignedUser: r.userName,
    isActive: r.isInUse,
  }));
}

export function buildSampleTransfers(): SeedTransfer[] {
  return [
    { id:1, deviceId:"M-05", fromDept:"KE TOAN", toDept:"KIEM TOAN", fromUser:"NGUYEN THI NGOC HUONG", toUser:"NV Kiểm Toán A", date:"01/12/2025", note:"Bắt đầu mùa kiểm toán" },
    { id:2, deviceId:"M-01", fromDept:"KE TOAN", toDept:"THUC TAP", fromUser:"NGUYEN NGOC KHA", toUser:"PKT1-VŨ THỊ HOÀNG HÀ", date:"27/11/2025", note:"Chuyển cho TTS" },
    { id:3, deviceId:"M-20", fromDept:"KIEM TOAN", toDept:"THUC TAP", fromUser:"NGUYEN THI NGOC HUONG", toUser:"PKT1-VÕ MINH TẤN", date:"26/11/2025", note:"Chuyển cho TTS" },
    { id:4, deviceId:"LAP-10", fromDept:"THUC TAP", toDept:"THUC TAP", fromUser:"", toUser:"PKT1-Quỳnh", date:"03/03/2026", note:"Gán người dùng mới" },
  ];
}
