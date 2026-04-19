import React, { useMemo, useState } from "react";
import type { SeedEmployee } from "../../main/database/seed-data";
import { DEPARTMENTS } from "../../main/database/seed-data";
import { Modal } from "../components/Modal";

type Props = {
  employees: SeedEmployee[];
  onAdd: (employee: SeedEmployee) => void;
  onEdit: (employeeCode: string, updates: Partial<SeedEmployee>) => void;
  onDelete: (employeeCode: string) => void;
};

const emptyEmployee = (): Partial<SeedEmployee> => ({
  employeeCode: "", name: "", departmentCode: "BGD", departmentName: "Ban Giám Đốc",
  deviceId: "", accountName: "",
});

export function EmployeesPage({ employees, onAdd, onEdit, onDelete }: Props): JSX.Element {
  const [keyword, setKeyword] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [modalMode, setModalMode] = useState<"add"|"edit"|null>(null);
  const [editCode, setEditCode] = useState<string|null>(null);
  const [form, setForm] = useState<Partial<SeedEmployee>>(emptyEmployee());
  const [deleteConfirm, setDeleteConfirm] = useState<string|null>(null);

  const depts = useMemo(() => [...new Set(employees.map(e => e.departmentCode))], [employees]);

  const filtered = useMemo(() => {
    let result = employees;
    if (filterDept) result = result.filter(e => e.departmentCode === filterDept);
    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      result = result.filter(e =>
        [e.name, e.accountName, e.departmentName, e.deviceId].join(" ").toLowerCase().includes(q)
      );
    }
    return result;
  }, [employees, keyword, filterDept]);

  const openAdd = () => { setForm(emptyEmployee()); setModalMode("add"); setEditCode(null); };
  const openEdit = (e: SeedEmployee) => { setForm({...e}); setModalMode("edit"); setEditCode(e.employeeCode); };
  const closeModal = () => { setModalMode(null); setEditCode(null); };

  const handleSave = () => {
    if (!form.name?.trim()) return;
    const dept = DEPARTMENTS.find(d => d.id === form.departmentCode);
    const deptName = dept?.name ?? form.departmentCode ?? "";

    if (modalMode === "add") {
      const code = form.employeeCode || `NV-${Date.now()}`;
      onAdd({
        employeeCode: code, name: form.name!, departmentCode: form.departmentCode || "BGD",
        departmentName: deptName, deviceId: form.deviceId || "", accountName: form.accountName || code,
      });
    } else if (modalMode === "edit" && editCode) {
      onEdit(editCode, { ...form, departmentName: deptName });
    }
    closeModal();
  };

  const handleDelete = () => {
    if (deleteConfirm) { onDelete(deleteConfirm); setDeleteConfirm(null); }
  };

  const updateForm = (field: string, value: string) => setForm(prev => ({...prev, [field]: value}));

  return (
    <>
      <div className="table-wrap">
        <div className="table-toolbar">
          <h2>Danh sách nhân sự</h2>
          <div className="toolbar-right">
            <span className="text-muted text-sm">{filtered.length}/{employees.length}</span>
            <button className="btn btn-primary" onClick={openAdd}>+ Thêm nhân sự</button>
          </div>
        </div>
        <div style={{padding:"12px 16px", borderBottom:"1px solid var(--border-color)"}}>
          <div className="filter-bar">
            <input className="input" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Tìm kiếm..." />
            <select className="input" value={filterDept} onChange={e => setFilterDept(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {depts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          <table className="data-table">
            <thead>
              <tr>
                <th>STT</th><th>Mã NV</th><th>Họ tên</th><th>Phòng ban</th><th>Máy đang dùng</th><th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((e, i) => (
                <tr key={e.employeeCode}>
                  <td>{i+1}</td>
                  <td>{e.accountName}</td>
                  <td><strong>{e.name}</strong></td>
                  <td>{e.departmentName}</td>
                  <td>{e.deviceId || "—"}</td>
                  <td>
                    <div style={{display:"flex", gap:"4px"}}>
                      <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px"}} onClick={() => openEdit(e)}>✏️</button>
                      <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px", color:"var(--danger)"}} onClick={() => setDeleteConfirm(e.employeeCode)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={6} className="table-empty">Không tìm thấy nhân sự</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={modalMode !== null} onClose={closeModal} title={modalMode === "add" ? "Thêm nhân sự" : "Chỉnh sửa nhân sự"}>
        <div className="modal-body">
          <div className="modal-field">
            <label>Mã nhân viên</label>
            <input className="input" value={form.employeeCode || ""} onChange={e => updateForm("employeeCode", e.target.value)} placeholder="VD: KT09, TTS30" disabled={modalMode === "edit"} />
          </div>
          <div className="modal-field">
            <label>Họ tên *</label>
            <input className="input" value={form.name || ""} onChange={e => updateForm("name", e.target.value)} placeholder="Nhập họ tên" />
          </div>
          <div className="modal-field">
            <label>Phòng ban</label>
            <select className="input" value={form.departmentCode || "BGD"} onChange={e => updateForm("departmentCode", e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label>Máy đang dùng</label>
            <input className="input" value={form.deviceId || ""} onChange={e => updateForm("deviceId", e.target.value)} placeholder="VD: M-04, LAP-11" />
          </div>
          <div className="modal-field">
            <label>Tài khoản</label>
            <input className="input" value={form.accountName || ""} onChange={e => updateForm("accountName", e.target.value)} placeholder="Tên tài khoản" />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button className="btn btn-primary" onClick={handleSave}>{modalMode === "add" ? "Thêm" : "Lưu"}</button>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal open={deleteConfirm !== null} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa">
        <div className="modal-body">
          <p style={{color:"var(--text-secondary)"}}>Bạn có chắc muốn xóa nhân sự <strong>{employees.find(e => e.employeeCode === deleteConfirm)?.name}</strong>?</p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Hủy</button>
          <button className="btn btn-primary" style={{background:"var(--danger)", borderColor:"var(--danger)"}} onClick={handleDelete}>Xóa</button>
        </div>
      </Modal>
    </>
  );
}
