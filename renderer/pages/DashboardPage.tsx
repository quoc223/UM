import React, { useState } from "react";
import { RoomMap } from "../components/RoomMap";
import { Modal } from "../components/Modal";
import type { SeedDevice, SeedTransfer } from "../../main/database/seed-data";
import type { Department } from "../hooks/useDeviceManager";

const COLOR_OPTIONS = ["#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#14b8a6","#ef4444","#6366f1","#f97316","#06b6d4"];

type Props = {
  devices: SeedDevice[];
  departments: Department[];
  transfers: SeedTransfer[];
  stats: { total: number; inUse: number; free: number; desktops: number; laptops: number; byDept: { id: string; name: string; count: number; inUse: number; color: string }[] };
  onTransfer: (deviceId: string, toDept: string, toDeptName: string, newUser: string, note: string, keepUser: boolean) => void;
  onEditDevice: (deviceId: string, updates: Partial<SeedDevice>) => void;
  onAddDept: (dept: Department) => void;
  onEditDept: (deptId: string, updates: Partial<Department>) => void;
  onDeleteDept: (deptId: string) => void;
};

export function DashboardPage({ devices, departments, transfers, stats, onTransfer, onEditDevice, onAddDept, onEditDept, onDeleteDept }: Props): JSX.Element {
  const [deptModal, setDeptModal] = useState(false);
  const [newDeptId, setNewDeptId] = useState("");
  const [newDeptName, setNewDeptName] = useState("");
  const [newDeptGroup, setNewDeptGroup] = useState("");
  const [newDeptColor, setNewDeptColor] = useState(COLOR_OPTIONS[0]);
  const [editDept, setEditDept] = useState<Department | null>(null);
  const [editDeptName, setEditDeptName] = useState("");
  const [editDeptGroup, setEditDeptGroup] = useState("");
  const [editDeptColor, setEditDeptColor] = useState("");

  // Use department colors for donut
  const segments = stats.byDept;
  const total = stats.total || 1;
  let cumulative = 0;
  const conicStops = segments.map(s => {
    const start = cumulative;
    const end = cumulative + (s.count / total) * 100;
    cumulative = end;
    return `${s.color} ${start}% ${end}%`;
  }).join(", ");

  const handleAddDept = () => {
    if (!newDeptId.trim() || !newDeptName.trim()) return;
    onAddDept({ id: newDeptId.trim().toUpperCase(), name: newDeptName.trim(), group: newDeptGroup.trim().toUpperCase() || newDeptId.trim().toUpperCase(), color: newDeptColor });
    setNewDeptId(""); setNewDeptName(""); setNewDeptGroup(""); setNewDeptColor(COLOR_OPTIONS[0]); setDeptModal(false);
  };

  const handleEditDept = () => {
    if (!editDept || !editDeptName.trim()) return;
    onEditDept(editDept.id, { name: editDeptName.trim(), group: editDeptGroup.trim().toUpperCase() || editDept.group, color: editDeptColor });
    setEditDept(null);
  };

  const existingGroups = [...new Set(departments.map(d => d.group))];

  return (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{background:"var(--accent-glow)", color:"#60a5fa"}}>📦</div>
          <div className="stat-label">Tổng thiết bị</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{background:"var(--success-bg)", color:"var(--success)"}}>✅</div>
          <div className="stat-label">Đang sử dụng</div>
          <div className="stat-value">{stats.inUse}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{background:"var(--muted-bg)", color:"var(--muted)"}}>📴</div>
          <div className="stat-label">Trống / Rảnh</div>
          <div className="stat-value">{stats.free}</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{background:"var(--warning-bg)", color:"var(--warning)"}}>💻</div>
          <div className="stat-label">Máy bàn / Laptop</div>
          <div className="stat-value" style={{fontSize:"20px"}}>{stats.desktops} / {stats.laptops}</div>
        </div>
      </div>

      <div style={{display:"flex", gap:"20px", marginBottom:"20px", flexWrap:"wrap", alignItems:"flex-start"}}>
        {/* Donut chart */}
        <div style={{display:"flex", alignItems:"center", gap:"20px", background:"var(--bg-card)", border:"1px solid var(--border-color)", borderRadius:"var(--radius-lg)", padding:"16px 20px"}}>
          <div className="donut-chart" style={{ background: `conic-gradient(${conicStops})` }}>
            <div className="donut-center">{stats.total}</div>
          </div>
          <div className="donut-legend">
            {segments.map(s => (
              <div key={s.id} className="donut-legend-item">
                <span className="dot" style={{background: s.color}} />
                <span>{s.name}: <strong>{s.count}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Department management */}
        <div style={{background:"var(--bg-card)", border:"1px solid var(--border-color)", borderRadius:"var(--radius-lg)", padding:"16px 20px", minWidth:"280px", flex:"1", maxWidth:"400px"}}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px"}}>
            <span style={{fontSize:"12px", fontWeight:600, color:"var(--text-muted)", textTransform:"uppercase", letterSpacing:"0.5px"}}>Phòng ban</span>
            <button className="btn btn-primary" style={{padding:"4px 10px", fontSize:"11px"}} onClick={() => setDeptModal(true)}>+ Thêm</button>
          </div>
          {departments.map(dept => (
            <div key={dept.id} style={{display:"flex", alignItems:"center", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid var(--border-color)"}}>
              <div style={{display:"flex", alignItems:"center", gap:"8px"}}>
                <span style={{width:"10px", height:"10px", borderRadius:"50%", background: dept.color, flexShrink:0}} />
                <div>
                  <div style={{fontSize:"13px", fontWeight:600, color: dept.color}}>{dept.name}</div>
                  {dept.group !== dept.id && <div style={{fontSize:"10px", color:"var(--text-muted)"}}>Nhóm: {dept.group}</div>}
                </div>
              </div>
              <div style={{display:"flex", gap:"4px"}}>
                <button className="btn btn-ghost" style={{padding:"2px 6px", fontSize:"10px"}}
                  onClick={() => { setEditDept(dept); setEditDeptName(dept.name); setEditDeptGroup(dept.group); setEditDeptColor(dept.color); }}>✏️</button>
                <button className="btn btn-ghost" style={{padding:"2px 6px", fontSize:"10px", color:"var(--danger)"}}
                  onClick={() => onDeleteDept(dept.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 style={{fontSize:"16px", fontWeight:700, marginBottom:"14px", color:"var(--text-primary)"}}>
        🗺️ Bản đồ phòng ban — Kéo thả để chuyển · Chuột phải để xem menu
      </h2>
      <RoomMap devices={devices} departments={departments} transfers={transfers} onTransfer={onTransfer} onEditDevice={onEditDevice} />

      {/* Add Department */}
      <Modal open={deptModal} onClose={() => setDeptModal(false)} title="Thêm phòng ban">
        <div className="modal-body">
          <div className="modal-field">
            <label>Mã phòng ban *</label>
            <input className="input" value={newDeptId} onChange={e => setNewDeptId(e.target.value)} placeholder="VD: KIEM TOAN 2" />
          </div>
          <div className="modal-field">
            <label>Tên phòng ban *</label>
            <input className="input" value={newDeptName} onChange={e => setNewDeptName(e.target.value)} placeholder="VD: Phòng Kiểm Toán 2" />
          </div>
          <div className="modal-field">
            <label>Nhóm (cùng nhóm sẽ hiển thị cạnh nhau)</label>
            <select className="input" value={newDeptGroup} onChange={e => setNewDeptGroup(e.target.value)}>
              <option value="">Tạo nhóm mới (dùng mã phòng ban)</option>
              {existingGroups.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label>Màu sắc</label>
            <div style={{display:"flex", gap:"6px", flexWrap:"wrap"}}>
              {COLOR_OPTIONS.map(c => (
                <div key={c} onClick={() => setNewDeptColor(c)}
                  style={{width:"28px", height:"28px", borderRadius:"50%", background: c, cursor:"pointer",
                    border: newDeptColor === c ? "3px solid white" : "3px solid transparent", transition:"all 0.15s"}} />
              ))}
            </div>
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setDeptModal(false)}>Hủy</button>
          <button className="btn btn-primary" onClick={handleAddDept}>Thêm</button>
        </div>
      </Modal>

      {/* Edit Department */}
      <Modal open={!!editDept} onClose={() => setEditDept(null)} title={`Sửa: ${editDept?.name ?? ""}`}>
        <div className="modal-body">
          <div className="modal-field">
            <label>Tên phòng ban</label>
            <input className="input" value={editDeptName} onChange={e => setEditDeptName(e.target.value)} />
          </div>
          <div className="modal-field">
            <label>Nhóm</label>
            <select className="input" value={editDeptGroup} onChange={e => setEditDeptGroup(e.target.value)}>
              {existingGroups.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label>Màu sắc</label>
            <div style={{display:"flex", gap:"6px", flexWrap:"wrap"}}>
              {COLOR_OPTIONS.map(c => (
                <div key={c} onClick={() => setEditDeptColor(c)}
                  style={{width:"28px", height:"28px", borderRadius:"50%", background: c, cursor:"pointer",
                    border: editDeptColor === c ? "3px solid white" : "3px solid transparent", transition:"all 0.15s"}} />
              ))}
            </div>
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setEditDept(null)}>Hủy</button>
          <button className="btn btn-primary" onClick={handleEditDept}>Lưu</button>
        </div>
      </Modal>
    </>
  );
}
