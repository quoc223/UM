import React, { useState, useCallback, useEffect, useRef } from "react";
import type { SeedDevice, SeedTransfer } from "../../main/database/seed-data";
import type { Department } from "../hooks/useDeviceManager";
import { DeviceCard } from "./DeviceCard";
import { TransferConfirmModal } from "./TransferConfirmModal";
import { Modal } from "./Modal";

type Props = {
  devices: SeedDevice[];
  departments: Department[];
  transfers: SeedTransfer[];
  onTransfer: (deviceId: string, toDept: string, toDeptName: string, newUser: string, note: string, keepUser: boolean) => void;
  onEditDevice: (deviceId: string, updates: Partial<SeedDevice>) => void;
};

type ContextMenuState = { x: number; y: number; device: SeedDevice } | null;

export function RoomMap({ devices, departments, transfers, onTransfer, onEditDevice }: Props): JSX.Element {
  const [dragDevice, setDragDevice] = useState<SeedDevice | null>(null);
  const [hoverDept, setHoverDept] = useState<string | null>(null);
  const [transferModal, setTransferModal] = useState<{ device: SeedDevice; toDeptId: string; toDeptName: string } | null>(null);
  const [ctxMenu, setCtxMenu] = useState<ContextMenuState>(null);
  const [historyDevice, setHistoryDevice] = useState<SeedDevice | null>(null);
  const [editDevice, setEditDevice] = useState<SeedDevice | null>(null);
  const [editForm, setEditForm] = useState<Partial<SeedDevice>>({});

  useEffect(() => {
    const handler = () => setCtxMenu(null);
    if (ctxMenu) { document.addEventListener("click", handler); return () => document.removeEventListener("click", handler); }
  }, [ctxMenu]);

  const handleDragStart = useCallback((_e: React.DragEvent, device: SeedDevice) => { setDragDevice(device); }, []);
  const handleDragOver = useCallback((e: React.DragEvent, deptId: string) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; setHoverDept(deptId); }, []);
  const handleDragLeave = useCallback(() => { setHoverDept(null); }, []);

  const handleDrop = useCallback((e: React.DragEvent, deptId: string, deptName: string) => {
    e.preventDefault(); setHoverDept(null);
    if (!dragDevice || dragDevice.departmentCode === deptId) { setDragDevice(null); return; }
    setTransferModal({ device: dragDevice, toDeptId: deptId, toDeptName: deptName });
    setDragDevice(null);
  }, [dragDevice]);

  const handleConfirm = useCallback((newUser: string, note: string, keepUser: boolean) => {
    if (!transferModal) return;
    onTransfer(transferModal.device.id, transferModal.toDeptId, transferModal.toDeptName, newUser, note, keepUser);
    setTransferModal(null);
  }, [transferModal, onTransfer]);

  const handleContextMenu = useCallback((e: React.MouseEvent, device: SeedDevice) => {
    e.preventDefault(); e.stopPropagation();
    setCtxMenu({ x: e.clientX, y: e.clientY, device });
  }, []);

  const openHistory = () => { if (ctxMenu) { setHistoryDevice(ctxMenu.device); setCtxMenu(null); } };
  const openEdit = () => { if (ctxMenu) { setEditDevice(ctxMenu.device); setEditForm({ ...ctxMenu.device }); setCtxMenu(null); } };

  const saveEdit = () => {
    if (editDevice) {
      onEditDevice(editDevice.id, { currentUser: editForm.currentUser, secondaryUser: editForm.secondaryUser, accountName: editForm.accountName, isInUse: (editForm.currentUser || "").trim() !== "" });
      setEditDevice(null);
    }
  };

  const deviceHistory = historyDevice ? transfers.filter(t => t.deviceId === historyDevice.deviceName) : [];

  // Group departments by group field for visual sections
  const groups = new Map<string, Department[]>();
  for (const dept of departments) {
    const g = dept.group || dept.id;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(dept);
  }

  return (
    <>
      <div className="room-map-grouped">
        {[...groups.entries()].map(([groupId, groupDepts]) => (
          <div key={groupId} className="room-group" style={{ '--group-color': groupDepts[0].color } as React.CSSProperties}>
            {groupDepts.length > 1 && (
              <div className="room-group-label" style={{ color: groupDepts[0].color }}>
                {groupDepts[0].name.replace(/\d+$/, '').trim()}
              </div>
            )}
            <div className={`room-group-inner ${groupDepts.length > 1 ? 'multi' : 'single'}`}>
              {groupDepts.map(dept => {
                const deptDevices = devices.filter(d => d.departmentCode === dept.id);
                const inUseCount = deptDevices.filter(d => d.isInUse).length;
                const isHover = hoverDept === dept.id;
                return (
                  <div key={dept.id}
                    className={`room ${isHover ? 'drop-hover' : ''}`}
                    style={{ borderColor: isHover ? dept.color : `${dept.color}40`, '--room-accent': dept.color } as React.CSSProperties}
                    onDragOver={e => handleDragOver(e, dept.id)} onDragLeave={handleDragLeave}
                    onDrop={e => handleDrop(e, dept.id, dept.name)}>
                    <div className="room-header">
                      <h3 style={{ color: dept.color }}>{dept.name}</h3>
                      <span className="room-count" style={{ background: `${dept.color}20`, color: dept.color }}>
                        {inUseCount}/{deptDevices.length}
                      </span>
                    </div>
                    <div className="room-devices">
                      {deptDevices.map(device => (
                        <DeviceCard key={device.id} device={device} onDragStart={handleDragStart}
                          onContextMenu={(e) => handleContextMenu(e, device)} />
                      ))}
                      {deptDevices.length === 0 && <div style={{color:"var(--text-muted)", fontSize:"12px", padding:"12px"}}>Kéo thiết bị vào đây</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {ctxMenu && (
        <div className="context-menu" style={{ left: ctxMenu.x, top: ctxMenu.y }}>
          <button onClick={openHistory}>🕐 Xem lịch sử</button>
          <button onClick={openEdit}>✏️ Thay đổi thông tin</button>
        </div>
      )}

      <TransferConfirmModal open={!!transferModal} device={transferModal?.device ?? null}
        toDeptId={transferModal?.toDeptId ?? ""} toDeptName={transferModal?.toDeptName ?? ""}
        onConfirm={handleConfirm} onCancel={() => setTransferModal(null)} />

      <Modal open={!!historyDevice} onClose={() => setHistoryDevice(null)} title={`Lịch sử: ${historyDevice?.deviceName ?? ""}`}>
        <div className="modal-body">
          <div className="modal-info">
            <span>{historyDevice?.deviceType === "LAPTOP" ? "💻" : "🖥️"}</span>
            <strong>{historyDevice?.deviceName}</strong>
            <span className="text-muted">·</span>
            <span className="text-sm text-muted">{historyDevice?.departmentName}</span>
          </div>
          <div className="modal-info">
            <span>👤</span><span>{historyDevice?.currentUser || "Chưa gán"}</span>
            {historyDevice?.secondaryUser && <span className="text-muted text-sm">| {historyDevice.secondaryUser}</span>}
          </div>
          {deviceHistory.length > 0 ? (
            <div className="timeline" style={{marginTop:"12px"}}>
              {deviceHistory.map(t => (
                <div key={t.id} className="timeline-item">
                  <div className="tl-date">{t.date}</div>
                  <div className="tl-content">
                    <span style={{color:"var(--warning)"}}>{t.fromDept}</span> → <span style={{color:"var(--success)"}}>{t.toDept}</span>
                    {t.fromUser && <div className="text-xs text-muted mt-2">{t.fromUser} → {t.toUser || "Chưa gán"}</div>}
                    {t.note && <div className="text-xs mt-2" style={{fontStyle:"italic"}}>📝 {t.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          ) : <div style={{textAlign:"center", color:"var(--text-muted)", padding:"20px"}}>Chưa có lịch sử</div>}
        </div>
        <div className="modal-actions"><button className="btn btn-ghost" onClick={() => setHistoryDevice(null)}>Đóng</button></div>
      </Modal>

      <Modal open={!!editDevice} onClose={() => setEditDevice(null)} title={`Sửa: ${editDevice?.deviceName ?? ""}`}>
        <div className="modal-body">
          <div className="modal-field"><label>Tài khoản</label><input className="input" value={editForm.accountName || ""} onChange={e => setEditForm(p => ({...p, accountName: e.target.value}))} /></div>
          <div className="modal-field"><label>Đang dùng bởi</label><input className="input" value={editForm.currentUser || ""} onChange={e => setEditForm(p => ({...p, currentUser: e.target.value}))} /></div>
          <div className="modal-field"><label>Người dùng 2</label><input className="input" value={editForm.secondaryUser || ""} onChange={e => setEditForm(p => ({...p, secondaryUser: e.target.value}))} /></div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setEditDevice(null)}>Hủy</button>
          <button className="btn btn-primary" onClick={saveEdit}>Lưu</button>
        </div>
      </Modal>
    </>
  );
}
