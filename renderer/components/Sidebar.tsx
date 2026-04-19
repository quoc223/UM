import React from "react";

type SidebarProps = {
  items: { key: string; label: string; icon: React.ReactNode }[];
  selected: string;
  onSelect: (key: string) => void;
};

const icons = {
  map: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  device: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  account: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  history: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  report: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
};

export const MENU_ITEMS = [
  { key: "dashboard", label: "Bản đồ phòng", icon: icons.map },
  { key: "devices", label: "Thiết bị", icon: icons.device },
  { key: "users", label: "Tài khoản", icon: icons.account },
  { key: "employees", label: "Nhân sự", icon: icons.users },
  { key: "history", label: "Lịch sử chuyển", icon: icons.history },
  { key: "reports", label: "Báo cáo", icon: icons.report },
];

export function Sidebar({ items, selected, onSelect }: SidebarProps): JSX.Element {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>UM Manager</h2>
        <p>Quản lý thiết bị</p>
      </div>
      <ul className="sidebar-nav">
        {items.map((item) => (
          <li key={item.key}>
            <button type="button" className={item.key === selected ? "active" : ""} onClick={() => onSelect(item.key)}>
              {item.icon}
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
