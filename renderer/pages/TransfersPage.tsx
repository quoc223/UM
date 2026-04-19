import React, { useMemo, useState } from "react";
import type { SeedTransfer } from "../../main/database/seed-data";
import type { Department } from "../hooks/useDeviceManager";

type Props = { transfers: SeedTransfer[]; departments?: Department[] };

export function TransfersPage({ transfers, departments = [] }: Props): JSX.Element {
  const [filterDept, setFilterDept] = useState("");
  const [filterDevice, setFilterDevice] = useState("");

  const deviceIds = useMemo(() => [...new Set(transfers.map(t => t.deviceId))].sort(), [transfers]);

  const filtered = useMemo(() => {
    let result = transfers;
    if (filterDept) result = result.filter(t => t.fromDept === filterDept || t.toDept === filterDept);
    if (filterDevice) result = result.filter(t => t.deviceId === filterDevice);
    return result;
  }, [transfers, filterDept, filterDevice]);

  const getDeptName = (code: string) => departments.find(d => d.id === code)?.name ?? code;

  return (
    <div>
      <div className="table-wrap" style={{marginBottom:"20px"}}>
        <div className="table-toolbar">
          <h2>Lịch sử chuyển máy</h2>
          <span className="text-muted text-sm">{filtered.length} lượt chuyển</span>
        </div>
        <div style={{padding:"12px 16px", borderBottom:"1px solid var(--border-color)"}}>
          <div className="filter-bar">
            <select className="input" value={filterDept} onChange={e => setFilterDept(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <select className="input" value={filterDevice} onChange={e => setFilterDevice(e.target.value)}>
              <option value="">Tất cả thiết bị</option>
              {deviceIds.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="timeline">
          {filtered.map(t => (
            <div key={t.id} className="timeline-item">
              <div className="tl-date">{t.date}</div>
              <div className="tl-content">
                <div>
                  <strong>{t.deviceId}</strong>{" · "}
                  <span style={{color:"var(--warning)"}}>{getDeptName(t.fromDept)}</span>{" → "}
                  <span style={{color:"var(--success)"}}>{getDeptName(t.toDept)}</span>
                </div>
                {(t.fromUser || t.toUser) && (
                  <div style={{fontSize:"12px", color:"var(--text-muted)", marginTop:"4px"}}>
                    {t.fromUser && <span>Từ: {t.fromUser}</span>}
                    {t.fromUser && t.toUser && " → "}
                    {t.toUser && <span>Đến: {t.toUser}</span>}
                  </div>
                )}
                {t.note && <div style={{fontSize:"12px", color:"var(--text-secondary)", marginTop:"4px", fontStyle:"italic"}}>📝 {t.note}</div>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{textAlign:"center", color:"var(--text-muted)", padding:"40px"}}>Chưa có lịch sử chuyển máy</div>
      )}
    </div>
  );
}
