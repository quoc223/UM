import React, { useState } from "react";
import type { SeedDevice } from "../../main/database/seed-data";
import { Modal } from "./Modal";

type Props = {
  open: boolean;
  device: SeedDevice | null;
  toDeptId: string;
  toDeptName: string;
  onConfirm: (newUser: string, note: string, keepUser: boolean) => void;
  onCancel: () => void;
};

export function TransferConfirmModal({ open, device, toDeptId, toDeptName, onConfirm, onCancel }: Props): JSX.Element | null {
  const [newUser, setNewUser] = useState("");
  const [note, setNote] = useState("");
  const [keepUser, setKeepUser] = useState(false);

  if (!device) return null;

  const handleConfirm = () => {
    onConfirm(keepUser ? device.currentUser : newUser.trim(), note.trim(), keepUser);
    setNewUser(""); setNote(""); setKeepUser(false);
  };

  const handleCancel = () => {
    setNewUser(""); setNote(""); setKeepUser(false); onCancel();
  };

  return (
    <Modal open={open} onClose={handleCancel} title="Xác nhận chuyển máy">
      <div className="modal-body">
        <div className="modal-info">
          <span>{device.deviceType === "LAPTOP" ? "💻" : "🖥️"}</span>
          <strong>{device.deviceName}</strong>
        </div>
        <div className="modal-info">
          <span style={{color:"var(--warning)"}}>{device.departmentName}</span>
          <span className="arrow">→</span>
          <span style={{color:"var(--success)"}}>{toDeptName}</span>
        </div>

        <div className="checkbox-field" onClick={() => setKeepUser(!keepUser)}>
          <input type="checkbox" checked={keepUser} onChange={() => setKeepUser(!keepUser)} />
          <label>Chuyển cả máy + người (giữ nguyên thông tin)</label>
        </div>

        {!keepUser && (
          <>
            {device.currentUser && (
              <div className="modal-field">
                <label>Người dùng hiện tại</label>
                <div style={{fontSize:"13px", color:"var(--text-secondary)", padding:"6px 0"}}>{device.currentUser}</div>
              </div>
            )}
            <div className="modal-field">
              <label>Người dùng mới (để trống nếu chưa gán)</label>
              <input className="input" value={newUser} onChange={e => setNewUser(e.target.value)} placeholder="Nhập tên người dùng mới..." />
            </div>
          </>
        )}

        {keepUser && device.currentUser && (
          <div className="modal-info" style={{background:"var(--success-bg)", border:"1px solid rgba(16,185,129,0.2)"}}>
            <span>👤</span>
            <span style={{color:"var(--success)", fontSize:"13px"}}>Giữ nguyên: <strong>{device.currentUser}</strong></span>
          </div>
        )}

        <div className="modal-field">
          <label>Ghi chú / Lý do</label>
          <input className="input" value={note} onChange={e => setNote(e.target.value)} placeholder="VD: Bắt đầu mùa kiểm toán..." />
        </div>
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={handleCancel}>Hủy</button>
        <button className="btn btn-primary" onClick={handleConfirm}>Xác nhận chuyển</button>
      </div>
    </Modal>
  );
}
