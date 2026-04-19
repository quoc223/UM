import React from "react";
import type { SeedDevice, SeedTransfer } from "../../main/database/seed-data";
import type { Department } from "../hooks/useDeviceManager";
import { exportToCsv } from "../utils/exportExcel";

type Props = { devices: SeedDevice[]; transfers: SeedTransfer[]; departments?: Department[] };

export function ReportsPage({ devices, transfers, departments = [] }: Props): JSX.Element {
  const getDeptName = (code: string) => departments.find(d => d.id === code)?.name ?? code;

  const exportDevices = () => {
    const headers = ["STT","OU","Loại Máy","Mô Tả","User","Tên Máy","Đang Dùng Bởi","Người Dùng 2","Trạng Thái","Ngày Cập Nhật"];
    const rows = devices.map((d, i) => [
      String(i+1), d.departmentCode, d.deviceType, d.departmentName,
      d.accountName, d.deviceName, d.currentUser, d.secondaryUser,
      d.currentUser.trim() ? "Đang dùng" : "Trống", d.snapshotDate,
    ]);
    exportToCsv("bao_cao_thiet_bi.csv", headers, rows);
  };

  const exportTransfers = () => {
    const headers = ["STT","Thiết bị","Từ phòng","Đến phòng","Người dùng cũ","Người dùng mới","Ngày","Ghi chú"];
    const rows = transfers.map((t, i) => [
      String(i+1), t.deviceId, getDeptName(t.fromDept), getDeptName(t.toDept),
      t.fromUser, t.toUser, t.date, t.note,
    ]);
    exportToCsv("lich_su_chuyen_may.csv", headers, rows);
  };

  const exportByDept = (deptId: string) => {
    const dept = departments.find(d => d.id === deptId);
    const deptDevices = devices.filter(d => d.departmentCode === deptId);
    const headers = ["STT","Tên Máy","Loại","User","Đang Dùng Bởi","Người Dùng 2","Trạng Thái","Ngày Cập Nhật"];
    const rows = deptDevices.map((d, i) => [
      String(i+1), d.deviceName, d.deviceType, d.accountName,
      d.currentUser, d.secondaryUser, d.currentUser.trim() ? "Đang dùng" : "Trống", d.snapshotDate,
    ]);
    const name = (dept?.name ?? deptId).replace(/\s+/g, "_");
    exportToCsv(`bao_cao_${name}.csv`, headers, rows);
  };

  return (
    <div>
      <div className="stats-grid" style={{gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))"}}>
        <div className="stat-card" style={{cursor:"pointer"}} onClick={exportDevices}>
          <div className="stat-icon" style={{background:"var(--accent-glow)", color:"#60a5fa"}}>📊</div>
          <div className="stat-label">Báo cáo tổng hợp thiết bị</div>
          <div style={{fontSize:"13px", color:"var(--text-secondary)", marginTop:"8px"}}>
            Xuất toàn bộ danh sách thiết bị hiện tại ra file Excel (CSV)
          </div>
          <button className="btn btn-primary mt-4" onClick={e => { e.stopPropagation(); exportDevices(); }}>📥 Xuất Excel</button>
        </div>
        <div className="stat-card" style={{cursor:"pointer"}} onClick={exportTransfers}>
          <div className="stat-icon" style={{background:"var(--success-bg)", color:"var(--success)"}}>📋</div>
          <div className="stat-label">Báo cáo lịch sử chuyển máy</div>
          <div style={{fontSize:"13px", color:"var(--text-secondary)", marginTop:"8px"}}>
            Xuất toàn bộ lịch sử di dời thiết bị ra file Excel (CSV)
          </div>
          <button className="btn btn-success mt-4" onClick={e => { e.stopPropagation(); exportTransfers(); }}>📥 Xuất Excel</button>
        </div>
      </div>

      <h3 style={{fontSize:"15px", fontWeight:700, margin:"24px 0 14px", color:"var(--text-primary)"}}>Báo cáo theo phòng ban</h3>
      <div className="stats-grid" style={{gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))"}}>
        {departments.map(dept => {
          const count = devices.filter(d => d.departmentCode === dept.id).length;
          return (
            <div key={dept.id} className="stat-card">
              <div style={{display:"flex", alignItems:"center", gap:"8px", marginBottom:"6px"}}>
                <span style={{width:"10px", height:"10px", borderRadius:"50%", background:dept.color}} />
                <div className="stat-label">{dept.name}</div>
              </div>
              <div className="stat-value" style={{fontSize:"20px"}}>{count} thiết bị</div>
              <button className="btn btn-ghost mt-4" style={{fontSize:"12px"}} onClick={() => exportByDept(dept.id)}>📥 Xuất</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
