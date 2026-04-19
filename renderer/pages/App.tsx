import React, { useState } from "react";
import { Sidebar, MENU_ITEMS } from "../components/Sidebar";
import { useDeviceManager } from "../hooks/useDeviceManager";
import { DashboardPage } from "./DashboardPage";
import { DevicesPage } from "./DevicesPage";
import { UsersPage } from "./UsersPage";
import { EmployeesPage } from "./EmployeesPage";
import { TransfersPage } from "./TransfersPage";
import { ReportsPage } from "./ReportsPage";
import "../styles.css";

export function App(): JSX.Element {
  const [activeModule, setActiveModule] = useState("dashboard");
  const mgr = useDeviceManager();

  if (!mgr.ready) {
    return (
      <div style={{display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"var(--bg-primary)", color:"var(--text-muted)", fontSize:"15px", gap:"10px"}}>
        <span style={{animation:"pulse 1.5s infinite"}}>⏳</span> Đang khởi tạo cơ sở dữ liệu...
      </div>
    );
  }

  const activeLabel = MENU_ITEMS.find(m => m.key === activeModule)?.label ?? "";

  return (
    <div className="app-layout">
      <Sidebar items={MENU_ITEMS} selected={activeModule} onSelect={setActiveModule} />
      <main className="app-main">
        <header className="app-header">
          <h1>{activeLabel}</h1>
          <div className="header-actions">
            <span className="text-muted text-sm">{mgr.stats.total} thiết bị · {mgr.stats.inUse} đang dùng · {mgr.accounts.length} tài khoản</span>
          </div>
        </header>
        <div className="app-content">
          {activeModule === "dashboard" && (
            <DashboardPage devices={mgr.devices} departments={mgr.departments} transfers={mgr.transfers} stats={mgr.stats}
              onTransfer={mgr.transferDevice} onEditDevice={mgr.editDevice}
              onAddDept={mgr.addDept} onEditDept={mgr.editDept} onDeleteDept={mgr.deleteDept} />
          )}
          {activeModule === "devices" && <DevicesPage devices={mgr.devices} onAdd={mgr.addDevice} onEdit={mgr.editDevice} onDelete={mgr.deleteDevice} />}
          {activeModule === "users" && <UsersPage accounts={mgr.accounts} departments={mgr.departments} onAdd={mgr.addAccount} onEdit={mgr.editAccount} onDelete={mgr.deleteAccount} />}
          {activeModule === "employees" && <EmployeesPage employees={mgr.employees} onAdd={mgr.addEmployee} onEdit={mgr.editEmployee} onDelete={mgr.deleteEmployee} />}
          {activeModule === "history" && <TransfersPage transfers={mgr.transfers} departments={mgr.departments} />}
          {activeModule === "reports" && <ReportsPage devices={mgr.devices} transfers={mgr.transfers} departments={mgr.departments} />}
        </div>
      </main>
    </div>
  );
}
