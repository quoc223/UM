import React, { useMemo, useState } from "react";
import type { SeedDevice } from "../../main/database/seed-data";
import { DEPARTMENTS } from "../../main/database/seed-data";
import { Modal } from "../components/Modal";

type Props = {
  devices: SeedDevice[];
  onAdd: (device: SeedDevice) => void;
  onEdit: (deviceId: string, updates: Partial<SeedDevice>) => void;
  onDelete: (deviceId: string) => void;
};

const emptyDevice = (): Partial<SeedDevice> => ({
  deviceName: "", deviceType: "MÁY BÀN", departmentCode: "BGD", departmentName: "Ban Giám Đốc",
  accountName: "", currentUser: "", secondaryUser: "",
});

export function DevicesPage({ devices, onAdd, onEdit, onDelete }: Props): JSX.Element {
  const [keyword, setKeyword] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modalMode, setModalMode] = useState<"add"|"edit"|null>(null);
  const [editId, setEditId] = useState<string|null>(null);
  const [form, setForm] = useState<Partial<SeedDevice>>(emptyDevice());
  const [deleteConfirm, setDeleteConfirm] = useState<string|null>(null);

  const depts = useMemo(() => [...new Set(devices.map(d => d.departmentCode))], [devices]);

  const filtered = useMemo(() => {
    let result = devices;
    if (filterDept) result = result.filter(d => d.departmentCode === filterDept);
    if (filterType) result = result.filter(d => d.deviceType === filterType);
    if (filterStatus === "used") result = result.filter(d => d.currentUser.trim() !== '');
    if (filterStatus === "free") result = result.filter(d => d.currentUser.trim() === '');
    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      result = result.filter(d =>
        [d.deviceName, d.currentUser, d.accountName, d.departmentName, d.secondaryUser].join(" ").toLowerCase().includes(q)
      );
    }
    return result;
  }, [devices, keyword, filterDept, filterType, filterStatus]);

  const openAdd = () => { setForm(emptyDevice()); setModalMode("add"); setEditId(null); };
  const openEdit = (d: SeedDevice) => { setForm({...d}); setModalMode("edit"); setEditId(d.id); };
  const closeModal = () => { setModalMode(null); setEditId(null); };

  const handleSave = () => {
    if (!form.deviceName?.trim()) return;
    const dept = DEPARTMENTS.find(d => d.id === form.departmentCode);
    const deptName = dept?.name ?? form.departmentCode ?? "";
    if (modalMode === "add") {
      const id = `${form.accountName || form.deviceName}-${form.deviceName}`;
      onAdd({
        id, deviceName: form.deviceName!, deviceType: form.deviceType || "MÁY BÀN",
        departmentCode: form.departmentCode || "BGD", departmentName: deptName,
        accountName: form.accountName || "", currentUser: form.currentUser || "",
        secondaryUser: form.secondaryUser || "", isInUse: (form.currentUser || "").trim() !== "",
        snapshotDate: "",
      });
    } else if (modalMode === "edit" && editId) {
      onEdit(editId, { ...form, departmentName: deptName });
    }
    closeModal();
  };

  const handleDelete = () => { if (deleteConfirm) { onDelete(deleteConfirm); setDeleteConfirm(null); } };
  const updateForm = (field: string, value: string) => setForm(prev => ({...prev, [field]: value}));

  return (
    <>
      <div className="table-wrap">
        <div className="table-toolbar">
          <h2>Danh sách thiết bị</h2>
          <div className="toolbar-right">
            <span className="text-muted text-sm">{filtered.length}/{devices.length}</span>
            <button className="btn btn-primary" onClick={openAdd}>+ Thêm thiết bị</button>
          </div>
        </div>
        <div style={{padding:"12px 16px", borderBottom:"1px solid var(--border-color)"}}>
          <div className="filter-bar">
            <input className="input" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Tìm kiếm..." />
            <select className="input" value={filterDept} onChange={e => setFilterDept(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {depts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select className="input" value={filterType} onChange={e => setFilterType(e.target.value)}>
              <option value="">Tất cả loại</option>
              <option value="MÁY BÀN">Máy bàn</option>
              <option value="LAPTOP">Laptop</option>
            </select>
            <select className="input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="">Tất cả trạng thái</option>
              <option value="used">Đang dùng</option>
              <option value="free">Trống</option>
            </select>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          <table className="data-table">
            <thead>
              <tr>
                <th>STT</th><th>OU</th><th>Loại Máy</th><th>Mô Tả</th><th>User</th>
                <th>Tên Máy</th><th>Đang Dùng Bởi</th><th>Cấu Hình</th><th>Trạng Thái</th><th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((d, i) => {
                const inUse = d.currentUser.trim() !== '';
                return (
                  <tr key={d.id}>
                    <td>{i+1}</td>
                    <td>{d.departmentCode}</td>
                    <td>{d.deviceType}</td>
                    <td>{d.departmentName}</td>
                    <td>{d.accountName}</td>
                    <td><strong>{d.deviceName}</strong></td>
                    <td>{d.currentUser || "—"}{d.secondaryUser ? <span className="text-muted text-xs"> | {d.secondaryUser}</span> : null}</td>
                    <td style={{fontSize:"11px", maxWidth:"200px", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}} title={d.hardwareInfo}>
                      {d.hardwareInfo || "—"}
                      {d.suggestion && <div style={{color:"var(--warning)", fontSize:"10px"}}>⚠️ {d.suggestion}</div>}
                    </td>
                    <td><span className={`badge ${inUse ? "badge-success" : "badge-muted"}`}>{inUse ? "Đang dùng" : "Trống"}</span></td>
                    <td>
                      <div style={{display:"flex", gap:"4px"}}>
                        <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px"}} onClick={() => openEdit(d)}>✏️</button>
                        <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px", color:"var(--danger)"}} onClick={() => setDeleteConfirm(d.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                );
              }) : (
                <tr><td colSpan={10} className="table-empty">Không tìm thấy thiết bị</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalMode !== null} onClose={closeModal} title={modalMode === "add" ? "Thêm thiết bị mới" : "Chỉnh sửa thiết bị"}>
        <div className="modal-body">
          <div className="modal-field">
            <label>Tên máy *</label>
            <input className="input" value={form.deviceName || ""} onChange={e => updateForm("deviceName", e.target.value)} placeholder="VD: M-25, LAP-15" />
          </div>
          <div className="modal-field">
            <label>Loại máy</label>
            <select className="input" value={form.deviceType || "MÁY BÀN"} onChange={e => updateForm("deviceType", e.target.value)}>
              <option value="MÁY BÀN">Máy bàn</option>
              <option value="LAPTOP">Laptop</option>
            </select>
          </div>
          <div className="modal-field">
            <label>Phòng ban</label>
            <select className="input" value={form.departmentCode || "BGD"} onChange={e => updateForm("departmentCode", e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label>Tài khoản (User)</label>
            <input className="input" value={form.accountName || ""} onChange={e => updateForm("accountName", e.target.value)} placeholder="VD: KT09, TTS30" />
          </div>
          <div className="modal-field">
            <label>Đang dùng bởi</label>
            <input className="input" value={form.currentUser || ""} onChange={e => updateForm("currentUser", e.target.value)} placeholder="Tên người dùng (để trống = máy trống)" />
          </div>
          <div className="modal-field">
            <label>Người dùng 2</label>
            <input className="input" value={form.secondaryUser || ""} onChange={e => updateForm("secondaryUser", e.target.value)} placeholder="(Tùy chọn)" />
          </div>
          <div className="modal-field">
            <label>Cấu hình phần cứng</label>
            <textarea className="input" rows={3} value={form.hardwareInfo || ""} onChange={e => updateForm("hardwareInfo", e.target.value)} placeholder="VD: MAIN: Asus H510M-K | CPU: i5-4460 | RAM: 16GB" style={{resize:"vertical", fontFamily:"inherit"}} />
          </div>
          <div className="modal-field">
            <label>Đề xuất nâng cấp</label>
            <input className="input" value={form.suggestion || ""} onChange={e => updateForm("suggestion", e.target.value)} placeholder="(Tùy chọn)" />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button className="btn btn-primary" onClick={handleSave}>{modalMode === "add" ? "Thêm" : "Lưu"}</button>
        </div>
      </Modal>

      <Modal open={deleteConfirm !== null} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa">
        <div className="modal-body">
          <p style={{color:"var(--text-secondary)"}}>Bạn có chắc muốn xóa thiết bị <strong>{devices.find(d => d.id === deleteConfirm)?.deviceName}</strong>?</p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Hủy</button>
          <button className="btn btn-primary" style={{background:"var(--danger)", borderColor:"var(--danger)"}} onClick={handleDelete}>Xóa</button>
        </div>
      </Modal>
    </>
  );
}
