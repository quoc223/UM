import React, { useMemo, useState } from "react";
import type { ServerAccount } from "../../main/database/seed-data";
import { Modal } from "../components/Modal";
import type { Department } from "../hooks/useDeviceManager";

type Props = {
  accounts: ServerAccount[];
  departments: Department[];
  onAdd: (account: ServerAccount) => void;
  onEdit: (accountId: string, updates: Partial<ServerAccount>) => void;
  onDelete: (accountId: string) => void;
};

const emptyAccount = (): Partial<ServerAccount> => ({
  id: "", departmentCode: "BGD", departmentName: "Ban Giám Đốc",
  assignedDevice: "", assignedUser: "", isActive: false,
});

export function UsersPage({ accounts, departments, onAdd, onEdit, onDelete }: Props): JSX.Element {
  const [keyword, setKeyword] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modalMode, setModalMode] = useState<"add"|"edit"|null>(null);
  const [editId, setEditId] = useState<string|null>(null);
  const [form, setForm] = useState<Partial<ServerAccount>>(emptyAccount());
  const [deleteConfirm, setDeleteConfirm] = useState<string|null>(null);

  const filtered = useMemo(() => {
    let result = accounts;
    if (filterDept) result = result.filter(a => a.departmentCode === filterDept);
    if (filterStatus === "true") result = result.filter(a => a.isActive);
    if (filterStatus === "false") result = result.filter(a => !a.isActive);
    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      result = result.filter(a => [a.id, a.assignedUser, a.assignedDevice, a.departmentName].join(" ").toLowerCase().includes(q));
    }
    return result;
  }, [accounts, keyword, filterDept, filterStatus]);

  const openAdd = () => { setForm(emptyAccount()); setModalMode("add"); setEditId(null); };
  const openEdit = (a: ServerAccount) => { setForm({...a}); setModalMode("edit"); setEditId(a.id); };
  const closeModal = () => { setModalMode(null); setEditId(null); };

  const handleSave = () => {
    if (!form.id?.trim()) return;
    const dept = departments.find(d => d.id === form.departmentCode);
    if (modalMode === "add") {
      onAdd({ id: form.id!, departmentCode: form.departmentCode || "BGD", departmentName: dept?.name || "",
        assignedDevice: form.assignedDevice || "", assignedUser: form.assignedUser || "", isActive: form.isActive || false });
    } else if (modalMode === "edit" && editId) {
      onEdit(editId, { ...form, departmentName: dept?.name || form.departmentName || "" });
    }
    closeModal();
  };

  const handleDelete = () => { if (deleteConfirm) { onDelete(deleteConfirm); setDeleteConfirm(null); } };
  const updateForm = (field: string, value: string | boolean) => setForm(prev => ({...prev, [field]: value}));

  // Group by department for visual clarity
  const deptGroups = useMemo(() => {
    const groups = new Map<string, { dept: Department; accounts: ServerAccount[] }>();
    for (const dept of departments) {
      const deptAccounts = filtered.filter(a => a.departmentCode === dept.id);
      if (deptAccounts.length > 0) groups.set(dept.id, { dept, accounts: deptAccounts });
    }
    // accounts without matching dept
    const orphans = filtered.filter(a => !departments.some(d => d.id === a.departmentCode));
    if (orphans.length > 0) groups.set("_OTHER", { dept: { id: "_OTHER", name: "Khác", group: "", color: "#64748b" }, accounts: orphans });
    return groups;
  }, [filtered, departments]);

  return (
    <>
      <div className="table-wrap">
        <div className="table-toolbar">
          <h2>Tài khoản Server</h2>
          <div className="toolbar-right">
            <span className="text-muted text-sm">{filtered.length}/{accounts.length} tài khoản</span>
            <button className="btn btn-primary" onClick={openAdd}>+ Thêm tài khoản</button>
          </div>
        </div>
        <div style={{padding:"12px 16px", borderBottom:"1px solid var(--border-color)"}}>
          <div className="filter-bar">
            <input className="input" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Tìm kiếm..." />
            <select className="input" value={filterDept} onChange={e => setFilterDept(e.target.value)}>
              <option value="">Tất cả phòng ban</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <select className="input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="">Tất cả</option>
              <option value="true">Đang hoạt động</option>
              <option value="false">Không hoạt động</option>
            </select>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          {[...deptGroups.entries()].map(([key, { dept, accounts: groupAccounts }]) => (
            <div key={key}>
              <div style={{padding:"8px 14px", background:`${dept.color}15`, borderLeft:`3px solid ${dept.color}`, fontSize:"12px", fontWeight:700, color: dept.color, textTransform:"uppercase", letterSpacing:"0.5px"}}>
                {dept.name} ({groupAccounts.length})
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tài khoản</th><th>Phòng ban</th><th>Thiết bị gán</th><th>Người dùng</th><th>Trạng thái</th><th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {groupAccounts.map(a => (
                    <tr key={a.id}>
                      <td><strong style={{color: dept.color}}>{a.id}</strong></td>
                      <td>{a.departmentName}</td>
                      <td>{a.assignedDevice || "—"}</td>
                      <td>{a.assignedUser || "—"}</td>
                      <td><span className={`badge ${a.isActive ? "badge-success" : "badge-muted"}`}>{a.isActive ? "Hoạt động" : "Tắt"}</span></td>
                      <td>
                        <div style={{display:"flex", gap:"4px"}}>
                          <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px"}} onClick={() => openEdit(a)}>✏️</button>
                          <button className="btn btn-ghost" style={{padding:"4px 8px", fontSize:"11px", color:"var(--danger)"}} onClick={() => setDeleteConfirm(a.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          {deptGroups.size === 0 && <div className="table-empty">Không tìm thấy tài khoản</div>}
        </div>
      </div>

      <Modal open={modalMode !== null} onClose={closeModal} title={modalMode === "add" ? "Thêm tài khoản" : "Sửa tài khoản"}>
        <div className="modal-body">
          <div className="modal-field">
            <label>Tên tài khoản *</label>
            <input className="input" value={form.id || ""} onChange={e => updateForm("id", e.target.value)} placeholder="VD: KT09, TTS30" disabled={modalMode === "edit"} />
          </div>
          <div className="modal-field">
            <label>Phòng ban</label>
            <select className="input" value={form.departmentCode || "BGD"} onChange={e => updateForm("departmentCode", e.target.value)}>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label>Thiết bị gán</label>
            <input className="input" value={form.assignedDevice || ""} onChange={e => updateForm("assignedDevice", e.target.value)} placeholder="VD: M-04, LAP-11" />
          </div>
          <div className="modal-field">
            <label>Người dùng</label>
            <input className="input" value={form.assignedUser || ""} onChange={e => updateForm("assignedUser", e.target.value)} placeholder="Tên người dùng" />
          </div>
          <div className="checkbox-field" onClick={() => updateForm("isActive", !form.isActive)}>
            <input type="checkbox" checked={form.isActive || false} onChange={() => updateForm("isActive", !form.isActive)} />
            <label>Đang hoạt động</label>
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button className="btn btn-primary" onClick={handleSave}>{modalMode === "add" ? "Thêm" : "Lưu"}</button>
        </div>
      </Modal>

      <Modal open={deleteConfirm !== null} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa">
        <div className="modal-body">
          <p style={{color:"var(--text-secondary)"}}>Xóa tài khoản <strong>{deleteConfirm}</strong>?</p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>Hủy</button>
          <button className="btn btn-primary" style={{background:"var(--danger)", borderColor:"var(--danger)"}} onClick={handleDelete}>Xóa</button>
        </div>
      </Modal>
    </>
  );
}
