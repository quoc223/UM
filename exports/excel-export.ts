export type BorrowedDeviceReportRow = {
  device: string;
  user: string;
  department: string;
  borrowDate: string;
  returnDate?: string;
};

export function exportBorrowedDevices(rows: BorrowedDeviceReportRow[]): void {
  // TODO: implement with ExcelJS and save to exports folder.
  void rows;
}
